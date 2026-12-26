/* Demons Must Purify — Realm 3: Lotus Courtyard 16:9 Widescreen Tower Capture ("Shrine Domination") Pure Logic Module (UMD) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.DMP_CAP = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const LANDSCAPE_W = 960;
  const LANDSCAPE_H = 540;
  const MATCH_DURATION_SEC = 300; // 5:00 Domination Match
  const CAPTURE_TIME_SEC = 15;    // Exact 15-second Shrine Capture duration
  const CAPTURE_RADIUS = 76;
  const BOSS_CAPTURE_MULT = 1.25; // Boss Commanders accelerate enemy captures (12s vs 15s)
  const BOSS_RAID_BONUS_PTS = 35; // Domination bonus for purifying a Boss Commander
  const HERO_KO_PENALTY_PTS = 20; // Domination penalty on 5s Sanctuary Gate respawn
  const HERO_RESPAWN_SEC = 5.0;

  const PLAYER_SPAWN = { x: 118, y: 270 };

  const RAID_GATES = [
    { id: 'east',  x: 878, y: 270, label: 'East Temple Gate' },
    { id: 'north', x: 480, y: 54,  label: 'North Pavilion Gate' },
    { id: 'south', x: 480, y: 486, label: 'South Lotus Gate' },
  ];

  // 5 Shrine Towers aligned pixel-perfect to the 5 carved circular stone plazas in lotus_courtyard_landscape.jpg
  const SHRINE_DEFS = [
    { id: 'A', name: 'Jade Pavilion',      x: 307, y: 132, pointsPerSec: 1, perk: 'heal',  perkLabel: '+Heal Petals',        radius: CAPTURE_RADIUS },
    { id: 'B', name: 'Lantern Terrace',    x: 307, y: 408, pointsPerSec: 1, perk: 'speed', perkLabel: '+18% Move Speed',     radius: CAPTURE_RADIUS },
    { id: 'C', name: 'Golden Lotus Spire', x: 480, y: 270, pointsPerSec: 2, perk: 'bolts', perkLabel: '2x Pts · Chime Bolts', radius: 84 },
    { id: 'D', name: 'Moon Gate',          x: 653, y: 132, pointsPerSec: 1, perk: 'bolts', perkLabel: 'Chime Bolts',         radius: CAPTURE_RADIUS },
    { id: 'E', name: 'Blossom Courtyard',  x: 653, y: 408, pointsPerSec: 1, perk: 'mp',    perkLabel: '+15% MP Regen',       radius: CAPTURE_RADIUS },
  ];

  function createShrines() {
    return SHRINE_DEFS.map(def => ({
      id: def.id,
      name: def.name,
      x: def.x,
      y: def.y,
      pointsPerSec: def.pointsPerSec,
      perk: def.perk,
      perkLabel: def.perkLabel,
      radius: def.radius,
      owner: 'neutral',   // 'neutral' | 'player' | 'enemy'
      challenger: null,   // 'player' | 'enemy' | null
      progress: 0,        // 0..1 capture ring fill toward challenger
      state: 'idle',      // 'idle' | 'capturing_player' | 'capturing_enemy' | 'contested'
      remainingSec: CAPTURE_TIME_SEC,
      fireCd: 0.6,
      perkCd: 1.5,
      pulse: 0,
      underAttack: false,
      lastChimeStep: 0,
    }));
  }

  /**
   * Advances a single Shrine's exact 15-second capture state machine.
   * - Standing inside a Neutral or Enemy shrine fills progress 0 -> 1 in exactly 15.0s uncontested.
   * - Enemies standing inside a Neutral or Player shrine fill enemy progress 0 -> 1 in 15.0s (12.0s with Boss Commander).
   * - Both sides inside the ring pauses progress cleanly as `'contested'`.
   * - Leaving a partially captured shrine gently decays progress back toward 0.
   */
  function stepShrineCapture(shrine, presence, dt) {
    const sdt = Math.max(0, Number(dt) || 0);
    const playerPresent = !!(presence && presence.playerPresent);
    const enemyCount = Math.max(0, Number(presence && presence.enemyCount) || 0);
    const bossPresent = !!(presence && presence.bossPresent);
    const enemiesPresent = enemyCount > 0 || bossPresent;

    let flippedTo = null;
    shrine.underAttack = enemiesPresent && (shrine.owner === 'player' || shrine.challenger === 'player');

    if (playerPresent && enemiesPresent) {
      shrine.state = 'contested';
      const activeMult = shrine.challenger === 'enemy' && bossPresent ? BOSS_CAPTURE_MULT : 1;
      shrine.remainingSec = Math.max(0, +(((1 - shrine.progress) * CAPTURE_TIME_SEC) / activeMult).toFixed(2));
      return { state: 'contested', flippedTo: null, remainingSec: shrine.remainingSec };
    }

    if (playerPresent && !enemiesPresent) {
      if (shrine.owner === 'player' && shrine.progress <= 0) {
        shrine.state = 'idle';
        shrine.challenger = null;
        shrine.remainingSec = 0;
        return { state: 'idle', flippedTo: null, remainingSec: 0 };
      }
      // If enemies had partial progress on our or neutral shrine, clear it swiftly (2x)
      if (shrine.challenger === 'enemy' && shrine.progress > 0) {
        shrine.state = 'capturing_player';
        shrine.progress = Math.max(0, shrine.progress - (2 / CAPTURE_TIME_SEC) * sdt);
        if (shrine.progress <= 0) {
          shrine.progress = 0;
          shrine.challenger = shrine.owner === 'player' ? null : 'player';
        }
        shrine.remainingSec = shrine.owner === 'player'
          ? 0
          : Math.max(0, +(((1 - (shrine.challenger === 'player' ? shrine.progress : 0)) * CAPTURE_TIME_SEC)).toFixed(2));
        return { state: shrine.owner === 'player' && shrine.progress <= 0 ? 'idle' : 'capturing_player', flippedTo: null, remainingSec: shrine.remainingSec };
      }
      shrine.challenger = 'player';
      shrine.state = 'capturing_player';
      shrine.progress = Math.min(1, shrine.progress + (sdt / CAPTURE_TIME_SEC));
      if (shrine.progress >= 1) {
        shrine.owner = 'player';
        shrine.challenger = null;
        shrine.progress = 0;
        shrine.state = 'idle';
        shrine.pulse = 1.0;
        shrine.lastChimeStep = 0;
        flippedTo = 'player';
        shrine.remainingSec = 0;
      } else {
        shrine.remainingSec = Math.max(0, +((1 - shrine.progress) * CAPTURE_TIME_SEC).toFixed(2));
      }
      return { state: shrine.state, flippedTo, remainingSec: shrine.remainingSec };
    }

    if (enemiesPresent && !playerPresent) {
      if (shrine.owner === 'enemy' && shrine.progress <= 0) {
        shrine.state = 'idle';
        shrine.challenger = null;
        shrine.remainingSec = 0;
        return { state: 'idle', flippedTo: null, remainingSec: 0 };
      }
      const mult = bossPresent ? BOSS_CAPTURE_MULT : 1.0;
      if (shrine.challenger === 'player' && shrine.progress > 0) {
        shrine.state = 'capturing_enemy';
        shrine.progress = Math.max(0, shrine.progress - ((2 * mult) / CAPTURE_TIME_SEC) * sdt);
        if (shrine.progress <= 0) {
          shrine.progress = 0;
          shrine.challenger = shrine.owner === 'enemy' ? null : 'enemy';
        }
        shrine.remainingSec = Math.max(0, +(((1 - (shrine.challenger === 'enemy' ? shrine.progress : 0)) * CAPTURE_TIME_SEC) / mult).toFixed(2));
        return { state: 'capturing_enemy', flippedTo: null, remainingSec: shrine.remainingSec };
      }
      shrine.challenger = 'enemy';
      shrine.state = 'capturing_enemy';
      shrine.progress = Math.min(1, shrine.progress + (sdt / CAPTURE_TIME_SEC) * mult);
      if (shrine.progress >= 1) {
        shrine.owner = 'enemy';
        shrine.challenger = null;
        shrine.progress = 0;
        shrine.state = 'idle';
        shrine.pulse = 1.0;
        shrine.lastChimeStep = 0;
        flippedTo = 'enemy';
        shrine.remainingSec = 0;
      } else {
        shrine.remainingSec = Math.max(0, +(((1 - shrine.progress) * CAPTURE_TIME_SEC) / mult).toFixed(2));
      }
      return { state: shrine.state, flippedTo, remainingSec: shrine.remainingSec };
    }

    // Idle: gently decay abandoned partial capture progress back toward 0
    shrine.state = 'idle';
    if (shrine.progress > 0) {
      shrine.progress = Math.max(0, shrine.progress - 0.035 * sdt);
      if (shrine.progress <= 0) {
        shrine.progress = 0;
        shrine.challenger = null;
        shrine.lastChimeStep = 0;
      }
    }
    shrine.remainingSec = shrine.owner === 'player'
      ? 0
      : Math.max(0, +((1 - (shrine.challenger === 'player' ? shrine.progress : 0)) * CAPTURE_TIME_SEC).toFixed(2));
    return { state: 'idle', flippedTo: null, remainingSec: shrine.remainingSec };
  }

  /**
   * Builds the Boss Commander raid roster from previously defeated bosses in SAVE.codex.purifiedByType.
   * Always includes Lord Grumble & Gloom Golem as fallback commanders if the player enters Realm 3 early,
   * and flags any boss already purified in earlier realms as a Returning Rival!
   */
  function buildBossCommanderRoster(purifiedByType) {
    const counts = purifiedByType && typeof purifiedByType === 'object' ? purifiedByType : {};
    const defeatedGrumble = (Number(counts.grumble) || 0) > 0;
    const defeatedGolem = (Number(counts.golem) || 0) > 0;
    const defeatedEmpress = (Number(counts.empress) || 0) > 0;

    const roster = [
      {
        type: 'grumble',
        name: 'Lord Grumble',
        title: defeatedGrumble ? 'Returning Rival' : 'Raider Chief',
        returningRival: defeatedGrumble,
        escortCount: 4,
        hpMult: 0.72,
      },
      {
        type: 'golem',
        name: 'Gloom Golem',
        title: defeatedGolem ? 'Returning Rival' : 'Siege Vanguard',
        returningRival: defeatedGolem,
        escortCount: 5,
        hpMult: 1.45,
      },
      {
        type: 'empress',
        name: 'Empress Shadow-Sigh',
        title: defeatedEmpress ? 'Returning Rival' : 'Eclipse Sovereign',
        returningRival: defeatedEmpress,
        escortCount: 5,
        hpMult: 0.68,
      },
    ];

    roster.sort((a, b) => Number(b.returningRival) - Number(a.returningRival));
    return roster;
  }

  /**
   * Selects the best target Shrine for an incoming Boss Commander Raid Squad:
   * 1. Strongly prioritizes Player-owned shrines (so Bosses actively recapture your territory!)
   * 2. Next prioritizes Neutral shrines (favoring high-value Center Spire C)
   * 3. Falls back to Enemy-owned shrines only if Shadow already holds all 5.
   */
  function selectRaidTarget(shrines, gate, rng) {
    if (!Array.isArray(shrines) || shrines.length === 0) return null;
    const rand = typeof rng === 'function' ? rng : Math.random;
    const gx = gate ? gate.x : 878;
    const gy = gate ? gate.y : 270;

    const playerOwned = shrines.filter(s => s.owner === 'player');
    const neutral = shrines.filter(s => s.owner === 'neutral');
    const pool = playerOwned.length > 0 ? playerOwned : (neutral.length > 0 ? neutral : shrines);

    let best = pool[0];
    let bestWeight = -Infinity;
    for (let i = 0; i < pool.length; i++) {
      const s = pool[i];
      const dist = Math.hypot(s.x - gx, s.y - gy);
      const centerBonus = s.id === 'C' ? 140 : 0;
      const weight = centerBonus + (s.pointsPerSec * 70) - dist * 0.35 + rand() * 85;
      if (weight > bestWeight) {
        bestWeight = weight;
        best = s;
      }
    }
    return best;
  }

  function tickDominationScores(shrines, dt) {
    const sdt = Math.max(0, Number(dt) || 0);
    let playerRate = 0, enemyRate = 0;
    let playerTowers = 0, enemyTowers = 0, neutralTowers = 0;
    for (let i = 0; i < shrines.length; i++) {
      const s = shrines[i];
      if (s.owner === 'player') {
        playerTowers++;
        playerRate += s.pointsPerSec;
      } else if (s.owner === 'enemy') {
        enemyTowers++;
        enemyRate += s.pointsPerSec;
      } else {
        neutralTowers++;
      }
    }
    return {
      playerDelta: playerRate * sdt,
      enemyDelta: enemyRate * sdt,
      playerRate,
      enemyRate,
      playerTowers,
      enemyTowers,
      neutralTowers,
    };
  }

  function evaluateDominationResult(playerScore, enemyScore, playerTowers) {
    const p = Math.round(Number(playerScore) || 0);
    const e = Math.round(Number(enemyScore) || 0);
    const t = Math.max(0, Math.floor(Number(playerTowers) || 0));
    const victory = p > e || (p === e && t >= 3);
    if (!victory) return { victory: false, stars: 0, margin: p - e };
    const margin = p - e;
    let stars = 1;
    if (margin >= 220 || t >= 4) stars = 3;
    else if (margin >= 100 || t >= 3) stars = 2;
    return { victory: true, stars, margin };
  }

  function formatMatchClock(seconds) {
    const s = Math.max(0, Math.ceil(Number(seconds) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem < 10 ? '0' : ''}${rem}`;
  }

  return {
    LANDSCAPE_W,
    LANDSCAPE_H,
    MATCH_DURATION_SEC,
    CAPTURE_TIME_SEC,
    CAPTURE_RADIUS,
    BOSS_CAPTURE_MULT,
    BOSS_RAID_BONUS_PTS,
    HERO_KO_PENALTY_PTS,
    HERO_RESPAWN_SEC,
    PLAYER_SPAWN,
    RAID_GATES,
    SHRINE_DEFS,
    createShrines,
    stepShrineCapture,
    buildBossCommanderRoster,
    selectRaidTarget,
    tickDominationScores,
    evaluateDominationResult,
    formatMatchClock,
  };
});
