const test = require('node:test');
const assert = require('node:assert/strict');
const pacing = require('../js/pacing.js');

const SAMPLE_SOLO_EVOS = [
  { id: 'vitality', rarity: 'common', name: '❤️ Vitality Bloom', tags: ['HP', 'MP'] },
  { id: 'mpSiphon', rarity: 'rare', name: '💧 MP Siphon', tags: ['MP', 'TEMPO'] },
  { id: 'dashTrail', rarity: 'rare', name: '💨 Solar Dash Trail', tags: ['DASH', 'AOE'] },
  { id: 'elecSparks', rarity: 'common', name: '⚡ Electrical Sparks', tags: ['ARC', 'AUTO'] },
  { id: 'natureBind', rarity: 'common', name: '🌿 Nature Binding', tags: ['ROOT', 'AUTO'] },
  { id: 'fireWall', rarity: 'rare', name: '🔥 Fire Wall', tags: ['BURN', 'AUTO'] },
  { id: 'runeCast', rarity: 'rare', name: '🔮 Rune Casting', tags: ['SIGIL', 'AUTO'] },
  { id: 'frostNova', rarity: 'epic', name: '❄️ Frost Nova Ring', tags: ['FROST', 'AUTO'] },
  { id: 'starfallRain', rarity: 'epic', name: '☄️ Starfall Rain', tags: ['METEOR', 'AUTO'] },
];

const SAMPLE_LEGENDS = [
  { id: 'stormSigil', rarity: 'legendary', req: ['elecSparks', 'runeCast'], name: '🌩️ Storm Sigil' },
  { id: 'heroLeg_kai', rarity: 'legendary', heroId: 'kai', req: [], name: '💻 Sovereign Code Matrix' },
];

const SAMPLE_HERO_UPGRADES = [
  { name: 'Dharma Surge', rarity: 'common', tags: ['Enhance'], desc: '+20% Purify Power' },
  { name: 'Azure Compass', rarity: 'rare', tags: ['Spell', 'Ground'], desc: '+1 Multi-Shot' },
];

const SAMPLE_GUARDIAN = { def: { id: 'kai', name: 'Hero Kai', upgrades: SAMPLE_HERO_UPGRADES } };

test('XP curve paces drafts deliberately instead of flooding Wave 1', () => {
  const lv1 = pacing.xpNeededForLevel(1);
  const lv2 = pacing.xpNeededForLevel(2);
  const lv3 = pacing.xpNeededForLevel(3);
  const lv4 = pacing.xpNeededForLevel(4);

  // Wave 1 drops ~64 XP total (8 mobs * 8 XP) — Lv.1->2 should require >75 XP so players enjoy Hero kit first
  assert.ok(lv1 >= 80 && lv1 <= 115, `Expected deliberate Lv.1 XP target (80-115), got ${lv1}`);
  assert.ok(lv2 > lv1 + 35, `Expected smooth increase Lv.2 (${lv2}) > Lv.1 (${lv1})`);
  assert.ok(lv3 > lv2 + 45, `Expected smooth increase Lv.3 (${lv3}) > Lv.2 (${lv2})`);
  assert.ok(lv4 > lv3 + 55, `Expected smooth increase Lv.4 (${lv4}) > Lv.3 (${lv3})`);
});

test('Adaptive Director scales gradually across skills, elapsed time, and waves with zero cliffs', () => {
  const w1Base = pacing.computeAdaptiveDirector({ wave: 1, elapsedSec: 0, pickedSkills: [], pets: [] });
  const w2Base = pacing.computeAdaptiveDirector({ wave: 2, elapsedSec: 45, pickedSkills: [], pets: [] });
  const w3Base = pacing.computeAdaptiveDirector({ wave: 3, elapsedSec: 95, pickedSkills: [], pets: [] });

  // No abrupt jump between W2 -> W3
  assert.ok(w2Base.hpMult > w1Base.hpMult, 'W2 HP should smoothly exceed W1');
  assert.ok(w3Base.hpMult / w2Base.hpMult < 1.38, `W2->W3 jump should be smooth, got ratio ${(w3Base.hpMult / w2Base.hpMult).toFixed(2)}`);

  // No sudden cliff at W9 -> W10
  const w9 = pacing.computeAdaptiveDirector({ wave: 9, elapsedSec: 360, pickedSkills: [{ rarity: 'rare', lv: 3 }], pets: [] });
  const w10 = pacing.computeAdaptiveDirector({ wave: 10, elapsedSec: 405, pickedSkills: [{ rarity: 'rare', lv: 3 }], pets: [] });
  assert.ok(w10.hpMult / w9.hpMult < 1.30, `W9->W10 jump should be smooth, got ratio ${(w10.hpMult / w9.hpMult).toFixed(2)}`);

  // Skill power increases mob HP & count
  const weakBuild = pacing.computeAdaptiveDirector({ wave: 4, elapsedSec: 120, pickedSkills: [], pets: [] });
  const strongBuild = pacing.computeAdaptiveDirector({
    wave: 4,
    elapsedSec: 120,
    pickedSkills: [{ rarity: 'rare', lv: 3 }, { rarity: 'epic', lv: 2 }],
    pets: [{ lv: 1 }],
  });
  assert.ok(strongBuild.hpMult > weakBuild.hpMult * 1.12, 'Stronger skills should smoothly raise mob durability');
  assert.ok(strongBuild.count > weakBuild.count, 'Stronger skills should add extra mobs');

  // Elapsed time gradually raises pressure & tightens spawn cadence
  const earlyTime = pacing.computeAdaptiveDirector({ wave: 5, elapsedSec: 60, pickedSkills: [{ rarity: 'rare', lv: 2 }] });
  const lateTime = pacing.computeAdaptiveDirector({ wave: 5, elapsedSec: 360, pickedSkills: [{ rarity: 'rare', lv: 2 }] });
  assert.ok(lateTime.hpMult > earlyTime.hpMult, 'Elapsed time should increase mob HP gradually');
  assert.ok(lateTime.spdMult > earlyTime.spdMult, 'Elapsed time should increase mob speed gradually');
  assert.ok(lateTime.spawnCd < earlyTime.spawnCd, 'Elapsed time should gradually tighten spawn interval');
});

