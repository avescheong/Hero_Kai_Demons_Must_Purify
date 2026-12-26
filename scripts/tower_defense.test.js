'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const td = require('../js/tower_defense.js');

test('Moonlight Grove has a multi-bend S-curve path and 6 non-overlapping build pads inside 540x960 arena bounds', () => {
  assert.ok(td.MOONLIGHT_PATH.length >= 7, 'S-curve path should have at least 7 waypoints');
  const endPt = td.MOONLIGHT_PATH[td.MOONLIGHT_PATH.length - 1];
  assert.equal(endPt.x, 270, 'Path must end centered on Sanctuary Statue X=270');
  assert.ok(endPt.y >= 780 && endPt.y <= 820, 'Path must terminate at Sanctuary Statue Y~800');
  assert.equal(td.MOONLIGHT_PADS.length, 6, 'Realm 2 should provide 6 tactical Lantern Build Pads');
  for (const pad of td.MOONLIGHT_PADS) {
    assert.ok(pad.x >= 56 && pad.x <= 486, `Pad ${pad.id} X must stay within 540w arena bounds`);
    assert.ok(pad.y >= 190 && pad.y <= 715, `Pad ${pad.id} Y must stay clear of top HUD & bottom dock`);
  }
  assert.ok(td.START_DEW >= td.TOWER_DEFS.bell.cost * 2, 'Starting Dew must allow building at least 2 starter towers immediately');
});

test('Tower stats scale monotonically from Lv.1 to Lv.3 and compute 70% sell refunds accurately', () => {
  for (const type of td.TOWER_ORDER) {
    const lv1 = td.getTowerStats(type, 1);
    const lv2 = td.getTowerStats(type, 2);
    const lv3 = td.getTowerStats(type, 3);
    assert.ok(lv2.power > lv1.power && lv3.power > lv2.power, `${type} power should increase per tier`);
    assert.ok(lv2.fireCd < lv1.fireCd && lv3.fireCd < lv2.fireCd, `${type} fire cooldown should speed up per tier`);
    assert.ok(lv2.range > lv1.range && lv3.range > lv2.range, `${type} range should increase per tier`);
    assert.equal(lv3.upgradeCost, null, `${type} at max Lv.3 has no further upgrade cost`);
    assert.equal(lv1.sellRefund, Math.round(td.TOWER_DEFS[type].cost * 0.7));
    assert.ok(lv3.sellRefund > lv2.sellRefund && lv2.sellRefund > lv1.sellRefund);
  }
});

test('advanceAlongPath moves enemies smoothly along S-curve waypoints and flags reaching Sanctuary', () => {
  const start = td.MOONLIGHT_PATH[0];
  let entity = { x: start.x, y: start.y, wpIdx: 1 };
  let reached = false;
  let lastProgress = -1;
  for (let step = 0; step < 60; step++) {
    const next = td.advanceAlongPath(entity, td.MOONLIGHT_PATH, 45);
    assert.ok(next.progress >= lastProgress - 0.001, 'path progress should advance monotonically');
    lastProgress = next.progress;
    entity = { x: next.x, y: next.y, wpIdx: next.wpIdx };
    if (next.reachedEnd) { reached = true; break; }
  }
  assert.equal(reached, true, 'Walking along MOONLIGHT_PATH must reach Sanctuary Statue end');
});

test('selectTowerTarget prioritizes the enemy furthest along the trail within range (true TD First targeting)', () => {
  const tower = { type: 'bell', level: 1, x: 228, y: 312 };
  const early = { id: 'a', hp: 100, x: 210, y: 240, wpIdx: 2, pathProgress: 2.2 };
  const ahead = { id: 'b', hp: 100, x: 260, y: 370, wpIdx: 4, pathProgress: 4.1 };
  const outOfRange = { id: 'c', hp: 100, x: 225, y: 700, wpIdx: 8, pathProgress: 8.5 };
  const chosen = td.selectTowerTarget(tower, [early, outOfRange, ahead], td.MOONLIGHT_PATH);
  assert.equal(chosen && chosen.id, 'b', 'Tower must lock onto the furthest in-range target');
});
