'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css', 'styles.css'), 'utf8');
const cssNoComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
const js = fs.readFileSync(path.join(root, 'js', 'game.js'), 'utf8');

test('HTML removes developer debug controls and loads Baloo 2 + Fredoka comic-brush typography', () => {
  assert.ok(!html.includes('desk-btn-skipwave'), 'dev skip-wave button must be removed from production HTML');
  assert.ok(!html.includes('test-wave-select'), 'dev quick wave jump select must be removed from production HTML');
  assert.ok(html.includes('Baloo+2') && html.includes('Fredoka'), 'Google Fonts Baloo 2 + Fredoka must be loaded');
  assert.ok(html.includes('data-state="title"'), 'body should expose data-state attribute');
  assert.ok(html.includes('data-start="true"'), 'primary start CTAs should expose data-start="true"');
});

test('HTML pre-populates solo-avatar-img and preserves Lead Guardian Studio & critical HUD IDs', () => {
  assert.match(html, /id="solo-avatar-img"[^>]*src="assets\/hero_kai_guardian\.webp"/, 'solo-avatar-img must have a valid initial WebP src');
  const requiredIds = [
    'screen-splash', 'btn-enter-sanctuary', 'screen-home', 'btn-start-battle',
    'stage-lead-strip', 'stage-lead-img', 'stage-lead-name', 'home-boss-img',
    'stage-card-title', 'stage-card-name',
    'mode-btn-story', 'mode-btn-bossrush', 'mode-btn-endless',
    'subtab-btn-roster', 'subtab-btn-jewels', 'hero-roster-view', 'hero-jewels-view',
    'studio-panel', 'studio-sanctuary-view', 'studio-battle-view', 'spotlight-roster-rail',
    'spotlight-hero-name', 'spotlight-hero-skills', 'spotlight-hero-img',
    'battle-top-hud', 'battle-bottom-dock', 'btn-pause', 'desk-btn-pause',
    'desk-hp', 'statue-hp-readout', 'modal-draft', 'draft-cards-row',
  ];
  for (const id of requiredIds) {
    assert.ok(html.includes(`id="${id}"`), `Missing critical DOM id: ${id}`);
  }
});

test('CSS uses Baloo 2 + Fredoka, eliminates backdrop-filter, and styles redesigned Wave 1+ Evolution cards', () => {
  assert.ok(!/backdrop-filter\s*:/i.test(cssNoComments), 'backdrop-filter rule must not sit above the live canvas');
  assert.ok(css.includes("'Baloo 2'") && css.includes("'Fredoka'"), 'CSS font variables must use Baloo 2 and Fredoka');
  assert.ok(css.includes('.draft-card-art .hc-lv'), 'draft card level badge must be explicitly styled to prevent clipping');
  assert.ok(css.includes('.evo-card-head') && css.includes('.evo-emblem-ring') && css.includes('.evo-hero-pip'), 'Wave 1+ Evolution card grimoire layout must be styled');
  assert.ok(css.includes('.fever-bar-wrap.ready'), 'Fever ready HUD bar highlight must be styled');
  assert.ok(css.includes('.price-btn'), 'high-contrast .price-btn must be defined for currency buttons');
  assert.ok(css.includes('font-variant-numeric: tabular-nums'), 'tabular-nums must be applied to numeric readouts');
});

test('JS locks Fever at 100% until used, renders redesigned Evolution cards, and wires core gameplay fixes', () => {
  // Fever 100%-lock invariant
  assert.ok(js.includes('else if (RUN.fever > 0 && RUN.fever < 100)'), 'Fever decay must NOT run once Fever reaches 100%');
  assert.ok(js.includes('function addFeverCharge'), 'addFeverCharge helper must exist');
  assert.ok(js.includes("FEVER READY! [F]"), 'HUD must display FEVER READY! [F] when locked at 100%');

  // Behavioral simulation of the exact Fever tick rule
  function stepFever(fever, feverTimer, sdt) {
    if (feverTimer > 0) {
      feverTimer = Math.max(0, feverTimer - sdt);
      fever = (feverTimer / 8.0) * 100;
    } else if (fever > 0 && fever < 100) {
      fever = Math.max(0, fever - sdt * 1.1);
    }
    return { fever, feverTimer };
  }
  const locked = stepFever(100, 0, 10.0);
  assert.equal(locked.fever, 100, 'At 100% Fever, 10s of waiting must keep Fever locked at 100%');
  const charging = stepFever(50, 0, 1.0);
  assert.ok(charging.fever < 50 && charging.fever > 48, 'Below 100%, Fever decays gently');
  const active = stepFever(100, 8.0, 2.0);
  assert.equal(active.fever, 75, 'While active, Fever drains proportionally over 8s');

  // Redesigned Wave 1+ Evolution card helpers & canvas font hygiene
  assert.ok(js.includes('function renderUpgradeEmblem'), 'Wave 1+ cards must render bespoke SVG upgrade emblems');
  assert.ok(js.includes('function cleanUpgradeTitle'), 'Wave 1+ card titles must strip raw emoji prefixes');
  assert.ok(!js.includes('Inter, sans-serif'), 'Canvas fonts must not fall back to Inter');

  // Core bug fixes preserved
  const startIdx = js.indexOf('function applyDraftPick');
  const endIdx = js.indexOf('function showSkillSpotlightBanner', startIdx);
  const applyDraftBlock = js.slice(startIdx, endIdx > startIdx ? endIdx : startIdx + 5000);
  assert.ok(applyDraftBlock.includes('syncControlLabels()'), 'applyDraftPick must call syncControlLabels() when unpausing');
  assert.ok(applyDraftBlock.includes("document.body.dataset.state = 'playing'"), 'applyDraftPick must set playing state');
});

