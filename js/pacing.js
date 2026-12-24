(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.DMP_PACING = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /**
   * Deliberate quadratic XP curve so players enjoy their Guardian's 1/2/3 kit
   * through Wave 1 and experience each newly picked skill for ~1-1.5 waves
   * before the next Evolution Draft arrives.
   * Lv.1->2: 95 XP | Lv.2->3: 146 XP | Lv.3->4: 211 XP | Lv.4->5: 290 XP
   */
  function xpNeededForLevel(lvl) {
    const L = Math.max(1, Math.floor(Number(lvl) || 1));
    return Math.round(56 + 32 * L + 6.5 * L * L);
  }

  /**
   * Compute weighted player skill power score from owned skills, ranks, and pets.
   */
  function computeSkillPowerScore(pickedSkills, pets) {
    const rWeights = { common: 1.0, rare: 1.4, epic: 2.0, legendary: 3.4 };
    let score = 0;
    (pickedSkills || []).forEach(sk => {
      const lv = Math.max(1, Number(sk.lv) || 1);
      const w = rWeights[sk.rarity] || 1.0;
      // Smooth diminishing return on extra levels + milestone bump at Lv.3 Awakened
      const lvFactor = 1 + (lv - 1) * 0.72 + (lv >= 3 ? 0.35 : 0);
      score += w * lvFactor;
    });
    (pets || []).forEach(p => {
      score += 1.45 * Math.max(1, Number(p.lv) || 1);
    });
    return +score.toFixed(2);
  }

  /**
   * Smooth 3-knob Adaptive Difficulty Director:
   *  1. Owned Skill Power (score)
   *  2. Elapsed Combat Time (elapsedSec -> gradual pressure curve)
   *  3. Wave Number (smooth continuous progression — zero abrupt W3/W10 cliff)
   */
  function computeAdaptiveDirector(opts) {
    const wave = Math.max(1, Math.floor(Number(opts && opts.wave) || 1));
    const mode = (opts && opts.mode) || 'story';
    const elapsedSec = Math.max(0, Number(opts && opts.elapsedSec) || 0);
    const stageScale = Math.max(0.5, Number(opts && opts.stageScale) || 1.0);
    const dailyModId = (opts && opts.dailyModId) || null;
    const score = computeSkillPowerScore(opts && opts.pickedSkills, opts && opts.pets);

    // Smooth 0 -> 1 skill-scaling engagement curve (W1 gentle 0.18 -> W6 full 1.0)
    const skillEngagement = mode === 'bossrush'
      ? 0.85
      : Math.min(1.0, 0.12 + (wave - 1) * 0.175);

    // Time pressure grows smoothly per minute (caps gently so long runs stay thrilling)
    const elapsedMin = elapsedSec / 60;
    const timeHpMult = 1 + Math.min(0.65, elapsedMin * 0.055);
    const timeSpdMult = 1 + Math.min(0.18, elapsedMin * 0.022);
    const timeSpawnFactor = 1 - Math.min(0.24, elapsedMin * 0.025);

    // Skill-reactive multiplier (matches mob durability gradually to player build strength)
    const expectedScore = Math.max(0, (wave - 1) * 1.15);
    const surplus = Math.max(0, score - expectedScore);
    const skillHpMult = 1 + Math.min(0.95, (score * 0.042 + surplus * 0.028) * skillEngagement);
    const skillSpdMult = 1 + Math.min(0.14, score * 0.006 * skillEngagement);
    const skillExtraQty = Math.min(8, Math.floor(score * 0.24 * skillEngagement));

    // Smooth wave base curve (replaces hard W3 & W10 cliffs with continuous progression)
    const waveHpBase = mode === 'bossrush'
      ? (1.15 + (wave - 1) * 0.22)
      : (0.84 + (wave - 1) * 0.17 + Math.pow(Math.max(0, wave - 4), 1.28) * 0.045);

    let hpMult = stageScale * waveHpBase * skillHpMult * timeHpMult;
    let spdMult = (wave === 1 ? 0.80 : wave === 2 ? 0.88 : Math.min(1.18, 0.93 + (wave - 2) * 0.018))
      * skillSpdMult * timeSpdMult;
    spdMult = Math.min(1.32, spdMult);

    // Smooth mob count curve (approachable opening W1=8, W2=10, then gradual swell)
    const baseWaveCount = mode === 'bossrush'
      ? (6 + wave)
      : Math.round(7 + wave * 1.9 + Math.pow(Math.max(0, wave - 6), 1.15) * 0.55);
    let count = baseWaveCount + skillExtraQty + Math.min(5, Math.floor(elapsedMin * 0.6));

    // Smooth spawn interval (calm early pacing -> steadily livelier with wave, time & skills)
    let spawnCd = wave === 1
      ? 1.20
      : wave === 2
        ? 0.98
        : Math.max(0.22, (0.86 - (wave - 2) * 0.036) * timeSpawnFactor / Math.min(1.18, skillSpdMult));

    // Initial wave opening burst (keeps start of wave readable)
    const burstCount = wave === 1 ? 2 : wave === 2 ? 3 : Math.min(6, 3 + Math.floor(wave / 4));

    // Elite introduction rate (none W1, 1 elite W2+, scales gradually)
    const eliteRatio = wave <= 1 ? 0 : Math.min(0.32, 0.08 + (wave - 2) * 0.022 + Math.min(0.06, score * 0.004));

    // Daily modifier adjustments
    if (dailyModId === 'hyper_tempo') {
      spdMult = Math.min(1.38, spdMult * 1.10);
      spawnCd = Math.max(0.18, spawnCd * 0.90);
    } else if (dailyModId === 'sanctuary_iron') {
      hpMult *= 1.14;
    } else if (dailyModId === 'spirit_harmony') {
      count += 2;
    }

    // Threat index displayed cleanly on HUD (relative to stage baseline)
    const threatMult = +(skillHpMult * timeHpMult).toFixed(2);

    return {
      score,
      hpMult: +hpMult.toFixed(3),
      spdMult: +spdMult.toFixed(3),
      threatMult,
      timeHpMult: +timeHpMult.toFixed(3),
      count: Math.max(6, Math.round(count)),
      spawnCd: +spawnCd.toFixed(3),
      burstCount,
      eliteRatio: +eliteRatio.toFixed(3),
      waveBreatherSec: wave <= 2 ? 2.1 : 1.75,
    };
  }

  /**
   * Smart Build-Focus Draft Curator:
   * - Respects the player's first/owned skills by strongly favoring Rank-Ups (Lv.1->2->3)
   *   and synergy upgrades rather than flooding the run with random Lv.1 auto-skills.
   * - Caps distinct AUTO elemental skills early (W1-2: 1, W3-5: 2, W6-8: 3, W9+: all)
   *   so the player can SEE, enjoy, and master each skill before adding more!
   */
  function curateDraftOptions(opts) {
    const wave = Math.max(1, Number(opts && opts.wave) || 1);
    const lvl = Math.max(1, Number(opts && opts.lvl) || 1);
    const guardian = opts && opts.guardian;
    const pickedSkills = (opts && opts.pickedSkills) || [];
    const evos = (opts && opts.evos) || {};
    const soloEvos = (opts && opts.soloEvos) || [];
    const legendEvos = (opts && opts.legendEvos) || [];
    const heroUpgrades = (opts && opts.heroUpgrades) || [];
    const primarySkillKey = (opts && opts.primarySkillKey) || (pickedSkills[0] ? pickedSkills[0].key : null);
    const rng = (opts && opts.rng) || Math.random;

    const shuffle = (arr) => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    const ownedMap = new Map(pickedSkills.map(s => [s.key, s]));
    const autoIds = new Set(['elecSparks', 'natureBind', 'fireWall', 'runeCast', 'frostNova', 'starfallRain']);
    const ownedAutoIds = new Set();
    autoIds.forEach(id => {
      if ((evos[id] || 0) > 0 || ownedMap.has(id)) ownedAutoIds.add(id);
    });

    // Gradual cap on distinct AUTO elemental skills so the player masters them one by one!
    const maxDistinctAuto = wave <= 2 ? 1 : (wave <= 5 ? 2 : (wave <= 8 ? 3 : 6));
    const canOfferNewAuto = ownedAutoIds.size < maxDistinctAuto;

    // 1. Unlocked Legendaries (always guaranteed slot 1 when ready)
    const unlockedLegends = [];
    if (guardian) {
      legendEvos.forEach(leg => {
        if ((evos[leg.id] || 0) > 0) return;
        if (leg.heroId) {
          const heroReady = leg.heroId === guardian.def.id && (wave >= 4 || lvl >= 5) && pickedSkills.length >= 2;
          if (heroReady) {
            unlockedLegends.push({ type: 'upgrade', guardian, upgrade: leg, rarity: 'legendary', draftRole: 'legendary' });
          }
        } else if (Array.isArray(leg.req) && leg.req.length > 0) {
          const hasAll = leg.req.every(r => (evos[r] || 0) > 0);
          if (hasAll) {
            unlockedLegends.push({ type: 'upgrade', guardian, upgrade: leg, rarity: 'legendary', draftRole: 'legendary' });
          }
        }
      });
    }

    // 2. Partition all candidate upgrades into buckets
    const heroRarities = ['common', 'rare', 'epic'];
    const allCandidates = [];
    soloEvos.forEach(ev => {
      allCandidates.push({
        type: 'upgrade',
        guardian,
        upgrade: ev,
        rarity: ev.rarity || 'common',
        key: ev.id,
        isAuto: autoIds.has(ev.id),
      });
    });
    heroUpgrades.forEach((u, idx) => {
      allCandidates.push({
        type: 'upgrade',
        guardian,
        upgrade: u,
        rarity: u.rarity || heroRarities[Math.min(idx, 2)],
        key: u.id || `${guardian && guardian.def ? guardian.def.id : 'hero'}:${u.name}`,
        isAuto: false,
      });
    });

    // Check which unowned skills directly pair with an owned skill for a Legendary recipe
    const synergyTargetIds = new Set();
    legendEvos.forEach(leg => {
      if (!leg.req || leg.req.length !== 2) return;
      const [a, b] = leg.req;
      if ((evos[a] || 0) > 0 && !(evos[b] || 0)) synergyTargetIds.add(b);
      if ((evos[b] || 0) > 0 && !(evos[a] || 0)) synergyTargetIds.add(a);
    });

    const ownedRankUps = [];
    const enhancers = [];
    const newAutos = [];
    const synergyNew = [];

    allCandidates.forEach(item => {
      const owned = ownedMap.get(item.key);
      if (owned) {
        // Prioritize primary/first skill & skills under Lv.5 for clean mastery progression
        ownedRankUps.push(Object.assign({}, item, {
          draftRole: item.key === primarySkillKey ? 'signature' : 'mastery',
          ownedLv: owned.lv || 1,
        }));
      } else if (item.isAuto) {
        if (synergyTargetIds.has(item.key) && canOfferNewAuto) {
          synergyNew.push(Object.assign({}, item, { draftRole: 'synergy' }));
        } else if (canOfferNewAuto) {
          newAutos.push(Object.assign({}, item, { draftRole: 'new_skill' }));
        }
      } else {
        if (synergyTargetIds.has(item.key)) {
          synergyNew.push(Object.assign({}, item, { draftRole: 'synergy' }));
        } else {
          enhancers.push(Object.assign({}, item, { draftRole: 'enhance' }));
        }
      }
    });

    const chosen = [];
    const usedKeys = new Set();
    const pushUnique = (item) => {
      if (!item || usedKeys.has(item.key || (item.upgrade && item.upgrade.name))) return false;
      usedKeys.add(item.key || (item.upgrade && item.upgrade.name));
      chosen.push(item);
      return true;
    };

    // Slot 1: Unlocked Legendary if available
    if (unlockedLegends.length > 0) {
      pushUnique(unlockedLegends[0]);
    }

    // If player has NO picked skills yet (very first draft!), offer:
    //  - 1 Hero Kit Enhancer (strengthens their Hero's signature attacks right away)
    //  - 2 distinct Auto / Solo Skills to pick their signature playstyle
    if (pickedSkills.length === 0) {
      const shEnh = shuffle(enhancers);
      const shAuto = shuffle(newAutos);
      if (shEnh.length) pushUnique(shEnh[0]);
      shAuto.forEach(it => { if (chosen.length < 3) pushUnique(it); });
      shEnh.slice(1).forEach(it => { if (chosen.length < 3) pushUnique(it); });
      return chosen.slice(0, 3);
    }

    // Player ALREADY has 1+ skills: Guarantee Mastery / Rank-Up focus!
    // Sort rank-ups so primarySkillKey appears first when eligible, with light randomization among others
    const sortedRankUps = ownedRankUps
      .slice()
      .sort((a, b) => {
        if (a.key === primarySkillKey && b.key !== primarySkillKey) return -1;
        if (b.key === primarySkillKey && a.key !== primarySkillKey) return 1;
        return rng() - 0.5;
      });

    // Guarantee at least 1 Rank-Up of an owned skill (especially your 1st skill!), up to 2 if you own 2+
    const wantRankUps = Math.min(sortedRankUps.length, chosen.length === 0 ? (sortedRankUps.length >= 2 ? 2 : 1) : 1);
    for (let i = 0; i < wantRankUps && chosen.length < 3; i++) {
      pushUnique(sortedRankUps[i]);
    }

    // Next slot: Synergy partner OR Hero Kit Enhancer (keeps the build focused instead of chaotic)
    const shSyn = shuffle(synergyNew);
    const shEnh = shuffle(enhancers);
    const shAuto = shuffle(newAutos);

    if (chosen.length < 3 && shSyn.length > 0) {
      pushUnique(shSyn[0]);
    }
    if (chosen.length < 3 && shEnh.length > 0) {
      pushUnique(shEnh[0]);
    }
    // At most 1 brand-new auto-skill if room remains and cap allows
    if (chosen.length < 3 && shAuto.length > 0) {
      pushUnique(shAuto[0]);
    }
    // Fill any remaining slot from remaining rank-ups or enhancers
    sortedRankUps.forEach(it => { if (chosen.length < 3) pushUnique(it); });
    shEnh.forEach(it => { if (chosen.length < 3) pushUnique(it); });
    shAuto.forEach(it => { if (chosen.length < 3) pushUnique(it); });

    return chosen.slice(0, 3);
  }

  /**
   * Sanctuary Battlefield Twist Events — surprises that break up plain statue defense!
   * Fires on Wave 2, 4, 6, 8... (non-major-boss waves) and never repeats back-to-back.
   */
  const TWIST_DEFS = [
    {
      id: 'spirit_egg',
      title: 'Protect the Spirit Egg!',
      shortLabel: 'Guard Spirit Egg',
      subtitle: 'Stand near the nest to warm it 2× faster & block demons!',
      accent: '#FDE047',
      badgeColor: '#F59E0B',
    },
    {
      id: 'resonance_bells',
      title: 'Chime Relay Triangle!',
      shortLabel: 'Ring Bells ①→②→③',
      subtitle: 'Dash through Bells ① → ② → ③ to fire a Golden Purify Prism!',
      accent: '#34D399',
      badgeColor: '#059669',
    },
    {
      id: 'shadow_rift',
      title: 'Shadow Rift Ambush!',
      shortLabel: 'Smash Rift',
      subtitle: 'Attack the purple portal before it summons reinforcements!',
      accent: '#C084FC',
      badgeColor: '#A855F7',
    },
    {
      id: 'lantern_blitz',
      title: 'Chain-Lantern Blitz!',
      shortLabel: 'Chain 5 Lanterns',
      subtitle: 'Dash or cast into any linked lantern for a mega domino blast!',
      accent: '#FBBF24',
      badgeColor: '#D97706',
    },
    {
      id: 'vault_heist',
      title: 'Crystal Vault Heist!',
      shortLabel: 'Smash Vault',
      subtitle: 'Intercept the Gloom Vault for 8s Skill Overdrive & treasure!',
      accent: '#38BDF8',
      badgeColor: '#0284C7',
    },
    {
      id: 'eclipse_counter',
      title: 'Eclipse Meteor Counter!',
      shortLabel: 'Dash-Counter Meteors',
      subtitle: 'Dash through meteor rings to unleash Golden Counter Novas!',
      accent: '#F472B6',
      badgeColor: '#DB2777',
    },
  ];

  function pickWaveTwist(opts) {
    const wave = Math.max(1, Number(opts && opts.wave) || 1);
    const mode = (opts && opts.mode) || 'story';
    const lastTwistId = (opts && opts.lastTwistId) || null;
    const rng = (opts && opts.rng) || Math.random;

    if (mode === 'bossrush') {
      if (wave !== 2 && wave !== 5 && wave !== 8) return null;
    } else {
      // Trigger on Wave 2, 4, 6, 8, 12, 14... (skip major boss waves 10/20/30)
      if (wave < 2 || wave % 2 !== 0 || wave % 10 === 0) return null;
    }

    // Wave 2 spotlights the interactive Fragile Spirit Egg protection & hatching event!
    if (wave === 2 && !lastTwistId) {
      return TWIST_DEFS[0];
    }
    const candidates = TWIST_DEFS.filter(t => t.id !== lastTwistId);
    const idx = Math.floor(rng() * candidates.length);
    return candidates[idx] || TWIST_DEFS[0];
  }

  /**
   * Pure state stepper for the Fragile Spirit Egg event:
   * - Warms passively at 1.0/s, or 2.25/s when Guardian stands within warmthRadius (98px).
   * - Takes 1 shell crack per demon bump (with 1.1s grace window so swarms can't instant-pop it).
   * - Returns outcome: 'active' | 'hatched' | 'retreated'.
   */
  function stepSpiritEgg(egg, dt, heroDist, bumped) {
    if (!egg) return 'active';
    const step = Math.max(0, Number(dt) || 0);
    egg.t = (egg.t || 0) + step;
    if (egg.invuln > 0) egg.invuln = Math.max(0, egg.invuln - step);
    if (egg.hitFlash > 0) egg.hitFlash = Math.max(0, egg.hitFlash - step);
    const warmRadius = egg.warmRadius || 98;
    const warming = Number.isFinite(heroDist) && heroDist <= warmRadius;
    egg.warming = warming;
    const rate = warming ? 2.25 : 0.85;
    egg.hatchProgress = Math.min(egg.hatchNeed || 15, (egg.hatchProgress || 0) + step * rate);
    if (bumped && egg.invuln <= 0) {
      egg.hp = Math.max(0, (egg.hp || 1) - 1);
      egg.invuln = 1.15;
      egg.hitFlash = 0.28;
      egg.wobbleAmp = 1.0;
    }
    if (egg.wobbleAmp > 0) egg.wobbleAmp = Math.max(0, egg.wobbleAmp - step * 1.9);
    if (egg.hp <= 0) return 'retreated';
    if (egg.hatchProgress >= (egg.hatchNeed || 15)) return 'hatched';
    return 'active';
  }

  /**
   * Adaptive Multi-Skill VFX Performance Governor:
   * Monitors smoothed frame times with hysteresis and scales secondary particle/DPR budgets
   * without sacrificing core skill silhouettes, cel-shaded outlines, or comic pops.
   */
  const PERF_PRESETS = [
    {
      tier: 0,
      label: 'turbo',
      dprCap: 1.05,
      particleScale: 0.48,
      maxElemFx: 12,
      maxParticles: 34,
      maxKrackle: 22,
      maxDroplets: 20,
      maxFloats: 14,
      flameTongues: 5,
      emberCount: 3,
      pollenCount: 2,
      frostSpikes: 6,
    },
    {
      tier: 1,
      label: 'crisp',
      dprCap: 1.35,
      particleScale: 0.72,
      maxElemFx: 16,
      maxParticles: 52,
      maxKrackle: 34,
      maxDroplets: 32,
      maxFloats: 18,
      flameTongues: 6,
      emberCount: 5,
      pollenCount: 3,
      frostSpikes: 8,
    },
    {
      tier: 2,
      label: 'ultra',
      dprCap: 1.75,
      particleScale: 1.0,
      maxElemFx: 22,
      maxParticles: 76,
      maxKrackle: 52,
      maxDroplets: 52,
      maxFloats: 24,
      flameTongues: 8,
      emberCount: 7,
      pollenCount: 5,
      frostSpikes: 10,
    },
  ];

  function createPerfGovernor(initialTier) {
    let tier = initialTier === 0 || initialTier === 1 || initialTier === 2 ? initialTier : 2;
    let emaMs = 16.6;
    let slowFrames = 0;
    let fastFrames = 0;

    return {
      getPreset() {
        return PERF_PRESETS[tier];
      },
      getTier() {
        return tier;
      },
      getEmaMs() {
        return +emaMs.toFixed(2);
      },
      sample(frameMs) {
        if (!Number.isFinite(frameMs) || frameMs <= 0 || frameMs > 120) {
          return { changed: false, tier, preset: PERF_PRESETS[tier] };
        }
        emaMs = emaMs * 0.86 + frameMs * 0.14;
        let changed = false;
        if (emaMs > 26 && tier > 0) {
          slowFrames++;
          fastFrames = 0;
          if (slowFrames >= 18) {
            tier--;
            slowFrames = 0;
            changed = true;
          }
        } else if (emaMs < 19 && tier < 2) {
          fastFrames++;
          slowFrames = 0;
          if (fastFrames >= 55) {
            tier++;
            fastFrames = 0;
            changed = true;
          }
        } else {
          slowFrames = Math.max(0, slowFrames - 1);
          fastFrames = Math.max(0, fastFrames - 1);
        }
        return { changed, tier, preset: PERF_PRESETS[tier] };
      },
    };
  }

  /**
   * Smart VFX Coalescing for Ground Zones:
   * Instead of piling overlapping identical Fire Walls or Nature Vines on top of one spot
   * (causing overdraw lag AND visual mud), merge nearby same-kind zones by refreshing
   * duration and boosting power!
   */
  function coalesceElemFx(list, nextFx, maxCap) {
    if (!Array.isArray(list) || !nextFx) return { merged: false, fx: nextFx };
    const cap = Math.max(6, Number(maxCap) || 18);
    const mergeKinds = nextFx.kind === 'firewall' || nextFx.kind === 'vines';
    if (mergeKinds) {
      const mergeDist = nextFx.kind === 'firewall' ? 62 : 58;
      for (let i = list.length - 1; i >= 0; i--) {
        const cur = list[i];
        if (cur && cur.kind === nextFx.kind && Math.hypot((cur.x || 0) - (nextFx.x || 0), (cur.y || 0) - (nextFx.y || 0)) <= mergeDist) {
          cur.t = Math.min(cur.t || 0, 0.22);
          cur.dur = Math.max(cur.dur || 2.5, nextFx.dur || 2.5);
          cur.pow = Math.max(cur.pow || 0, nextFx.pow || 0) * 1.12;
          if (cur.r && nextFx.r) cur.r = Math.min(Math.max(cur.r, nextFx.r) * 1.08, 165);
          if (cur.w && nextFx.w) cur.w = Math.min(Math.max(cur.w, nextFx.w) * 1.06, 265);
          cur.boostFlash = 0.30;
          return { merged: true, fx: cur };
        }
      }
    }
    while (list.length >= cap) {
      list.shift();
    }
    list.push(nextFx);
    return { merged: false, fx: nextFx };
  }

  return {
    xpNeededForLevel,
    computeSkillPowerScore,
    computeAdaptiveDirector,
    curateDraftOptions,
    pickWaveTwist,
    stepSpiritEgg,
    createPerfGovernor,
    coalesceElemFx,
    PERF_PRESETS,
    TWIST_DEFS,
  };
});
