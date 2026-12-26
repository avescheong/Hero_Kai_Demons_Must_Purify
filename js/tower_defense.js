/* Demons Must Purify — Realm 2: Moonlight Grove Lantern Tower Defense Module (Pure Logic, UMD) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.DMP_TD = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // Logical canvas coordinates (540 x 960 portrait arena, Statue at 270, 810)
  // Sweeping S-curve moonlit road from upper-left bamboo gate down to the Sanctuary Statue
  const MOONLIGHT_PATH = [
    { x: 112, y: 128 },
    { x: 122, y: 242 },
    { x: 422, y: 278 },
    { x: 422, y: 428 },
    { x: 118, y: 468 },
    { x: 118, y: 612 },
    { x: 396, y: 652 },
    { x: 270, y: 734 },
    { x: 270, y: 798 },
  ];

  // 6 Tactical Stone Lantern Pedestals placed cleanly along the bends of MOONLIGHT_PATH
  const MOONLIGHT_PADS = [
    { id: 0, x: 266, y: 206, label: 'North Gate Pad' },
    { id: 1, x: 274, y: 356, label: 'Upper Bend Pad' },
    { id: 2, x: 472, y: 356, label: 'East Grove Pad' },
    { id: 3, x: 274, y: 544, label: 'Center Crossing Pad' },
    { id: 4, x: 74,  y: 548, label: 'West Lantern Pad' },
    { id: 5, x: 222, y: 692, label: 'Sanctuary Guard Pad' },
  ];

  const TOWER_DEFS = {
    bell: {
      id: 'bell',
      name: 'Sunbeam Bell',
      shortName: 'Bell',
      role: 'Rapid Snipe',
      cost: 60,
      upgradeCosts: [75, 125],
      range: 172,
      fireCd: 0.62,
      power: 34,
      color: '#FBBF24',
      accent: '#FEF08A',
      desc: 'Fast golden chime bolts with long range. Great vs Glow-Moths.',
    },
    vortex: {
      id: 'vortex',
      name: 'Moon Vortex',
      shortName: 'Vortex',
      role: 'Pull & Slow',
      cost: 70,
      upgradeCosts: [85, 140],
      range: 138,
      fireCd: 1.85,
      power: 24,
      pullR: 122,
      slowFactor: 0.56,
      color: '#38BDF8',
      accent: '#BAE6FD',
      desc: 'Pulses silver vacuum rings that pull and slow packs into kill zones.',
    },
    mortar: {
      id: 'mortar',
      name: 'Lotus Mortar',
      shortName: 'Mortar',
      role: 'Swarm AoE',
      cost: 85,
      upgradeCosts: [95, 155],
      range: 192,
      fireCd: 1.55,
      power: 56,
      splashR: 84,
      color: '#F472B6',
      accent: '#FBCFE8',
      desc: 'Lobs exploding lotus shells that obliterate clustered Swarm Packs.',
    },
    prism: {
      id: 'prism',
      name: 'Aurora Prism',
      shortName: 'Prism',
      role: 'Chain Beam',
      cost: 105,
      upgradeCosts: [115, 180],
      range: 164,
      fireCd: 0.92,
      power: 44,
      chainCount: 3,
      color: '#A855F7',
      accent: '#E9D5FF',
      desc: 'Arcing starlight beams chain across 3+ demons and crack Boss shields.',
    },
  };

  const TOWER_ORDER = ['bell', 'vortex', 'mortar', 'prism'];
  const START_DEW = 135;
  const MAX_TOWER_LEVEL = 3;
  const INSPIRE_RADIUS = 118;
  const INSPIRE_HASTE = 1.32;

  function getTowerStats(type, level) {
    const def = TOWER_DEFS[type] || TOWER_DEFS.bell;
    const lv = Math.max(1, Math.min(MAX_TOWER_LEVEL, Number(level) || 1));
    const powerMult = lv === 1 ? 1.0 : lv === 2 ? 1.52 : 2.25;
    const cdMult = lv === 1 ? 1.0 : lv === 2 ? 0.88 : 0.76;
    const rangeAdd = (lv - 1) * 18;
    let totalSpent = def.cost;
    for (let i = 0; i < lv - 1; i++) totalSpent += def.upgradeCosts[i] || 0;
    const nextUpgradeCost = lv < MAX_TOWER_LEVEL ? def.upgradeCosts[lv - 1] : null;
    return {
      id: def.id,
      name: def.name,
      shortName: def.shortName,
      role: def.role,
      level: lv,
      maxLevel: MAX_TOWER_LEVEL,
      range: Math.round(def.range + rangeAdd),
      power: Math.round(def.power * powerMult),
      fireCd: Number((def.fireCd * cdMult).toFixed(3)),
      splashR: def.splashR ? Math.round(def.splashR + (lv - 1) * 14) : 0,
      pullR: def.pullR ? Math.round(def.pullR + (lv - 1) * 16) : 0,
      slowFactor: def.slowFactor ? Math.max(0.42, Number((def.slowFactor - (lv - 1) * 0.06).toFixed(2))) : 1,
      chainCount: def.chainCount ? def.chainCount + (lv - 1) : 1,
      upgradeCost: nextUpgradeCost,
      sellRefund: Math.round(totalSpent * 0.7),
      totalSpent,
      color: def.color,
      accent: def.accent,
    };
  }

  function canAffordTower(dew, type) {
    const def = TOWER_DEFS[type];
    return !!(def && Number(dew) >= def.cost);
  }

  function canUpgradeTower(dew, tower) {
    if (!tower) return false;
    const st = getTowerStats(tower.type, tower.level);
    return st.upgradeCost != null && Number(dew) >= st.upgradeCost;
  }

  function computePathProgress(entity, path) {
    const pts = path || MOONLIGHT_PATH;
    const wp = Math.max(0, Math.min(pts.length - 1, entity.wpIdx || 0));
    const target = pts[wp];
    const prev = pts[Math.max(0, wp - 1)];
    const segLen = Math.max(1, Math.hypot(target.x - prev.x, target.y - prev.y));
    const rem = Math.hypot(target.x - entity.x, target.y - entity.y);
    return wp + Math.max(0, Math.min(1, 1 - rem / segLen));
  }

  function advanceAlongPath(entity, path, stepDist) {
    const pts = path || MOONLIGHT_PATH;
    let x = entity.x;
    let y = entity.y;
    let wpIdx = Math.max(1, Math.min(pts.length - 1, entity.wpIdx || 1));
    let left = Math.max(0, Number(stepDist) || 0);
    let lastDx = 0;
    let lastDy = 1;
    let reachedEnd = false;

    while (left > 0.001 && wpIdx < pts.length) {
      const target = pts[wpIdx];
      const dx = target.x - x;
      const dy = target.y - y;
      const dist = Math.hypot(dx, dy);
      if (dist <= left + 4) {
        x = target.x;
        y = target.y;
        left = Math.max(0, left - dist);
        if (dist > 0.001) { lastDx = dx / dist; lastDy = dy / dist; }
        wpIdx += 1;
        if (wpIdx >= pts.length) {
          wpIdx = pts.length - 1;
          reachedEnd = true;
          break;
        }
      } else {
        x += (dx / dist) * left;
        y += (dy / dist) * left;
        lastDx = dx / dist;
        lastDy = dy / dist;
        left = 0;
      }
    }

    return {
      x,
      y,
      wpIdx,
      dx: lastDx,
      dy: lastDy,
      reachedEnd,
      progress: computePathProgress({ x, y, wpIdx }, pts),
    };
  }

  function selectTowerTarget(tower, demons, path) {
    if (!tower || !Array.isArray(demons) || demons.length === 0) return null;
    const stats = getTowerStats(tower.type, tower.level);
    let best = null;
    let bestProgress = -1;
    for (let i = 0; i < demons.length; i++) {
      const d = demons[i];
      if (!d || d.hp <= 0) continue;
      if (d.y < 88) continue;
      const dist = Math.hypot(d.x - tower.x, d.y - tower.y);
      if (dist <= stats.range) {
        const prog = typeof d.pathProgress === 'number'
          ? d.pathProgress
          : computePathProgress(d, path || MOONLIGHT_PATH);
        if (prog > bestProgress) {
          bestProgress = prog;
          best = d;
        }
      }
    }
    return best;
  }

  function computeDewReward(demon) {
    if (!demon) return 8;
    if (demon.isBoss) return 75;
    if (demon.isElite) return 32;
    if (demon.isSwarm) return 7;
    return 12;
  }

  return {
    MOONLIGHT_PATH,
    MOONLIGHT_PADS,
    TOWER_DEFS,
    TOWER_ORDER,
    START_DEW,
    MAX_TOWER_LEVEL,
    INSPIRE_RADIUS,
    INSPIRE_HASTE,
    getTowerStats,
    canAffordTower,
    canUpgradeTower,
    computePathProgress,
    advanceAlongPath,
    selectTowerTarget,
    computeDewReward,
  };
});