test('JS uses PYTHONIA_PETS for Spirit Egg hatch and RUN.s1Cd for combo_star cooldown reset', () => {
  assert.ok(!js.includes('PET_DEFS'), 'undefined PET_DEFS must not appear anywhere in js/game.js');
  assert.ok(!js.includes('RUN.skillCds'), 'undefined RUN.skillCds must not appear anywhere in js/game.js');
  assert.ok(js.includes('Array.isArray(PYTHONIA_PETS)'), 'Spirit Egg hatch must read from PYTHONIA_PETS');
  assert.ok(js.includes('RUN.s1Cd = 0;'), 'combo_star pickup must reset primary skill cooldown via RUN.s1Cd');
});

test('Phase 1: Illustrated 5-Biome World Map, 12-Wave Story Arc, Chain-Purify & Vacuum Pull are wired', () => {
  const mapIds = ['world-map-stage', 'world-map-trail', 'world-map-nodes', 'world-map-stars-total', 'stage-biome-trait', 'stage-native-mobs', 'stage-lock-note'];
  for (const id of mapIds) {
    assert.ok(html.includes(`id="${id}"`), `Missing World Map DOM id: ${id}`);
  }
  assert.ok(html.includes('Wave 0 / 12') && html.includes('Story · 12W'), 'HTML must display 12-wave Story mode');
  assert.ok(js.includes('world_map_sanctuary') && js.includes('map_stage4_amber_shrine') && js.includes('map_stage5_frost_peak'), 'JS must register World Map and Stage 4/5 biome assets');
  assert.ok(js.includes('function renderWorldMap'), 'renderWorldMap helper must exist');
  assert.ok(js.includes('RUN.vortexes.push') && js.includes('computeChainPurifySpec'), 'Vacuum Vortex pulls and Chain-Purify domino explosions must be wired');
  assert.ok(js.includes('Auto Partner Slot (Unlocks Wave 5)'), 'Auto Partner unlock must be aligned to Wave 5');
  assert.ok(js.includes('cinder_boar') && js.includes('frost_wisp') && js.includes('bramble'), 'Biome-native monster archetypes must exist');
});

test('Realm 2: Moonlight Grove Lantern Tower Defense mode is wired end-to-end', () => {
  for (const id of ['hud-td-dew', 'td-build-bar', 'td-bar-title', 'td-bar-dew', 'td-bar-body', 'td-bar-close', 'stage-mode-badge']) {
    assert.ok(html.includes(`id="${id}"`), `Missing Tower Defense DOM id: ${id}`);
  }
  assert.ok(html.includes('js/tower_defense.js'), 'index.html must load js/tower_defense.js');
  assert.ok(js.includes("gameplayMode: 'tower_defense'") && js.includes('function buildTowerOnPad') && js.includes('window.DMP_TD.advanceAlongPath'), 'Realm 2 Tower Defense loop & builder must be wired in js/game.js');
});

test('Realm 3: Lotus Courtyard 16:9 Widescreen Tower Capture mode is wired end-to-end', () => {
  for (const id of ['cap-dom-bar', 'cap-score-player', 'cap-rate-player', 'cap-shrine-strip', 'cap-match-clock', 'cap-score-enemy', 'cap-rate-enemy', 'cap-raid-alert']) {
    assert.ok(html.includes(`id="${id}"`), `Missing Tower Capture DOM id: ${id}`);
  }
  assert.ok(html.includes('js/tower_capture.js'), 'index.html must load js/tower_capture.js');
  assert.ok(css.includes('body.landscape-battle') && css.includes('.cap-dom-bar') && css.includes('.cap-raid-alert'), 'CSS must style 16:9 widescreen landscape-battle and Domination HUD');
  assert.ok(js.includes("gameplayMode: 'tower_capture'") && js.includes('function setArenaOrientation') && js.includes('stepShrineCapture('), 'Realm 3 Tower Capture orientation & capture loop must be wired in js/game.js');
  assert.ok(js.includes('map_stage3_lotus_landscape'), 'Realm 3 widescreen Lotus Courtyard map must be registered in ASSETS_DATA');
});