test('Draft Curator honors the player 1st skill for Rank-Ups and caps early AUTO skill soup', () => {
  // Deterministic PRNG
  let seed = 42;
  const rng = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

  // Wave 2 with 1 owned AUTO skill (runeCast Lv.1) — should offer runeCast Rank-Up and ZERO brand-new AUTO skills (W1-2 cap = 1)
  const picks = pacing.curateDraftOptions({
    wave: 2,
    lvl: 2,
    guardian: SAMPLE_GUARDIAN,
    pickedSkills: [{ key: 'runeCast', rarity: 'rare', lv: 1, name: '🔮 Rune Casting' }],
    evos: { runeCast: 1 },
    soloEvos: SAMPLE_SOLO_EVOS,
    legendEvos: SAMPLE_LEGENDS,
    heroUpgrades: SAMPLE_HERO_UPGRADES,
    primarySkillKey: 'runeCast',
    rng,
  });

  assert.equal(picks.length, 3, 'Should always return 3 draft cards');
  assert.equal(picks[0].upgrade.id, 'runeCast', '1st skill (runeCast) should be offered first for Mastery Rank-Up');
  assert.equal(picks[0].draftRole, 'signature');

  const autoIds = new Set(['elecSparks', 'natureBind', 'fireWall', 'runeCast', 'frostNova', 'starfallRain']);
  const brandNewAutos = picks.filter(p => p.upgrade.id !== 'runeCast' && autoIds.has(p.upgrade.id));
  assert.equal(brandNewAutos.length, 0, 'Wave 2 should not flood player with a 2nd brand-new AUTO skill before mastering the 1st');

  // Wave 4 with both elecSparks + runeCast owned -> Storm Sigil Legendary is guaranteed!
  const legPicks = pacing.curateDraftOptions({
    wave: 4,
    lvl: 4,
    guardian: SAMPLE_GUARDIAN,
    pickedSkills: [
      { key: 'runeCast', rarity: 'rare', lv: 2, name: '🔮 Rune Casting' },
      { key: 'elecSparks', rarity: 'common', lv: 1, name: '⚡ Electrical Sparks' },
    ],
    evos: { runeCast: 2, elecSparks: 1 },
    soloEvos: SAMPLE_SOLO_EVOS,
    legendEvos: SAMPLE_LEGENDS,
    heroUpgrades: SAMPLE_HERO_UPGRADES,
    primarySkillKey: 'runeCast',
    rng,
  });
  assert.equal(legPicks[0].rarity, 'legendary', 'Unlocked Legendary should be guaranteed in slot 1');
});

test('Battlefield Twists fire on even non-boss waves, launch Spirit Egg on Wave 2, and never repeat back-to-back', () => {
  assert.equal(pacing.pickWaveTwist({ wave: 1, mode: 'story' }), null, 'Wave 1 stays calm with no twist');
  assert.equal(pacing.pickWaveTwist({ wave: 3, mode: 'story' }), null, 'Odd wave has no twist');
  assert.equal(pacing.pickWaveTwist({ wave: 10, mode: 'story' }), null, 'Major Boss wave 10 skips twist');

  const t2 = pacing.pickWaveTwist({ wave: 2, mode: 'story', lastTwistId: null });
  assert.ok(t2 && t2.id === 'spirit_egg', 'Wave 2 launches Fragile Spirit Egg protection event');
  assert.ok(pacing.TWIST_DEFS.some(t => t.id === 'resonance_bells'), 'Chime Relay Triangle twist is registered');

  for (let i = 0; i < 12; i++) {
    const t4 = pacing.pickWaveTwist({ wave: 4, mode: 'story', lastTwistId: t2.id });
    assert.ok(t4 && t4.id !== t2.id, 'Next twist must not repeat previous twist back-to-back');
  }
});

