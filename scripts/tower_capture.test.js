const test = require('node:test');
const assert = require('node:assert/strict');
const cap = require('../js/tower_capture.js');

test('Realm 3 Lotus Courtyard defines 5 shrines inside 960x540 landscape bounds with 2x Center Spire', () => {
  assert.equal(cap.LANDSCAPE_W, 960);
  assert.equal(cap.LANDSCAPE_H, 540);
  assert.equal(cap.MATCH_DURATION_SEC, 300);
  assert.equal(cap.CAPTURE_TIME_SEC, 15);
  assert.equal(cap.SHRINE_DEFS.length, 5);

  const shrines = cap.createShrines();
  const center = shrines.find(s => s.id === 'C');
  assert.ok(center, 'Center Grand Shrine C must exist');
  assert.equal(center.pointsPerSec, 2, 'Center Shrine C yields 2 pts/sec');
  for (const s of shrines) {
    assert.ok(s.x > 100 && s.x < cap.LANDSCAPE_W - 100, `Shrine ${s.id} X in bounds`);
    assert.ok(s.y > 80 && s.y < cap.LANDSCAPE_H - 80, `Shrine ${s.id} Y in bounds`);
    assert.equal(s.owner, 'neutral');
    assert.equal(s.progress, 0);
  }
});

test('Shrine capture takes exactly 15s uncontested, pauses when Contested, and allows Boss recapture', () => {
  const [shrine] = cap.createShrines();

  // 7.5s uncontested neutral -> half captured (50%), still neutral
  let res = cap.stepShrineCapture(shrine, { playerPresent: true, enemyCount: 0, bossPresent: false }, 7.5);
  assert.equal(res.state, 'capturing_player');
  assert.equal(res.flippedTo, null);
  assert.equal(shrine.owner, 'neutral');
  assert.ok(Math.abs(shrine.progress - 0.5) < 0.01);
  assert.ok(Math.abs(res.remainingSec - 7.5) < 0.1);

  // Contested pauses capture progress completely
  const beforeContested = shrine.progress;
  res = cap.stepShrineCapture(shrine, { playerPresent: true, enemyCount: 2, bossPresent: false }, 4.0);
  assert.equal(res.state, 'contested');
  assert.equal(shrine.progress, beforeContested);

  // Remaining 7.5s finishes capture at exactly 15s total
  res = cap.stepShrineCapture(shrine, { playerPresent: true, enemyCount: 0, bossPresent: false }, 7.5);
  assert.equal(res.flippedTo, 'player');
  assert.equal(shrine.owner, 'player');
  assert.equal(shrine.progress, 0);

  // Boss Commander leads recapture (1.25x speed => 12.0s total)
  res = cap.stepShrineCapture(shrine, { playerPresent: false, enemyCount: 3, bossPresent: true }, 6.0);
  assert.equal(res.state, 'capturing_enemy');
  assert.equal(shrine.owner, 'player');
  assert.ok(Math.abs(shrine.progress - 0.5) < 0.01);
  res = cap.stepShrineCapture(shrine, { playerPresent: false, enemyCount: 3, bossPresent: true }, 6.0);
  assert.equal(res.flippedTo, 'enemy');
  assert.equal(shrine.owner, 'enemy');
  assert.equal(shrine.progress, 0);

  // Player recapturing Enemy shrine takes exactly 15.0s cleanly
  res = cap.stepShrineCapture(shrine, { playerPresent: true, enemyCount: 0, bossPresent: false }, 15.0);
  assert.equal(res.flippedTo, 'player');
  assert.equal(shrine.owner, 'player');
});

test('Boss Commander roster prioritizes previously defeated bosses and targets Player-owned shrines first', () => {
  const freshRoster = cap.buildBossCommanderRoster({});
  assert.ok(freshRoster.length >= 2, 'Fallback bosses available even before clearing Realms 1-2');
  assert.equal(freshRoster.some(b => b.returningRival), false);

  const vetRoster = cap.buildBossCommanderRoster({ empress: 2, grumble: 1 });
  assert.equal(vetRoster[0].returningRival, true, 'Previously defeated bosses sort to the front as Returning Rivals');
  assert.equal(vetRoster.filter(b => b.returningRival).length, 2);

  const shrines = cap.createShrines();
  shrines[1].owner = 'player'; // Shrine B owned by player
  const target = cap.selectRaidTarget(shrines, cap.RAID_GATES[0], () => 0.5);
  assert.equal(target.id, 'B', 'Boss Raiders prioritize recapturing Player-owned shrines over Neutral shrines');
});

test('Domination score ticking, clock formatting, and 5-minute result evaluation work accurately', () => {
  const shrines = cap.createShrines();
  shrines[0].owner = 'player'; // A = +1/s
  shrines[2].owner = 'player'; // C = +2/s (total +3/s)
  shrines[3].owner = 'enemy';  // D = +1/s

  const tick = cap.tickDominationScores(shrines, 10);
  assert.equal(tick.playerDelta, 30);
  assert.equal(tick.enemyDelta, 10);
  assert.equal(tick.playerTowers, 2);
  assert.equal(tick.enemyTowers, 1);
  assert.equal(tick.neutralTowers, 2);

  assert.equal(cap.formatMatchClock(300), '5:00');
  assert.equal(cap.formatMatchClock(65), '1:05');
  assert.equal(cap.formatMatchClock(0), '0:00');

  assert.deepEqual(cap.evaluateDominationResult(420, 180, 3), { victory: true, stars: 3, margin: 240 });
  assert.deepEqual(cap.evaluateDominationResult(310, 200, 2), { victory: true, stars: 2, margin: 110 });
  assert.deepEqual(cap.evaluateDominationResult(260, 220, 2), { victory: true, stars: 1, margin: 40 });
  assert.deepEqual(cap.evaluateDominationResult(190, 240, 1), { victory: false, stars: 0, margin: -50 });
});