test('Fragile Spirit Egg warms 2x faster near Hero, honors crack grace window, and hatches or retreats cleanly', () => {
  const egg = { hp: 4, maxHp: 4, hatchProgress: 0, hatchNeed: 10, warmRadius: 100, invuln: 0, hitFlash: 0, wobbleAmp: 0, t: 0 };
  // Far from hero: passive warmth (0.85/s)
  assert.equal(pacing.stepSpiritEgg(egg, 1.0, 220, false), 'active');
  assert.equal(egg.warming, false);
  assert.ok(Math.abs(egg.hatchProgress - 0.85) < 0.01);

  // Near hero: 2.25/s warmth boost!
  assert.equal(pacing.stepSpiritEgg(egg, 1.0, 45, false), 'active');
  assert.equal(egg.warming, true);
  assert.ok(egg.hatchProgress > 3.0, 'Standing near Egg should speed up warmth significantly');

  // Demon bump cracks 1 heart and sets grace invulnerability so next instant frame cannot double-crack
  assert.equal(pacing.stepSpiritEgg(egg, 0.1, 45, true), 'active');
  assert.equal(egg.hp, 3);
  assert.equal(pacing.stepSpiritEgg(egg, 0.1, 45, true), 'active');
  assert.equal(egg.hp, 3, 'Grace window should prevent instant multi-cracks');

  // Continuing warmth finishes hatching
  assert.equal(pacing.stepSpiritEgg(egg, 4.0, 45, false), 'hatched');

  // Egg reaching 0 hearts retreats safely
  const cracked = { hp: 1, maxHp: 4, hatchProgress: 2, hatchNeed: 14, warmRadius: 100, invuln: 0, hitFlash: 0, wobbleAmp: 0, t: 0 };
  assert.equal(pacing.stepSpiritEgg(cracked, 0.1, 200, true), 'retreated');
});

test('Perf Governor adapts smoothly under heavy multi-skill frame times and recovers without flickering', () => {
  const gov = pacing.createPerfGovernor(2);
  assert.equal(gov.getTier(), 2);

  // Smooth 16ms frames stay at Tier 2 Ultra
  for (let i = 0; i < 30; i++) gov.sample(16.5);
  assert.equal(gov.getTier(), 2);

  // Outlier tab-switch spike (>120ms) is ignored
  gov.sample(450);
  assert.equal(gov.getTier(), 2);

  // Sustained 34ms heavy combat frames step down to Tier 1 Crisp, then Tier 0 Turbo
  for (let i = 0; i < 35; i++) gov.sample(34);
  assert.ok(gov.getTier() <= 1, `Expected step-down under 34ms load, got tier ${gov.getTier()}`);
  for (let i = 0; i < 35; i++) gov.sample(38);
  assert.equal(gov.getTier(), 0);
  assert.ok(gov.getPreset().dprCap < 1.2, 'Turbo tier should lower DPR cap to keep FPS smooth');

  // Sustained smooth 15ms frames recover upward smoothly
  for (let i = 0; i < 130; i++) gov.sample(15);
  assert.ok(gov.getTier() >= 1, 'Perf Governor should recover upward once frames are smooth again');
});

test('VFX coalescing merges overlapping Fire Walls & Nature Vines instead of stacking laggy duplicates', () => {
  const list = [];
  const r1 = pacing.coalesceElemFx(list, { kind: 'firewall', x: 250, y: 420, w: 160, pow: 40, t: 0, dur: 3.5 }, 12);
  assert.equal(r1.merged, false);
  assert.equal(list.length, 1);

  // Overlapping Fire Wall within 62px refreshes & empowers existing wall instead of doubling Bezier overdraw
  list[0].t = 1.8;
  const r2 = pacing.coalesceElemFx(list, { kind: 'firewall', x: 270, y: 432, w: 160, pow: 40, t: 0, dur: 3.5 }, 12);
  assert.equal(r2.merged, true);
  assert.equal(list.length, 1, 'Nearby Fire Wall should coalesce instead of stacking');
  assert.ok(list[0].pow > 40, 'Coalesced Fire Wall should empower damage');
  assert.ok(list[0].t < 0.5, 'Coalesced Fire Wall should refresh duration');

  // Distant Fire Wall spawns separately
  const r3 = pacing.coalesceElemFx(list, { kind: 'firewall', x: 250, y: 260, w: 160, pow: 40, t: 0, dur: 3.5 }, 12);
  assert.equal(r3.merged, false);
  assert.equal(list.length, 2);
});
