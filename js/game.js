(() => {
  'use strict';

  // ===== EMBEDDED 28-ASSET WEBP DICTIONARY (INJECTED AT BUILD) =====
  const ASSETS_DATA = {
  "splash_key_art_9x16": "assets/splash_key_art_9x16.webp",
  "logo_demons_must_purify": "assets/logo_demons_must_purify.webp",
  "map_stage1_meadow": "assets/map_stage1_meadow.webp",
  "map_stage2_moonlight_grove": "assets/map_stage2_moonlight_grove.webp",
  "map_stage3_lotus_courtyard": "assets/map_stage3_lotus_courtyard.webp",
  "map_stage3_lotus_landscape": "assets/map_stage3_lotus_landscape.jpg",
  "map_stage4_amber_shrine": "assets/map_stage4_amber_shrine.jpg",
  "map_stage5_frost_peak": "assets/map_stage5_frost_peak.jpg",
  "world_map_sanctuary": "assets/world_map_sanctuary.jpg",
  "sanctuary_statue_rear": "assets/sanctuary_statue_rear.webp",
  "boss_stone_pedestal": "assets/boss_stone_pedestal.webp",
  "fx_purify_bloom_sheet": "assets/fx_purify_bloom_sheet.webp",
  "ui_skill_atlas": "assets/ui_skill_atlas.webp",
  "aurelius_banner_knight": "assets/aurelius_banner_knight.webp",
  "great_wizard_guardian": "assets/great_wizard_guardian.webp",
  "hero_kai_guardian": "assets/hero_kai_guardian.webp",
  "noctis_moonlight_caster": "assets/noctis_moonlight_caster.webp",
  "hana_blossom_mystic": "assets/hana_blossom_mystic.webp",
  "kibo_blossom_ranger": "assets/kibo_blossom_ranger.webp",
  "sora_lotus_guardian": "assets/sora_lotus_guardian.webp",
  "momo_lotus_trickster": "assets/momo_lotus_trickster.webp",
  "grump_boar": "assets/grump_boar.webp",
  "blossom_piglet_spirit": "assets/blossom_piglet_spirit.webp",
  "sulk_imp": "assets/sulk_imp.webp",
  "joy_imp_spirit": "assets/joy_imp_spirit.webp",
  "moody_bat": "assets/moody_bat.webp",
  "flutter_bat_spirit": "assets/flutter_bat_spirit.webp",
  "gloom_golem": "assets/gloom_golem.webp",
  "moss_crystal_spirit": "assets/moss_crystal_spirit.webp",
  "lord_grumble": "assets/lord_grumble.webp",
  "king_chuckle_spirit": "assets/king_chuckle_spirit.webp",
  "empress_shadow_sigh": "assets/empress_shadow_sigh.webp",
  "empress_dawn_spirit": "assets/empress_dawn_spirit.webp",
  "aurelius_cast_2x2": "assets/aurelius_cast_2x2.webp",
  "aurelius_walk_2x2": "assets/aurelius_walk_2x2.webp",
  "great_wizard_cast_2x2": "assets/great_wizard_cast_2x2.webp",
  "great_wizard_walk_2x2": "assets/great_wizard_walk_2x2.webp",
  "hana_cast_2x2": "assets/hana_cast_2x2.webp",
  "hana_walk_2x2": "assets/hana_walk_2x2.webp",
  "hero_kai_cast_2x2": "assets/hero_kai_cast_2x2.webp",
  "hero_kai_walk_2x2": "assets/hero_kai_walk_2x2.webp",
  "kibo_cast_2x2": "assets/kibo_cast_2x2.webp",
  "kibo_walk_2x2": "assets/kibo_walk_2x2.webp",
  "momo_cast_2x2": "assets/momo_cast_2x2.webp",
  "momo_walk_2x2": "assets/momo_walk_2x2.webp",
  "noctis_cast_2x2": "assets/noctis_cast_2x2.webp",
  "noctis_walk_2x2": "assets/noctis_walk_2x2.webp",
  "sora_cast_2x2": "assets/sora_cast_2x2.webp",
  "sora_walk_2x2": "assets/sora_walk_2x2.webp",
  "empress_shadow_sigh_walk_2f": "assets/empress_shadow_sigh_walk_2f.webp",
  "gloom_golem_walk_2f": "assets/gloom_golem_walk_2f.webp",
  "grump_boar_walk_2f": "assets/grump_boar_walk_2f.webp",
  "lord_grumble_walk_2f": "assets/lord_grumble_walk_2f.webp",
  "moody_bat_walk_2f": "assets/moody_bat_walk_2f.webp",
  "sulk_imp_walk_2f": "assets/sulk_imp_walk_2f.webp",
  "pet_string": "assets/pet_string.webp",
  "pet_mantis": "assets/pet_mantis.webp",
  "pet_ember": "assets/pet_ember.webp",
  "pet_droplet": "assets/pet_droplet.webp",
  "pet_truthgem": "assets/pet_truthgem.webp"
};
    const IMGS = {};
  function preloadAssets() {
    for (const [k, uri] of Object.entries(ASSETS_DATA)) {
      const im = new Image();
      im.src = uri;
      IMGS[k] = im;
    }
  }
  preloadAssets();

  // ===== v5.0 PRE-BAKED WHITE SILHOUETTE HIT-FLASH & ADDITIVE GLOW CACHE (60FPS MOBILE-SAFE) =====
  const HIT_CACHE = new Map();
  const MAX_HIT_CACHE = 48;
  function getHitFlashCanvas(spriteKey, tint = '#FFFDF5') {
    const cacheKey = spriteKey + '|' + tint;
    if (HIT_CACHE.has(cacheKey)) {
      const hit = HIT_CACHE.get(cacheKey);
      HIT_CACHE.delete(cacheKey);
      HIT_CACHE.set(cacheKey, hit);
      return hit;
    }
    const im = IMGS[spriteKey];
    if (!im || !im.complete || !im.naturalWidth) return null;
    const c = document.createElement('canvas');
    c.width = im.naturalWidth;
    c.height = im.naturalHeight;
    const gctx = c.getContext('2d');
    gctx.drawImage(im, 0, 0);
    gctx.globalCompositeOperation = 'source-atop';
    gctx.fillStyle = tint;
    gctx.fillRect(0, 0, c.width, c.height);
    if (HIT_CACHE.size >= MAX_HIT_CACHE) {
      HIT_CACHE.delete(HIT_CACHE.keys().next().value);
    }
    HIT_CACHE.set(cacheKey, c);
    return c;
  }

  const GLOW_CACHE = {};
  function getGlowSprite(color = '#FDE047') {
    if (GLOW_CACHE[color]) return GLOW_CACHE[color];
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const gctx = c.getContext('2d');
    const grd = gctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    grd.addColorStop(0, '#FFFFFF');
    grd.addColorStop(0.32, color);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    gctx.fillStyle = grd;
    gctx.fillRect(0, 0, 128, 128);
    GLOW_CACHE[color] = c;
    return c;
  }

  const RING_GLOW_CACHE = {};
  function getRingGlowSprite(color = '#38BDF8') {
    if (RING_GLOW_CACHE[color]) return RING_GLOW_CACHE[color];
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const gctx = c.getContext('2d');
    const grd = gctx.createRadialGradient(64, 64, 22, 64, 64, 62);
    grd.addColorStop(0, 'rgba(224,242,254,0)');
    grd.addColorStop(0.68, color);
    grd.addColorStop(1, 'rgba(224,242,254,0)');
    gctx.fillStyle = grd;
    gctx.fillRect(0, 0, 128, 128);
    RING_GLOW_CACHE[color] = c;
    return c;
  }

  const STAGE_OVERLAY_CACHE = {};
  function getStageOverlayCanvas(stId) {
    if (STAGE_OVERLAY_CACHE[stId]) return STAGE_OVERLAY_CACHE[stId];
    if (stId < 2 || stId > 5) return null;
    const c = document.createElement('canvas');
    c.width = 540; c.height = 960;
    const gctx = c.getContext('2d');
    if (stId === 2) {
      gctx.fillStyle = 'rgba(15, 23, 66, 0.25)';
      gctx.fillRect(0, 0, 540, 960);
      const moonGrad = gctx.createRadialGradient(270, 190, 18, 270, 240, 310);
      moonGrad.addColorStop(0, 'rgba(186, 230, 253, 0.24)');
      moonGrad.addColorStop(1, 'rgba(15, 23, 66, 0)');
      gctx.fillStyle = moonGrad;
      gctx.fillRect(0, 0, 540, 960);
    } else if (stId === 3) {
      const sunGrad = gctx.createLinearGradient(0, 0, 0, 960);
      sunGrad.addColorStop(0, 'rgba(180, 68, 22, 0.20)');
      sunGrad.addColorStop(0.55, 'rgba(251, 191, 36, 0.10)');
      sunGrad.addColorStop(1, 'rgba(124, 45, 18, 0.18)');
      gctx.fillStyle = sunGrad;
      gctx.fillRect(0, 0, 540, 960);
      gctx.strokeStyle = 'rgba(253, 224, 71, 0.22)'; gctx.lineWidth = 2.5;
      gctx.beginPath(); gctx.ellipse(270, 515, 148, 86, 0, 0, Math.PI * 2); gctx.stroke();
      gctx.strokeStyle = 'rgba(251, 191, 36, 0.16)'; gctx.lineWidth = 1.5;
      gctx.beginPath(); gctx.ellipse(270, 515, 112, 65, 0, 0, Math.PI * 2); gctx.stroke();
    } else if (stId === 4) {
      const autGrad = gctx.createLinearGradient(0, 0, 0, 960);
      autGrad.addColorStop(0, 'rgba(194, 65, 12, 0.16)');
      autGrad.addColorStop(0.5, 'rgba(251, 146, 60, 0.08)');
      autGrad.addColorStop(1, 'rgba(124, 45, 18, 0.20)');
      gctx.fillStyle = autGrad;
      gctx.fillRect(0, 0, 540, 960);
    } else if (stId === 5) {
      const frGrad = gctx.createLinearGradient(0, 0, 0, 960);
      frGrad.addColorStop(0, 'rgba(14, 116, 144, 0.20)');
      frGrad.addColorStop(0.45, 'rgba(56, 189, 248, 0.08)');
      frGrad.addColorStop(1, 'rgba(15, 23, 42, 0.22)');
      gctx.fillStyle = frGrad;
      gctx.fillRect(0, 0, 540, 960);
    }
    STAGE_OVERLAY_CACHE[stId] = c;
    return c;
  }

  // Offscreen Pre-Baked Comic Pop Sprite Cache (20x faster than per-frame starburst + clip + strokeText!)
  const COMIC_POP_CACHE = new Map();
  const MAX_COMIC_POP_CACHE = 48;
  function getComicPopSprite(word, color, starburst) {
    const key = `${word}|${color}|${starburst ? 1 : 0}`;
    if (COMIC_POP_CACHE.has(key)) return COMIC_POP_CACHE.get(key);
    const w = 240, h = 116;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    g.translate(w / 2, h / 2);
    const drawBurst = (spikes, rx, ry) => {
      const pts = spikes * 2;
      g.beginPath();
      for (let i = 0; i < pts; i++) {
        const ang = (Math.PI * 2 * i) / pts;
        const base = i % 2 === 0 ? 1.0 : 0.48;
        const j = i % 2 === 0 ? (0.90 + ((i * 7) % 5) * 0.05) : 0.82;
        const px = Math.cos(ang) * rx * base * j, py = Math.sin(ang) * ry * base * j;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.closePath();
    };
    if (starburst) {
      const spikes = 12;
      g.save(); g.translate(-3.5, -2.5); drawBurst(spikes, 54, 35); g.fillStyle = '#00E5FF'; g.fill(); g.restore();
      g.save(); g.translate(4, 3.5); drawBurst(spikes, 54, 35); g.fillStyle = '#FF2A7A'; g.fill(); g.restore();
      g.save(); g.translate(4.5, 5); drawBurst(spikes, 54, 35); g.fillStyle = '#0D0E12'; g.fill(); g.restore();
      drawBurst(spikes, 52, 34);
      const bgG = g.createRadialGradient(0, 0, 5, 0, 0, 52);
      bgG.addColorStop(0, '#FFFFFF'); bgG.addColorStop(0.55, color); bgG.addColorStop(1, color === '#FDE047' ? '#FB923C' : color);
      g.fillStyle = bgG; g.fill();
      if (HT_DARK_PAT) { g.save(); g.clip(); g.fillStyle = HT_DARK_PAT; g.fillRect(-62, -42, 124, 84); g.restore(); }
      g.lineWidth = 3.5; g.strokeStyle = '#0D0E12'; g.stroke();
      drawBurst(spikes, 30, 18); g.fillStyle = 'rgba(255,255,255,0.92)'; g.fill();
    }
    g.font = '900 italic 24px Impact, "Arial Black", "Baloo 2", "Fredoka", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#0D0E12';
    for (let d = 4; d >= 1; d--) g.fillText(word, d * 0.9, d * 1.05);
    g.lineWidth = 5.5; g.lineJoin = 'round'; g.strokeStyle = '#0D0E12'; g.strokeText(word, 0, 0);
    const tg = g.createLinearGradient(0, -12, 0, 12);
    tg.addColorStop(0, '#FFFDF0'); tg.addColorStop(0.55, color === '#FDE047' ? '#FB923C' : color); tg.addColorStop(1, color);
    g.fillStyle = tg; g.fillText(word, 0, 0);
    g.lineWidth = 1.4; g.strokeStyle = 'rgba(255,255,255,0.85)'; g.strokeText(word, -0.7, -1.0);
    if (COMIC_POP_CACHE.size >= MAX_COMIC_POP_CACHE) {
      COMIC_POP_CACHE.delete(COMIC_POP_CACHE.keys().next().value);
    }
    COMIC_POP_CACHE.set(key, c);
    return c;
  }

  // Adaptive Multi-Skill Performance Governor (automatic & invisible — preserves sharp cel-shaded skill art)
  const PERF_GOV = (window.DMP_PACING && typeof window.DMP_PACING.createPerfGovernor === 'function')
    ? window.DMP_PACING.createPerfGovernor(2)
    : {
        getPreset: () => ({ tier: 2, label: 'ultra', dprCap: 1.75, particleScale: 1, maxElemFx: 22, maxParticles: 76, maxKrackle: 52, maxDroplets: 52, maxFloats: 24, flameTongues: 8, emberCount: 7, pollenCount: 5, frostSpikes: 10 }),
        getTier: () => 2,
        getEmaMs: () => 16.6,
        sample: () => ({ changed: false, tier: 2 }),
      };
  function getPerfPreset() {
    return PERF_GOV.getPreset();
  }
  function pushElemFx(fx) {
    if (!RUN || !fx) return { merged: false, fx };
    const cap = getPerfPreset().maxElemFx || 18;
    if (window.DMP_PACING && typeof window.DMP_PACING.coalesceElemFx === 'function') {
      return window.DMP_PACING.coalesceElemFx(RUN.elemFx, fx, cap);
    }
    if (RUN.elemFx.length >= cap) RUN.elemFx.shift();
    RUN.elemFx.push(fx);
    return { merged: false, fx };
  }

  // Cached prefers-reduced-motion media query (zero per-frame matchMedia polling)
  let REDUCE_MOTION = false;
  try {
    const mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq) {
      REDUCE_MOTION = !!mq.matches;
      const onMq = (e) => { REDUCE_MOTION = !!e.matches; };
      if (mq.addEventListener) mq.addEventListener('change', onMq);
    }
  } catch (e) {}

  // ===== v5.0 MASTERED WEB AUDIO ENGINE (COMPRESSOR + COMBO SCALE + NOISE FOLEY) & HAPTICS =====
  const AudioFX = (() => {
    let ctx = null, sfxBus = null, noiseBuf = null;
    let muted = false;
    function init() {
      try {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          ctx = new AC();
          sfxBus = ctx.createGain();
          sfxBus.gain.value = 0.85;
          const comp = ctx.createDynamicsCompressor();
          comp.threshold.value = -12;
          comp.knee.value = 18;
          comp.ratio.value = 10;
          comp.attack.value = 0.003;
          comp.release.value = 0.14;
          const master = ctx.createGain();
          master.gain.value = 0.92;
          sfxBus.connect(comp);
          comp.connect(master);
          master.connect(ctx.destination);
          // Pre-bake 0.25s white noise buffer for tactile Foley bursts
          const sr = ctx.sampleRate || 44100;
          noiseBuf = ctx.createBuffer(1, Math.floor(sr * 0.25), sr);
          const data = noiseBuf.getChannelData(0);
          for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
          // 1-sample silent unlock for iOS Safari
          const u = ctx.createBufferSource();
          u.buffer = ctx.createBuffer(1, 1, sr);
          u.connect(ctx.destination);
          u.start(0);
        }
        if (ctx && (ctx.state === 'suspended' || ctx.state === 'interrupted')) ctx.resume().catch(() => {});
      } catch (e) {}
    }
    let activeVoices = 0;
    const MAX_VOICES = 18;
    function tone(freq, dur = 0.14, type = 'sine', vol = 0.08, delay = 0) {
      if (muted || !ctx || !sfxBus || ctx.state !== 'running' || activeVoices >= MAX_VOICES) return;
      try {
        activeVoices++;
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(40, freq), now);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(Math.max(0.002, vol), now + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
        osc.connect(g); g.connect(sfxBus);
        osc.onended = () => { activeVoices = Math.max(0, activeVoices - 1); try { osc.disconnect(); g.disconnect(); } catch (e) {} };
        osc.start(now); osc.stop(now + dur + 0.02);
      } catch (e) { activeVoices = Math.max(0, activeVoices - 1); }
    }
    function slideTone(fStart, fEnd, dur = 0.11, type = 'triangle', vol = 0.06, delay = 0) {
      if (muted || !ctx || !sfxBus || ctx.state !== 'running') return;
      try {
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(40, fStart), now);
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, fEnd), now + dur);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(Math.max(0.002, vol), now + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
        osc.connect(g); g.connect(sfxBus);
        osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch (e) {} };
        osc.start(now); osc.stop(now + dur + 0.02);
      } catch (e) {}
    }
    function noiseBurst(dur = 0.09, freq = 900, q = 1.6, vol = 0.09, delay = 0) {
      if (muted || !ctx || !sfxBus || !noiseBuf || ctx.state !== 'running') return;
      try {
        const now = ctx.currentTime + delay;
        const srcNode = ctx.createBufferSource();
        srcNode.buffer = noiseBuf;
        const flt = ctx.createBiquadFilter();
        flt.type = 'bandpass';
        flt.frequency.setValueAtTime(Math.max(80, freq), now);
        flt.Q.value = q;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(Math.max(0.002, vol), now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
        srcNode.connect(flt); flt.connect(g); g.connect(sfxBus);
        srcNode.onended = () => { try { srcNode.disconnect(); flt.disconnect(); g.disconnect(); } catch (e) {} };
        srcNode.start(now); srcNode.stop(now + dur + 0.02);
      } catch (e) {}
    }
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
    let lastXpSfx = 0, lastHitSfx = 0, lastPurifySfx = 0, lastVolleySfx = 0;
    return {
      init,
      toggleMute() { muted = !muted; return muted; },
      isMuted() { return muted; },
      click() { init(); slideTone(560, 740, 0.055, 'triangle', 0.06); },
      cast() { tone(scale[2], 0.075, 'sine', 0.036); },
      meleeSlam() {
        slideTone(195, 76, 0.11, 'triangle', 0.09);
        noiseBurst(0.07, 520, 1.2, 0.08);
      },
      volleyPop() {
        if (!ctx) return;
        const t = ctx.currentTime;
        if (t - lastVolleySfx < 0.04) return;
        lastVolleySfx = t;
        const f = 470 + Math.random() * 110;
        slideTone(f, f * 1.44, 0.055, 'sine', 0.042);
      },
      dashWhoosh() {
        noiseBurst(0.11, 1450, 1.8, 0.085);
        slideTone(340, 680, 0.08, 'sine', 0.045);
      },
      pillarDrop() {
        slideTone(920, 180, 0.22, 'triangle', 0.085);
        noiseBurst(0.14, 420, 1.0, 0.10, 0.03);
        tone(1046.5, 0.24, 'sine', 0.055, 0.05);
      },
      beamFan() {
        [659.25, 880, 1318.5].forEach((f, i) => slideTone(f * 0.9, f * 1.12, 0.16, 'sine', 0.048, i * 0.024));
      },
      shieldBreak() {
        noiseBurst(0.12, 2200, 2.4, 0.12);
        slideTone(880, 1567.98, 0.16, 'triangle', 0.085);
        tone(1567.98, 0.24, 'sine', 0.07, 0.05);
      },
      parryPing() {
        tone(1318.5, 0.14, 'sine', 0.09);
        slideTone(1046.5, 2093, 0.18, 'triangle', 0.075, 0.02);
        noiseBurst(0.06, 3200, 3.0, 0.06);
      },
      lanternBoom() {
        slideTone(165, 52, 0.22, 'triangle', 0.12);
        noiseBurst(0.18, 360, 0.9, 0.13);
        tone(659.25, 0.18, 'sine', 0.06, 0.04);
      },
      feverIgnite() {
        noiseBurst(0.18, 1200, 1.4, 0.11);
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.28, 'triangle', 0.08, i * 0.035));
      },
      petRevive() {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.20, 'sine', 0.075, i * 0.04));
        slideTone(783.99, 1567.98, 0.18, 'triangle', 0.055, 0.12);
      },
      waveClear() {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.22, 'sine', 0.07, i * 0.05));
      },
      xpPickup() {
        if (!ctx) return;
        const t = ctx.currentTime;
        if (t - lastXpSfx < 0.055) return;
        lastXpSfx = t;
        const idx = Math.min(scale.length - 1, 2 + Math.floor(((RUN && RUN.combo) || 0) / 4));
        const f = scale[idx] * (0.98 + Math.random() * 0.04);
        slideTone(f, f * 1.28, 0.065, 'sine', 0.042);
      },
      statueHit() {
        if (!ctx) return;
        const t = ctx.currentTime;
        if (t - lastHitSfx < 0.28) return;
        lastHitSfx = t;
        slideTone(160, 88, 0.11, 'triangle', 0.075);
        noiseBurst(0.08, 300, 1.1, 0.07);
      },
      purify(combo = 0) {
        if (!ctx) return;
        const t = ctx.currentTime;
        if (t - lastPurifySfx < 0.038) return;
        lastPurifySfx = t;
        const step = Math.min(scale.length - 1, combo % scale.length);
        const detune = 0.975 + Math.random() * 0.05;
        const f = scale[step] * detune;
        tone(f, 0.14, 'sine', 0.065, 0);
        slideTone(f * 1.25, f * 1.5, 0.16, 'triangle', 0.045, 0.035);
        if (combo > 0 && combo % 5 === 0) tone(f * 2, 0.2, 'sine', 0.05, 0.05);
      },
      pulse() {
        noiseBurst(0.11, 950, 1.3, 0.075);
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.22, 'sine', 0.07, i * 0.038));
      },
      levelUp() {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.25, 'triangle', 0.08, i * 0.055));
      },
      suspend() { if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {}); },
      bossClear() {
        noiseBurst(0.2, 600, 0.9, 0.11);
        [523.25, 659.25, 783.99, 880, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.32, 'triangle', 0.09, i * 0.065));
      }
    };
  })();

  function Haptic(pattern) {
    try {
      if (!AudioFX.isMuted() && !REDUCE_MOTION && navigator.vibrate) navigator.vibrate(pattern);
    } catch (e) {}
  }

  // ===== GAME DATA: 8 GUARDIANS (HERO KAI SCALE-LOCKED) =====
  const GUARDIAN_DEFS = [
    {
      id: 'aurelius', name: 'Aurelius', faction: 'Sunbeam', cls: 'Guardian',
      skill: 'Inspire Banner', iconIdx: 0, accent: '#FBBF24', sprite: 'aurelius_banner_knight',
      role: 'melee', power: 26, range: 118, cd: 1.05, moveSpd: 96,
      desc: 'Plants the Sunbeam Banner to purify nearby demons and inspire squad purify power (+15%).',
      upgrades: [
        { name: 'Radiant Rally', tags: ['Enhance'], desc: '+30% Aurelius Purify Power & wider banner aura.', apply: g => { g.powerMult *= 1.3; g.range += 18; } },
        { name: 'Golden Sweep', tags: ['Spell', 'Ground'], desc: 'Banner strikes hit 2 extra nearby demons in a golden arc.', apply: g => { g.splash += 2; } },
        { name: 'Banner Spirit', tags: ['Summon'], desc: 'Summons/upgrades roaming revivable Ember pet & heals +35 Statue HP every 3rd swing!', apply: g => { g.healWave = (g.healWave || 0) + 35; } },
      ]
    },
    {
      id: 'wizard', name: 'Great Wizard', faction: 'Sunbeam', cls: 'Caster',
      skill: 'Starlight Orb', iconIdx: 1, accent: '#FACC15', sprite: 'great_wizard_guardian',
      role: 'ranged', power: 34, range: 265, cd: 1.35, moveSpd: 72,
      desc: 'Launches piercing Starlight Orbs from Pythonia that illuminate rows of grumpy demons.',
      upgrades: [
        { name: 'Twin Starlight', tags: ['Spell'], desc: 'Fires +1 additional Starlight Orb per cast.', apply: g => { g.multi += 1; } },
        { name: 'Celestial Pierce', tags: ['Enhance'], desc: 'Orbs pierce +2 extra demons and deal +25% Purify.', apply: g => { g.pierce += 2; g.powerMult *= 1.25; } },
        { name: 'Arcane Halo', tags: ['Ground'], desc: 'Orbs leave a glowing starlight ring slowing demons by 25%.', apply: g => { g.slow = Math.max(g.slow, 0.25); } },
      ]
    },
    {
      id: 'kai', name: 'Hero Kai', faction: 'Moonlight', cls: 'Fighter',
      skill: 'Lotus Nova', iconIdx: 2, accent: '#3B82F6', sprite: 'hero_kai_guardian',
      role: 'melee', power: 32, range: 132, cd: 0.92, moveSpd: 112,
      desc: 'Unfurls the Kindness Scroll to unleash Dharma Lotus Nova bursts, rapidly purifying swarms.',
      upgrades: [
        { name: 'Dharma Surge', tags: ['Enhance'], desc: '+35% Purify Power & +20% cast tempo for Hero Kai.', apply: g => { g.powerMult *= 1.35; g.cdMult *= 0.84; } },
        { name: 'String Pup Echo', tags: ['Summon'], desc: 'Summons/upgrades roaming revivable String Pup pet & echoes Nova to +3 demons!', apply: g => { g.splash += 3; } },
        { name: 'Azure Compass', tags: ['Spell', 'Ground'], desc: 'Expanded Nova radius (+35px) & +15% Crit Joy chance.', apply: g => { g.range += 35; g.critBonus += 0.15; } },
      ]
    },
    {
      id: 'noctis', name: 'Noctis', faction: 'Moonlight', cls: 'Caster',
      skill: 'Echo Chime', iconIdx: 3, accent: '#A855F7', sprite: 'noctis_moonlight_caster',
      role: 'ranged', power: 24, range: 250, cd: 1.0, moveSpd: 82,
      desc: 'Rings floating moonlight bells that bounce soothing violet chimes between demons.',
      upgrades: [
        { name: 'Harmonic Bounce', tags: ['Spell'], desc: 'Chimes bounce to +2 more grumpy demons.', apply: g => { g.splash += 2; } },
        { name: 'Crescent Tempo', tags: ['Enhance'], desc: '+28% faster chime cadence & +20% Purify.', apply: g => { g.cdMult *= 0.78; g.powerMult *= 1.2; } },
        { name: 'Lullaby Bell', tags: ['Ground'], desc: 'Chimes calm demons, slowing them by 30% for 2s.', apply: g => { g.slow = Math.max(g.slow, 0.30); } },
      ]
    },
    {
      id: 'hana', name: 'Hana', faction: 'Blossom', cls: 'Mystic',
      skill: 'Petal Whirl', iconIdx: 4, accent: '#FF7EB6', sprite: 'hana_blossom_mystic',
      role: 'ranged', power: 22, range: 225, cd: 1.15, moveSpd: 80,
      desc: 'Conjures swirling sakura petals that calm, slow, and purify whole groups at once.',
      upgrades: [
        { name: 'Sakura Gale', tags: ['Spell', 'Ground'], desc: 'Petal Whirl hits +3 targets & deepens slow to 35%.', apply: g => { g.splash += 3; g.slow = Math.max(g.slow, 0.35); } },
        { name: 'Spring Bloom', tags: ['Enhance'], desc: '+30% Purify Power & restores +20 Statue HP per wave.', apply: g => { g.powerMult *= 1.3; g.healWave = (g.healWave || 0) + 20; } },
        { name: 'Blossom Sprite', tags: ['Summon'], desc: 'Summons/upgrades roaming revivable Mantis pet & fires +1 orbiting petal swirl!', apply: g => { g.multi += 1; } },
      ]
    },
    {
      id: 'kibo', name: 'Kibo', faction: 'Blossom', cls: 'Ranger',
      skill: 'Rainbow Arc', iconIdx: 5, accent: '#34D399', sprite: 'kibo_blossom_ranger',
      role: 'ranged', power: 21, range: 295, cd: 0.72, moveSpd: 94,
      desc: 'Fires rapid mint-emerald starlight arrows from long range to cheer up fast flyers.',
      upgrades: [
        { name: 'Split Star-Arrow', tags: ['Spell'], desc: 'Fires +1 extra light arrow in a fan volley.', apply: g => { g.multi += 1; } },
        { name: 'Swift Quiver', tags: ['Enhance'], desc: '+25% firing speed & +20% Crit Joy chance.', apply: g => { g.cdMult *= 0.80; g.critBonus += 0.20; } },
        { name: 'Prism Piercer', tags: ['Enhance', 'Spell'], desc: 'Arrows pierce +2 targets for +25% Purify.', apply: g => { g.pierce += 2; g.powerMult *= 1.25; } },
      ]
    },
    {
      id: 'sora', name: 'Sora', faction: 'Lotus', cls: 'Guardian',
      skill: 'Mercy Ripple', iconIdx: 6, accent: '#38BDF8', sprite: 'sora_lotus_guardian',
      role: 'melee', power: 28, range: 125, cd: 1.1, moveSpd: 92,
      desc: 'Raises the Lotus Crest Shield to emit soothing cyan shockwaves that push grumpiness back.',
      upgrades: [
        { name: 'Aegis Ripple', tags: ['Ground'], desc: 'Shockwave slows demons by 30% and pushes them gently back.', apply: g => { g.slow = Math.max(g.slow, 0.30); g.knockback += 16; } },
        { name: 'Pure Sanctuary', tags: ['Enhance'], desc: '+35% Mercy Ripple power & +2 splash targets.', apply: g => { g.powerMult *= 1.35; g.splash += 2; } },
        { name: 'Lotus Ward', tags: ['Summon'], desc: 'Summons/upgrades roaming revivable Droplet pet & restores +40 Statue HP every 3 ripples!', apply: g => { g.healWave = (g.healWave || 0) + 40; } },
      ]
    },
    {
      id: 'momo', name: 'Momo', faction: 'Lotus', cls: 'Trickster',
      skill: 'Heart Ribbon', iconIdx: 7, accent: '#FF5FA2', sprite: 'momo_lotus_trickster',
      role: 'ranged', power: 25, range: 235, cd: 0.88, moveSpd: 105,
      desc: 'Twirls luminous coral-pink heart ribbons that chain kindness across grumpy demons.',
      upgrades: [
        { name: 'Ribbon Chain', tags: ['Spell'], desc: 'Heart Ribbon chains to +2 extra targets.', apply: g => { g.splash += 2; } },
        { name: 'Joyful Flutter', tags: ['Enhance'], desc: '+30% tempo & +25% Crit Joy multiplier.', apply: g => { g.cdMult *= 0.77; g.critBonus += 0.18; } },
        { name: 'Heart Echo', tags: ['Summon'], desc: 'Summons/upgrades roaming revivable Truth Gem pet & launches +1 extra Heart Ribbon!', apply: g => { g.multi += 1; } },
      ]
    }
  ];

  // ===== 13 DEMON -> KINDNESS SPIRIT PAIRS (6 CLASSIC + 7 BIOME-NATIVE ARCHETYPES) =====
  const DEMON_DEFS = {
    boar:        { name: 'Grump Boar',          spiritName: 'Blossom Piglet', sprite: 'grump_boar',          spirit: 'blossom_piglet_spirit', hp: 118,  spd: 50, size: 46, xp: 8,   gold: 6,   boss: false, behavior: 'charger' },
    imp:         { name: 'Sulk Imp',            spiritName: 'Joy Imp',        sprite: 'sulk_imp',            spirit: 'joy_imp_spirit',        hp: 90,   spd: 64, size: 44, xp: 8,   gold: 6,   boss: false, behavior: 'chaser' },
    bat:         { name: 'Moody Bat',           spiritName: 'Flutter Bat',    sprite: 'moody_bat',           spirit: 'flutter_bat_spirit',    hp: 100,  spd: 68, size: 48, xp: 9,   gold: 7,   boss: false, behavior: 'ranged' },
    golem:       { name: 'Gloom Golem',         spiritName: 'Crystal Lotus',  sprite: 'gloom_golem',         spirit: 'moss_crystal_spirit',   hp: 340,  spd: 34, size: 64, xp: 20,  gold: 16,  boss: false, behavior: 'tank' },
    grumble:     { name: 'Lord Grumble',        spiritName: 'King Chuckle',   sprite: 'lord_grumble',        spirit: 'king_chuckle_spirit',   hp: 1480, spd: 28, size: 86, xp: 75,  gold: 80,  boss: true,  behavior: 'boss' },
    empress:     { name: 'Empress Shadow-Sigh', spiritName: 'Empress Dawn',   sprite: 'empress_shadow_sigh', spirit: 'empress_dawn_spirit',   hp: 2250, spd: 30, size: 88, xp: 110, gold: 120, boss: true,  behavior: 'boss' },
    // Biome-Native Procedural Comic-Ink Archetypes
    bramble:     { name: 'Bramble Puff',        spiritName: 'Meadow Puff',    sprite: null, proc: 'bramble',     spirit: 'joy_imp_spirit',        hp: 62,   spd: 72, size: 34, xp: 4,   gold: 4,   boss: false, behavior: 'swarm',    accent: '#84CC16' },
    moth:        { name: 'Glow-Moth',           spiritName: 'Moon Flutter',   sprite: null, proc: 'moth',        spirit: 'flutter_bat_spirit',    hp: 70,   spd: 76, size: 36, xp: 5,   gold: 5,   boss: false, behavior: 'flanker',  accent: '#38BDF8' },
    gremlin:     { name: 'Lantern Gremlin',     spiritName: 'Spark Sprite',   sprite: null, proc: 'gremlin',     spirit: 'joy_imp_spirit',        hp: 84,   spd: 82, size: 38, xp: 6,   gold: 8,   boss: false, behavior: 'sprinter', accent: '#FBBF24' },
    cinder_boar: { name: 'Cinder Boar',         spiritName: 'Ember Piglet',   sprite: null, proc: 'cinder_boar', spirit: 'blossom_piglet_spirit', hp: 148,  spd: 58, size: 48, xp: 11,  gold: 9,   boss: false, behavior: 'charger',  accent: '#F97316' },
    sproutling:  { name: 'Acorn Sproutling',    spiritName: 'Maple Seed',     sprite: null, proc: 'sproutling',  spirit: 'moss_crystal_spirit',   hp: 96,   spd: 62, size: 42, xp: 7,   gold: 7,   boss: false, behavior: 'splitter', accent: '#F59E0B' },
    mini_sprout: { name: 'Mini-Sprout',         spiritName: 'Dew Bud',        sprite: null, proc: 'mini_sprout', spirit: 'joy_imp_spirit',        hp: 36,   spd: 80, size: 28, xp: 3,   gold: 3,   boss: false, behavior: 'swarm',    accent: '#FDE047' },
    frost_wisp:  { name: 'Frost Wisp',          spiritName: 'Aurora Wisp',    sprite: null, proc: 'frost_wisp',  spirit: 'flutter_bat_spirit',    hp: 82,   spd: 74, size: 36, xp: 6,   gold: 6,   boss: false, behavior: 'orbiter',  accent: '#67E8F9' },
  };

  // ===== 5 BIOME REALMS ON THE ILLUSTRATED WORLD MAP (12 WAVES EACH) =====
  const STAGES = [
    {
      id: 1, name: 'Sunlit Meadow', shortName: 'Meadow',
      map: 'map_stage1_meadow', mapCoords: { x: 27, y: 79 },
      boss: 'grumble', scale: 1.0,
      gameplayMode: 'action_swarm',
      modeLabel: 'Mode · Action Swarm',
      swarmType: 'bramble',
      pool: ['boar', 'imp', 'bramble', 'golem'],
      midBoss: 'golem', finalBoss: 'grumble',
      biomeTraitId: 'morning_dew',
      biomeTrait: 'Morning Dew · +12% MP Regen',
      nativeLabel: 'Swarm: Bramble Puff · Grump Boar · Sulk Imp',
    },
    {
      id: 2, name: 'Moonlight Grove', shortName: 'Grove',
      map: 'map_stage2_moonlight_grove', mapCoords: { x: 74, y: 76 },
      boss: 'empress', scale: 1.24,
      gameplayMode: 'tower_defense',
      modeLabel: 'Mode · Lantern Tower Defense',
      swarmType: 'moth',
      pool: ['bat', 'imp', 'moth', 'golem'],
      midBoss: 'grumble', finalBoss: 'empress',
      biomeTraitId: 'lunar_breeze',
      biomeTrait: 'Winding Trail · 6 Lantern Pads · Hero Inspire +32%',
      nativeLabel: 'Swarm: Glow-Moth · Moody Bat · Sulk Imp',
    },
    {
      id: 3, name: 'Lotus Courtyard', shortName: 'Lotus',
      map: 'map_stage3_lotus_landscape', mapCoords: { x: 59, y: 53 },
      boss: 'empress', scale: 1.45,
      gameplayMode: 'tower_capture',
      modeLabel: 'Mode · Widescreen Tower Capture (5:00)',
      swarmType: 'gremlin',
      pool: ['gremlin', 'bat', 'golem', 'boar'],
      midBoss: 'grumble', finalBoss: 'empress',
      biomeTraitId: 'sacred_echo',
      biomeTrait: '16:9 Arena · 5 Shrines · 15s Capture · Boss Raids',
      nativeLabel: 'Boss Raiders: Lord Grumble · Gloom Golem · Empress',
    },
    {
      id: 4, name: 'Amber Autumn Shrine', shortName: 'Shrine',
      map: 'map_stage4_amber_shrine', mapCoords: { x: 29, y: 34 },
      boss: 'grumble', scale: 2.04,
      gameplayMode: 'action_swarm',
      modeLabel: 'Mode · Harvest Swarm Siege',
      swarmType: 'sproutling',
      pool: ['cinder_boar', 'sproutling', 'gremlin', 'golem'],
      midBoss: 'golem', finalBoss: 'grumble',
      biomeTraitId: 'harvest_gust',
      biomeTrait: 'Harvest Gust · +25% Swarm Density & +25% Gold',
      nativeLabel: 'Swarm: Acorn Splitter · Cinder Boar · Lantern Gremlin',
    },
    {
      id: 5, name: 'Starlight Frost Peak', shortName: 'Frost Peak',
      map: 'map_stage5_frost_peak', mapCoords: { x: 58, y: 17 },
      boss: 'empress', scale: 2.45,
      gameplayMode: 'action_swarm',
      modeLabel: 'Mode · Aurora Starfall Peak',
      swarmType: 'frost_wisp',
      pool: ['frost_wisp', 'golem', 'cinder_boar', 'moth'],
      midBoss: 'grumble', finalBoss: 'empress',
      biomeTraitId: 'aurora_surge',
      biomeTrait: 'Aurora Surge · +25% Golden Fever Charge',
      nativeLabel: 'Swarm: Frost Wisp · Glacier Golem · Cinder Boar',
    },
  ];

  // ===== PERSISTENT META STATE (try/catch localStorage) =====
  const SAVE_KEY = 'demons_must_purify_v2_save';
  function defaultSave() {
    const heroes = {};
    GUARDIAN_DEFS.forEach(h => { heroes[h.id] = { lv: (h.id === 'kai' || h.id === 'wizard' || h.id === 'aurelius') ? 1 : 0, shards: 4 }; });
    return {
      gold: 360, gems: 120, lotus: 25,
      selectedStage: 1,
      bestWave: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      stars: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      chests: {
        1: [false, false, false],
        2: [false, false, false],
        3: [false, false, false],
        4: [false, false, false],
        5: [false, false, false],
      },
      heroes,
      jewels: [
        { name: 'Sunbeam Quartz', stat: 'power', val: 8, color: '#FBBF24' },
        { name: 'Lotus Dew', stat: 'hp', val: 150, color: '#38BDF8' },
        null, null, null, null, null, null, null
      ],
      selectedMode: 'story',
      bestEndless: 0,
      bestBossRush: 0,
      statue: { hpRank: 1, powerRank: 0, tempoRank: 0, xpRank: 0, draftRank: 0, mpRank: 0, dashRank: 0 },
      runes: { Sunbeam: 0, Moonlight: 0, Blossom: 0, Lotus: 0 },
      gardenLastClaim: Date.now() - 1000 * 60 * 35,
      totalPurified: 0,
      codex: { discoveredEvos: {}, purifiedByType: {} },
      mastery: {},
      activeRun: null,
      leaderboard: [],
      dailyEnabled: false,
      preferredHero: 'kai',
    };
  }
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaultSave();
      const parsed = JSON.parse(raw);
      const base = defaultSave();
      const merged = Object.assign({}, base, parsed);
      ['statue', 'heroes', 'chests', 'bestWave', 'stars', 'runes', 'codex', 'mastery'].forEach(k => {
        if (parsed && parsed[k] && typeof parsed[k] === 'object') {
          merged[k] = Object.assign({}, base[k], parsed[k]);
        }
      });
      // Safe migration: ensure Realms 1-5 have keys & convert legacy >=12 wave clears into stars
      STAGES.forEach(s => {
        if (typeof merged.bestWave[s.id] !== 'number') merged.bestWave[s.id] = 0;
        if (typeof merged.stars[s.id] !== 'number') merged.stars[s.id] = 0;
        if (!Array.isArray(merged.chests[s.id])) merged.chests[s.id] = [false, false, false];
        if (merged.bestWave[s.id] >= 12 && merged.stars[s.id] === 0) merged.stars[s.id] = 1;
      });
      merged.selectedStage = Math.max(1, Math.min(STAGES.length, Number(merged.selectedStage) || 1));
      return merged;
    } catch { return defaultSave(); }
  }
  let SAVE = loadSave();
  function persistSave() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch {}
  }
  function ensureCodexState() {
    if (!SAVE.codex) SAVE.codex = { discoveredEvos: {}, purifiedByType: {} };
    if (!SAVE.codex.discoveredEvos) SAVE.codex.discoveredEvos = {};
    if (!SAVE.codex.purifiedByType) SAVE.codex.purifiedByType = {};
    if (!SAVE.mastery) SAVE.mastery = {};
  }
  function getHeroMastery(heroId) {
    ensureCodexState();
    const rec = SAVE.mastery[heroId] || { freed: 0 };
    const freed = rec.freed || 0;
    const tier = freed >= 500 ? 3 : freed >= 200 ? 2 : freed >= 50 ? 1 : 0;
    const labels = ['Initiate', 'Novice', 'Adept', 'Grandmaster'];
    const badges = ['', '🥉 I', '🥈 II', '🥇 III'];
    const nextReq = tier === 0 ? 50 : tier === 1 ? 200 : tier === 2 ? 500 : 500;
    return {
      freed, tier, label: labels[tier], badge: badges[tier], nextReq,
      powerBonus: tier >= 1 ? 1.05 : 1.0,
      mpBonus: tier >= 2 ? 15 : 0,
      rerollBonus: tier >= 2 ? 1 : 0,
      channelMult: tier >= 3 ? 0.90 : 1.0,
    };
  }

  // ===== v7.4 DAILY CHALLENGE MODIFIERS (DETERMINISTIC BY DATE • +35% GOLD & GEMS) =====
  const DAILY_MODIFIERS = [
    { id: 'hyper_tempo',    name: '⚡ Hyper Tempo',    desc: '+25% Attack Speed, mobs +12% faster, +35% Gold & Gems!' },
    { id: 'golden_surge',   name: '🌟 Golden Surge',   desc: '+1 Bonus Draft at Wave 1 & +25% Fever gain, Bosses +20% HP, +35% Rewards!' },
    { id: 'arcane_focus',   name: '🔮 Arcane Focus',   desc: 'Fast 0.35s S3/Focus channeling & +25 Max MP, Elites +1 Shield, +35% Rewards!' },
    { id: 'spirit_harmony', name: '🐾 Spirit Harmony', desc: 'Floating Spirit Pet lasts 14s, packs +20% size, +35% Rewards!' },
    { id: 'sanctuary_iron', name: '🛡️ Sanctuary Iron', desc: 'Statue HP 1.5x & +40 Hero HP, mobs +15% HP, +35% Rewards!' },
  ];
  function getTodayDailyModifier() {
    const dStr = new Date().toISOString().slice(0, 10);
    let h = 0;
    for (let i = 0; i < dStr.length; i++) h = (h * 31 + dStr.charCodeAt(i)) >>> 0;
    return Object.assign({ date: dStr }, DAILY_MODIFIERS[h % DAILY_MODIFIERS.length]);
  }
  function syncDailyAndResumeUI() {
    const mod = getTodayDailyModifier();
    const btn = document.getElementById('btn-daily-toggle');
    const lbl = document.getElementById('daily-toggle-label');
    if (btn && lbl) {
      btn.classList.toggle('daily-active', !!SAVE.dailyEnabled);
      btn.setAttribute('aria-pressed', SAVE.dailyEnabled ? 'true' : 'false');
      if (SAVE.dailyEnabled) {
        lbl.textContent = `Daily Active · ${mod.name.replace(/^[^\w]+/, '')}`;
      } else {
        lbl.textContent = `Daily Challenge · ${mod.name.replace(/^[^\w]+/, '')}: Off`;
      }
      btn.title = mod.desc;
    }
    const bar = document.getElementById('resume-run-bar');
    const rBtn = document.getElementById('btn-resume-run');
    if (bar && rBtn) {
      const snap = SAVE.activeRun;
      if (snap && snap.heroId && snap.wave >= 1) {
        const hDef = GUARDIAN_DEFS.find(h => h.id === snap.heroId);
        bar.style.display = 'flex';
        rBtn.textContent = `Resume · Realm ${snap.stageId} · Wave ${snap.wave} · ${hDef ? hDef.name : snap.heroId}`;
      } else {
        bar.style.display = 'none';
      }
    }
  }
  function captureActiveRunSnapshot(silent = true) {
    if (!RUN || RUN.ended || !RUN.squad || !RUN.squad.length || RUN.wave < 1) return false;
    const g = RUN.squad[0];
    SAVE.activeRun = {
      v: 74,
      savedAt: Date.now(),
      stageId: RUN.stage.id,
      mode: RUN.mode,
      dailyModId: RUN.dailyMod ? RUN.dailyMod.id : null,
      wave: RUN.wave,
      lvl: RUN.lvl,
      xp: RUN.xp,
      xpNext: RUN.xpNext,
      hp: Math.max(1, Math.round(RUN.hp)),
      maxHp: Math.round(RUN.maxHp),
      purified: RUN.purified,
      peakThreat: RUN.peakThreat || 1.0,
      goldEarned: RUN.goldEarned,
      gemsEarned: RUN.gemsEarned,
      lotusEarned: RUN.lotusEarned,
      refreshLeft: RUN.refreshLeft,
      allLeft: RUN.allLeft,
      evos: Object.assign({}, RUN.evos || {}),
      pickedSkills: (RUN.pickedSkills || []).map(s => Object.assign({}, s)),
      heroId: g.def.id,
      hero: {
        hp: Math.max(1, Math.round(g.hp)),
        maxHp: Math.round(g.maxHp),
        mp: Math.round(g.mp),
        maxMp: Math.round(g.maxMp),
        powerMult: g.powerMult,
        cdMult: g.cdMult,
        critBonus: g.critBonus,
        multi: g.multi,
        pierce: g.pierce,
        splash: g.splash,
        slow: g.slow,
        healWave: g.healWave,
      },
      fever: Math.round(RUN.fever || 0),
      time: Math.round(RUN.time || 0),
      primarySkillKey: RUN.primarySkillKey || null,
      lastTwistId: RUN.lastTwistId || null,
      pets: (RUN.pets || []).map(p => ({ id: p.def.id, lv: p.lv || 1, hp: Math.round(p.hp || 0), maxHp: Math.round(p.maxHp || 0), downed: !!p.downed, rev: +(p.reviveProgress || 0).toFixed(2) })),
    };
    persistSave();
    if (!silent) showToast(`💾 Game Saved! (Stage ${RUN.stage.id} • Wave ${RUN.wave})`);
    return true;
  }
  function resumeSavedRun() {
    const snap = SAVE.activeRun;
    if (!snap || !snap.heroId) { showToast('No saved run found.'); return; }
    const hDef = GUARDIAN_DEFS.find(h => h.id === snap.heroId);
    if (!hDef) { SAVE.activeRun = null; persistSave(); syncDailyAndResumeUI(); return; }
    SAVE.selectedMode = snap.mode || 'story';
    SAVE.dailyEnabled = !!snap.dailyModId;
    startRun(snap.stageId || 1, true); if (snap.dailyModId) { const _dm = DAILY_MODIFIERS.find(m => m.id === snap.dailyModId); if (_dm) RUN.dailyMod = _dm; }
    RUN.wave = Math.max(0, (snap.wave || 1) - 1);
    RUN.lvl = snap.lvl || 1;
    RUN.xp = snap.xp || 0;
    RUN.xpNext = snap.xpNext || xpNeededForLevel(RUN.lvl);
    RUN.maxHp = snap.maxHp || RUN.maxHp;
    RUN.hp = Math.min(RUN.maxHp, Math.max(1, snap.hp || RUN.maxHp));
    RUN.purified = snap.purified || 0;
    if (typeof snap.fever === 'number') RUN.fever = Math.max(0, Math.min(100, snap.fever));
    RUN.peakThreat = snap.peakThreat || 1.0;
    RUN.goldEarned = snap.goldEarned || 0;
    RUN.gemsEarned = snap.gemsEarned || 0;
    RUN.lotusEarned = snap.lotusEarned || 0;
    RUN.refreshLeft = snap.refreshLeft ?? RUN.refreshLeft;
    RUN.allLeft = snap.allLeft ?? RUN.allLeft;
    RUN.evos = Object.assign(RUN.evos || {}, snap.evos || {});
    RUN.pickedSkills = (snap.pickedSkills || []).map(s => Object.assign({}, s));
    if (typeof snap.time === 'number' && snap.time >= 0) RUN.time = snap.time;
    RUN.primarySkillKey = snap.primarySkillKey || (RUN.pickedSkills[0] ? RUN.pickedSkills[0].key : null);
    RUN.lastTwistId = snap.lastTwistId || null;
    const g = makeGuardianInstance(hDef, 0);
    if (snap.hero) {
      g.maxHp = snap.hero.maxHp || g.maxHp;
      g.hp = Math.min(g.maxHp, Math.max(1, snap.hero.hp || g.maxHp));
      g.maxMp = snap.hero.maxMp || g.maxMp;
      g.mp = Math.min(g.maxMp, snap.hero.mp ?? g.maxMp);
      g.powerMult = snap.hero.powerMult || g.powerMult;
      g.cdMult = snap.hero.cdMult || g.cdMult;
      g.critBonus = snap.hero.critBonus ?? g.critBonus;
      g.multi = snap.hero.multi || g.multi;
      g.pierce = snap.hero.pierce || g.pierce;
      g.splash = snap.hero.splash || g.splash;
      g.slow = snap.hero.slow || g.slow;
      g.healWave = snap.hero.healWave || g.healWave;
    }
    RUN.squad = [g];
    RUN.pets = [];
    (snap.pets || []).forEach((ps, idx) => {
      const pDef = PYTHONIA_PETS.find(p => p.id === ps.id);
      if (pDef) {
        const inst = makePetInstance(pDef, idx);
        inst.lv = ps.lv || 1;
        RUN.pets.push(inst);
      }
    });
    closeModal();
    document.getElementById('modal-draft').classList.remove('open');
    paused = false;
    syncControlLabels();
    syncBattleHUD();
    startNextWave();
    showToast(`▶ Resumed Stage ${RUN.stage.id} • Wave ${RUN.wave}!`);
  }

  // ===== COMPUTED META STATS =====
  function getJewelTotals() {
    const t = { power: 0, speed: 0, crit: 0, hp: 0 };
    SAVE.jewels.forEach(j => { if (j) t[j.stat] = (t[j.stat] || 0) + j.val; });
    return t;
  }
  function getMaxStatueHP() {
    const jt = getJewelTotals();
    // Base 3,000 + Rank 1 (+300) = 3,300 Rank-1 baseline + Jewel HP
    return 3000 + SAVE.statue.hpRank * 300 + jt.hp;
  }
  function xpNeededForLevel(lvl) {
    if (window.DMP_PACING && typeof window.DMP_PACING.xpNeededForLevel === 'function') {
      return window.DMP_PACING.xpNeededForLevel(lvl);
    }
    const L = Math.max(1, Math.floor(Number(lvl) || 1));
    return Math.round(56 + 32 * L + 6.5 * L * L);
  }

  // ===== LIVE RUN STATE (ADAPTIVE 540x960 PORTRAIT <-> 960x540 LANDSCAPE) =====
  let RUN = null;
  let LOG_W = 540, LOG_H = 960;
  const STATUE_POS = { x: 270, y: 810 };
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  let CANVAS_DPR = 1;
  let HUD_SAFE_Y = 230; // Dynamic bottom edge of #battle-top-hud in logical canvas Y
  function getArenaBounds() {
    if (RUN && RUN.captureMode) {
      return { minX: 62, maxX: LOG_W - 62, minY: 64, maxY: LOG_H - 54 };
    }
    return { minX: 46, maxX: LOG_W - 46, minY: 175, maxY: STATUE_POS.y - 24 };
  }
  function setArenaOrientation(isLandscape) {
    const land = !!isLandscape;
    LOG_W = land ? 960 : 540;
    LOG_H = land ? 540 : 960;
    document.body.classList.toggle('landscape-battle', land);
    if (renderCanvas) renderCanvas._tdRoadCv = null;
    syncCanvasDPR();
  }
  function syncHudSafeLine() {
    if (RUN && RUN.captureMode) {
      HUD_SAFE_Y = 56;
      return;
    }
    const hudEl = document.getElementById('battle-top-hud');
    if (!hudEl || !canvas) return;
    const cRect = canvas.getBoundingClientRect();
    const hRect = hudEl.getBoundingClientRect();
    if (cRect.height > 80 && hRect.height > 20) {
      const logicalBottom = ((hRect.bottom - cRect.top) / cRect.height) * LOG_H;
      HUD_SAFE_Y = Math.max(180, Math.min(320, Math.round(logicalBottom + 14)));
    }
  }
  function isDemonTargetable(d) {
    return !!(d && d.hp > 0 && d.y >= HUD_SAFE_Y);
  }
  function syncCanvasDPR() {
    const pf = getPerfPreset();
    CANVAS_DPR = Math.min(window.devicePixelRatio || 1, pf.dprCap || 1.75);
    const tw = Math.round(LOG_W * CANVAS_DPR);
    const th = Math.round(LOG_H * CANVAS_DPR);
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
    }
    syncHudSafeLine();
  }
  syncCanvasDPR();
  window.addEventListener('resize', syncCanvasDPR);

  let speedMult = 1;
  let paused = false;
  let lastTs = 0;
  let rafId = null;

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2100);
  }

  function skillIconBgStyle(iconIdx, size = 52) {
    const r = Math.floor(iconIdx / 4), c = iconIdx % 4;
    const scale = size / 128;
    const bgSize = Math.round(512 * scale);
    const bx = -Math.round(c * 128 * scale);
    const by = -Math.round(r * 128 * scale);
    return `background-image:url('${ASSETS_DATA.ui_skill_atlas}'); background-size:${bgSize}px ${bgSize}px; background-position:${bx}px ${by}px;`;
  }

  // ===== CRISP INLINE VECTOR ICONS (REPLACES LOW-CONTRAST OS EMOJI) =====
  const SVG_COIN = `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#F2B84B" stroke="#7A4F07" stroke-width="2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="#7A4F07" stroke-width="1.6"/></svg>`;
  const SVG_GEM = `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 21 9 12 22 3 9" fill="#5BC0EB" stroke="#164E63" stroke-width="1.8"/></svg>`;
  const SVG_LOTUS = `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c2.8 3.6 4.2 6.8 4.2 9.6a4.2 4.2 0 1 1-8.4 0C7.8 9.8 9.2 6.6 12 3z" fill="#F48FB1" stroke="#881337" stroke-width="1.6"/></svg>`;
  const SVG_PAUSE = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/></svg>`;
  const SVG_PLAY = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
  const SVG_VOL_ON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  const SVG_VOL_OFF = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;

  function getPreferredHeroDef() {
    return GUARDIAN_DEFS.find(h => h.id === SAVE.preferredHero) || GUARDIAN_DEFS.find(h => h.id === 'kai') || GUARDIAN_DEFS[0];
  }

  function setPreferredHero(heroId, silent = false) {
    const def = GUARDIAN_DEFS.find(h => h.id === heroId);
    if (!def) return;
    SAVE.preferredHero = def.id;
    persistSave();
    syncCurrencies();
    renderLeadStudio();
    if (activeHomeTab === 'hero') renderHeroTab();
    if (!silent) {
      AudioFX.click();
      showToast(`${def.name} bonded as Lead Guardian (Draft Slot 1)`);
    }
  }

  function renderLeadStudio() {
    const def = getPreferredHeroDef();
    if (!def) return;
    const st = SAVE.heroes[def.id] || { lv: 1, shards: 0 };
    const kit = (typeof HERO_SKILL_KITS !== 'undefined' && HERO_SKILL_KITS[def.id]) || { s1: def.skill, s2: 'Harmony Field', s3: 'Sanctuary Nova' };

    const img = document.getElementById('spotlight-hero-img');
    const nm = document.getElementById('spotlight-hero-name');
    const lv = document.getElementById('spotlight-hero-lv');
    const fn = document.getElementById('spotlight-faction-note');
    const ds = document.getElementById('spotlight-hero-desc');
    const sk = document.getElementById('spotlight-hero-skills');
    if (img) img.src = ASSETS_DATA[def.sprite];
    if (nm) nm.textContent = def.name;
    if (lv) lv.textContent = `Lv.${st.lv}`;
    if (fn) fn.textContent = `${def.faction} · ${def.cls}`;
    if (ds) ds.textContent = def.desc;
    if (sk) {
      sk.innerHTML = `
        <span class="spotlight-skill-item"><strong>1</strong>${kit.s1}</span>
        <span class="spotlight-skill-item"><strong>2</strong>${kit.s2}</span>
        <span class="spotlight-skill-item"><strong>3</strong>${kit.s3}</span>
      `;
    }

    const rail = document.getElementById('spotlight-roster-rail');
    if (rail) {
      rail.innerHTML = GUARDIAN_DEFS.map(h => {
        const isSel = h.id === def.id;
        return `<button type="button" class="roster-pick-btn ${isSel ? 'selected' : ''}" role="option" aria-selected="${isSel ? 'true' : 'false'}" data-lead-pick="${h.id}" title="Bond ${h.name} as Lead Guardian">
          <img src="${ASSETS_DATA[h.sprite]}" alt="${h.name}">
          <span class="roster-pick-name">${h.name.replace('Hero ', '').replace('Great ', '')}</span>
        </button>`;
      }).join('');
      rail.querySelectorAll('[data-lead-pick]').forEach(btn => {
        btn.addEventListener('click', () => setPreferredHero(btn.dataset.leadPick));
      });
    }
  }

  // ===== INITIALIZE STATIC IMAGES & UI =====
  function initStaticImages() {
    const lead = getPreferredHeroDef();
    document.getElementById('splash-logo-img').src = ASSETS_DATA.logo_demons_must_purify;
    document.getElementById('console-logo').src = ASSETS_DATA.logo_demons_must_purify;
    document.getElementById('screen-splash').style.backgroundImage = `url('${ASSETS_DATA.splash_key_art_9x16}')`;
    document.getElementById('home-avatar-img').src = ASSETS_DATA[lead.sprite];
    const pedImg = document.getElementById('home-pedestal-img');
    if (pedImg) pedImg.src = ASSETS_DATA.boss_stone_pedestal;
    document.getElementById('statue-tab-img').src = ASSETS_DATA.sanctuary_statue_rear;
    const soloAv = document.getElementById('solo-avatar-img');
    if (soloAv) soloAv.src = ASSETS_DATA[lead.sprite];
    renderLeadStudio();
  }

  function syncCurrencies() {
    ['home-gold', 'desk-gold'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = SAVE.gold; });
    ['home-gems', 'desk-gems'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = SAVE.gems; });
    ['home-lotus', 'desk-lotus'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = SAVE.lotus; });
    const rank = 1 + SAVE.statue.hpRank + SAVE.statue.powerRank + SAVE.statue.tempoRank;
    const rankEl = document.getElementById('home-rank-lbl');
    if (rankEl) rankEl.textContent = `Sanctuary Rank ${rank} · ${SAVE.totalPurified} Freed`;

    const lead = getPreferredHeroDef();
    const homeAv = document.getElementById('home-avatar-img');
    if (homeAv && lead) homeAv.src = ASSETS_DATA[lead.sprite];
    const stageLeadImg = document.getElementById('stage-lead-img');
    const stageLeadName = document.getElementById('stage-lead-name');
    if (stageLeadImg && lead) stageLeadImg.src = ASSETS_DATA[lead.sprite];
    if (stageLeadName && lead) stageLeadName.textContent = `${lead.name} · ${lead.faction}`;

    // Fix Bug #5: Keep Sanctuary HP and Studio Harmony metrics continuously synced
    const maxHp = getMaxStatueHP();
    if (!RUN) {
      const deskHp = document.getElementById('desk-hp');
      if (deskHp) deskHp.textContent = maxHp.toLocaleString();
      const hudHpTxt = document.getElementById('hud-hp-text');
      if (hudHpTxt) hudHpTxt.textContent = `${maxHp} / ${maxHp}`;
    }
    const jt = getJewelTotals();
    const powPct = jt.power + SAVE.statue.powerRank * 8;
    const spdPct = jt.speed + SAVE.statue.tempoRank * 6;
    const sHp = document.getElementById('studio-sanctuary-hp');
    const sPow = document.getElementById('studio-power-bonus');
    const sTmp = document.getElementById('studio-tempo-bonus');
    const sFr = document.getElementById('studio-total-freed');
    const sRk = document.getElementById('studio-mastery-note');
    if (sHp) sHp.textContent = maxHp.toLocaleString();
    if (sPow) sPow.textContent = `+${powPct}%`;
    if (sTmp) sTmp.textContent = `+${spdPct}%`;
    if (sFr) sFr.textContent = SAVE.totalPurified.toLocaleString();
    if (sRk) sRk.textContent = `Rank ${rank}`;
  }

  // ===== HOME TABS RENDERING =====
  let activeHomeTab = 'battle';
  function switchHomeTab(tab) {
    activeHomeTab = tab;
    document.querySelectorAll('.home-tab-pane').forEach(p => p.classList.remove('active'));
    const pane = document.getElementById(`tab-${tab}`);
    if (pane) pane.classList.add('active');
    document.querySelectorAll('.nav-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.desk-nav-btn').forEach(b => b.classList.toggle('gold', b.dataset.tab === tab));
    if (tab === 'battle') renderStageCard();
    if (tab === 'hero') renderHeroTab();
    if (tab === 'statue') renderStatueTab();
    if (tab === 'shop') renderShopTab();
    if (tab === 'rune') renderRuneTab();
  }

  function isStageUnlocked(stageId) {
    if (window.DMP_PACING && typeof window.DMP_PACING.isRealmUnlocked === 'function') {
      return window.DMP_PACING.isRealmUnlocked(stageId, SAVE.bestWave, SAVE.stars);
    }
    return stageId <= 3 || (SAVE.bestWave[stageId - 1] || 0) >= 12 || (SAVE.stars && (SAVE.stars[stageId - 1] || 0) >= 1);
  }

  function renderWorldMap() {
    const nodesEl = document.getElementById('world-map-nodes');
    const trailEl = document.getElementById('world-map-trail');
    const totalStarsEl = document.getElementById('world-map-stars-total');
    if (!nodesEl) return;

    const totalStars = STAGES.reduce((acc, s) => acc + ((SAVE.stars && SAVE.stars[s.id]) || 0), 0);
    if (totalStarsEl) totalStarsEl.textContent = `${totalStars} / ${STAGES.length * 3} ★`;

    if (trailEl) {
      let segs = '';
      for (let i = 0; i < STAGES.length - 1; i++) {
        const a = STAGES[i].mapCoords;
        const b = STAGES[i + 1].mapCoords;
        const lit = isStageUnlocked(STAGES[i + 1].id);
        segs += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${lit ? '#FDE047' : 'rgba(255,255,255,0.42)'}" stroke-width="${lit ? '1.3' : '0.9'}" stroke-dasharray="${lit ? 'none' : '2.2 2'}" stroke-linecap="round" opacity="${lit ? '0.92' : '0.72'}"/>`;
      }
      trailEl.innerHTML = segs;
    }

    nodesEl.innerHTML = STAGES.map(s => {
      const unlocked = isStageUnlocked(s.id);
      const stars = (SAVE.stars && SAVE.stars[s.id]) || 0;
      const cleared = stars >= 1 || (SAVE.bestWave[s.id] || 0) >= 12;
      const selected = SAVE.selectedStage === s.id;
      const cls = `world-map-node ${unlocked ? 'unlocked' : 'locked'} ${cleared ? 'cleared' : ''} ${selected ? 'selected' : ''}`;
      const starMarkup = unlocked
        ? [1, 2, 3].map(n => `<span class="${stars >= n ? 'star-lit' : 'star-empty'}">★</span>`).join('')
        : '<span class="star-empty">🔒</span>';
      const crestContent = unlocked
        ? `${s.id}`
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
      return `<button type="button" class="${cls}" data-realm-id="${s.id}" style="left:${s.mapCoords.x}%; top:${s.mapCoords.y}%;" aria-pressed="${selected ? 'true' : 'false'}" aria-label="Realm ${s.id}: ${s.name}${unlocked ? `, ${stars} of 3 stars` : ', Locked'}">
        <span class="wm-pin-crest">${crestContent}</span>
        <span class="wm-pin-stars" aria-hidden="true">${starMarkup}</span>
        <span class="wm-pin-label">${s.shortName}</span>
      </button>`;
    }).join('');

    nodesEl.querySelectorAll('[data-realm-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        AudioFX.click();
        SAVE.selectedStage = Number(btn.dataset.realmId) || 1;
        persistSave();
        renderStageCard();
      });
    });
  }

  function renderStageCard() {
    const st = STAGES[SAVE.selectedStage - 1] || STAGES[0];
    const unlocked = isStageUnlocked(st.id);
    const stars = (SAVE.stars && SAVE.stars[st.id]) || 0;
    const screenHome = document.getElementById('screen-home');
    if (screenHome && ASSETS_DATA[st.map]) {
      screenHome.style.backgroundImage = `linear-gradient(180deg, rgba(14,20,17,0.56), rgba(14,20,17,0.82)), url('${ASSETS_DATA[st.map]}')`;
      screenHome.style.backgroundSize = 'cover';
      screenHome.style.backgroundPosition = 'center';
    }
    const bossImg = document.getElementById('home-boss-img');
    if (bossImg && DEMON_DEFS[st.boss] && ASSETS_DATA[DEMON_DEFS[st.boss].sprite]) {
      bossImg.src = ASSETS_DATA[DEMON_DEFS[st.boss].sprite];
    }
    document.getElementById('stage-card-title').textContent = `Realm ${st.id}`;
    document.getElementById('stage-card-name').textContent = st.name;
    const modeBadgeEl = document.getElementById('stage-mode-badge');
    if (modeBadgeEl) {
      modeBadgeEl.textContent = st.modeLabel || 'Mode · Action Swarm';
      modeBadgeEl.classList.toggle('td-mode', st.gameplayMode === 'tower_defense');
      modeBadgeEl.classList.toggle('cap-mode', st.gameplayMode === 'tower_capture');
    }
    const traitEl = document.getElementById('stage-biome-trait');
    if (traitEl) traitEl.textContent = st.biomeTrait || '';
    const mobsEl = document.getElementById('stage-native-mobs');
    if (mobsEl) mobsEl.textContent = st.nativeLabel || '';

    const best = Math.min(12, SAVE.bestWave[st.id] || 0);
    const bestEl = document.getElementById('stage-card-best');
    if (bestEl) {
      if (st.gameplayMode === 'tower_capture') {
        const bestCap = SAVE.bestCaptureScore || 0;
        bestEl.textContent = bestCap > 0
          ? `Best Domination · ${bestCap} pts · ${stars} / 3 ★`
          : `5:00 Domination Match · ${stars} / 3 ★`;
      } else {
        bestEl.textContent = best >= 12
          ? `Realm Cleared · 12 / 12 · ${stars} / 3 ★`
          : `Best Wave · ${best} / 12 · ${stars} / 3 ★`;
      }
    }
    const lockNote = document.getElementById('stage-lock-note');
    const startBtn = document.getElementById('btn-start-battle');
    if (lockNote) {
      if (!unlocked) {
        lockNote.style.display = 'block';
        lockNote.textContent = `Locked — Clear Realm ${st.id - 1} (Wave 12) to unlock this biome.`;
      } else {
        lockNote.style.display = 'none';
      }
    }
    if (startBtn) {
      startBtn.disabled = !unlocked;
      const lbl = startBtn.querySelector('span');
      if (lbl) lbl.textContent = unlocked ? 'Start Battle' : `Realm ${st.id} Locked`;
    }
    if (typeof syncModePills === 'function') syncModePills();

    const cRow = document.getElementById('stage-chests-row');
    if (st.gameplayMode === 'tower_capture') {
      const capMilestones = [
        { starReq: 1, cls: 'green',  icon: 12, label: '1★ Win' },
        { starReq: 2, cls: 'blue',   icon: 13, label: '2★ +120' },
        { starReq: 3, cls: 'purple', icon: 14, label: '3★ 3+ Shrines' },
      ];
      cRow.innerHTML = capMilestones.map(m => {
        const done = stars >= m.starReq;
        return `<div class="chest-box ${m.cls} ${done ? 'claimed' : ''}">
          <div class="skill-icon-circle" style="width:24px; height:24px; ${skillIconBgStyle(m.icon, 24)}"></div>
          <span>${m.label}${done ? ' ✓' : ''}</span>
        </div>`;
      }).join('');
    } else {
      const milestones = [
        { idx: 0, wave: 4,  cls: 'green',  icon: 12, label: 'W4' },
        { idx: 1, wave: 8,  cls: 'blue',   icon: 13, label: 'W8' },
        { idx: 2, wave: 12, cls: 'purple', icon: 14, label: 'W12' },
      ];
      cRow.innerHTML = milestones.map(m => {
        const done = (SAVE.bestWave[st.id] || 0) >= m.wave;
        return `<div class="chest-box ${m.cls} ${done ? 'claimed' : ''}">
          <div class="skill-icon-circle" style="width:24px; height:24px; ${skillIconBgStyle(m.icon, 24)}"></div>
          <span>${m.label}${done ? ' ✓' : ''}</span>
        </div>`;
      }).join('');
    }
    document.getElementById('btn-blitz').disabled = !unlocked || st.gameplayMode === 'tower_capture' || (SAVE.bestWave[st.id] || 0) < 6;
    renderWorldMap();
  }

  function renderHeroTab() {
    const grid = document.getElementById('hero-roster-view');
    grid.innerHTML = GUARDIAN_DEFS.map(h => {
      const st = SAVE.heroes[h.id];
      const need = 6 + st.lv * 4;
      const cost = 60 + st.lv * 40;
      const pct = Math.min(100, Math.round((st.shards / need) * 100));
      const canUp = st.shards >= need && SAVE.gold >= cost;
      const isLead = SAVE.preferredHero === h.id;
      return `<div class="hero-card ${isLead ? 'is-lead' : ''}" data-hero-id="${h.id}">
        <div class="hero-card-art">
          <img src="${ASSETS_DATA[h.sprite]}" alt="${h.name}">
          <span class="hc-lv">Lv.${st.lv}</span>
          ${isLead ? '<span class="hero-lead-mark">Lead</span>' : ''}
        </div>
        <div class="hero-card-meta">
          <span class="hero-card-name">${h.name}</span>
          <span class="hero-card-faction tag-chip ${h.faction}">${h.faction}</span>
        </div>
        <div class="shard-bar">
          <div class="shard-fill ${canUp ? 'ready' : ''}" style="width:${pct}%"></div>
          <div class="shard-txt">${st.shards} / ${need} Shards</div>
        </div>
        <div class="hero-card-foot">
          <button class="hero-card-btn ${isLead ? '' : 'primary'}" data-bond-hero="${h.id}" ${isLead ? 'disabled' : ''}>
            ${isLead ? 'Bonded' : 'Set Lead'}
          </button>
          <button class="hero-card-btn ${canUp ? 'primary' : ''}" data-upgrade-hero="${h.id}">
            ${canUp ? `Upgrade · ${cost}` : 'Kit Info'}
          </button>
        </div>
      </div>`;
    }).join('');

    grid.querySelectorAll('[data-bond-hero]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        setPreferredHero(btn.dataset.bondHero);
      });
    });

    grid.querySelectorAll('[data-upgrade-hero]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const hid = btn.dataset.upgradeHero;
        const st = SAVE.heroes[hid];
        const need = 6 + st.lv * 4;
        const cost = 60 + st.lv * 40;
        if (st.shards >= need && SAVE.gold >= cost) {
          SAVE.gold -= cost;
          st.shards -= need;
          st.lv += 1;
          AudioFX.levelUp();
          persistSave(); syncCurrencies(); renderHeroTab(); renderLeadStudio();
          showToast(`${GUARDIAN_DEFS.find(x => x.id === hid).name} reached Lv.${st.lv}!`);
        } else {
          const h = GUARDIAN_DEFS.find(x => x.id === hid);
          const kit = HERO_SKILL_KITS[h.id];
          openModal(h.name, `<div style="display:flex; gap:12px; align-items:center;">
            <img src="${ASSETS_DATA[h.sprite]}" style="width:72px;height:72px;object-fit:contain;background:#1E2A24;border-radius:10px;padding:4px;">
            <div>
              <strong>${h.faction} · ${h.cls}</strong>
              <p style="margin:6px 0;">${h.desc}</p>
              ${kit ? `<div style="font-size:12px;color:#3D4640;margin-bottom:6px;"><strong>Skills:</strong> ${kit.s1} · ${kit.s2} · ${kit.s3}</div>` : ''}
              <small style="color:#667068;">Needs ${need} shards &amp; ${cost} Gold to upgrade.</small>
            </div>
          </div>`);
        }
      });
    });

    // Render 3x3 Jewels
    const jt = getJewelTotals();
    document.getElementById('jewel-summary-text').textContent =
      `+${jt.power}% Purify Power · +${jt.speed}% Tempo · +${jt.crit}% Crit Joy · +${jt.hp} Statue HP`;
    const jGrid = document.getElementById('jewel-socket-grid');
    jGrid.innerHTML = SAVE.jewels.map((j, idx) => {
      if (!j) return `<div class="jewel-slot" data-jslot="${idx}"><span style="font-size:18px; opacity:0.35;">◇</span><span style="font-size:11px; color:#9FAEA3;">Empty</span></div>`;
      return `<div class="jewel-slot filled" data-jslot="${idx}">
        <span style="font-size:20px; color:${j.color};">◆</span>
        <strong style="font-size:11px; line-height:1.15;">${j.name}</strong>
        <span style="font-size:11px; font-weight:700; color:#1F6E4A;">+${j.val}${j.stat === 'hp' ? ' HP' : '%'}</span>
      </div>`;
    }).join('');
  }

  function renderStatueTab() {
    document.getElementById('statue-hp-readout').textContent = getMaxStatueHP().toLocaleString();
    const specs = [
      { key: 'hpRank',    name: 'Lotus Harmony Vessel', desc: '+300 Sanctuary Max HP per rank', costBase: 80 },
      { key: 'powerRank', name: 'Warmth Amplification', desc: '+8% All Guardian Purify Power', costBase: 100 },
      { key: 'tempoRank', name: 'Serene Cadence',       desc: '+6% Guardian Cast Speed', costBase: 110 },
      { key: 'xpRank',    name: 'Enlightenment Flow',   desc: '+10% Kindness XP Gain', costBase: 90 },
      { key: 'draftRank', name: 'Abundant Blessing',    desc: '+1 Extra Free Refresh & All per run', costBase: 180, max: 3 },
      { key: 'mpRank',    name: 'Mana Flow',            desc: '+10 Max MP & +15% MP Regen per rank', costBase: 90, max: 8 },
      { key: 'dashRank',  name: 'Swift Dash',           desc: '-10% Dash CD & +12% Skill Power per rank', costBase: 100, max: 8 },
    ];
    const list = document.getElementById('statue-upgrades-list');
    list.innerHTML = specs.map(s => {
      const r = SAVE.statue[s.key];
      const maxed = s.max && r >= s.max;
      const cost = s.costBase + r * 65;
      const canAfford = !maxed && SAVE.gold >= cost;
      return `<div class="upgrade-row">
        <div>
          <div class="upgrade-row-title">${s.name} <span class="upgrade-lv-txt">Lv.${r}</span></div>
          <div class="upgrade-row-desc">${s.desc}</div>
        </div>
        <button class="price-btn ${canAfford ? 'affordable' : ''}" data-statue-up="${s.key}" ${maxed ? 'disabled' : ''}>
          ${maxed ? 'Max' : `<span>${cost}</span>${SVG_COIN}`}
        </button>
      </div>`;
    }).join('');

    list.querySelectorAll('[data-statue-up]').forEach(b => {
      b.addEventListener('click', () => {
        const key = b.dataset.statueUp;
        const spec = specs.find(x => x.key === key);
        const r = SAVE.statue[key];
        const cost = spec.costBase + r * 65;
        if (SAVE.gold < cost) { showToast('Need more Kindness Gold.'); return; }
        SAVE.gold -= cost;
        SAVE.statue[key] += 1;
        AudioFX.levelUp();
        persistSave(); syncCurrencies(); renderStatueTab();
      });
    });
  }

  function renderShopTab() {
    const items = [
      { id: 'pack_kai',    title: 'Hero Kai & Wizard Shards (×6)', desc: 'Accelerate Moonlight & Sunbeam ranks', cost: 90,  curr: 'gold',  icon: SVG_COIN, action: () => { SAVE.heroes.kai.shards += 6; SAVE.heroes.wizard.shards += 6; } },
      { id: 'pack_squad',  title: 'Random Guardian Shards (×8)',   desc: 'Grants 8 shards to a Sanctuary Guardian', cost: 100, curr: 'gold',  icon: SVG_COIN, action: () => { const h = GUARDIAN_DEFS[Math.floor(Math.random()*GUARDIAN_DEFS.length)]; SAVE.heroes[h.id].shards += 8; showToast(`+8 ${h.name} Shards!`); } },
      { id: 'pack_gem',    title: 'Starlight Shard Chest (×4 All)',desc: '4 shards for every Guardian in your roster', cost: 60,  curr: 'gems',  icon: SVG_GEM, action: () => { GUARDIAN_DEFS.forEach(h => SAVE.heroes[h.id].shards += 4); } },
      { id: 'pack_lotus',  title: 'Lotus to Gold Alchemy (+250)',  desc: 'Convert 10 Lotus Crystals into 250 Gold', cost: 10,  curr: 'lotus', icon: SVG_LOTUS, action: () => { SAVE.gold += 250; } },
    ];
    const list = document.getElementById('shop-items-list');
    list.innerHTML = items.map(it => {
      const canAfford = SAVE[it.curr] >= it.cost;
      return `<div class="upgrade-row">
        <div>
          <div class="upgrade-row-title">${it.title}</div>
          <div class="upgrade-row-desc">${it.desc}</div>
        </div>
        <button class="price-btn ${canAfford ? 'affordable' : ''}" data-buy="${it.id}">
          <span>${it.cost}</span>${it.icon}
        </button>
      </div>`;
    }).join('');
    list.querySelectorAll('[data-buy]').forEach(b => {
      b.addEventListener('click', () => {
        const it = items.find(x => x.id === b.dataset.buy);
        if (SAVE[it.curr] < it.cost) { showToast(`Not enough ${it.curr}.`); return; }
        SAVE[it.curr] -= it.cost;
        it.action();
        AudioFX.click();
        persistSave(); syncCurrencies(); renderShopTab(); renderLeadStudio();
        showToast('Exchange complete!');
      });
    });
  }

  function renderRuneTab() {
    const unlocked = (SAVE.bestWave[1] || 0) >= 6;
    document.getElementById('rune-unlock-note').textContent = unlocked
      ? 'Awaken Faction Runes with Lotus Crystals for permanent squad harmony.'
      : 'Reach Wave 6 on Realm 1 to unlock Faction Resonance Runes.';
    const factions = [
      { id: 'Sunbeam',   desc: '+10% Purify Power for Aurelius & Great Wizard' },
      { id: 'Moonlight', desc: '+10% Purify Power for Hero Kai & Noctis' },
      { id: 'Blossom',   desc: '+10% Attack Speed for Hana & Kibo' },
      { id: 'Lotus',     desc: '+10% Shield & Slow for Sora & Momo' },
    ];
    const list = document.getElementById('rune-list');
    list.innerHTML = factions.map(f => {
      const lv = SAVE.runes[f.id] || 0;
      const cost = 10 + lv * 10;
      const canAfford = unlocked && SAVE.lotus >= cost;
      return `<div class="upgrade-row">
        <div>
          <div class="upgrade-row-title"><span class="tag-chip ${f.id}">${f.id}</span> Rune <span class="upgrade-lv-txt">Lv.${lv}</span></div>
          <div class="upgrade-row-desc">${f.desc}</div>
        </div>
        <button class="price-btn ${canAfford ? 'affordable' : ''}" data-rune="${f.id}" ${unlocked ? '' : 'disabled'}>
          ${unlocked ? `<span>${cost}</span>${SVG_LOTUS}` : 'Locked'}
        </button>
      </div>`;
    }).join('');
    list.querySelectorAll('[data-rune]').forEach(b => {
      b.addEventListener('click', () => {
        const fid = b.dataset.rune;
        const cost = 10 + (SAVE.runes[fid] || 0) * 10;
        if (SAVE.lotus < cost) { showToast('Need more Lotus Crystals.'); return; }
        SAVE.lotus -= cost;
        SAVE.runes[fid] = (SAVE.runes[fid] || 0) + 1;
        AudioFX.levelUp();
        persistSave(); syncCurrencies(); renderRuneTab();
      });
    });
  }

  // ===== GENERIC MODAL HELPER =====
  function openModal(title, html, buttons = []) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = html;
    const footer = document.getElementById('modal-footer');
    footer.innerHTML = '';
    buttons.forEach(b => {
      const btn = document.createElement('button');
      btn.className = `comic-btn ${b.cls || ''}`;
      btn.textContent = b.label;
      btn.addEventListener('click', () => { b.onClick(); });
      footer.appendChild(btn);
    });
    document.getElementById('modal-generic').classList.add('open');
  }
  function closeModal() { document.getElementById('modal-generic').classList.remove('open'); }
  document.getElementById('modal-close-btn').addEventListener('click', () => {
    closeModal();
    if (RUN && paused && !document.getElementById('modal-draft').classList.contains('open')) {
      paused = false; syncControlLabels();
    }
  });

  // ===== BATTLE ENGINE (LOCKED 540x960 LOGICAL CANVAS) =====
  function startRun(stageId, isResume = false) {
    if (!isResume && !isStageUnlocked(stageId)) {
      showToast(`Clear Realm ${stageId - 1} (Wave 12) to unlock this biome!`);
      return;
    }
    AudioFX.init();
    closeModal();
    releaseJoystick();
    Object.keys(KEYS).forEach(k => { KEYS[k] = false; });
    const st = STAGES[Math.max(0, Math.min(STAGES.length - 1, (stageId || 1) - 1))];
    const dailyMod = SAVE.dailyEnabled ? getTodayDailyModifier() : null;
    const maxHp = Math.round(getMaxStatueHP() * (dailyMod && dailyMod.id === 'sanctuary_iron' ? 1.5 : 1.0));
    const mode = SAVE.selectedMode || 'story';
    const storyMax = (window.DMP_PACING && window.DMP_PACING.STORY_MAX_WAVES) || 12;
    if (!isResume) { SAVE.activeRun = null; persistSave(); }
    RUN = {
      mode,
      dailyMod,
      stage: st,
      wave: 0,
      maxWaves: mode === 'bossrush' ? 10 : mode === 'endless' ? 999 : storyMax,
      hp: maxHp,
      maxHp,
      lvl: 1,
      xp: 0,
      xpNext: xpNeededForLevel(1),
      purified: 0,
      goldEarned: 0,
      gemsEarned: 0,
      lotusEarned: 0,
      squad: [],
      pets: [],
      petDraftCount: 0,
      demons: [],
      spirits: [],
      projs: [],
      blooms: [],
      floats: [],
      rings: [],
      particles: [],
      xpGems: [],
      pillars: [],
      beams: [],
      zones: [],
      vortexes: [],
      slashes: [],
      specialVfx: [],
      chainPopCount: 0,
      chainPopTimer: 0,
      focusedSlot: 0,
      controlledSlot: 0,
      heroSkillCd: 0,
      dashCd: 0,
      dashTimer: 0,
      dashVx: 0,
      dashVy: 0,
      s1Cd: 0,
      s2Cd: 0,
      s3Cd: 0,
      enemyOrbs: [],
      mpOrbs: [],
      combo: 0,
      comboTimer: 0,
      screenShake: 0,
      backupOffered: false,
      evos: { twinCast: 0, dashTrail: 0, mpSiphon: 0, chainSpark: 0, shieldBreaker: 0, elecSparks: 0, natureBind: 0, fireWall: 0, runeCast: 0, frostNova: 0, starfallRain: 0, stormSigil: 0, wildfireBlossom: 0, glacialMeteor: 0 },
      lanterns: [],
      lanternCd: 4.5,
      shrines: [],
      shrineCd: 11.0,
      skyTurretTimer: 0,
      skyTurretCd: 0,
      skyPetDef: null,
      skyPetIdx: 0,
      elemFx: [],
      elemCds: { elecSparks: 1.0, natureBind: 1.6, fireWall: 2.0, runeCast: 1.4, frostNova: 2.4, starfallRain: 2.2 },
      goblins: [],
      goblinCd: 16.0,
      deflectedOrbs: [],
      cinemaFx: [],
      comicFx: [],
      krackle: [],
      droplets: [],
      cracks: [],
      marvelSkills: [],
      pickedSkills: [],
      standStillTime: 0,
      lastHeroX: null,
      lastHeroY: null,
      s3Channel: null,
      threatMult: 1.0,
      peakThreat: 1.0,
      bwFreeze: 0,
      impactDim: 0,
      speedlineFX: null,
      speedlines: 0,
      startWave: Math.max(1, Math.min(30, Number((document.getElementById('test-wave-select') || {}).value || 1))),
      cutIn: null,
      decals: [],
      trauma: 0,
      impactFlash: 0,
      waveClearDelay: 0,
      bossPatternCd: 2.8,
      fireflies: Array.from({ length: 18 }, () => ({
        x: Math.random() * (st.gameplayMode === 'tower_capture' ? 960 : 540),
        y: (st.gameplayMode === 'tower_capture' ? 68 : 120) + Math.random() * (st.gameplayMode === 'tower_capture' ? 410 : 680),
        vx: (Math.random() - 0.5) * 18, vy: -8 - Math.random() * 14,
        r: 1.8 + Math.random() * 2.2, ph: Math.random() * Math.PI * 2
      })),
      perfectDodgeBuff: 0,
      frenzyTimer: 0,
      duoGauge: 0,
      tetherActive: false,
      tetherTick: 0,
      fever: 0,
      feverTimer: 0,
      hazardCd: 3.2,
      pickupCd: 6.5,
      hazards: [],
      pickups: [],
      afterimages: [],
      afterimageCd: 0,
      bossOrbsLeft: 0,
      moveTarget: null,
      pendingDrafts: [],
      hitstop: 0,
      statuePulse: 0,
      statueShake: 0,
      waveTimer: 0,
      spawnQueue: [],
      spawnCd: 0,
      pulseCd: 0,
      pulseMaxCd: 7,
      refreshLeft: 1 + SAVE.statue.draftRank,
      allLeft: 1 + SAVE.statue.draftRank,
      draftMode: null,
      draftOptions: [],
      waveActive: false,
      ended: false,
      time: 0,
      primarySkillKey: null,
      overdriveTimer: 0,
      lastTwistId: null,
      activeTwist: null,
      twistObj: null,
      twistMeteorCd: 0,
      twistMeteorsLeft: 0,
      twistBlitzChain: 0,
      // Realm 2 Moonlight Lantern Tower Defense state
      tdMode: st.gameplayMode === 'tower_defense' && !!window.DMP_TD,
      tdDew: window.DMP_TD ? window.DMP_TD.START_DEW : 135,
      tdTowers: [],
      tdSelectedPad: -1,
      tdPath: window.DMP_TD ? window.DMP_TD.MOONLIGHT_PATH : [],
      tdPads: window.DMP_TD ? window.DMP_TD.MOONLIGHT_PADS : [],
      tdMortars: [],
      tdBeams: [],
      tdTipShown: false,
      // Realm 3 Lotus Courtyard 16:9 Widescreen Tower Capture ("Shrine Domination") state
      captureMode: st.gameplayMode === 'tower_capture' && !!window.DMP_CAP,
      capShrines: window.DMP_CAP ? window.DMP_CAP.createShrines() : [],
      capTimeLeft: window.DMP_CAP ? window.DMP_CAP.MATCH_DURATION_SEC : 300,
      capPlayerScore: 0,
      capEnemyScore: 0,
      capPlayerRate: 0,
      capEnemyRate: 0,
      capBossRoster: window.DMP_CAP ? window.DMP_CAP.buildBossCommanderRoster((SAVE.codex && SAVE.codex.purifiedByType) || {}) : [],
      capRaidIdx: 0,
      capRaidCd: 6.5,
      capSkirmishCd: 3.5,
      capRaidsBroken: 0,
      capAlertText: '',
      capAlertTimer: 0,
      capRespawnTimer: 0,
    };
    closeTdBuildBar();
    setArenaOrientation(RUN.captureMode);
    paused = false;
    document.body.classList.add('in-battle');
    document.body.dataset.state = 'playing';
    document.getElementById('screen-splash').style.display = 'none';
    document.getElementById('screen-home').style.display = 'none';
    document.getElementById('hud-stage').textContent = `Realm ${st.id}`;
    const leadDef = getPreferredHeroDef();
    const soloAv = document.getElementById('solo-avatar-img');
    if (soloAv && leadDef) {
      soloAv.src = ASSETS_DATA[leadDef.sprite];
      soloAv.dataset.hero = '';
    }
    const soloNm = document.getElementById('solo-hero-name');
    if (soloNm && leadDef) soloNm.textContent = leadDef.name;
    syncBattleHUD();
    syncControlLabels();
    if (!isResume) {
      if (dailyMod && dailyMod.id === 'golden_surge') RUN.pendingDrafts.push('upgrade');
      openDraft('wave0');
    }
  }

  // ===== REALM 2: MOONLIGHT LANTERN TOWER DEFENSE BUILDER UI =====
  function closeTdBuildBar() {
    if (RUN) RUN.tdSelectedPad = -1;
    const bar = document.getElementById('td-build-bar');
    if (bar) bar.style.display = 'none';
  }

  function renderTdBuildBar() {
    const bar = document.getElementById('td-build-bar');
    const titleEl = document.getElementById('td-bar-title');
    const dewEl = document.getElementById('td-bar-dew');
    const bodyEl = document.getElementById('td-bar-body');
    if (!bar || !RUN || !RUN.tdMode || !window.DMP_TD || RUN.tdSelectedPad < 0) {
      if (bar) bar.style.display = 'none';
      return;
    }
    const td = window.DMP_TD;
    const pad = RUN.tdPads.find(p => p.id === RUN.tdSelectedPad);
    if (!pad) { closeTdBuildBar(); return; }
    const existing = RUN.tdTowers.find(t => t.padId === pad.id);
    if (dewEl) dewEl.textContent = `${RUN.tdDew} Dew`;

    if (!existing) {
      if (titleEl) titleEl.textContent = `Build Lantern · ${pad.label}`;
      bodyEl.className = 'td-bar-body';
      bodyEl.innerHTML = td.TOWER_ORDER.map(type => {
        const def = td.TOWER_DEFS[type];
        const afford = td.canAffordTower(RUN.tdDew, type);
        return `<button type="button" class="td-tower-btn" data-td-build="${type}" ${afford ? '' : 'disabled'} title="${def.desc}">
          <span class="td-tower-dot" style="background:${def.color};"></span>
          <span class="td-tower-name">${def.shortName}</span>
          <span class="td-tower-role">${def.role}</span>
          <span class="td-tower-cost">${def.cost} Dew</span>
        </button>`;
      }).join('');
      bodyEl.querySelectorAll('[data-td-build]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          buildTowerOnPad(pad.id, btn.dataset.tdBuild);
        });
      });
    } else {
      const stats = td.getTowerStats(existing.type, existing.level);
      const def = td.TOWER_DEFS[existing.type];
      if (titleEl) titleEl.textContent = `${stats.name} · Lv.${stats.level}${stats.level >= stats.maxLevel ? ' ★' : ''}`;
      bodyEl.className = 'td-bar-body manage-mode';
      const canUpg = td.canUpgradeTower(RUN.tdDew, existing);
      const upgLabel = stats.upgradeCost != null
        ? `Upgrade Lv.${stats.level + 1} · ${stats.upgradeCost} Dew`
        : 'Max Tier Reached ★';
      bodyEl.innerHTML = `
        <div class="td-manage-info">${def.desc} (Pow ${stats.power} · Range ${stats.range}${existing.inspired ? ' · Hero Inspired +32%!' : ''})</div>
        <button type="button" class="td-upg-btn" id="td-act-upg" ${canUpg ? '' : 'disabled'}>${upgLabel}</button>
        <button type="button" class="td-sell-btn" id="td-act-sell">Sell +${stats.sellRefund} Dew</button>
      `;
      const upgBtn = document.getElementById('td-act-upg');
      if (upgBtn) upgBtn.addEventListener('click', e => { e.stopPropagation(); upgradeTowerOnPad(pad.id); });
      const sellBtn = document.getElementById('td-act-sell');
      if (sellBtn) sellBtn.addEventListener('click', e => { e.stopPropagation(); sellTowerOnPad(pad.id); });
    }
    bar.style.display = 'flex';
  }

  function openTdBuildBar(padId) {
    if (!RUN || !RUN.tdMode || RUN.ended) return;
    RUN.tdSelectedPad = padId;
    AudioFX.click();
    renderTdBuildBar();
  }

  function buildTowerOnPad(padId, type) {
    if (!RUN || !RUN.tdMode || !window.DMP_TD) return;
    const td = window.DMP_TD;
    const pad = RUN.tdPads.find(p => p.id === padId);
    const def = td.TOWER_DEFS[type];
    if (!pad || !def) return;
    if (RUN.tdTowers.some(t => t.padId === padId)) return;
    if (!td.canAffordTower(RUN.tdDew, type)) {
      showToast(`Need ${def.cost} Moon-Dew to build ${def.name}!`);
      return;
    }
    RUN.tdDew -= def.cost;
    RUN.tdTowers.push({
      padId: pad.id,
      type,
      level: 1,
      x: pad.x,
      y: pad.y,
      cd: 0.12,
      recoil: 0,
      inspired: false,
      totalPurify: 0,
    });
    AudioFX.levelUp();
    Haptic(10);
    RUN.rings.push({ x: pad.x, y: pad.y, r: 10, maxR: 72, color: def.color, t: 0, dur: 0.34 });
    RUN.floats.push({ x: pad.x, y: pad.y - 34, vy: -38, text: `${def.shortName} Built!`, color: def.accent, t: 0, dur: 0.9, big: false });
    closeTdBuildBar();
    syncBattleHUD();
  }

  function upgradeTowerOnPad(padId) {
    if (!RUN || !RUN.tdMode || !window.DMP_TD) return;
    const td = window.DMP_TD;
    const tower = RUN.tdTowers.find(t => t.padId === padId);
    if (!tower) return;
    const stats = td.getTowerStats(tower.type, tower.level);
    if (stats.upgradeCost == null || RUN.tdDew < stats.upgradeCost) return;
    RUN.tdDew -= stats.upgradeCost;
    tower.level += 1;
    AudioFX.levelUp();
    Haptic(12);
    RUN.rings.push({ x: tower.x, y: tower.y, r: 12, maxR: 86, color: '#FDE047', t: 0, dur: 0.38 });
    RUN.floats.push({ x: tower.x, y: tower.y - 38, vy: -42, text: `LV.${tower.level} ★!`, color: '#FDE047', t: 0, dur: 0.95, big: true });
    renderTdBuildBar();
    syncBattleHUD();
  }

  function sellTowerOnPad(padId) {
    if (!RUN || !RUN.tdMode || !window.DMP_TD) return;
    const idx = RUN.tdTowers.findIndex(t => t.padId === padId);
    if (idx < 0) return;
    const tower = RUN.tdTowers[idx];
    const stats = window.DMP_TD.getTowerStats(tower.type, tower.level);
    RUN.tdTowers.splice(idx, 1);
    RUN.tdDew += stats.sellRefund;
    AudioFX.click();
    RUN.floats.push({ x: tower.x, y: tower.y - 28, vy: -36, text: `+${stats.sellRefund} Dew`, color: '#7DD3FC', t: 0, dur: 0.85, big: false });
    closeTdBuildBar();
    syncBattleHUD();
  }

  const tdCloseBtn = document.getElementById('td-bar-close');
  if (tdCloseBtn) tdCloseBtn.addEventListener('click', e => { e.stopPropagation(); closeTdBuildBar(); });

  // ===== v3.0 HERO 3-SKILL KITS (S1: 20 MP, S2: 35 MP, S3: 50 MP — ZERO REPEATING!) =====
  const HERO_SKILL_KITS = {
    kai:      { s1: 'Rune Volley',   s2: 'Code Field',     s3: 'Prism Pillar' },
    aurelius: { s1: 'Lantern Slash', s2: 'Solar Banner',   s3: 'Dawn Nova' },
    wizard:   { s1: 'Star Bolt',     s2: 'Gravity Well',   s3: 'Meteor Fall' },
    hana:     { s1: 'Petal Flurry',  s2: 'Sakura Cyclone', s3: 'Spring Bloom' },
    kibo:     { s1: 'Mint Piercer',  s2: 'Vine Snare',     s3: 'Arrow Rain' },
    momo:     { s1: 'Ribbon Whip',   s2: 'Heart Bubble',   s3: 'Lotus Encore' },
    noctis:   { s1: 'Moon Chime',    s2: 'Bell Wave',      s3: 'Eclipse Pulse' },
    sora:     { s1: 'Aqua Lance',    s2: 'Aegis Wave',     s3: 'Tidal Lotus' },
  };
  const SOLO_EVOLUTIONS = [
    { id: 'vitality',      rarity: 'common', recipeHint: 'Core survivability boost',           name: '❤️ Vitality Bloom',  tags: ['HP', 'MP'],      desc: '+45 Max HP, instant +60 HP & +20 MP restore!', apply: g => { g.maxHp += 45; g.hp = Math.min(g.maxHp, g.hp + 60); g.mp = Math.min(g.maxMp, g.mp + 20); } },
    { id: 'mpSiphon',      rarity: 'rare',   recipeHint: '+ Dash Trail → ★ Supernova Wake',    name: '💧 MP Siphon',       tags: ['MP', 'TEMPO'],   desc: 'Basic hits generate +0.6 extra MP and S2/S3 refund 10% MP!', apply: g => { RUN.evos.mpSiphon += 1; } },
    { id: 'dashTrail',     rarity: 'rare',   recipeHint: '+ MP Siphon → ★ Supernova Wake',     name: '💨 Solar Dash Trail',tags: ['DASH', 'AOE'],   desc: 'Dashing leaves a glowing kindness wake that zaps nearby demons & grants +3 MP!', apply: g => { RUN.evos.dashTrail += 1; } },
    { id: 'twinCast',      rarity: 'epic',   recipeHint: '+ Chain Spark → ★ Prism Storm',      name: '⚡ Twin Cast',       tags: ['SKILL', 'BURST'],desc: 'Skill 1 echoes +1 extra hit per rank (0.55x on lone Boss)!', apply: g => { RUN.evos.twinCast += 1; } },
    { id: 'chainSpark',    rarity: 'epic',   recipeHint: '+ Twin Cast → ★ Prism Storm',        name: '⛓️ Chain Spark',     tags: ['ARC', 'COMBO'],  desc: 'All 3 MP Skills arc golden lightning to 2 extra demons!', apply: g => { RUN.evos.chainSpark += 1; } },
    { id: 'shieldBreaker', rarity: 'epic',   recipeHint: '+ MP Siphon → ★ Celestial Exec',     name: '🛡️ Shield Breaker',  tags: ['ELITE', 'MP'],   desc: 'S2 & S3 crack +1 extra Elite Shield pip and burst bonus MP Orbs!', apply: g => { RUN.evos.shieldBreaker += 1; } },
    { id: 'elecSparks',    rarity: 'common', recipeHint: '+ Rune Casting → ★ Storm Sigil',     name: '⚡ Electrical Sparks',tags: ['ARC', 'AUTO'],   desc: 'Every 2.8s, discharges jagged lightning bouncing across 2 + Lv nearby demons!', apply: g => { RUN.evos.elecSparks += 1; RUN.elemCds.elecSparks = Math.min(RUN.elemCds.elecSparks, 0.4); } },
    { id: 'natureBind',    rarity: 'common', recipeHint: '+ Fire Wall → ★ Wildfire Blossom',   name: '🌿 Nature Binding',   tags: ['ROOT', 'AUTO'],  desc: 'Every 4.2s, erupts thorny lotus vines slowing demons 55% & dealing tick damage!', apply: g => { RUN.evos.natureBind += 1; RUN.elemCds.natureBind = Math.min(RUN.elemCds.natureBind, 0.5); } },
    { id: 'fireWall',      rarity: 'rare',   recipeHint: '+ Nature Bind → ★ Wildfire Blossom', name: '🔥 Fire Wall',        tags: ['BURN', 'AUTO'],  desc: 'Every 4.8s, ignites a blazing comic flame barrier scorching crossing demons!', apply: g => { RUN.evos.fireWall += 1; RUN.elemCds.fireWall = Math.min(RUN.elemCds.fireWall, 0.5); } },
    { id: 'runeCast',      rarity: 'rare',   recipeHint: '+ Elec Sparks → ★ Storm Sigil',      name: '🔮 Rune Casting',     tags: ['SIGIL', 'AUTO'], desc: 'Every 3.6s, inscribes glowing arcane seals that detonate & crack 1 Elite Shield!', apply: g => { RUN.evos.runeCast += 1; RUN.elemCds.runeCast = Math.min(RUN.elemCds.runeCast, 0.5); } },
    { id: 'frostNova',     rarity: 'epic',   recipeHint: '+ Starfall → ★ Glacial Meteor',      name: '❄️ Frost Nova Ring',  tags: ['FROST', 'AUTO'], desc: 'Every 5.2s, pulses an icy crystal wave chilling demons & shattering gloom orbs!', apply: g => { RUN.evos.frostNova += 1; RUN.elemCds.frostNova = Math.min(RUN.elemCds.frostNova, 0.5); } },
    { id: 'starfallRain',  rarity: 'epic',   recipeHint: '+ Frost Nova → ★ Glacial Meteor',    name: '☄️ Starfall Rain',    tags: ['METEOR', 'AUTO'],desc: 'Every 5.0s, drops 3 + Lv celestial comic comets onto demon clusters!', apply: g => { RUN.evos.starfallRain += 1; RUN.elemCds.starfallRain = Math.min(RUN.elemCds.starfallRain, 0.5); } },
  ];
  const LEGENDARY_EVOLUTIONS = [
    {
      id: 'prismStorm', rarity: 'legendary', req: ['twinCast', 'chainSpark'],
      recipeHint: '⚡ Twin Cast + ⛓️ Chain Spark',
      name: '🌟 Prism Storm', tags: ['LEGEND', 'ARC'],
      desc: 'EVOLUTION! +25% Purify Power, Twin Cast +1, and Chain Spark arcs to +3 extra demons!',
      apply: g => { RUN.evos.prismStorm = (RUN.evos.prismStorm || 0) + 1; RUN.evos.twinCast += 1; RUN.evos.chainSpark += 1; g.powerMult *= 1.25; }
    },
    {
      id: 'supernovaWake', rarity: 'legendary', req: ['dashTrail', 'mpSiphon'],
      recipeHint: '💨 Dash Trail + 💧 MP Siphon',
      name: '☀️ Supernova Wake', tags: ['LEGEND', 'DASH'],
      desc: 'EVOLUTION! +20% Attack Speed, Dash Trail +2 power, +100% MP Siphon & instant +40 MP!',
      apply: g => { RUN.evos.supernovaWake = (RUN.evos.supernovaWake || 0) + 1; RUN.evos.dashTrail += 2; RUN.evos.mpSiphon += 1; g.cdMult *= 0.82; g.mp = Math.min(g.maxMp, g.mp + 40); }
    },
    {
      id: 'celestialExec', rarity: 'legendary', req: ['shieldBreaker', 'mpSiphon'],
      recipeHint: '🛡️ Shield Breaker + 💧 MP Siphon',
      name: '👑 Celestial Execution', tags: ['LEGEND', 'ELITE'],
      desc: 'EVOLUTION! S2/S3 crack +2 extra Elite Shields, +12% Crit Chance, and full HP restore!',
      apply: g => { RUN.evos.celestialExec = (RUN.evos.celestialExec || 0) + 1; RUN.evos.shieldBreaker += 2; g.critBonus += 0.12; g.hp = g.maxHp; }
    },
    {
      id: 'stormSigil', rarity: 'legendary', req: ['elecSparks', 'runeCast'],
      recipeHint: '⚡ Elec Sparks + 🔮 Rune Casting',
      name: '🌩️ Storm Sigil Overload', tags: ['LEGEND', 'ARC'],
      desc: 'EVOLUTION! Rune detonations chain Electrical Sparks to +4 demons & recharge 30% faster!',
      apply: g => { RUN.evos.stormSigil = (RUN.evos.stormSigil || 0) + 1; RUN.evos.elecSparks += 1; RUN.evos.runeCast += 1; }
    },
    {
      id: 'wildfireBlossom', rarity: 'legendary', req: ['fireWall', 'natureBind'],
      recipeHint: '🔥 Fire Wall + 🌿 Nature Binding',
      name: '🌺 Wildfire Blossom', tags: ['LEGEND', 'BURN'],
      desc: 'EVOLUTION! Bound demons erupt in explosive lotus firebursts (+65% AoE damage) on vine & Fire Wall ticks!',
      apply: g => { RUN.evos.wildfireBlossom = (RUN.evos.wildfireBlossom || 0) + 1; RUN.evos.fireWall += 1; RUN.evos.natureBind += 1; }
    },
    {
      id: 'glacialMeteor', rarity: 'legendary', req: ['frostNova', 'starfallRain'],
      recipeHint: '❄️ Frost Nova + ☄️ Starfall Rain',
      name: '🧊 Glacial Meteor Shower', tags: ['LEGEND', 'FROST'],
      desc: 'EVOLUTION! Every Starfall comet triggers a freezing Frost shockwave & cracks 1 Elite Shield!',
      apply: g => { RUN.evos.glacialMeteor = (RUN.evos.glacialMeteor || 0) + 1; RUN.evos.frostNova += 1; RUN.evos.starfallRain += 1; }
    },
    // v7.2 Hero-Specific ★ Legendary Evolutions (unlocks Wave 4+ with 2+ skills for your active Solo Hero)
    {
      id: 'heroLeg_kai', rarity: 'legendary', heroId: 'kai', req: [],
      recipeHint: 'Hero Kai Signature (Wave 4+)',
      name: '💻 Sovereign Code Matrix', tags: ['HERO ★', 'KAI'],
      desc: 'HERO LEGENDARY! +35% Power, +20% Crit, +1 Multi-Shot & faster skill rhythm!',
      apply: g => { RUN.evos.heroLeg_kai = 1; g.powerMult *= 1.35; g.critBonus += 0.20; g.multi += 1; g.cdMult *= 0.86; }
    },
    {
      id: 'heroLeg_aurelius', rarity: 'legendary', heroId: 'aurelius', req: [],
      recipeHint: 'Aurelius Signature (Wave 4+)',
      name: '☀️ Solar Emperor Aegis', tags: ['HERO ★', 'SOLAR'],
      desc: 'HERO LEGENDARY! +65 Max HP (full heal), +35% Power, +15% Attack Speed & Dash Trail +2!',
      apply: g => { RUN.evos.heroLeg_aurelius = 1; g.maxHp += 65; g.hp = g.maxHp; g.powerMult *= 1.35; g.cdMult *= 0.85; RUN.evos.dashTrail = (RUN.evos.dashTrail || 0) + 2; }
    },
    {
      id: 'heroLeg_wizard', rarity: 'legendary', heroId: 'wizard', req: [],
      recipeHint: 'Great Wizard Signature (Wave 4+)',
      name: '📖 Astral Archmage Tome', tags: ['HERO ★', 'ARCANE'],
      desc: 'HERO LEGENDARY! +40% Power, +1 Pierce, +1 Multi-Shot & +30 Max MP (instant full MP)!',
      apply: g => { RUN.evos.heroLeg_wizard = 1; g.powerMult *= 1.40; g.pierce += 1; g.multi += 1; g.maxMp += 30; g.mp = g.maxMp; }
    },
    {
      id: 'heroLeg_hana', rarity: 'legendary', heroId: 'hana', req: [],
      recipeHint: 'Hana Signature (Wave 4+)',
      name: '🌸 Thousand-Petal Tempest', tags: ['HERO ★', 'WIND'],
      desc: 'HERO LEGENDARY! +28% Attack Speed, +25% Power, +1 Splash & +18% Crit Chance!',
      apply: g => { RUN.evos.heroLeg_hana = 1; g.cdMult *= 0.78; g.powerMult *= 1.25; g.splash += 1; g.critBonus += 0.18; }
    },
    {
      id: 'heroLeg_kibo', rarity: 'legendary', heroId: 'kibo', req: [],
      recipeHint: 'Kibo Signature (Wave 4+)',
      name: '🏹 Emerald Skywarden Bow', tags: ['HERO ★', 'PIERCE'],
      desc: 'HERO LEGENDARY! +2 Pierce, +1 Multi-Shot, +30% Power & +16% Attack Speed!',
      apply: g => { RUN.evos.heroLeg_kibo = 1; g.pierce += 2; g.multi += 1; g.powerMult *= 1.30; g.cdMult *= 0.86; }
    },
    {
      id: 'heroLeg_momo', rarity: 'legendary', heroId: 'momo', req: [],
      recipeHint: 'Momo Signature (Wave 4+)',
      name: '🪷 Celestial Lotus Encore', tags: ['HERO ★', 'HEAL'],
      desc: 'HERO LEGENDARY! +55 Max HP, +30% Power, +22% Slow Aura & +12 Heal every 3rd cast!',
      apply: g => { RUN.evos.heroLeg_momo = 1; g.maxHp += 55; g.hp = Math.min(g.maxHp, g.hp + 55); g.powerMult *= 1.30; g.slow = Math.min(0.65, g.slow + 0.22); g.healWave += 12; }
    },
    {
      id: 'heroLeg_noctis', rarity: 'legendary', heroId: 'noctis', req: [],
      recipeHint: 'Noctis Signature (Wave 4+)',
      name: '🔔 Eclipse Bell Sovereign', tags: ['HERO ★', 'CRIT'],
      desc: 'HERO LEGENDARY! +32% Crit Chance, +35% Power, +1 Splash & +25 Max MP!',
      apply: g => { RUN.evos.heroLeg_noctis = 1; g.critBonus += 0.32; g.powerMult *= 1.35; g.splash += 1; g.maxMp += 25; g.mp = g.maxMp; }
    },
    {
      id: 'heroLeg_sora', rarity: 'legendary', heroId: 'sora', req: [],
      recipeHint: 'Sora Signature (Wave 4+)',
      name: '🌊 Tidal Dragon Sanctuary', tags: ['HERO ★', 'AEGIS'],
      desc: 'HERO LEGENDARY! +60 Max HP, +35% Power, +1 Shield Break & +20% Slow Aura!',
      apply: g => { RUN.evos.heroLeg_sora = 1; g.maxHp += 60; g.hp = Math.min(g.maxHp, g.hp + 60); g.powerMult *= 1.35; RUN.evos.shieldBreaker = (RUN.evos.shieldBreaker || 0) + 1; g.slow = Math.min(0.65, g.slow + 0.20); }
    },
  ];

  // ===== v6.0 PYTHONIA PET COMPANIONS (UNLOCKED STRICTLY AFTER WAVE 9 • 10% HERO LIVE BASE STATS) =====
  const PYTHONIA_PETS = [
    {
      id: 'string', name: 'String (str Pup)', sprite: 'pet_string', accent: '#10B981',
      tag: 'TEXT SPLASH', cd: 1.15, range: 215, splashR: 62,
      desc: 'Loyal Pythonia pup! Inherits 10% of Hero live ATK, SPD & Crit (+5% per level-up). Fires emerald bark bursts that splash nearby shadows.'
    },
    {
      id: 'mantis', name: 'Praying Mantis', sprite: 'pet_mantis', accent: '#2ECC71',
      tag: 'SWIFT SLASH', cd: 0.72, range: 170, splashR: 0,
      desc: 'Swift emerald blade-bug! Inherits 10% of Hero live stats (+5% per level-up). Rapid-strikes nearby demons and chips 1 Elite shield every 3rd hit.'
    },
    {
      id: 'ember', name: 'Ember (Baby Dragon)', sprite: 'pet_ember', accent: '#F97316',
      tag: 'FLAME NOVA', cd: 1.45, range: 230, splashR: 78,
      desc: '1-headed ruby baby dragon! Inherits 10% of Hero live stats (+5% per level-up). Puffs blazing AoE fireballs that singe packs of shadows.'
    },
    {
      id: 'droplet', name: 'Droplet (float)', sprite: 'pet_droplet', accent: '#38BDF8',
      tag: 'SLOW BUBBLE', cd: 1.05, range: 245, splashR: 48,
      desc: 'Floating aqua spirit! Inherits 10% of Hero live stats (+5% per level-up). Launches soothing water bubbles that slow demons by 25%.'
    },
    {
      id: 'truthgem', name: 'Truth Gem (bool)', sprite: 'pet_truthgem', accent: '#FDE047',
      tag: 'CRIT PRISM', cd: 1.20, range: 260, splashR: 0,
      desc: 'Flashing crystalline prism! Inherits 10% of Hero live stats (+5% per level-up), zaps crisp truth beams, and grants Hero +8% Crit Joy aura!'
    },
  ];
  const HERO_SIGNATURE_PET = {
    kai: 'string', aurelius: 'ember', wizard: 'truthgem', hana: 'mantis',
    kibo: 'mantis', sora: 'droplet', momo: 'truthgem', noctis: 'droplet',
  };
  function summonOrUpgradePetForHero(heroId) {
    if (!RUN) return;
    RUN.pets = RUN.pets || [];
    const petId = HERO_SIGNATURE_PET[heroId] || 'string';
    const pDef = PYTHONIA_PETS.find(p => p.id === petId) || PYTHONIA_PETS[0];
    const existing = RUN.pets.find(p => p.def.id === pDef.id);
    if (existing) {
      existing.lv += 1;
      existing.maxHp = Math.round(existing.maxHp * 1.22);
      existing.hp = existing.maxHp;
      existing.downed = false;
      existing.reviveProgress = 0;
      existing.attackPop = 1.4;
      showToast(`🐾 ${existing.def.name} Lv.${existing.lv} upgraded & revived!`);
    } else if (RUN.pets.length < 3) {
      RUN.pets.push(makePetInstance(pDef, RUN.pets.length));
      showToast(`🐾 ${pDef.name} summoned! Stand in its circle to revive if downed.`);
    } else {
      const targetPet = RUN.pets[0];
      targetPet.lv += 1;
      targetPet.maxHp = Math.round(targetPet.maxHp * 1.22);
      targetPet.hp = targetPet.maxHp;
      targetPet.downed = false;
      targetPet.reviveProgress = 0;
      showToast(`🐾 ${targetPet.def.name} Lv.${targetPet.lv} upgraded & revived!`);
    }
  }

  function makePetInstance(def, idx) {
    const lead = (RUN && RUN.squad[0]) ? RUN.squad[0] : { x: LOG_W / 2, y: 540, maxHp: 220 };
    const ang = -Math.PI * 0.75 + idx * 1.45;
    const baseHp = Math.max(60, Math.round((lead.maxHp || 220) * 0.34));
    return {
      def,
      lv: 1,
      x: Math.max(40, Math.min(LOG_W - 40, lead.x + Math.cos(ang) * 56)),
      y: Math.max(165, Math.min(LOG_H - 110, lead.y + Math.sin(ang) * 36)),
      vx: 0,
      vy: 0,
      hp: baseHp,
      maxHp: baseHp,
      invuln: 0.8,
      hitFlash: 0,
      downed: false,
      reviveProgress: 0,
      reviveNeed: 2.2,
      roamAng: Math.random() * Math.PI * 2,
      roamTimer: 0.8 + Math.random() * 1.2,
      facing: 1,
      cd: 0.35 + idx * 0.15,
      hitCount: 0,
      hopPhase: idx * 1.9,
      attackPop: 0,
      orbitSlot: idx,
    };
  }

  // Cached 45° Ben-Day Halftone Patterns for Marvel 6-Layer FX
  const HT_DARK_C = document.createElement('canvas');
  HT_DARK_C.width = 16; HT_DARK_C.height = 16;
  (() => {
    const h = HT_DARK_C.getContext('2d');
    h.fillStyle = 'rgba(13,14,18,0.28)';
    h.beginPath(); h.arc(4, 4, 2.3, 0, Math.PI * 2); h.fill();
    h.beginPath(); h.arc(12, 12, 2.3, 0, Math.PI * 2); h.fill();
  })();
  const HT_WHITE_C = document.createElement('canvas');
  HT_WHITE_C.width = 14; HT_WHITE_C.height = 14;
  (() => {
    const h = HT_WHITE_C.getContext('2d');
    h.fillStyle = 'rgba(255,255,255,0.22)';
    h.beginPath(); h.arc(3.5, 3.5, 1.8, 0, Math.PI * 2); h.fill();
    h.beginPath(); h.arc(10.5, 10.5, 1.8, 0, Math.PI * 2); h.fill();
  })();
  let HT_DARK_PAT = null, HT_WHITE_PAT = null;

  function spawnKirbyKrackle(x, y, count = 14, rimColor = '#FDE047', spread = 1.0) {
    if (!RUN) return;
    const pf = getPerfPreset();
    const scaled = Math.max(2, Math.round(count * (pf.particleScale || 1)));
    const maxK = pf.maxKrackle || 52;
    for (let i = 0; i < scaled; i++) {
      if (RUN.krackle.length >= maxK) RUN.krackle.shift();
      const ang = Math.random() * Math.PI * 2;
      const spd = (45 + Math.random() * 145) * spread;
      RUN.krackle.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 18,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 4 + Math.random() * 9.0,
        rim: i % 3 === 0 ? '#FFFFFF' : rimColor,
        t: 0,
        dur: 0.34 + Math.random() * 0.26,
      });
    }
  }

  function spawnInkSplatter(x, y, count = 14, color = '#0D0E12', speedMult = 1.0) {
    if (!RUN) return;
    const pf = getPerfPreset();
    const scaled = Math.max(2, Math.round(count * (pf.particleScale || 1)));
    const maxD = pf.maxDroplets || 52;
    for (let i = 0; i < scaled; i++) {
      if (RUN.droplets.length >= maxD) RUN.droplets.shift();
      const ang = Math.random() * Math.PI * 2;
      const spd = (90 + Math.random() * 200) * speedMult;
      RUN.droplets.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        len: 5 + Math.random() * 9.5,
        w: 2.2 + Math.random() * 3.2,
        color: i % 4 === 0 ? '#FFFFFF' : color,
        t: 0,
        dur: 0.32 + Math.random() * 0.24,
      });
    }
  }

  function spawnGroundCracks(x, y, radius = 108) {
    if (!RUN) return;
    if (RUN.cracks.length >= 6) RUN.cracks.shift();
    const segs = [];
    for (let b = 0; b < 7; b++) {
      const baseA = (Math.PI * 2 * b) / 7 + (Math.random() - 0.5) * 0.35;
      const pts = [{ x, y }];
      let cx = x, cy = y;
      for (let s = 1; s <= 4; s++) {
        const a = baseA + (Math.random() - 0.5) * 0.45;
        const step = (radius / 4) * (0.75 + Math.random() * 0.5);
        cx += Math.cos(a) * step;
        cy += Math.sin(a) * step * 0.65;
        pts.push({ x: cx, y: cy });
      }
      segs.push(pts);
    }
    RUN.cracks.push({ segs, t: 0, dur: 1.8 });
  }

  function spawnComicPop(x, y, word, color = '#FDE047', scale = 1.0, starburst = true) {
    if (!RUN) return;
    if (RUN.comicFx.length >= 6) RUN.comicFx.shift();
    RUN.comicFx.push({
      x: Math.max(70, Math.min(LOG_W - 70, x)),
      y: Math.max(92, Math.min(LOG_H - 96, y)),
      word,
      color,
      scale,
      starburst,
      rot: (Math.random() - 0.5) * 0.28,
      t: 0,
      dur: 0.72,
    });
  }

  function damagePet(pet, dmg) {
    if (!RUN || !pet || pet.downed || pet.invuln > 0) return;
    const actual = Math.max(6, Math.round(dmg * 0.68));
    pet.hp = Math.max(0, pet.hp - actual);
    pet.invuln = 0.65;
    pet.hitFlash = 0.16;
    if (RUN.floats.length < 36) {
      RUN.floats.push({ x: pet.x, y: pet.y - 44, vy: -36, text: `-${actual}`, color: '#FDA4AF', t: 0, dur: 0.72, big: false });
    }
    if (pet.hp <= 0) {
      pet.downed = true;
      pet.reviveProgress = 0;
      spawnDustPuff(pet.x, pet.y, 6, '#FFFFFF', 22, 1.0);
      spawnComicPop(pet.x, pet.y - 24, 'OOF!', '#FDA4AF', 0.85, true);
      showToast(`🐾 ${pet.def.name} fell! Stand inside its Revive Circle to re-summon!`);
    }
  }

  function makeGuardianInstance(def, slotIdx) {
    const metaLv = SAVE.heroes[def.id].lv;
    const angles = [-0.75, 0.75, -1.45, 1.45];
    const a = angles[slotIdx % 4];
    const dist = def.role === 'melee' ? 145 : 95;
    const isCap = !!(RUN && RUN.captureMode && window.DMP_CAP);
    const spawnX = isCap ? (window.DMP_CAP.PLAYER_SPAWN.x + slotIdx * 24) : (STATUE_POS.x + Math.sin(a) * dist);
    const spawnY = isCap ? (window.DMP_CAP.PLAYER_SPAWN.y + (slotIdx === 0 ? 0 : 28)) : (STATUE_POS.y - Math.cos(a) * dist * 0.7 - 40);
    return {
      def,
      slotIdx,
      x: spawnX,
      y: spawnY,
      homeX: spawnX,
      homeY: spawnY,
      facing: 1,
      cd: 0.2,
      powerMult: (1 + metaLv * 0.14) * getHeroMastery(def.id).powerBonus,
      cdMult: 1,
      range: def.range,
      splash: def.role === 'melee' ? 1 : 0,
      multi: 1,
      pierce: 0,
      slow: def.id === 'hana' ? 0.18 : 0,
      knockback: def.id === 'sora' ? 10 : 0,
      critBonus: 0.08,
      healWave: 0,
      casts: 0,
      upgradesTaken: 0,
      bobPhase: Math.random() * Math.PI * 2,
      walkPhase: Math.random() * Math.PI * 2,
      auraPhase: Math.random() * Math.PI * 2,
      popScale: 1.35,
      sx: 1,
      sy: 1,
      speed: 0,
      animState: 'idle',
      animT: 0,
      atkDx: 0,
      atkDy: -1,
      castFlash: 0,
      stepDustCd: 0,
      hp: def.role === 'melee' ? 240 : 170,
      maxHp: def.role === 'melee' ? 240 : 170,
      mp: 70 + (SAVE.statue.mpRank || 0) * 10,
      maxMp: 100 + (SAVE.statue.mpRank || 0) * 10,
      meditateTimer: 0,
      invuln: 0,
      totalPurify: 0,
      frameAcc: 0,
      animFrame: 0,
    };
  }

  function getActiveSynergies() {
    if (!RUN) return [];
    const counts = {};
    RUN.squad.forEach(g => { counts[g.def.faction] = (counts[g.def.faction] || 0) + 1; });
    const out = [];
    if (counts.Sunbeam >= 2) out.push({ name: 'Sunbeam Radiance', bonus: '+18% Squad Purify' });
    if (counts.Moonlight >= 2) out.push({ name: 'Moonlight Harmony', bonus: '+18% Cast Tempo' });
    if (counts.Blossom >= 2) out.push({ name: 'Blossom Chorus', bonus: '+20% Slow & Crit Joy' });
    if (counts.Lotus >= 2) out.push({ name: 'Lotus Serenity', bonus: '+60 HP / Wave' });
    return out;
  }

  // ===== TWO-MODE COMIC DRAFT (WAVE 0 SUMMON vs WAVE 1+ UPGRADE) =====
  function generateDraftOptions(mode) {
    if (mode === 'pet') {
      const ownedMap = new Map((RUN.pets || []).map(p => [p.def.id, p]));
      const canRecruitNew = (RUN.pets || []).length < 3;
      const pool = canRecruitNew ? [...PYTHONIA_PETS] : PYTHONIA_PETS.filter(p => ownedMap.has(p.id));
      let picks = [];
      if (RUN.petDraftCount === 0 && !ownedMap.has('string')) {
        const strPet = PYTHONIA_PETS.find(p => p.id === 'string');
        const others = pool.filter(p => p.id !== 'string').sort(() => Math.random() - 0.5);
        picks = [strPet, ...others.slice(0, 2)];
      } else {
        picks = pool.sort(() => Math.random() - 0.5).slice(0, 3);
      }
      return picks.map(p => ({ type: 'pet', pet: p, owned: ownedMap.get(p.id) || null }));
    }
    if (mode === 'wave0' || mode === 'partner' || (mode === 'recruit' && RUN.squad.length < 2)) {
      const owned = new Set(RUN.squad.map(g => g.def.id));
      const avail = GUARDIAN_DEFS.filter(h => !owned.has(h.id));
      // Guarantee Hero Kai or Great Wizard in Wave 0 opening choice!
      let picks = [];
      if (mode === 'wave0') {
        const lead = getPreferredHeroDef();
        picks.push(lead);
        const altPool = avail.filter(h => h.id !== lead.id);
        const secondary = altPool.find(h => h.id === (lead.id === 'kai' ? 'aurelius' : 'kai')) || altPool[0];
        if (secondary) picks.push(secondary);
        const rest = altPool.filter(h => !picks.some(p => p.id === h.id)).sort(() => Math.random() - 0.5);
        picks.push(...rest.slice(0, Math.max(0, 3 - picks.length)));
      } else {
        picks = avail.sort(() => Math.random() - 0.5).slice(0, 3);
      }
      return picks.map(h => ({ type: 'summon', hero: h }));
    } else {
      const mainHero = RUN.squad[0];
      if (window.DMP_PACING && typeof window.DMP_PACING.curateDraftOptions === 'function' && mainHero) {
        return window.DMP_PACING.curateDraftOptions({
          wave: Math.max(1, RUN.wave || 1),
          lvl: RUN.lvl || 1,
          guardian: mainHero,
          pickedSkills: RUN.pickedSkills || [],
          evos: RUN.evos || {},
          soloEvos: SOLO_EVOLUTIONS,
          legendEvos: LEGENDARY_EVOLUTIONS,
          heroUpgrades: mainHero.def.upgrades || [],
          primarySkillKey: RUN.primarySkillKey,
        });
      }
      const pool = [];
      const unlockedLegends = [];
      if (mainHero) {
        LEGENDARY_EVOLUTIONS.forEach(leg => {
          if (RUN.evos[leg.id] > 0) return;
          if (leg.heroId) {
            const heroReady = leg.heroId === mainHero.def.id && (RUN.wave >= 4 || RUN.lvl >= 5) && (RUN.pickedSkills || []).length >= 2;
            if (heroReady) unlockedLegends.push({ type: 'upgrade', guardian: mainHero, upgrade: leg, rarity: 'legendary' });
          } else {
            const hasAll = leg.req.every(r => (RUN.evos[r] || 0) > 0);
            if (hasAll) unlockedLegends.push({ type: 'upgrade', guardian: mainHero, upgrade: leg, rarity: 'legendary' });
          }
        });
        SOLO_EVOLUTIONS.forEach(ev => pool.push({ type: 'upgrade', guardian: mainHero, upgrade: ev, rarity: ev.rarity || 'common' }));
      }
      const heroRarities = ['common', 'rare', 'epic'];
      RUN.squad.forEach(g => {
        g.def.upgrades.forEach((u, uIdx) => pool.push({
          type: 'upgrade', guardian: g, upgrade: u, rarity: u.rarity || heroRarities[Math.min(uIdx, 2)]
        }));
      });
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const chosen = unlockedLegends.slice(0, 1).concat(pool.slice(0, unlockedLegends.length > 0 ? 2 : 3));
      return chosen;
    }
  }

  let draftOpenedAt = 0;

  function openDraft(mode) {
    if (!RUN || RUN.ended) return;
    closeModal();
    releaseJoystick();
    RUN.draftMode = mode;
    RUN.draftOptions = generateDraftOptions(mode);
    paused = true;
    syncControlLabels();
    renderDraftModal();
    document.getElementById('modal-draft').classList.add('open');
  }

  function cleanUpgradeTitle(raw) {
    return String(raw || '').replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, '').trim() || String(raw || '');
  }

  function renderUpgradeEmblem(u, g) {
    const id = (u && u.id) || '';
    const tags = (u && u.tags) || [];
    const nameLow = String((u && u.name) || '').toLowerCase();
    const icons = {
      vitality: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7-4.6-9.2-8.7C1.1 9 2.7 5 6.4 5c2.1 0 3.7 1.1 4.6 2.6.9-1.5 2.5-2.6 4.6-2.6 3.7 0 5.3 4 3.6 7.3C19 16.4 12 21 12 21z"/></svg>',
      mpSiphon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5zm-2 13.5a2 2 0 0 1-1.8-2.2c.2-1.2 1-2.5 1.8-3.7 0 0 .3 2.5 1.1 3.7.5.8-.1 2.2-1.1 2.2z"/></svg>',
      dashTrail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M2 13h15a3 3 0 1 1-3 3"/><path d="M5 18h6"/></svg>',
      twinCast: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 2 3 13h5l-1 9 8-12h-5l1-8z"/><path d="M18 4l-4 7h3.5L16.5 18 22 10h-3.5L18 4z" opacity="0.82"/></svg>',
      chainSpark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 13h6l-1 9 11-13h-6l-1-7z"/></svg>',
      shieldBreaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 4 5v6c0 5.2 3.4 9.5 8 11 4.6-1.5 8-5.8 8-11V5l-8-3z"/><path d="m12 6-2 4 3 2-2 5"/></svg>',
      elecSparks: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h6.5L9.5 22 20 10h-6.5L13 2z"/></svg>',
      natureBind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22V10"/><path d="M12 10C12 5 16.5 3 21 3c0 4.5-2 9-9 9"/><path d="M12 14C12 9.5 8 7 3 7c0 4.5 2.5 8 9 7"/></svg>',
      fireWall: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.5 2c.5 3.6-2.3 5.5-2.3 8.2 0 1.4 1 2.4 2.2 2.4 1.5 0 2.6-1.4 2.5-3.4 2.3 1.7 3.6 4.1 3.6 6.6A6.5 6.5 0 0 1 12 22a6.5 6.5 0 0 1-6.5-6.4c0-3.2 2-5.6 4.4-8.1C11.1 6.2 12 4.3 12.5 2z"/></svg>',
      runeCast: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="12 4.5 18.5 16 5.5 16"/><circle cx="12" cy="12.5" r="2.2" fill="currentColor"/></svg>',
      frostNova: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="2" x2="12" y2="22"/><line x1="3.5" y1="7" x2="20.5" y2="17"/><line x1="20.5" y1="7" x2="3.5" y2="17"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
      starfallRain: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 5.5 6 .6-4.5 4 1.3 5.9L12 15l-5.2 3 1.3-5.9-4.5-4 6-.6L12 2z"/></svg>',
      legend: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18zm1 2h16v2H4v-2z"/></svg>',
      spell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
      enhance: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><polyline points="6 11 12 5 18 11"/><path d="M5 19h14"/></svg>',
      summon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="7.5" cy="9.5" r="2.1"/><circle cx="12" cy="7.2" r="2.2"/><circle cx="16.5" cy="9.5" r="2.1"/><path d="M12 11.2c-3.1 0-5.6 2.2-5.6 4.7 0 1.6 1.2 2.8 2.9 2.8 1.1 0 1.9-.4 2.7-.4s1.6.4 2.7.4c1.7 0 2.9-1.2 2.9-2.8 0-2.5-2.5-4.7-5.6-4.7z"/></svg>',
    };
    if (icons[id]) return icons[id];
    if ((u && u.rarity) === 'legendary' || tags.includes('LEGEND')) return icons.legend;
    if (tags.includes('Summon') || nameLow.includes('pup') || nameLow.includes('echo') || nameLow.includes('pet')) return icons.summon;
    if (tags.includes('SIGIL') || nameLow.includes('rune')) return icons.runeCast;
    if (tags.includes('ARC') || nameLow.includes('spark') || nameLow.includes('storm')) return icons.elecSparks;
    if (tags.includes('BURN') || nameLow.includes('fire') || nameLow.includes('solar')) return icons.fireWall;
    if (tags.includes('FROST') || nameLow.includes('frost') || nameLow.includes('ice')) return icons.frostNova;
    if (tags.includes('ROOT') || nameLow.includes('vine') || nameLow.includes('petal') || nameLow.includes('bloom')) return icons.natureBind;
    if (tags.includes('METEOR') || nameLow.includes('star') || nameLow.includes('comet')) return icons.starfallRain;
    if (tags.includes('Ground') || tags.includes('Spell') || nameLow.includes('compass') || nameLow.includes('field')) return icons.spell;
    if (tags.includes('Enhance') || nameLow.includes('surge') || nameLow.includes('power')) return icons.enhance;
    return icons.starfallRain;
  }

  function renderDraftModal() {
    draftOpenedAt = performance.now();
    const isSummon = RUN.draftMode === 'wave0' || RUN.draftMode === 'partner' || RUN.draftMode === 'recruit' || RUN.draftMode === 'pet';
    document.getElementById('draft-header-title').textContent =
      RUN.draftMode === 'wave0' ? 'Choose Your Guardian' :
      RUN.draftMode === 'pet' ? 'Summon a Roaming Companion' :
      RUN.draftMode === 'partner' ? 'Summon Auto Ally' :
      RUN.draftMode === 'recruit' ? 'Recruit a Guardian' : 'Choose an Evolution';
    const rLeg = document.getElementById('draft-rarity-legend');
    if (rLeg) rLeg.style.display = isSummon ? 'none' : 'flex';

    const row = document.getElementById('draft-cards-row');
    row.innerHTML = RUN.draftOptions.map((opt, idx) => {
      if (opt.type === 'pet') {
        const p = opt.pet;
        const nextLv = opt.owned ? opt.owned.lv + 1 : 1;
        const pct = 10 + (nextLv - 1) * 5;
        return `<div class="draft-card" data-pick="${idx}" title="Press ${idx + 1} to select" style="border-color:${p.accent};">
          <div class="draft-card-art">
            <span class="draft-key-badge" aria-hidden="true">${idx + 1}</span>
            <button class="draft-info-btn" data-info="${idx}" aria-label="Show Pet Details">i</button>
            <img src="${ASSETS_DATA[p.sprite]}" alt="${p.name}" style="object-fit:contain; padding:4px;">
            <span class="hc-lv">${opt.owned ? `Lv.${nextLv}` : 'New'}</span>
          </div>
          <div class="draft-card-title">${p.name}</div>
          <div class="draft-skill-line">${pct}% Hero Stats</div>
          <div class="draft-meta-line">${p.tag} · Pythonia</div>
        </div>`;
      } else if (opt.type === 'summon') {
        const h = opt.hero;
        const lv = SAVE.heroes[h.id].lv;
        const isLead = RUN.draftMode === 'wave0' && h.id === SAVE.preferredHero;
        return `<div class="draft-card ${isLead ? 'lead-pick' : ''}" data-pick="${idx}" title="Press ${idx + 1} to select">
          <div class="draft-card-art">
            <span class="draft-key-badge" aria-hidden="true">${idx + 1}</span>
            <button class="draft-info-btn" data-info="${idx}" aria-label="Show Skill Details">i</button>
            <img src="${ASSETS_DATA[h.sprite]}" alt="${h.name}">
            <span class="hc-lv">Lv.${lv}</span>
          </div>
          ${isLead ? '<div class="draft-lead-kicker">Bonded Lead</div>' : ''}
          <div class="draft-card-title">${h.name}</div>
          <div class="skill-icon-circle" style="${skillIconBgStyle(h.iconIdx, 44)}; width:44px; height:44px;"></div>
          <div class="draft-skill-line">${h.skill}</div>
          <div class="draft-meta-line"><span class="tag-chip ${h.faction}">${h.faction}</span> · ${h.cls}</div>
        </div>`;
      } else {
        const g = opt.guardian;
        const u = opt.upgrade;
        const r = opt.rarity || u.rarity || 'common';
        const rLabel = r === 'legendary' ? '★ Legend' : r.charAt(0).toUpperCase() + r.slice(1);
        const sKey = u.id || `${g.def.id}:${u.name}`;
        const ownedSk = (RUN.pickedSkills || []).find(s => s.key === sKey);
        const nextLv = ownedSk ? ownedSk.lv + 1 : 1;
        const isAwaken = ownedSk && nextLv === 3;
        const isSignature = !!ownedSk && sKey === RUN.primarySkillKey;
        const lvPill = ownedSk
          ? `<span class="evo-lv-pill${isAwaken ? ' awaken' : ''}">${isAwaken ? '★ Lv.3 Awaken' : `Lv.${ownedSk.lv}→${nextLv}`}</span>`
          : '';
        const roleRibbon = isAwaken
          ? '<span class="evo-role-ribbon awaken">★ Awaken Tier</span>'
          : isSignature
            ? '<span class="evo-role-ribbon signature">1st Skill</span>'
            : ownedSk
              ? '<span class="evo-role-ribbon mastery">Rank Up</span>'
              : '';
        const cleanTitle = cleanUpgradeTitle(u.name);
        const hasSynergy = u.recipeHint && (u.recipeHint.includes('→') || u.recipeHint.includes('+'));
        const footHtml = hasSynergy
          ? `<div class="evo-synergy-line">${u.recipeHint}</div>`
          : `<div class="evo-tags-line">${(u.tags || ['Upgrade']).join(' · ')}</div>`;
        return `<div class="draft-card wave1 rarity-${r}${isSignature || isAwaken ? ' is-signature' : ''}" data-pick="${idx}" title="Press ${idx + 1} to select">
          <div class="evo-card-head">
            <span class="evo-head-key" aria-hidden="true">${idx + 1}</span>
            <div class="evo-head-mid">
              <span class="evo-rarity-txt">${rLabel}</span>
              ${lvPill}
            </div>
            <button class="evo-info-btn" data-info="${idx}" aria-label="Show Skill Details">i</button>
          </div>
          <div class="evo-art-stage">
            ${roleRibbon}
            <div class="evo-emblem-wrap">
              <div class="evo-emblem-ring">${renderUpgradeEmblem(u, g)}</div>
              <span class="evo-hero-pip" title="${g.def.name}"><img src="${ASSETS_DATA[g.def.sprite]}" alt="${g.def.name}"></span>
            </div>
          </div>
          <div class="evo-card-body">
            <div class="evo-card-title">${cleanTitle}</div>
            <div class="evo-card-desc">${u.desc || ''}</div>
          </div>
          <div class="evo-card-foot">${footHtml}</div>
        </div>`;
      }
    }).join('');

    row.querySelectorAll('[data-pick]').forEach(card => {
      card.addEventListener('click', () => applyDraftPick(Number(card.dataset.pick)));
    });
    row.querySelectorAll('[data-info]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const opt = RUN.draftOptions[Number(btn.dataset.info)];
        if (opt.type === 'pet') {
          const nextLv = opt.owned ? opt.owned.lv + 1 : 1;
          const pct = 10 + (nextLv - 1) * 5;
          openModal(`🐾 ${opt.pet.name}`, `<strong>Pythonia Pet • ${opt.pet.tag} (${pct}% Hero Stats)</strong><br><br>${opt.pet.desc}`);
        } else if (opt.type === 'summon') {
          openModal(opt.hero.name, `<strong>${opt.hero.faction} • ${opt.hero.cls}</strong><br><br>${opt.hero.desc}`);
        } else {
          openModal(opt.upgrade.name, `<strong>${opt.guardian.def.name} Upgrade</strong><br><br>${opt.upgrade.desc}`);
        }
      });
    });

    document.getElementById('draft-ref-cnt').textContent = RUN.refreshLeft;
    document.getElementById('btn-draft-refresh').disabled = RUN.refreshLeft <= 0;
    const allBtn = document.getElementById('btn-draft-all');
    if (isSummon) {
      allBtn.style.display = 'none';
    } else {
      allBtn.style.display = 'inline-flex';
      document.getElementById('draft-all-cnt').textContent = RUN.allLeft;
      allBtn.disabled = RUN.allLeft <= 0;
    }
  }

  function applyDraftPick(idx, takeAll = false) {
    AudioFX.click();
    const picks = takeAll ? RUN.draftOptions : [RUN.draftOptions[idx]];
    picks.forEach(opt => {
      if (opt.type === 'pet') {
        RUN.petDraftCount = (RUN.petDraftCount || 0) + 1;
        const existing = RUN.pets.find(p => p.def.id === opt.pet.id);
        if (existing) {
          existing.lv += 1;
          existing.maxHp = Math.round(existing.maxHp * 1.22);
          existing.hp = existing.maxHp;
          existing.downed = false;
          existing.reviveProgress = 0;
          existing.attackPop = 1.4;
          const pct = 10 + (existing.lv - 1) * 5;
          showToast(`🐾 ${existing.def.name} Lv.${existing.lv}! Now inherits ${pct}% Hero stats & full HP!`);
        } else {
          RUN.pets.push(makePetInstance(opt.pet, RUN.pets.length));
          showToast(`🐾 ${opt.pet.name} joined your side (10% Hero live stats)!`);
        }
      } else if (opt.type === 'summon') {
        const newG = makeGuardianInstance(opt.hero, RUN.squad.length);
        const hm = getHeroMastery(opt.hero.id);
        if (hm.mpBonus > 0) { newG.maxMp = (newG.maxMp || 100) + hm.mpBonus; newG.mp = newG.maxMp; }
        if (RUN.squad.length === 0 && hm.rerollBonus > 0) { RUN.refreshLeft += hm.rerollBonus; }
        if (RUN.dailyMod) {
          if (RUN.dailyMod.id === 'hyper_tempo') newG.cdMult *= 0.80;
          if (RUN.dailyMod.id === 'arcane_focus') { newG.maxMp = (newG.maxMp || 100) + 25; newG.mp = newG.maxMp; }
          if (RUN.dailyMod.id === 'sanctuary_iron') { newG.maxHp += 40; newG.hp = newG.maxHp; }
        }
        RUN.squad.push(newG);
      } else {
        opt.upgrade.apply(opt.guardian);
        if ((opt.upgrade.tags || []).includes('Summon') && opt.guardian && opt.guardian.def) {
          summonOrUpgradePetForHero(opt.guardian.def.id);
        }
        opt.guardian.upgradesTaken += 1;
        opt.guardian.popScale = 1.3;
        RUN.pickedSkills = RUN.pickedSkills || [];
        const u = opt.upgrade;
        const key = u.id || `${opt.guardian.def.id}:${u.name}`;
        const existing = RUN.pickedSkills.find(s => s.key === key);
        let newSkillLv = 1;
        if (existing) {
          existing.lv += 1;
          newSkillLv = existing.lv;
        } else {
          const firstTok = (u.name || '').trim().split(/\s+/)[0];
          const isEmoji = /[^A-Za-z0-9]/.test(firstTok) && firstTok.length <= 4;
          const tagIcons = { Summon: '🐾', Ground: '🌋', Spell: '🔮', Enhance: '⚔️', SKILL: '⚡', DASH: '💨', MP: '💧', ARC: '⛓️', ELITE: '🛡️', HP: '❤️', LEGEND: '🌟' };
          const icon = isEmoji ? firstTok : (tagIcons[(u.tags || [])[0]] || '✨');
          RUN.pickedSkills.push({
            key,
            icon,
            name: u.name,
            desc: u.desc,
            rarity: opt.rarity || u.rarity || 'common',
            lv: 1,
          });
          if (!RUN.primarySkillKey) RUN.primarySkillKey = key;
        }
        if ((opt.rarity === 'legendary' || u.rarity === 'legendary') && u.id) {
          ensureCodexState();
          SAVE.codex.discoveredEvos[u.id] = true;
          persistSave();
        }
        // Instant Showcase Cast + Spotlight Banner so the player immediately SEES their picked skill!
        if (!takeAll || opt === picks[0]) {
          triggerSkillShowcase(u, newSkillLv, opt.guardian);
        }
      }
    });
    document.getElementById('modal-draft').classList.remove('open');
    // v3.0 Pure Solo Action: Start Wave 1 immediately with your chosen Hero!
    if (RUN.pendingDrafts && RUN.pendingDrafts.length > 0) {
      AudioFX.levelUp();
      openDraft(RUN.pendingDrafts.shift());
      return;
    }
    paused = false;
    document.body.dataset.state = 'playing';
    syncControlLabels();
    if (RUN.wave === 0) {
      RUN.controlledSlot = 0;
      const sw = RUN.startWave || 1;
      if (sw > 1) {
        RUN.wave = sw - 1;
        const testBoostLv = Math.min(12, Math.max(1, sw - 1));
        RUN.lvl = testBoostLv;
        RUN.xpNext = xpNeededForLevel(RUN.lvl);
        const h0 = RUN.squad[0];
        if (h0) {
          h0.powerMult += (testBoostLv - 1) * 0.14;
          h0.maxHp += (testBoostLv - 1) * 20;
          h0.hp = h0.maxHp;
        }
      }
      if (RUN.captureMode) {
        RUN.wave = 1;
        RUN.waveActive = true;
        showToast('🏯 Shrine Domination (5:00): Hold Shrines A–E (15s capture) & stop Boss Raids!');
      } else {
        startNextWave();
        showToast(sw > 1
          ? `🧪 Test Jump: Wave ${sw} (Lv.${RUN.lvl} ${RUN.squad[0].def.name})!`
          : RUN.tdMode
            ? `🏮 Lantern Tower Defense: Tap Stone Pads to build towers! Stand nearby for +32% Inspire!`
            : `⚔️ Solo Action: ${RUN.squad[0].def.name}! Use 1/2/3 Skills (MP) & Shift Dash!`);
      }
    }
    syncBattleHUD();
  }

  // ===== SKILL SHOWCASE, SIGNATURE OVERDRIVE & SURPRISE BATTLEFIELD TWISTS =====
  function showSkillSpotlightBanner(title, kicker, isAwakened = false) {
    const el = document.getElementById('skill-spotlight-banner');
    if (!el) return;
    el.classList.toggle('awakened', !!isAwakened);
    el.innerHTML = `<span class="spot-kicker">${kicker}</span><span>${title}</span>`;
    el.setAttribute('aria-hidden', 'false');
    el.classList.add('show');
    clearTimeout(showSkillSpotlightBanner._timer);
    showSkillSpotlightBanner._timer = setTimeout(() => {
      el.classList.remove('show');
      el.setAttribute('aria-hidden', 'true');
    }, 3600);
  }

  function triggerSkillShowcase(u, newLv, g) {
    if (!RUN || !u) return;
    const cleanName = cleanUpgradeTitle(u.name);
    const isAwakened = newLv === 3;
    const kicker = isAwakened ? '★ AWAKENED Lv.3' : (newLv > 1 ? `RANK UP Lv.${newLv}` : 'NEW SKILL');
    showSkillSpotlightBanner(cleanName, kicker, isAwakened);
    const hero = g || RUN.squad[0];
    if (hero) {
      RUN.rings.push({ x: hero.x, y: hero.y, r: 10, maxR: isAwakened ? 150 : 95, color: isAwakened ? '#FDE047' : '#38BDF8', t: 0, dur: 0.46 });
      spawnSparkles(hero.x, hero.y - 24, isAwakened ? 14 : 7, isAwakened ? '#FDE047' : '#7DD3FC');
      RUN.floats.push({
        x: hero.x, y: hero.y - 70, vy: -34,
        text: isAwakened ? `★ ${cleanName} AWAKENED!` : `✨ ${cleanName} Lv.${newLv}`,
        color: isAwakened ? '#FDE047' : '#7DD3FC', t: 0, dur: 1.4, big: true
      });
    }
    // Immediately prime elemental auto-skill so player sees it cast right away!
    if (u.id && RUN.elemCds && Object.prototype.hasOwnProperty.call(RUN.elemCds, u.id)) {
      RUN.elemCds[u.id] = 0.14;
      if (u.id === 'frostNova' || u.id === 'starfallRain') {
        RUN.standStillTime = Math.max(RUN.standStillTime || 0, 0.7);
      }
    }
  }

  function activateSkillOverdrive(sec = 8.0, label = 'SKILL OVERDRIVE!') {
    if (!RUN) return;
    RUN.overdriveTimer = Math.max(RUN.overdriveTimer || 0, sec);
    AudioFX.feverIgnite();
    const g = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
    const prim = (RUN.pickedSkills || []).find(s => s.key === RUN.primarySkillKey) || (RUN.pickedSkills || [])[0];
    const skName = prim ? cleanUpgradeTitle(prim.name) : (g ? g.def.skill : 'Hero Skills');
    showSkillSpotlightBanner(`${skName} · 2.2x Tempo (${Math.round(sec)}s)`, '★ OVERDRIVE', true);
    if (g) {
      RUN.rings.push({ x: g.x, y: g.y, r: 12, maxR: 165, color: '#FDE047', t: 0, dur: 0.45 });
      spawnComicPop(g.x, g.y - 58, 'OVERDRIVE!', '#FDE047', 1.18, true);
      RUN.floats.push({ x: g.x, y: g.y - 78, vy: -38, text: `⚡ ${label}`, color: '#FDE047', t: 0, dur: 1.35, big: true });
    }
    // Instantly prime elemental cooldowns so the overdrive feels immediate!
    if (RUN.elemCds) {
      Object.keys(RUN.elemCds).forEach(k => {
        if ((RUN.evos && RUN.evos[k] > 0)) RUN.elemCds[k] = Math.min(RUN.elemCds[k], 0.25);
      });
    }
  }

  function spawnWaveTwistIfNeeded(dir) {
    if (!RUN) return;
    RUN.activeTwist = null;
    RUN.twistObj = null;
    RUN.twistMeteorCd = 0;
    RUN.twistMeteorsLeft = 0;
    RUN.twistBlitzChain = 0;
    if (!window.DMP_PACING || typeof window.DMP_PACING.pickWaveTwist !== 'function') return;
    const twist = window.DMP_PACING.pickWaveTwist({
      wave: RUN.wave,
      mode: RUN.mode,
      lastTwistId: RUN.lastTwistId,
    });
    if (!twist) return;
    RUN.activeTwist = Object.assign({}, twist, { completed: false, t: 0 });
    RUN.lastTwistId = twist.id;
    const scaleHp = Math.max(1, dir ? dir.hpMult : 1);

    if (twist.id === 'spirit_egg') {
      RUN.twistObj = {
        kind: 'spirit_egg',
        x: LOG_W * 0.5,
        y: 525,
        r: 28,
        warmRadius: 102,
        hp: 4,
        maxHp: 4,
        hatchProgress: 0,
        hatchNeed: 14.5,
        invuln: 1.5,
        hitFlash: 0,
        wobbleAmp: 0,
        warming: false,
        t: 0,
      };
    } else if (twist.id === 'resonance_bells') {
      RUN.twistObj = {
        kind: 'resonance_bells',
        nextIdx: 0,
        bells: [
          { x: 132, y: 355, rung: false, pulse: 0 },
          { x: 408, y: 355, rung: false, pulse: 0 },
          { x: 270, y: 565, rung: false, pulse: 0 },
        ],
        prismFlash: 0,
        t: 0,
        dur: 17,
      };
    } else if (twist.id === 'shadow_rift') {
      const rx = 145 + Math.random() * (LOG_W - 290);
      const ry = 310 + Math.random() * 140;
      const rHp = Math.round(240 * scaleHp);
      RUN.twistObj = { kind: 'shadow_rift', x: rx, y: ry, r: 42, hp: rHp, maxHp: rHp, spawnCd: 4.2, hitFlash: 0, t: 0, dur: 24 };
    } else if (twist.id === 'lantern_blitz') {
      const cx = LOG_W / 2;
      const cy = 410;
      const pts = [
        { x: cx, y: cy - 115 },
        { x: cx + 120, y: cy - 28 },
        { x: cx + 74, y: cy + 102 },
        { x: cx - 74, y: cy + 102 },
        { x: cx - 120, y: cy - 28 },
      ];
      pts.forEach((pt, idx) => {
        RUN.lanterns.push({ x: pt.x, y: pt.y, t: 0, dur: 24, blown: false, blitz: true, blitzIdx: idx });
      });
      RUN.twistObj = { kind: 'lantern_blitz', remaining: pts.length, total: pts.length, t: 0, dur: 24 };
    } else if (twist.id === 'vault_heist') {
      const fromLeft = Math.random() < 0.5;
      const vHp = Math.round(210 * scaleHp);
      RUN.twistObj = {
        kind: 'vault_heist',
        x: fromLeft ? 48 : LOG_W - 48,
        y: 260,
        vx: (fromLeft ? 1 : -1) * 44,
        vy: 14,
        r: 32,
        hp: vHp,
        maxHp: vHp,
        hitFlash: 0,
        t: 0,
        dur: 15,
      };
    } else if (twist.id === 'eclipse_counter') {
      RUN.twistMeteorsLeft = 6;
      RUN.twistMeteorCd = 1.4;
      RUN.twistObj = { kind: 'eclipse_counter', countered: 0, targetCount: 2, t: 0, dur: 18 };
    }
    showToast(`⚡ TWIST: ${twist.title} — ${twist.subtitle}`);
  }

  function damageTwistTarget(x, y, dmg, radius = 48) {
    if (!RUN || !RUN.twistObj || !RUN.activeTwist || RUN.activeTwist.completed) return false;
    const obj = RUN.twistObj;
    if (obj.kind !== 'shadow_rift' && obj.kind !== 'vault_heist') return false;
    if (Math.hypot(obj.x - x, obj.y - y) > (obj.r || 36) + radius) return false;
    const dealt = Math.max(12, Math.round(dmg));
    obj.hp = Math.max(0, obj.hp - dealt);
    obj.hitFlash = 0.14;
    spawnSparkles(obj.x, obj.y - 10, 4, obj.kind === 'shadow_rift' ? '#C084FC' : '#38BDF8');
    if (RUN.floats.length < 36) {
      RUN.floats.push({ x: obj.x + (Math.random() - 0.5) * 24, y: obj.y - 40, vy: -48, text: `-${dealt}`, color: '#FDE047', t: 0, dur: 0.65, big: false });
    }
    if (obj.hp <= 0) {
      RUN.activeTwist.completed = true;
      RUN.twistObj = null;
      AudioFX.bossClear();
      RUN.trauma = Math.min(1, RUN.trauma + 0.62);
      RUN.impactFlash = Math.max(RUN.impactFlash, 0.08);
      RUN.rings.push({ x: obj.x, y: obj.y, r: 16, maxR: 220, color: obj.kind === 'shadow_rift' ? '#C084FC' : '#38BDF8', t: 0, dur: 0.52 });
      spawnKirbyKrackle(obj.x, obj.y, 20, '#FDE047', 1.25);
      spawnComicPop(obj.x, obj.y - 34, obj.kind === 'shadow_rift' ? 'RIFT SHATTERED!' : 'VAULT CRACKED!', '#FDE047', 1.22, true);
      RUN.demons.forEach(d => {
        if (d.hp > 0 && Math.hypot(d.x - obj.x, d.y - obj.y) <= 230) {
          purifyDemon(d, 110 + RUN.lvl * 22, true, (d.x - obj.x) * 0.02, (d.y - obj.y) * 0.02, 2);
        }
      });
      const lead = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
      if (lead) lead.mp = Math.min(lead.maxMp, lead.mp + 30);
      addFeverCharge(24);
      RUN.goldEarned += obj.kind === 'vault_heist' ? 85 : 50;
      RUN.gemsEarned += obj.kind === 'vault_heist' ? 15 : 8;
      activateSkillOverdrive(8.0, obj.kind === 'shadow_rift' ? 'RIFT BONUS: 8s OVERDRIVE!' : 'VAULT LOOT: 8s OVERDRIVE!');
    }
    return true;
  }

  // ===== WAVE SPAWNING (SMOOTH 3-KNOB ADAPTIVE DIRECTOR + TWIST EVENTS) =====
  function calcPowerDirector() {
    if (!RUN) return { score: 0, hpMult: 1.0, spdMult: 1.0, threatMult: 1.0, count: 8, spawnCd: 1.2, burstCount: 2, eliteRatio: 0, waveBreatherSec: 1.75, swarmPackCount: 1, swarmPackSize: 4 };
    if (window.DMP_PACING && typeof window.DMP_PACING.computeAdaptiveDirector === 'function') {
      return window.DMP_PACING.computeAdaptiveDirector({
        wave: Math.max(1, RUN.wave || 1),
        mode: RUN.mode,
        elapsedSec: RUN.time || 0,
        stageScale: RUN.stage ? RUN.stage.scale : 1.0,
        pickedSkills: RUN.pickedSkills || [],
        pets: RUN.pets || [],
        dailyModId: RUN.dailyMod ? RUN.dailyMod.id : null,
        biomeTraitId: RUN.stage ? RUN.stage.biomeTraitId : null,
      });
    }
    return { score: 0, hpMult: 1.0, spdMult: 0.9, threatMult: 1.0, count: 10, spawnCd: 0.9, burstCount: 2, eliteRatio: 0.1, waveBreatherSec: 1.75, swarmPackCount: 1, swarmPackSize: 4 };
  }

  function startNextWave() {
    RUN.wave += 1;
    RUN.waveActive = true;
    captureActiveRunSnapshot(true);
    // Heal from Lotus Synergy & Guardian wave heals
    const syns = getActiveSynergies();
    let waveHeal = syns.some(s => s.name === 'Lotus Serenity') ? 60 : 0;
    RUN.squad.forEach(g => { if (g.healWave) waveHeal += g.healWave; });
    if (waveHeal > 0 && RUN.hp < RUN.maxHp) {
      RUN.hp = Math.min(RUN.maxHp, RUN.hp + waveHeal);
      RUN.floats.push({ x: STATUE_POS.x, y: STATUE_POS.y - 60, text: `+${waveHeal} HP`, color: '#4ADE80', t: 0, dur: 1.1 });
    }

    const queueDraftOrOpen = (mode) => {
      if (document.getElementById('modal-draft').classList.contains('open')) {
        RUN.pendingDrafts = RUN.pendingDrafts || [];
        RUN.pendingDrafts.push(mode);
      } else {
        AudioFX.levelUp();
        openDraft(mode);
      }
    };

    // Wave 5 Auto Partner Guardian Unlock (so players fight as a 2-Guardian duo across the second half!)
    const partnerWave = (window.DMP_PACING && window.DMP_PACING.PARTNER_UNLOCK_WAVE) || 5;
    if (!RUN.backupOffered && RUN.wave >= partnerWave && RUN.squad.length < 2) {
      RUN.backupOffered = true;
      showToast('Auto Partner Slot Unlocked! Summon a 2nd Guardian!');
      queueDraftOrOpen('partner');
    }

    // Pythonia Pet Summon Draft — Unlocks Wave 3 & 8 in 12-Wave Story (+ every 6 waves in Endless, W4/W7 in Boss Rush)
    const triggerPetDraft =
      (RUN.mode === 'bossrush' && (RUN.wave === 4 || RUN.wave === 7)) ||
      (RUN.mode !== 'bossrush' && (RUN.wave === 3 || RUN.wave === 8 || (RUN.wave >= 14 && (RUN.wave - 8) % 6 === 0)));
    if (triggerPetDraft) {
      queueDraftOrOpen('pet');
    }

    const st = RUN.stage;
    // Smooth 3-Knob Adaptive Difficulty Director + Swarm Pack Plan
    const dir = calcPowerDirector();
    RUN.threatMult = dir.threatMult || dir.hpMult;
    RUN.peakThreat = Math.max(RUN.peakThreat || 1.0, RUN.threatMult);

    let q = [];
    if (window.DMP_PACING && typeof window.DMP_PACING.buildWaveSpawnPlan === 'function') {
      const plan = window.DMP_PACING.buildWaveSpawnPlan({
        wave: RUN.wave,
        mode: RUN.mode,
        stage: st,
        dir,
      });
      q = plan.queue || [];
      if (plan.banner) showToast(plan.banner);
    } else {
      for (let i = 0; i < dir.count; i++) {
        q.push({ type: st.pool[i % st.pool.length], hpMult: dir.hpMult, isElite: false, spdMult: dir.spdMult });
      }
    }
    RUN.spawnQueue = q;
    // Trigger interactive Battlefield Twist on even non-boss waves (W2 Spirit Egg, W4, W8, W10...)
    spawnWaveTwistIfNeeded(dir);
    // Readable opening burst (extra crisp on Swarm waves!)
    const burst = Math.min(dir.isSwarmWave ? Math.max(4, dir.burstCount + 2) : dir.burstCount, RUN.spawnQueue.length);
    for (let b = 0; b < burst; b++) spawnDemon(RUN.spawnQueue.shift());
    RUN.spawnCd = dir.isSwarmWave ? Math.max(0.16, dir.spawnCd * 0.72) : dir.spawnCd;
    syncBattleHUD();
  }

  function spawnDustPuff(x, y, count = 4, color = '#FFFFFF', spread = 18, scale = 1) {
    if (!RUN) return;
    for (let i = 0; i < count; i++) {
      if (RUN.particles.length >= 120) RUN.particles.shift();
      const ang = Math.random() * Math.PI * 2;
      const spd = (22 + Math.random() * 48) * scale;
      RUN.particles.push({
        kind: 'dust',
        x: x + (Math.random() - 0.5) * spread,
        y: y + (Math.random() - 0.5) * (spread * 0.55),
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd * 0.6 - 14 * scale,
        r: (5 + Math.random() * 6.5) * scale,
        color,
        t: 0,
        dur: 0.28 + Math.random() * 0.16,
      });
    }
  }

  function spawnSparkles(x, y, count = 3, color = '#FDE047') {
    if (!RUN) return;
    const pf = getPerfPreset();
    const scaled = Math.max(1, Math.round(count * (pf.particleScale || 1)));
    const maxP = pf.maxParticles || 76;
    for (let i = 0; i < scaled; i++) {
      if (RUN.particles.length >= maxP) RUN.particles.shift();
      RUN.particles.push({
        kind: 'sparkle',
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 20,
        vx: (Math.random() - 0.5) * 30,
        vy: -28 - Math.random() * 34,
        r: 2.5 + Math.random() * 2.5,
        color,
        t: 0,
        dur: 0.35 + Math.random() * 0.22,
      });
    }
  }

  function spawnDemon(entry) {
    const d = DEMON_DEFS[entry.type] || DEMON_DEFS.imp;
    const maxHp = Math.max(14, Math.round(d.hp * (entry.hpMult || 1)));
    const isTd = !!(RUN.tdMode && RUN.tdPath && RUN.tdPath.length > 1);
    const tdStart = isTd ? RUN.tdPath[0] : null;
    const spawnX = Number.isFinite(entry.x)
      ? entry.x
      : isTd
        ? Math.max(54, Math.min(LOG_W - 54, tdStart.x + (Math.random() - 0.5) * 26))
        : Number.isFinite(entry.clusterX)
          ? Math.max(58, Math.min(LOG_W - 58, entry.clusterX + (Math.random() - 0.5) * 32))
          : (70 + Math.random() * (LOG_W - 140));
    const spawnY = Number.isFinite(entry.y)
      ? entry.y
      : isTd
        ? (tdStart.y - 26 - Math.random() * 44)
        : (entry.isSwarm ? (-24 - Math.random() * 54) : (-36 - Math.random() * 40));
    if (isTd && !RUN.tdTipShown && RUN.wave === 1) {
      RUN.tdTipShown = true;
      showToast('🏮 Lantern Tower Defense! Tap glowing stone pads to build towers!');
    }
    RUN.demons.push({
      def: d,
      archetype: entry.type,
      behavior: d.behavior || (entry.isSwarm ? 'swarm' : 'chaser'),
      x: spawnX,
      y: spawnY,
      wpIdx: 1,
      pathProgress: 0,
      hp: maxHp,
      maxHp,
      spd: d.spd * (entry.spdMult || 1) * (0.94 + Math.random() * 0.12),
      slowTimer: 0,
      slowFactor: 1,
      wobble: Math.random() * Math.PI * 2,
      walkPhase: Math.random() * Math.PI * 2,
      orbitDir: Math.random() < 0.5 ? 1 : -1,
      facing: 1,
      kbX: 0,
      kbY: 0,
      sx: 1,
      sy: 1,
      stompCd: 0.5,
      hitFlash: 0,
      isSwarm: !!entry.isSwarm,
      isBoss: entry.isBoss || d.boss,
      isElite: !!entry.isElite,
      grumpyShield: (entry.isBoss || d.boss) ? 3 : (entry.isElite ? (2 + (RUN.dailyMod && RUN.dailyMod.id === 'arcane_focus' ? 1 : 0)) : 0),
      staggerTimer: 0,
      chargeState: 'idle',
      chargeTimer: 1.4 + Math.random() * 1.6,
      chargeTx: 0,
      chargeTy: 0,
      shootCd: 1.5 + Math.random() * 1.5,
      enteredArena: Number.isFinite(entry.y) && entry.y >= HUD_SAFE_Y,
    });
    if (entry.isBoss || d.boss) {
      showToast(`👑 ${d.name} has a Grumpy Shield! Grab 3 ☀️ Sun Orbs to stagger!`);
      RUN.bossOrbsLeft = 3;
      for (let k = 0; k < 3; k++) {
        RUN.pickups.push({
          kind: 'sun_orb',
          x: 95 + k * 175 + (Math.random() - 0.5) * 35,
          y: 340 + (Math.random() - 0.5) * 190,
          t: 0, dur: 22
        });
      }
    }
  }

  function purifyDemon(demon, power, isCrit = false, kbDirX = 0, kbDirY = -1, shieldBreak = 0, chainHop = 0) {
    if (!isDemonTargetable(demon) || !Number.isFinite(power) || power <= 0) return;
    if (!Number.isFinite(kbDirX)) kbDirX = 0;
    if (!Number.isFinite(kbDirY)) kbDirY = -1;
    if (shieldBreak > 0 && demon.grumpyShield > 0) {
      demon.grumpyShield = Math.max(0, demon.grumpyShield - shieldBreak);
      if (demon.grumpyShield === 0) {
        demon.staggerTimer = 3.2;
        AudioFX.shieldBreak();
        Haptic(14);
        RUN.hitstop = Math.max(RUN.hitstop, 0.045);
        RUN.trauma = Math.min(1, RUN.trauma + 0.52);
        RUN.impactFlash = Math.max(RUN.impactFlash, 0.06);
        if (RUN.rings.length < 24) RUN.rings.push({ x: demon.x, y: demon.y, r: 10, maxR: 92, color: '#38BDF8', t: 0, dur: 0.36 });
        if (RUN.floats.length < 36) RUN.floats.push({ x: demon.x, y: demon.y - 52, vy: -46, text: 'SHIELD BREAK!', color: '#FDE047', t: 0, dur: 1.0, big: true });
        spawnKirbyKrackle(demon.x, demon.y, 18, '#00E5FF', 1.15);
        spawnInkSplatter(demon.x, demon.y, 16, '#0D0E12', 1.1);
        spawnComicPop(demon.x, demon.y - 36, 'CRACK!', '#00E5FF', 1.18, true);
        RUN.impactDim = Math.max(RUN.impactDim, 0.38);
        RUN.speedlineFX = { x: demon.x, y: demon.y, t: 0, dur: 0.36 };
        // Burst 3 glowing cyan MP Orbs!
        const orbCnt = 3 + (RUN.evos.shieldBreaker || 0);
        for (let k = 0; k < orbCnt; k++) {
          const ang = (Math.PI * 2 * k) / orbCnt + Math.random() * 0.5;
          RUN.mpOrbs.push({ x: demon.x, y: demon.y - 10, vx: Math.cos(ang) * 95, vy: Math.sin(ang) * 75 - 40, mp: 8, t: 0 });
        }
      }
    }
    const shieldMult = demon.grumpyShield > 0 ? 0.42 : (demon.staggerTimer > 0 ? 1.85 : 1.0);
    const feverMult = RUN.feverTimer > 0 ? 1.45 : 1.0;
    const dodgeMult = RUN.perfectDodgeBuff > 0 ? 1.35 : 1.0;
    let effPow = power * shieldMult * feverMult * dodgeMult;
    demon.hp -= effPow;
    demon.hitFlash = 0.14;
    // Tactile hit-squash & gentle knockback velocity
    demon.sx = isCrit ? 1.28 : 1.20;
    demon.sy = isCrit ? 0.75 : 0.82;
    const kbForce = demon.isBoss ? 22 : (isCrit ? 76 : 44);
    demon.kbX += kbDirX * kbForce;
    demon.kbY += kbDirY * kbForce;
    const shownVal = Math.max(1, Math.round(effPow));
    const fCol = chainHop > 0 ? '#67E8F9' : (demon.grumpyShield > 0 ? '#94A3B8' : (demon.staggerTimer > 0 ? '#38BDF8' : (RUN.feverTimer > 0 && isCrit ? '#FB923C' : (isCrit ? '#FDE047' : '#FFFFFF'))));
    const fTxt = demon.staggerTimer > 0 ? `⚡${shownVal}!` : (isCrit ? `✨${shownVal}!` : `${shownVal}`);
    const maxF = getPerfPreset().maxFloats || 24;
    if (!demon.isSwarm || chainHop === 0 || RUN.floats.length < Math.floor(maxF * 0.75)) {
      if (RUN.floats.length >= maxF) RUN.floats.shift();
      RUN.floats.push({
        x: demon.x + (Math.random() - 0.5) * 28,
        y: demon.y - demon.def.size * 0.65,
        vx: (Math.random() - 0.5) * 32,
        vy: isCrit ? -72 : -54,
        text: fTxt,
        color: fCol,
        t: 0, dur: 0.72, big: isCrit || demon.staggerTimer > 0
      });
    }
    if (isCrit && chainHop === 0) {
      spawnSparkles(demon.x, demon.y - 20, 3, '#FDE047');
      if (Math.random() < 0.28) spawnComicPop(demon.x + (Math.random() - 0.5) * 20, demon.y - 34, Math.random() < 0.5 ? 'POW!' : 'BONK!', '#FDE047', 0.78, true);
    }
    // Boss Phase-2 Enrage at 50% HP
    if (demon.isBoss && !demon.enraged && demon.hp > 0 && demon.hp <= demon.maxHp * 0.5) {
      demon.enraged = true;
      RUN.trauma = Math.min(1, RUN.trauma + 0.55);
      RUN.impactFlash = Math.max(RUN.impactFlash, 0.07);
      AudioFX.feverIgnite();
      Haptic([16, 22, 20]);
      if (RUN.floats.length < maxF) RUN.floats.push({ x: demon.x, y: demon.y - 78, vy: -34, text: '🔥 PHASE 2 ENRAGE!', color: '#F87171', t: 0, dur: 1.35, big: true });
      if (RUN.rings.length < 22) RUN.rings.push({ x: demon.x, y: demon.y, r: 16, maxR: 185, color: '#F87171', t: 0, dur: 0.5 });
    }
    if (demon.hp <= 0) {
      // Transform grumpy demon into smiling Kindness Spirit!
      RUN.purified += 1;
      RUN.combo += 1;
      RUN.comboTimer = 4.2;
      AudioFX.purify(RUN.combo);
      // Purifying demons near the Fragile Spirit Egg feeds bonus warmth directly into it!
      if (RUN.twistObj && RUN.twistObj.kind === 'spirit_egg' && Math.hypot(demon.x - RUN.twistObj.x, demon.y - RUN.twistObj.y) <= 175) {
        RUN.twistObj.hatchProgress = Math.min(RUN.twistObj.hatchNeed, (RUN.twistObj.hatchProgress || 0) + 0.85);
        spawnSparkles(RUN.twistObj.x, RUN.twistObj.y - 16, 4, '#FDE047');
      }
      // Drop tactile Combo Reset Star on Bosses, Elites, or every 14th combo streak!
      if ((demon.isBoss || (demon.isElite && Math.random() < 0.72) || (RUN.combo > 0 && RUN.combo % 14 === 0)) && RUN.pickups.length < 6) {
        RUN.pickups.push({
          kind: 'combo_star',
          x: Math.max(70, Math.min(LOG_W - 70, demon.x)),
          y: Math.max(255, Math.min(STATUE_POS.y - 75, demon.y)),
          t: 0,
          dur: 9.5,
        });
      }
      if (RUN.feverTimer <= 0) {
        const auroraBoost = RUN.stage && RUN.stage.biomeTraitId === 'aurora_surge' ? 1.25 : 1.0;
        const _fevGain = ((demon.isBoss ? 30 : demon.isElite ? 15 : (demon.isSwarm ? 3.5 : 6)) + Math.min(5, Math.floor(RUN.combo / 5))) * (RUN.dailyMod && RUN.dailyMod.id === 'golden_surge' ? 1.25 : 1.0) * auroraBoost;
        addFeverCharge(_fevGain);
      }
      // Lantern Gremlin pops in a bright golden spark burst (+8 Fever + bonus gold)!
      if (demon.archetype === 'gremlin') {
        addFeverCharge(8);
        RUN.goldEarned += 4;
        if (RUN.rings.length < 24) RUN.rings.push({ x: demon.x, y: demon.y, r: 10, maxR: 110, color: '#FDE047', t: 0, dur: 0.34 });
        spawnSparkles(demon.x, demon.y - 14, 6, '#FDE047');
      }
      // Realm 2 Moonlight Tower Defense: award Moon-Dew currency on purify!
      if (RUN.tdMode && window.DMP_TD) {
        const dewGain = window.DMP_TD.computeDewReward(demon);
        RUN.tdDew = (RUN.tdDew || 0) + dewGain;
        if (RUN.floats.length < 40 && (!demon.isSwarm || Math.random() < 0.5)) {
          RUN.floats.push({ x: demon.x + 12, y: demon.y - 26, vy: -42, text: `+${dewGain} 💧`, color: '#7DD3FC', t: 0, dur: 0.78, big: false });
        }
        if (RUN.tdSelectedPad >= 0) renderTdBuildBar();
      }
      // Realm 3 Widescreen Tower Capture: Boss Commander defeated = +35 Domination Bonus + Skill Draft!
      if (RUN.captureMode && window.DMP_CAP && demon.isBoss) {
        const bonus = window.DMP_CAP.BOSS_RAID_BONUS_PTS || 35;
        RUN.capPlayerScore += bonus;
        RUN.capRaidsBroken = (RUN.capRaidsBroken || 0) + 1;
        addFeverCharge(25);
        spawnComicPop(demon.x, demon.y - 34, `RAID BROKEN! +${bonus}`, '#FDE047', 1.24, true);
        showToast(`🏆 ${demon.def.name} purified! +${bonus} Domination & Skill Evolution!`);
        if (document.getElementById('modal-draft').classList.contains('open')) {
          RUN.pendingDrafts = RUN.pendingDrafts || [];
          RUN.pendingDrafts.push('upgrade');
        } else {
          AudioFX.levelUp();
          openDraft('upgrade');
        }
      }
      if (demon.isElite || demon.isBoss || (!demon.isSwarm && Math.random() < 0.22)) {
        RUN.mpOrbs.push({ x: demon.x, y: demon.y - 10, vx: (Math.random() - 0.5) * 70, vy: -55, mp: demon.isElite ? 9 : 5, t: 0 });
      }
      RUN.duoGauge = Math.min(100, RUN.duoGauge + (demon.isBoss ? 25 : (demon.isSwarm ? 2.5 : 4)));
      SAVE.totalPurified += 1;
      ensureCodexState();
      const _arch = demon.archetype || demon.type; if (_arch) SAVE.codex.purifiedByType[_arch] = (SAVE.codex.purifiedByType[_arch] || 0) + 1;
      const mHero = RUN.squad[0];
      if (mHero && mHero.def) {
        if (!SAVE.mastery[mHero.def.id]) SAVE.mastery[mHero.def.id] = { freed: 0 };
        SAVE.mastery[mHero.def.id].freed += 1;
      }
      if (demon.isBoss) {
        RUN.hitstop = Math.max(RUN.hitstop, 0.06);
        RUN.trauma = Math.min(1, RUN.trauma + 0.78);
        RUN.impactFlash = Math.max(RUN.impactFlash, 0.09);
        Haptic([18, 25, 35]);
      } else if (demon.isElite) {
        RUN.trauma = Math.min(1, RUN.trauma + 0.30);
      }
      if (RUN.decals.length >= 22) RUN.decals.shift();
      RUN.decals.push({ x: demon.x, y: demon.y, r: demon.isBoss ? 48 : (demon.isSwarm ? 16 : 22), color: '#FEF08A', kind: 'lotus', t: 0, dur: 5.5 });
      spawnDustPuff(demon.x, demon.y - 6, demon.isBoss ? 10 : (demon.isSwarm ? 3 : 5), '#FFFFFF', 22, demon.isBoss ? 1.35 : 0.85);
      spawnSparkles(demon.x, demon.y - 18, demon.isBoss ? 8 : (demon.isSwarm ? 2 : 4), '#FDE047');
      if (RUN.blooms.length < 16) RUN.blooms.push({ x: demon.x, y: demon.y - 16, size: demon.def.size * 1.95, t: 0, dur: 0.42 });
      if (RUN.spirits.length < 28) {
        RUN.spirits.push({
          sprite: demon.def.spirit,
          x: demon.x, y: demon.y,
          size: demon.def.size,
          t: 0, dur: 1.45,
          sparkCd: 0.18,
        });
      }
      const xpGain = Math.round(demon.def.xp * (1 + SAVE.statue.xpRank * 0.10));
      // Pop out magnetizing blue XP diamond(s)
      const gemCount = demon.isBoss ? 4 : 1;
      const xpPerGem = Math.max(1, Math.round(xpGain / gemCount));
      for (let g = 0; g < gemCount; g++) {
        const ang = (Math.PI * 2 * g) / gemCount + Math.random() * 0.6;
        RUN.xpGems.push({
          x: demon.x,
          y: demon.y - 12,
          vx: Math.cos(ang) * (demon.isBoss ? 85 : 42) + (Math.random() - 0.5) * 20,
          vy: -75 - Math.random() * 45,
          groundY: demon.y + 4 + (Math.random() - 0.5) * 12,
          xp: g === 0 ? (xpGain - xpPerGem * (gemCount - 1)) : xpPerGem,
          t: 0,
          phase: 'pop',
        });
      }
      const goldMult = (RUN.stage && RUN.stage.biomeTraitId === 'harvest_gust') ? 1.25 : 1.0;
      RUN.goldEarned += Math.max(1, Math.round(demon.def.gold * goldMult));
      if (demon.isBoss) {
        RUN.gemsEarned += 15;
        RUN.lotusEarned += 6;
        AudioFX.bossClear();
      }

      // Acorn Sproutling Splitter: splits into 2 snappy Mini-Sprouts built for Chain-Purify combos!
      if (demon.archetype === 'sproutling' && RUN.demons.length < 44) {
        const dirNow = calcPowerDirector();
        for (let sp = 0; sp < 2; sp++) {
          const abSp = getArenaBounds();
          const sx = Math.max(46, Math.min(LOG_W - 46, demon.x + (sp === 0 ? -24 : 24)));
          const sy = Math.max(abSp.minY, Math.min(abSp.maxY - 12, demon.y + (Math.random() - 0.5) * 16));
          spawnDemon({ type: 'mini_sprout', x: sx, y: sy, hpMult: dirNow.hpMult * 0.45, spdMult: dirNow.spdMult * 1.15, isSwarm: true });
        }
      }

      // CHAIN-PURIFY DOMINO EXPLOSION: popping a demon in a tight crowd chains shockwaves into neighbors!
      RUN.chainPopCount = (RUN.chainPopTimer > 0 ? RUN.chainPopCount : 0) + 1;
      RUN.chainPopTimer = 0.68;
      const chainSpec = (window.DMP_PACING && typeof window.DMP_PACING.computeChainPurifySpec === 'function')
        ? window.DMP_PACING.computeChainPurifySpec({
            hop: chainHop,
            killPower: effPow,
            isSwarm: demon.isSwarm,
            biomeTraitId: RUN.stage ? RUN.stage.biomeTraitId : null,
            feverActive: RUN.feverTimer > 0,
          })
        : { canChain: chainHop < 3, nextHop: chainHop + 1, radius: 84, damage: Math.round(effPow * 0.42), feverBonus: 1.2 };

      if (chainSpec.canChain) {
        const neighbors = [];
        for (let ni = 0; ni < RUN.demons.length; ni++) {
          const nb = RUN.demons[ni];
          if (nb !== demon && isDemonTargetable(nb) && Math.hypot(nb.x - demon.x, nb.y - demon.y) <= chainSpec.radius) {
            neighbors.push(nb);
            if (neighbors.length >= 6) break;
          }
        }
        if (neighbors.length > 0) {
          if (RUN.rings.length < 28) {
            RUN.rings.push({
              x: demon.x,
              y: demon.y - 8,
              r: 12,
              maxR: chainSpec.radius,
              color: chainHop === 0 ? '#FDE047' : '#38BDF8',
              t: 0,
              dur: 0.28,
            });
          }
          addFeverCharge(chainSpec.feverBonus);
          neighbors.forEach(nb => {
            if (!isDemonTargetable(nb)) return;
            const ddx = nb.x - demon.x, ddy = nb.y - demon.y;
            const dd = Math.hypot(ddx, ddy) || 1;
            purifyDemon(nb, chainSpec.damage, chainHop > 0, (ddx / dd) * 0.35, (ddy / dd) * 0.35, 0, chainSpec.nextHop);
          });
        }
      }
      if (RUN.chainPopCount === 4 || RUN.chainPopCount === 8 || (RUN.chainPopCount > 8 && RUN.chainPopCount % 5 === 0)) {
        const label = RUN.chainPopCount >= 8 ? `MEGA PURIFY ×${RUN.chainPopCount}!` : `CHAIN ×${RUN.chainPopCount}!`;
        spawnComicPop(demon.x, Math.max(HUD_SAFE_Y + 34, demon.y - 42), label, RUN.chainPopCount >= 8 ? '#FF7EB6' : '#FDE047', RUN.chainPopCount >= 8 ? 1.18 : 0.96, true);
        RUN.trauma = Math.min(1, RUN.trauma + (RUN.chainPopCount >= 8 ? 0.34 : 0.16));
      }
    }
  }

  function checkLevelUp() {
    while (RUN && RUN.xp >= RUN.xpNext && !RUN.ended) {
      RUN.xp -= RUN.xpNext;
      RUN.lvl += 1;
      RUN.xpNext = xpNeededForLevel(RUN.lvl);
      // v5.2 Pure Solo Mode: every level-up grants a Solo Skill Evolution / Upgrade!
      RUN.pendingDrafts.push('upgrade');
    }
    if (RUN && RUN.pendingDrafts.length > 0 && !document.getElementById('modal-draft').classList.contains('open')) {
      AudioFX.levelUp();
      openDraft(RUN.pendingDrafts.shift());
    }
  }

  function handleHeroDowned(g, medSec, drainSanctuary) {
    if (!g || !RUN) return;
    if (RUN.captureMode && window.DMP_CAP) {
      RUN.capRespawnTimer = window.DMP_CAP.HERO_RESPAWN_SEC;
      RUN.capPlayerScore = Math.max(0, RUN.capPlayerScore - window.DMP_CAP.HERO_KO_PENALTY_PTS);
      g.meditateTimer = window.DMP_CAP.HERO_RESPAWN_SEC;
      showToast(`⏳ ${g.def.name} respawning at West Gate (${window.DMP_CAP.HERO_RESPAWN_SEC}s · -${window.DMP_CAP.HERO_KO_PENALTY_PTS} pts)!`);
    } else {
      g.meditateTimer = medSec || 3.5;
      if (drainSanctuary) {
        RUN.hp = Math.max(1, RUN.hp - Math.round(RUN.maxHp * 0.12));
        showToast(`🧘 ${g.def.name} meditating (${g.meditateTimer}s)! Sanctuary trembled!`);
      } else {
        showToast(`🧘 ${g.def.name} is resting & meditating (${g.meditateTimer}s)...`);
      }
    }
  }

  function castKindnessPulse() {
    if (!RUN || paused || RUN.ended || RUN.pulseCd > 0) return;
    AudioFX.pulse();
    AudioFX.beamFan();
    RUN.pulseCd = RUN.pulseMaxCd;
    RUN.statuePulse = 1.0;
    const origin = (RUN.captureMode && RUN.squad[0]) ? { x: RUN.squad[0].x, y: RUN.squad[0].y } : STATUE_POS;
    RUN.rings.push({ x: origin.x, y: origin.y - 30, r: 20, maxR: 480, color: '#FBBF24', t: 0, dur: 0.55 });
    spawnDustPuff(origin.x, origin.y - 8, 8, '#FEF3C7', 38, 1.25);
    const baseDmg = 36 + RUN.lvl * 10 + SAVE.statue.powerRank * 8;
    let beamCount = 0;
    RUN.demons.forEach(d => {
      if (d.hp > 0) {
        if (beamCount < 10) {
          RUN.beams.push({
            x1: origin.x, y1: origin.y - (RUN.captureMode ? 24 : 68),
            x2: d.x, y2: d.y - 20,
            color: '#FDE047', glow: '#F59E0B', t: 0, dur: 0.34, width: 7
          });
          beamCount++;
        }
        d.slowTimer = Math.max(d.slowTimer, 1.5);
        d.slowFactor = Math.min(d.slowFactor, 0.65);
        const dx = d.x - origin.x, dy = d.y - origin.y;
        const dist = Math.hypot(dx, dy) || 1;
        purifyDemon(d, baseDmg, true, dx / dist, dy / dist);
      }
    });
  }

  function recordWaveMilestone(waveCleared) {
    const sid = RUN.stage.id;
    if (waveCleared > (SAVE.bestWave[sid] || 0)) SAVE.bestWave[sid] = waveCleared;
    const chestWaves = (window.DMP_PACING && window.DMP_PACING.STORY_CHEST_WAVES) || [4, 8, 12];
    if (!Array.isArray(SAVE.chests[sid])) SAVE.chests[sid] = [false, false, false];
    chestWaves.forEach((m, idx) => {
      if (waveCleared >= m && !SAVE.chests[sid][idx]) {
        SAVE.chests[sid][idx] = true;
        SAVE.gold += 120 * (idx + 1);
        SAVE.gems += 25 * (idx + 1);
        SAVE.lotus += 8 * (idx + 1);
        const h = GUARDIAN_DEFS[Math.floor(Math.random() * GUARDIAN_DEFS.length)];
        SAVE.heroes[h.id].shards += 5 * (idx + 1);
        showToast(`🎁 W${m} Chest Opened! +${120*(idx+1)}🪙 +${25*(idx+1)}💎`);
      }
    });
    persistSave();
  }

  function resetBattleTelemetryUI() {
    const v = document.getElementById('danger-vignette');
    if (v) v.classList.remove('active');
    const wb = document.getElementById('wave-banner-toast');
    if (wb) { wb.classList.remove('show'); wb.setAttribute('aria-hidden', 'true'); }
    if (syncBattleHUD._bannerTimer) { clearTimeout(syncBattleHUD._bannerTimer); syncBattleHUD._bannerTimer = null; }
    syncBattleHUD._lastBannerWave = -1;
    const bb = document.getElementById('boss-hud-bar');
    if (bb) bb.style.display = 'none';
    const pp = document.getElementById('hud-pet-pill');
    if (pp) { pp.style.display = 'none'; pp.classList.remove('down'); }
  }
  function endRun(victory) {
    if (!RUN || RUN.ended) return;
    RUN.ended = true;
    RUN.afterimages = [];
    paused = true;
    document.body.dataset.state = 'gameover';
    releaseJoystick();
    Object.keys(KEYS).forEach(k => { KEYS[k] = false; });
    syncControlLabels();
    if (RUN.mode === 'bossrush') {
      RUN.goldEarned *= 2; RUN.gemsEarned *= 2; RUN.lotusEarned *= 2;
      SAVE.bestBossRush = Math.max(SAVE.bestBossRush || 0, RUN.wave);
    } else if (RUN.mode === 'endless') {
      SAVE.bestEndless = Math.max(SAVE.bestEndless || 0, RUN.wave);
    }
    if (RUN.dailyMod) {
      RUN.goldEarned = Math.round(RUN.goldEarned * 1.35);
      RUN.gemsEarned = Math.round(RUN.gemsEarned * 1.35);
    }
    SAVE.gold += RUN.goldEarned;
    SAVE.gems += RUN.gemsEarned;
    SAVE.lotus += RUN.lotusEarned;
    SAVE.activeRun = null;
    SAVE.leaderboard = Array.isArray(SAVE.leaderboard) ? SAVE.leaderboard : [];
    const leadHero = RUN.squad[0] ? RUN.squad[0].def : null;
    SAVE.leaderboard.push({
      mode: RUN.mode,
      daily: RUN.dailyMod ? RUN.dailyMod.name : '',
      heroId: leadHero ? leadHero.id : 'kai',
      heroName: leadHero ? leadHero.name : 'Hero',
      stageId: RUN.stage.id,
      wave: RUN.wave,
      purified: RUN.purified,
      peakThreat: +(RUN.peakThreat || 1).toFixed(2),
      victory: !!victory,
      date: new Date().toISOString().slice(0, 10),
    });
    SAVE.leaderboard.sort((a, b) => (b.wave - a.wave) || (b.purified - a.purified));
    SAVE.leaderboard = SAVE.leaderboard.slice(0, 8);

    const sid = RUN.stage.id;
    let earnedStars = 0;
    let unlockedNextRealm = null;
    const isCaptureEnd = !!(RUN.captureMode && window.DMP_CAP);
    const capRes = isCaptureEnd
      ? window.DMP_CAP.evaluateDominationResult(RUN.capPlayerScore, RUN.capEnemyScore, (RUN.capShrines || []).filter(s => s.owner === 'player').length)
      : null;
    if (isCaptureEnd) {
      victory = capRes.victory;
      earnedStars = capRes.stars;
      SAVE.bestCaptureScore = Math.max(SAVE.bestCaptureScore || 0, Math.round(RUN.capPlayerScore || 0));
      if (!SAVE.stars) SAVE.stars = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      const wasNextUnlocked = sid < STAGES.length ? isStageUnlocked(sid + 1) : true;
      if (victory) {
        recordWaveMilestone(12);
        SAVE.stars[sid] = Math.max(SAVE.stars[sid] || 0, earnedStars);
        if (!wasNextUnlocked && sid < STAGES.length) {
          unlockedNextRealm = STAGES[sid];
          SAVE.selectedStage = unlockedNextRealm.id;
        }
      }
    } else if (RUN.mode === 'story') {
      const storyMax = RUN.maxWaves || 12;
      const wasNextUnlocked = sid < STAGES.length ? isStageUnlocked(sid + 1) : true;
      if (victory) {
        recordWaveMilestone(storyMax);
        const hpRatio = RUN.maxHp > 0 ? RUN.hp / RUN.maxHp : 0;
        earnedStars = (window.DMP_PACING && typeof window.DMP_PACING.evaluateStageStars === 'function')
          ? window.DMP_PACING.evaluateStageStars(storyMax, storyMax, hpRatio)
          : (hpRatio >= 0.85 ? 3 : hpRatio >= 0.60 ? 2 : 1);
        if (!SAVE.stars) SAVE.stars = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        SAVE.stars[sid] = Math.max(SAVE.stars[sid] || 0, earnedStars);
        if (!wasNextUnlocked && sid < STAGES.length) {
          unlockedNextRealm = STAGES[sid];
          SAVE.selectedStage = unlockedNextRealm.id;
        }
      } else {
        recordWaveMilestone(Math.max(0, RUN.wave - 1));
      }
    }
    persistSave();
    syncCurrencies();

    const starStripHtml = victory && (RUN.mode === 'story' || isCaptureEnd)
      ? `<div style="font-size:24px; letter-spacing:4px; margin:6px 0 4px; color:#F59E0B; text-shadow:0 2px 0 #141418;">${[1,2,3].map(n => n <= earnedStars ? '★' : '<span style="color:#CBD5E1;">★</span>').join('')}</div>`
      : '';
    const unlockBannerHtml = unlockedNextRealm
      ? `<div class="comic-box" style="padding:7px 10px; margin:6px 0 8px; background:#ECFDF5; color:#065F46; font-size:12px; font-weight:800;">World Map Unlocked: Realm ${unlockedNextRealm.id} — ${unlockedNextRealm.name}!</div>`
      : '';

    const footerActions = [
      { label: 'World Map', cls: '', onClick: () => { closeModal(); exitToHome(); } },
      { label: 'Play Again', cls: unlockedNextRealm ? '' : 'gold', onClick: () => { closeModal(); startRun(sid); } },
    ];
    if (victory && sid < STAGES.length && isStageUnlocked(sid + 1)) {
      footerActions.push({
        label: `Next: Realm ${sid + 1}`,
        cls: 'gold',
        onClick: () => { SAVE.selectedStage = sid + 1; persistSave(); closeModal(); startRun(sid + 1); },
      });
    }

    const capHeldCnt = isCaptureEnd ? (RUN.capShrines || []).filter(s => s.owner === 'player').length : 0;
    const summaryGridHtml = isCaptureEnd
      ? `<div style="margin:10px 0; display:grid; grid-template-columns:repeat(2,1fr); gap:6px; font-size:12px;">
          <div class="comic-box" style="padding:6px; background:#FEF3C7; color:#92400E;">🏯 Sanctuary: <strong>${Math.round(RUN.capPlayerScore)}</strong></div>
          <div class="comic-box" style="padding:6px; background:#FFE4E6; color:#9F1239;">☠ Shadow: <strong>${Math.round(RUN.capEnemyScore)}</strong></div>
          <div class="comic-box" style="padding:6px;">✦ Shrines Held: <strong>${capHeldCnt} / 5</strong></div>
          <div class="comic-box" style="padding:6px;">⚔️ Raids Broken: <strong>${RUN.capRaidsBroken || 0}</strong></div>
        </div>`
      : `<div style="margin:10px 0; display:grid; grid-template-columns:repeat(2,1fr); gap:6px; font-size:12px;">
          <div class="comic-box" style="padding:6px;">✨ Freed: <strong>${RUN.purified}</strong></div>
          <div class="comic-box" style="padding:6px; background:#FEF3C7; color:#92400E;">⚔️ Peak Threat: <strong>x${(RUN.peakThreat || 1).toFixed(2)}</strong></div>
          <div class="comic-box" style="padding:6px;">🪙 Gold: <strong>+${RUN.goldEarned}</strong> &nbsp;💎 <strong>+${RUN.gemsEarned}</strong></div>
          <div class="comic-box" style="padding:6px;">🪷 Lotus: <strong>+${RUN.lotusEarned}</strong></div>
        </div>`;

    openModal(
      isCaptureEnd
        ? (victory ? '🏆 Courtyard Dominated!' : '🌑 Shadow Held the Courtyard')
        : (victory ? '🌟 Realm Purified!' : '🌸 Sanctuary Rest Needed'),
      `<div style="text-align:center;">
        <div style="font-size:15px; font-weight:900; color:${victory ? '#15803D' : '#D97706'};">
          ${isCaptureEnd
            ? (victory ? `Sanctuary Wins ${Math.round(RUN.capPlayerScore)} – ${Math.round(RUN.capEnemyScore)}!` : `Shadow Leads ${Math.round(RUN.capEnemyScore)} – ${Math.round(RUN.capPlayerScore)}`)
            : (victory ? `Realm ${RUN.stage.id} Cleared — ${RUN.stage.name}!` : `Reached Wave ${RUN.wave} / ${RUN.mode === 'endless' ? '∞' : RUN.maxWaves}`)}
        </div>
        ${starStripHtml}
        ${unlockBannerHtml}
        ${summaryGridHtml}
        ${(() => {
          const h0 = RUN.squad[0];
          if (!h0) return '';
          const hm = getHeroMastery(h0.def.id);
          const pct = hm.tier >= 3 ? 100 : Math.min(100, Math.round((hm.freed / hm.nextReq) * 100));
          const rStyles = {
            common: 'background:#DCFCE7; border-color:#4ADE80; color:#166534;',
            rare: 'background:#DBEAFE; border-color:#60A5FA; color:#1E40AF;',
            epic: 'background:#F3E8FF; border-color:#C084FC; color:#6B21A8;',
            legendary: 'background:#FEF9C3; border-color:#FACC15; color:#854D0E;',
          };
          const strip = (RUN.pickedSkills || []).map(sk =>
            `<span title="${sk.name} (Lv.${sk.lv})" style="display:inline-flex; align-items:center; gap:2px; padding:2px 6px; border-radius:8px; border:2px solid; font-size:11px; font-weight:900; ${rStyles[sk.rarity] || rStyles.common}">${sk.icon} Lv.${sk.lv}</span>`
          ).join('');
          return `<div class="comic-box" style="padding:7px 9px; text-align:left; margin-bottom:8px; background:#FFFBEB;">
            <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:900; color:#92400E;">
              <span>🎖️ ${h0.def.name} Mastery: ${hm.label} ${hm.badge}</span>
              <span>${hm.freed} / ${hm.nextReq} Freed</span>
            </div>
            <div style="height:7px; background:#E5E7EB; border-radius:99px; overflow:hidden; margin-top:4px; border:1px solid #141418;">
              <div style="height:100%; width:${pct}%; background:linear-gradient(90deg,#F59E0B,#FDE047);"></div>
            </div>
          </div>` + (strip ? `<div class="comic-box" style="padding:7px 8px; text-align:left; margin-bottom:8px;">
            <div style="font-size:10px; font-weight:900; color:#4B5563; margin-bottom:5px; text-transform:uppercase;">Final Skill Build Strip (${RUN.pickedSkills.length})</div>
            <div style="display:flex; flex-wrap:wrap; gap:4px;">${strip}</div>
          </div>` : '');
        })()}
        ${(() => {
          if (!RUN.squad.length) return '';
          const maxP = Math.max(1, ...RUN.squad.map(g => g.totalPurify || 0));
          const sorted = [...RUN.squad].sort((a, b) => (b.totalPurify || 0) - (a.totalPurify || 0));
          return `<div class="comic-box" style="padding:8px; text-align:left; margin-top:8px;">
            <div style="font-size:11px; font-weight:900; color:#D97706; margin-bottom:6px;">🏆 SQUAD PURIFICATION MVP</div>` +
            sorted.map((g, idx) => {
              const pct = Math.max(6, Math.round(((g.totalPurify || 0) / maxP) * 100));
              return `<div style="display:flex; align-items:center; gap:6px; margin-bottom:5px; font-size:11px;">
                <img src="${ASSETS_DATA[g.def.sprite]}" style="width:24px; height:24px; object-fit:contain; background:#30353B; border-radius:5px;">
                <div style="flex:1;">
                  <div style="display:flex; justify-content:space-between; font-weight:800;">
                    <span>${idx === 0 ? '👑 ' : ''}${g.def.name}</span>
                    <span>${Math.round(g.totalPurify || 0)}</span>
                  </div>
                  <div style="height:6px; background:#E5E7EB; border-radius:99px; overflow:hidden; margin-top:2px;">
                    <div style="height:100%; width:${pct}%; background:${g.def.accent};"></div>
                  </div>
                </div>
              </div>`;
            }).join('') + `</div>`;
        })()}
      </div>`,
      footerActions
    );
  }

  function exitToHome() {
    resetBattleTelemetryUI();
    if (RUN && !RUN.ended) {
      // P0 Fix: Do NOT bank RUN.*Earned while saving activeRun — rewards are banked once on endRun() or Discard!
      captureActiveRunSnapshot(true);
      if (RUN.mode === 'story') recordWaveMilestone(Math.max(0, RUN.wave - 1));
      persistSave();
    }
    RUN = null;
    paused = false;
    document.body.classList.remove('in-battle');
    setArenaOrientation(false);
    document.body.dataset.state = 'sanctuary';
    closeTdBuildBar();
    const hudDew = document.getElementById('hud-td-dew');
    if (hudDew) hudDew.style.display = 'none';
    const capDom = document.getElementById('cap-dom-bar');
    if (capDom) capDom.style.display = 'none';
    const capAlert = document.getElementById('cap-raid-alert');
    if (capAlert) capAlert.style.display = 'none';
    closeModal();
    releaseJoystick();
    Object.keys(KEYS).forEach(k => { KEYS[k] = false; });
    document.getElementById('modal-draft').classList.remove('open');
    document.getElementById('screen-home').style.display = 'flex';
    syncControlLabels();
    syncCurrencies();
    syncDailyAndResumeUI();
    renderLeadStudio();
    switchHomeTab(activeHomeTab);
  }

  // ===== FIXED-TIMESTEP SIMULATION TICK (60FPS 2.5D SPRING-RIG ENGINE) =====
  const ANIM_WALK_SHEETS = {
    kai: 'hero_kai_walk_2x2',
    aurelius: 'aurelius_walk_2x2',
    wizard: 'great_wizard_walk_2x2',
    hana: 'hana_walk_2x2',
    kibo: 'kibo_walk_2x2',
    momo: 'momo_walk_2x2',
    noctis: 'noctis_walk_2x2',
    sora: 'sora_walk_2x2',
  };
  const ANIM_CAST_SHEETS = {
    kai: 'hero_kai_cast_2x2',
    aurelius: 'aurelius_cast_2x2',
    wizard: 'great_wizard_cast_2x2',
    hana: 'hana_cast_2x2',
    kibo: 'kibo_cast_2x2',
    momo: 'momo_cast_2x2',
    noctis: 'noctis_cast_2x2',
    sora: 'sora_cast_2x2',
  };
  const DEMON_ANIM_SHEETS = {
    grump_boar: 'grump_boar_walk_2f',
    sulk_imp: 'sulk_imp_walk_2f',
    moody_bat: 'moody_bat_walk_2f',
    gloom_golem: 'gloom_golem_walk_2f',
    lord_grumble: 'lord_grumble_walk_2f',
    empress_shadow_sigh: 'empress_shadow_sigh_walk_2f',
  };
  const CASTER_IDS = new Set(['wizard', 'noctis', 'hana', 'momo']);
  const PILLAR_IDS = new Set(['wizard', 'aurelius', 'momo']);
  const BEAM_IDS = new Set(['kai', 'noctis', 'wizard']);
  const ZONE_IDS = new Set(['hana', 'aurelius', 'kibo']);

  const KEYS = {};
  let pointerDragging = false;

  function triggerSignatureSkillFor(g, target, finalPow, isCrit) {
    if (!g || !RUN) return;
    const tx = target ? target.x : (g.x + g.facing * 140);
    const ty = target ? target.y : (g.y - 120);
    g.animState = 'lunge'; g.animT = 0; g.castFlash = 1.0; g.popScale = 1.18;
    g.totalPurify += finalPow;
    if (g.def.id === 'kai') {
      AudioFX.pillarDrop();
      RUN.pillars.push({ x: tx, y: ty, color: '#38BDF8', t: 0, dur: 0.42, w: 46 });
      RUN.rings.push({ x: tx, y: ty, r: 10, maxR: 82, color: '#7DD3FC', t: 0, dur: 0.36 });
      let bCnt = 0;
      for (const d of RUN.demons) {
        if (!isDemonTargetable(d) || bCnt >= 5) continue;
        if (Math.hypot(d.x - g.x, d.y - g.y) <= g.range + 140) {
          RUN.beams.push({ x1: g.x, y1: g.y - 34, x2: d.x, y2: d.y - 18, color: '#38BDF8', glow: '#FEF08A', t: 0, dur: 0.30, width: 6 });
          purifyDemon(d, finalPow * 0.65, isCrit, (d.x - g.x) / 100, (d.y - g.y) / 100);
          g.totalPurify += finalPow * 0.65;
          bCnt++;
        }
      }
    } else if (g.def.id === 'aurelius') {
      AudioFX.pillarDrop();
      RUN.zones.push({ x: tx, y: ty, r: 68, color: '#FBBF24', kind: 'solar_banner', tickPow: finalPow * 0.38, tickCd: 0.45, t: 0, dur: 2.8 });
      RUN.rings.push({ x: g.x, y: g.y - 16, r: 12, maxR: 92, color: '#FDE047', t: 0, dur: 0.32 });
    } else if (g.def.id === 'wizard') {
      AudioFX.pillarDrop();
      for (let m = 0; m < 3; m++) {
        const mx = tx + (m - 1) * 36, my = ty + (m % 2 === 0 ? -14 : 16);
        RUN.specialVfx.push({ kind: 'meteor', sx: mx - 140, sy: Math.max(0, my - 280), tx: mx, ty: my, t: 0, dur: 0.38, pow: finalPow * 0.65, owner: g, hitDone: false });
      }
    } else if (g.def.id === 'hana') {
      RUN.zones.push({ x: tx, y: ty, r: 72, color: '#F472B6', kind: 'sakura_cyclone', tickPow: finalPow * 0.35, tickCd: 0.40, t: 0, dur: 2.8 });
    } else if (g.def.id === 'kibo') {
      AudioFX.volleyPop();
      const bAng = Math.atan2(ty - (g.y - 24), tx - g.x);
      for (let a = -2; a <= 2; a++) {
        const ang = bAng + a * 0.12;
        RUN.projs.push({
          x: g.x + Math.cos(ang) * 14, y: g.y - 24 + Math.sin(ang) * 10,
          vx: Math.cos(ang) * 580, vy: Math.sin(ang) * 580,
          color: '#34D399', power: finalPow * 0.6, isCrit: true,
          pierceLeft: 3, splash: 0, slow: 0, hitIds: new Set(), life: 1.25
        });
      }
    } else if (g.def.id === 'momo') {
      RUN.specialVfx.push({ kind: 'momo_ribbon', sx: g.x, sy: g.y - 28, tx, ty: ty - 14, t: 0, dur: 0.48, pow: finalPow * 0.75, owner: g, hitDone: false });
    } else if (g.def.id === 'noctis') {
      AudioFX.beamFan();
      RUN.specialVfx.push({ kind: 'bell_wave', x: g.x, y: g.y - 28, ang: Math.atan2(ty - g.y, tx - g.x), r: 18, maxR: 240, t: 0, dur: 0.54, pow: finalPow * 0.65, owner: g, hitSet: new Set() });
    } else if (g.def.id === 'sora') {
      AudioFX.pulse();
      const ang = Math.atan2(ty - g.y, tx - g.x);
      RUN.specialVfx.push({ kind: 'lotus_wave', x: g.x, y: g.y - 24, vx: Math.cos(ang) * 300, vy: Math.sin(ang) * 300, ang, t: 0, dur: 0.64, pow: finalPow * 0.78, owner: g, hitSet: new Set() });
    }
  }

  function flashLowMp(cost) {
    const mpBar = document.getElementById('solo-mp-fill');
    if (mpBar) { mpBar.classList.add('flash-low'); setTimeout(() => mpBar.classList.remove('flash-low'), 260); }
    showToast(`💧 Need ${cost} MP! Hit demons, Dodge, or grab cyan MP Orbs!`);
  }

  function applyChainSpark(originX, originY, dmg) {
    if (!RUN.evos.chainSpark) return;
    const near = RUN.demons.filter(d => isDemonTargetable(d) && Math.hypot(d.x - originX, d.y - originY) < 220).slice(0, 2 * RUN.evos.chainSpark);
    near.forEach(d => {
      purifyDemon(d, dmg * 0.55, false, 0, -1, 0);
      RUN.rings.push({ x: d.x, y: d.y, r: 6, maxR: 32, color: '#FDE047', t: 0, dur: 0.22 });
    });
  }

  // ===== v4.0 INTERACTIVE ARENA & ANIME CINEMA VFX ENGINE =====
  function triggerAnimeCutIn(guardian, title, color) {
    if (!RUN) return;
    RUN.cutIn = {
      sprite: guardian.def.sprite,
      name: guardian.def.name,
      title,
      color: color || guardian.def.accent || '#FDE047',
      t: 0,
      dur: 0.68,
    };
  }

  function spawnCinemaSkillVfx(heroId, tier, cx, cy, accent) {
    if (!RUN) return;
    if (tier === 2) {
      // S2: Huge Layered Hero-Specific Battlefield Construct!
      RUN.cinemaFx.push({ kind: 's2_' + heroId, x: cx, y: cy, color: accent || '#A78BFA', t: 0, dur: 1.35, seed: Math.random() * 10 });
    } else if (tier === 3) {
      // S3: Full-Screen Anime Finisher Spectacle!
      RUN.cinemaFx.push({ kind: 's3_' + heroId, x: cx, y: cy, color: accent || '#FB923C', t: 0, dur: 1.55, seed: Math.random() * 10 });
      if (heroId === 'wizard') {
        for (let m = 0; m < 5; m++) {
          RUN.cinemaFx.push({
            kind: 'meteor', x: 75 + m * 95 + (Math.random() - 0.5) * 30,
            y: 260 + (m % 2) * 180 + (Math.random() - 0.5) * 60,
            color: '#F59E0B', t: -m * 0.10, dur: 0.75, seed: m
          });
        }
      } else if (heroId === 'kibo') {
        for (let a = 0; a < 18; a++) {
          RUN.cinemaFx.push({
            kind: 'arrow_rain', x: 55 + Math.random() * 430, y: 180 + Math.random() * 520,
            color: '#34D399', t: -(a * 0.03), dur: 0.55, seed: a
          });
        }
      }
    }
  }

  function detonateLantern(lantern, chainDepth = 0) {
    if (!RUN || lantern.blown) return;
    lantern.blown = true;
    AudioFX.lanternBoom();
    Haptic(15);
    RUN.trauma = Math.min(1, RUN.trauma + 0.58);
    RUN.impactFlash = Math.max(RUN.impactFlash, 0.06);
    RUN.hitstop = Math.max(RUN.hitstop, 0.038);
    if (RUN.decals.length < 22) RUN.decals.push({ x: lantern.x, y: lantern.y, r: 58, color: '#FB923C', kind: 'scorch', t: 0, dur: 6.5 });
    RUN.rings.push({ x: lantern.x, y: lantern.y, r: 12, maxR: 165, color: '#FDE047', t: 0, dur: 0.42 });
    RUN.rings.push({ x: lantern.x, y: lantern.y, r: 8, maxR: 130, color: '#FB923C', t: 0, dur: 0.34 });
    RUN.cinemaFx.push({ kind: 'solar_blast', x: lantern.x, y: lantern.y, color: '#FDE047', t: 0, dur: 0.55, seed: chainDepth });
    spawnComicPop(lantern.x, lantern.y - 28, chainDepth > 0 ? 'KA-BOOM!' : 'BOOM!', '#FB923C', 1.12, true);
    const blastPow = 115 + RUN.lvl * 24 + chainDepth * 45;
    let hits = 0;
    RUN.demons.forEach(d => {
      if (d.hp <= 0) return;
      const dist = Math.hypot(d.x - lantern.x, d.y - lantern.y);
      if (dist <= 168) {
        hits += 1;
        const nx = (d.x - lantern.x) / (dist || 1);
        const ny = (d.y - lantern.y) / (dist || 1);
        purifyDemon(d, blastPow, true, nx * 2.4, ny * 2.4 - 0.6, 2);
      }
    });
    const lead = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
    if (lead) lead.mp = Math.min(lead.maxMp, lead.mp + 8);
    RUN.floats.push({
      x: lantern.x, y: lantern.y - 36, vy: -44,
      text: chainDepth > 0 ? `💥 CHAIN BLAST x${chainDepth + 1}! +8 MP` : hits >= 3 ? `🏮 BOWLING BLAST (${hits})! +8 MP` : '🏮 SOLAR BLAST! +8 MP',
      color: '#FDE047', t: 0, dur: 1.05, big: true
    });
    // Chain-detonate nearby lanterns (wider chain reach for Chain-Lantern Blitz!)
    const chainReach = lantern.blitz ? 260 : 185;
    if (lantern.blitz && RUN.twistObj && RUN.twistObj.kind === 'lantern_blitz') {
      RUN.twistObj.remaining = Math.max(0, (RUN.twistObj.remaining || 1) - 1);
      RUN.twistBlitzChain = (RUN.twistBlitzChain || 0) + 1;
      if (RUN.twistObj.remaining === 0 && RUN.activeTwist && !RUN.activeTwist.completed) {
        RUN.activeTwist.completed = true;
        RUN.twistObj = null;
        RUN.goldEarned += 55;
        addFeverCharge(25);
        activateSkillOverdrive(8.0, `DOMINO CHAIN x${RUN.twistBlitzChain}! 8s OVERDRIVE!`);
      }
    }
    RUN.lanterns.forEach(other => {
      if (!other.blown && Math.hypot(other.x - lantern.x, other.y - lantern.y) <= chainReach) {
        detonateLantern(other, chainDepth + 1);
      }
    });
  }

  function castHeroActionSkill(tier, fromChannel = false) {
    if (!RUN || paused || RUN.ended) return;
    const g = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
    if (!g || g.meditateTimer > 0) return;
    const cfg = tier === 1
      ? { mp: 20, cdKey: 's1Cd', cd: 2.4,  mult: 1.45, sb: 0, shake: 3, col: '#38BDF8' }
      : tier === 2
      ? { mp: 35, cdKey: 's2Cd', cd: 5.5,  mult: 1.95, sb: 1 + (RUN.evos.shieldBreaker || 0), shake: 6, col: '#A78BFA' }
      : { mp: 50, cdKey: 's3Cd', cd: 9.5,  mult: 2.90, sb: 2 + (RUN.evos.shieldBreaker || 0), shake: 12, col: '#FB923C' };

    if (RUN[cfg.cdKey] > 0) return;
    if (g.mp < cfg.mp) { flashLowMp(cfg.mp); return; }

    // v7.1 Whole-Screen S3 Ultimate requires 0.85s Stand-Still Channel (moving cancels & refunds 100% MP!)
    if (tier === 3 && !fromChannel) {
      if (RUN.s3Channel) return;
      AudioFX.init();
      AudioFX.beamFan();
      const s3Base = (RUN.dailyMod && RUN.dailyMod.id === 'arcane_focus') ? 0.35 : 0.55;
      const s3Dur = +(s3Base * getHeroMastery(g.def.id).channelMult).toFixed(2);
      RUN.s3Channel = { t: 0, dur: s3Dur };
      RUN.moveTarget = null;
      RUN.floats.push({ x: g.x, y: g.y - 76, vy: -26, text: '⚡ HOLD STILL! CHARGING S3...', color: '#FACC15', t: 0, dur: 0.55, big: false });
      return;
    }

    AudioFX.init();
    // Visibly reduce Hero MP right away!
    const refund = (tier >= 2 && RUN.evos.mpSiphon > 0) ? Math.round(cfg.mp * 0.10) : 0;
    g.mp = Math.max(0, g.mp - cfg.mp + refund);
    RUN[cfg.cdKey] = cfg.cd;
    g.castAnim = 0.42;
    RUN.screenShake = Math.max(RUN.screenShake, cfg.shake);
    RUN.floats.push({ x: g.x, y: g.y - 84, vy: -46, text: `-${cfg.mp} MP`, color: '#38BDF8', t: 0, dur: 0.85, big: false });

    let target = null, bestD = Infinity;
    for (const d of RUN.demons) {
      if (!isDemonTargetable(d)) continue;
      const dist = Math.hypot(d.x - g.x, d.y - g.y);
      if (dist < bestD) { bestD = dist; target = d; }
    }
    const kit = HERO_SKILL_KITS[g.def.id] || { s1: 'Burst', s2: 'Zone', s3: 'Nova' };
    const sName = tier === 1 ? kit.s1 : tier === 2 ? kit.s2 : kit.s3;
    const dashMast = 1 + (SAVE.statue.dashRank || 0) * 0.12;
    const basePow = g.def.power * g.powerMult * cfg.mult * dashMast * (RUN.perfectDodgeBuff > 0 ? 1.35 : 1.0);
    RUN.floats.push({ x: g.x, y: g.y - 64, vy: -38, text: `${tier === 1 ? '⚡' : tier === 2 ? '🌟' : '💥'} ${sName}!`, color: cfg.col, t: 0, dur: 0.95, big: tier >= 2 });

    const tx0 = target ? target.x : (g.x + g.facing * 120);
    const ty0 = target ? target.y : Math.max(180, g.y - 120);
    // Also allow Hero Action Skills to smash active Twist targets (Shadow Rift / Crystal Vault)!
    damageTwistTarget(tx0, ty0, basePow * 1.15, 160);
    damageTwistTarget(g.x, g.y, basePow * 0.95, 130);
    if (tier === 1) {
      if (g.def.id === 'wizard' || g.def.id === 'momo' || g.def.id === 'noctis') {
        const seq = RUN.demons.filter(isDemonTargetable).sort((a, b) => Math.hypot(a.x - g.x, a.y - g.y) - Math.hypot(b.x - g.x, b.y - g.y)).slice(0, 5);
        AudioFX.parryPing();
        const pts = seq.length > 0
          ? [{ x: g.x, y: g.y - 24 }, ...seq.map(d => ({ x: d.x, y: d.y, d }))]
          : [{ x: g.x, y: g.y - 24 }, { x: tx0, y: ty0, d: null }];
        RUN.marvelSkills.push({ kind: 'pinball', pts, seg: 0, segT: 0, bolts: [], pow: basePow * 0.72, t: 0, dur: 1.3 });
      } else if (g.def.id === 'aurelius' || g.def.id === 'sora') {
        AudioFX.beamFan();
        spawnInkSplatter(tx0, ty0, 14, '#0D0E12', 1.1);
        spawnComicPop(tx0 + 36, ty0 - 38, 'SHING!', '#00E5FF', 1.02, true);
        RUN.marvelSkills.push({ kind: 'slash', x: tx0, y: ty0, ang: -0.32 + (Math.random() - 0.5) * 0.2, pow: basePow * 0.85, sb: cfg.sb, t: 0, dur: 0.95, snapped: false });
      } else {
        AudioFX.dashWhoosh();
        spawnComicPop(g.x + g.facing * 28, g.y - 46, 'WHOOSH!', '#00E5FF', 0.90, false);
        RUN.marvelSkills.push({ kind: 'boomerang', sx: g.x, sy: g.y - 24, tx: tx0, ty: ty0, pow: basePow * 0.78, t: 0, dur: 1.32, trail: [] });
      }
    } else if (tier === 2) {
      if (g.def.id === 'aurelius' || g.def.id === 'hana' || g.def.id === 'kibo' || g.def.id === 'sora') {
        AudioFX.beamFan();
        spawnComicPop(g.x, g.y - 62, 'WHIRR!', '#FB923C', 1.0, true);
        RUN.marvelSkills.push({ kind: 'lanterns', owner: g, pow: basePow * 0.62, sb: cfg.sb, t: 0, dur: 2.15, released: false });
      } else {
        AudioFX.dashWhoosh();
        spawnComicPop(tx0, ty0 - 52, 'VWOOM!', '#FF2A7A', 1.0, true);
        RUN.marvelSkills.push({ kind: 'vortex', x: tx0, y: ty0, pow: basePow * 0.95, sb: cfg.sb, t: 0, dur: 1.55, popped: false });
      }
    } else {
      // S3 Ultimate: Giant Comic Stamp (BONK!) with 2-frame B&W halftone impact freeze & ground ink cracks!
      AudioFX.dashWhoosh();
      RUN.marvelSkills.push({ kind: 'stamp', x: tx0, y: ty0, pow: basePow * 1.25, sb: cfg.sb, t: 0, dur: 1.35, slammed: false });
    }

    if (tier === 1) {
      // S1 (20 MP): Fast Signature Burst (+ Twin Cast evolution!)
      triggerSignatureSkillFor(g, target, basePow, true);
      if (RUN.evos.twinCast > 0) {
        const extra = RUN.demons.filter(d => isDemonTargetable(d) && d !== target).slice(0, RUN.evos.twinCast);
        if (extra.length > 0) {
          extra.forEach(et => triggerSignatureSkillFor(g, et, basePow * 0.65, false));
        } else if (target && isDemonTargetable(target)) {
          triggerSignatureSkillFor(g, target, basePow * 0.55, false);
        }
      }
      if (target) applyChainSpark(target.x, target.y, basePow);
    } else if (tier === 2) {
      // S2 (35 MP): Tactical Vacuum Control Zone — pulls crowded swarms INWARD for Chain-Purify wipeouts!
      AudioFX.pulse();
      const zx = target ? target.x : g.x;
      const zy = target ? target.y : Math.max(220, g.y - 120);
      const vacBoost = RUN.stage && RUN.stage.biomeTraitId === 'lunar_breeze' ? 1.20 : 1.0;
      const vacR = Math.round(175 * vacBoost);
      if (!Array.isArray(RUN.vortexes)) RUN.vortexes = [];
      RUN.vortexes.push({ x: zx, y: zy, r: vacR, strength: 340 * vacBoost, color: g.def.accent || '#38BDF8', t: 0, dur: 0.90 });
      RUN.zones.push({ x: zx, y: zy, r: 112, color: g.def.accent || '#A78BFA', t: 0, dur: 3.2, tickPow: basePow * 0.48, tickCd: 0.25 });
      RUN.trauma = Math.min(1, RUN.trauma + 0.32);
      if (RUN.decals.length < 22) RUN.decals.push({ x: zx, y: zy, r: 64, color: g.def.accent || '#A78BFA', kind: 'scorch', t: 0, dur: 5.5 });
      RUN.rings.push({ x: zx, y: zy, r: 14, maxR: vacR * 0.85, color: '#38BDF8', t: 0, dur: 0.38 });
      spawnCinemaSkillVfx(g.def.id, 2, zx, zy, g.def.accent || cfg.col);
      RUN.lanterns.forEach(lt => { if (!lt.blown && Math.hypot(lt.x - zx, lt.y - zy) <= 135) detonateLantern(lt, 0); });
      // Clear nearby purple enemy orbs!
      RUN.enemyOrbs = RUN.enemyOrbs.filter(o => Math.hypot(o.x - zx, o.y - zy) > 140);
      RUN.demons.forEach(d => {
        if (d.hp <= 0) return;
        const dist = Math.hypot(d.x - zx, d.y - zy);
        if (dist <= vacR) {
          d.slowTimer = 2.4; d.slowFactor = 0.35;
          // Pull INWARD toward vortex center instead of scattering outward!
          const inX = (zx - d.x) / (dist || 1);
          const inY = (zy - d.y) / (dist || 1);
          purifyDemon(d, basePow * 0.92, true, inX * 1.15, inY * 1.15, cfg.sb);
        }
      });
      applyChainSpark(zx, zy, basePow);
    } else {
      // S3 (50 MP): Heavy Screen-Shaking Finisher — shatters Shields, heals +20 HP, clears all enemy orbs!
      AudioFX.pillarDrop();
      Haptic(18);
      RUN.hitstop = 0.055;
      RUN.trauma = Math.min(1, RUN.trauma + 0.68);
      RUN.impactFlash = Math.max(RUN.impactFlash, 0.08);
      RUN.enemyOrbs = [];
      g.hp = Math.min(g.maxHp, g.hp + 20);
      triggerSignatureSkillFor(g, target, basePow, true);
      triggerAnimeCutIn(g, `${sName}!`, g.def.accent || '#FB923C');
      spawnCinemaSkillVfx(g.def.id, 3, g.x, g.y, g.def.accent || '#FB923C');
      RUN.lanterns.forEach(lt => { if (!lt.blown && Math.hypot(lt.x - g.x, lt.y - g.y) <= 270) detonateLantern(lt, 0); });
      RUN.rings.push({ x: g.x, y: g.y, r: 18, maxR: 260, color: '#FB923C', t: 0, dur: 0.48 });
      RUN.rings.push({ x: g.x, y: g.y, r: 12, maxR: 200, color: '#FDE047', t: 0, dur: 0.40 });
      RUN.demons.forEach(d => {
        if (d.hp <= 0) return;
        const dist = Math.hypot(d.x - g.x, d.y - g.y);
        if (dist <= 270) {
          const nx = (d.x - g.x) / (dist || 1);
          const ny = (d.y - g.y) / (dist || 1);
          purifyDemon(d, basePow * 1.15, true, nx * 2.2, ny * 2.2 - 0.8, cfg.sb);
        }
      });
    }
    syncBattleHUD();
  }

  function addFeverCharge(amount) {
    if (!RUN || RUN.feverTimer > 0 || RUN.fever >= 100) return;
    const prev = RUN.fever;
    RUN.fever = Math.min(100, RUN.fever + amount);
    if (prev < 100 && RUN.fever >= 100) {
      AudioFX.levelUp();
      showToast('Golden Fever Ready! Press F to unleash!');
      const g = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
      if (g) {
        RUN.floats.push({ x: g.x, y: g.y - 78, vy: -36, text: 'FEVER READY! [F]', color: '#FDE047', t: 0, dur: 1.4, big: true });
      }
    }
  }

  function triggerGoldenFever() {
    if (!RUN || paused || RUN.ended || RUN.fever < 100 || RUN.feverTimer > 0) return;
    AudioFX.init();
    AudioFX.feverIgnite();
    Haptic([14, 20, 24]);
    RUN.feverTimer = 8.0;
    RUN.trauma = Math.min(1, RUN.trauma + 0.72);
    RUN.impactFlash = Math.max(RUN.impactFlash, 0.09);
    RUN.enemyOrbs = [];
    const g = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
    if (g) {
      triggerAnimeCutIn(g, '🔥 GOLDEN FEVER!', '#FDE047');
      spawnComicPop(g.x, g.y - 62, 'FEVER!', '#FDE047', 1.32, true);
      RUN.speedlines = Math.max(RUN.speedlines, 0.42);
      spawnCinemaSkillVfx(g.def.id, 3, g.x, g.y, '#FDE047');
      g.mp = Math.min(g.maxMp, g.mp + 25);
      g.hp = Math.min(g.maxHp, g.hp + 35);
      RUN.rings.push({ x: g.x, y: g.y, r: 14, maxR: 280, color: '#FDE047', t: 0, dur: 0.5 });
      RUN.floats.push({ x: g.x, y: g.y - 72, vy: -40, text: '🔥 GOLDEN FEVER! +25 MP & +45% POW!', color: '#FDE047', t: 0, dur: 1.3, big: true });
    }
    RUN.demons.forEach(d => { if (d.hp > 0) purifyDemon(d, 45 + RUN.lvl * 12, true, 0, -1.5, 1); });
    syncBattleHUD();
  }

  function castControlledHeroSkill() { castHeroActionSkill(1); }

  function triggerDash() {
    if (!RUN || paused || RUN.ended || RUN.dashCd > 0) return;
    const g = RUN.squad[RUN.controlledSlot];
    if (!g || g.meditateTimer > 0) return;
    AudioFX.init();
    let dx = (KEYS['KeyD'] || KEYS['ArrowRight'] ? 1 : 0) - (KEYS['KeyA'] || KEYS['ArrowLeft'] ? 1 : 0);
    let dy = (KEYS['KeyS'] || KEYS['ArrowDown'] ? 1 : 0) - (KEYS['KeyW'] || KEYS['ArrowUp'] ? 1 : 0);
    if (dx === 0 && dy === 0 && JOY.dragging && (Math.abs(JOY.dx) > 0.05 || Math.abs(JOY.dy) > 0.05)) {
      dx = JOY.dx; dy = JOY.dy;
    }
    if (dx === 0 && dy === 0 && RUN.moveTarget) {
      dx = RUN.moveTarget.x - g.x; dy = RUN.moveTarget.y - g.y;
    }
    if (dx === 0 && dy === 0) { dx = g.facing; dy = 0; }
    const len = Math.hypot(dx, dy) || 1;
    RUN.dashVx = (dx / len) * 560;
    RUN.dashVy = (dy / len) * 560;
    RUN.dashTimer = 0.22;
    RUN.afterimageCd = 0;
    RUN.dashCd = Math.max(0.85, 1.6 * Math.pow(0.90, SAVE.statue.dashRank || 0));
    g.invuln = 0.34;
    g.sx = 1.24;
    g.sy = 0.80;
    g.popScale = 1.09;
    if (RUN.rings.length < 40) RUN.rings.push({ x: g.x, y: g.y, r: 10, maxR: 48, color: g.def.accent || '#38BDF8', t: 0, dur: 0.24 });
    // Quick Dash-Gather Vortex: gently pulls nearby swarmers behind your dash for instant combo follow-ups!
    if (!Array.isArray(RUN.vortexes)) RUN.vortexes = [];
    const dashVacBoost = RUN.stage && RUN.stage.biomeTraitId === 'lunar_breeze' ? 1.20 : 1.0;
    RUN.vortexes.push({
      x: Math.max(46, Math.min(LOG_W - 46, g.x + (dx / len) * 56)),
      y: Math.max(HUD_SAFE_Y + 30, Math.min(STATUE_POS.y - 54, g.y + (dy / len) * 56)),
      r: Math.round(115 * dashVacBoost),
      strength: 220 * dashVacBoost,
      color: '#38BDF8',
      t: 0,
      dur: 0.36,
    });
    AudioFX.dashWhoosh();
    if (RUN.evos.dashTrail > 0) {
      RUN.zones.push({ x: g.x, y: g.y, r: 58, color: '#FDE047', t: 0, dur: 2.2, tickPow: g.def.power * 0.7 * RUN.evos.dashTrail, tickCd: 0.22 });
      g.mp = Math.min(g.maxMp, g.mp + 3);
    }

    // Check Perfect Dodge (dashing near a red hazard, eclipse meteor, or incoming purple orb!)
    let perfect = false;
    let eclipseCountered = false;
    for (let hi = RUN.hazards.length - 1; hi >= 0; hi--) {
      const hz = RUN.hazards[hi];
      const windowSec = hz.kind === 'eclipse_meteor' ? 0.72 : 0.45;
      if (!hz.unavoidable && (hz.dur - hz.t) <= windowSec && Math.hypot(g.x - hz.x, g.y - hz.y) <= hz.r + 28) {
        perfect = true;
        if (hz.kind === 'eclipse_meteor') {
          eclipseCountered = true;
          RUN.hazards.splice(hi, 1);
          RUN.rings.push({ x: hz.x, y: hz.y, r: 12, maxR: 185, color: '#F472B6', t: 0, dur: 0.44 });
          spawnComicPop(hz.x, hz.y - 36, 'COUNTER NOVA!', '#FDE047', 1.2, true);
          RUN.demons.forEach(d => {
            if (d.hp > 0 && Math.hypot(d.x - hz.x, d.y - hz.y) <= 195) {
              purifyDemon(d, 95 + RUN.lvl * 18, true, (d.x - hz.x) * 0.02, (d.y - hz.y) * 0.02, 1);
            }
          });
          if (RUN.twistObj && RUN.twistObj.kind === 'eclipse_counter') {
            RUN.twistObj.countered = (RUN.twistObj.countered || 0) + 1;
            if (RUN.twistObj.countered >= RUN.twistObj.targetCount && RUN.activeTwist && !RUN.activeTwist.completed) {
              RUN.activeTwist.completed = true;
              RUN.twistObj = null;
              activateSkillOverdrive(7.0, 'ECLIPSE COUNTER! 7s OVERDRIVE!');
            }
          }
        }
        break;
      }
    }
    // v4.0 ACTIVE PARRY DEFLECT: Dashing near Purple Gloom Orbs smashes them back as Golden Homing Stars!
    let parried = 0;
    for (let oi = RUN.enemyOrbs.length - 1; oi >= 0; oi--) {
      const o = RUN.enemyOrbs[oi];
      if (Math.hypot(g.x - o.x, g.y - o.y) <= 68) {
        parried += 1;
        perfect = true;
        RUN.deflectedOrbs.push({ x: o.x, y: o.y, vx: -o.vx * 2.2, vy: -o.vy * 2.2, dmg: 95 + RUN.lvl * 22, t: 0 });
        RUN.enemyOrbs.splice(oi, 1);
      }
    }
    if (parried > 0) {
      AudioFX.parryPing();
      Haptic(12);
      RUN.trauma = Math.min(1, RUN.trauma + 0.42);
      RUN.impactFlash = Math.max(RUN.impactFlash, 0.05);
      RUN.floats.push({ x: g.x, y: g.y - 88, vy: -52, text: `⚔️ PARRY DEFLECT ×${parried}!`, color: '#38BDF8', t: 0, dur: 1.0, big: true });
    }
    // DASH-SLAM Twist Targets (Shadow Rift / Crystal Vault) & Sun Lanterns!
    damageTwistTarget(g.x, g.y, g.def.power * g.powerMult * 1.65, 78);
    RUN.lanterns.forEach(lt => {
      if (!lt.blown && Math.hypot(g.x - lt.x, g.y - lt.y) <= 64) detonateLantern(lt, 0);
    });
    if (perfect) {
      RUN.perfectDodgeBuff = 3.5;
      RUN.hitstop = 0.055;
      g.mp = Math.min(g.maxMp, g.mp + (eclipseCountered ? 30 : 22));
      addFeverCharge(eclipseCountered ? 24 : 15);
      RUN.duoGauge = Math.min(100, RUN.duoGauge + 12);
      AudioFX.levelUp();
      RUN.floats.push({ x: g.x, y: g.y - 74, vy: -48, text: eclipseCountered ? '🌑 ECLIPSE COUNTER! +30 MP' : '✨ PERFECT DODGE! +22 MP', color: '#FDE047', t: 0, dur: 1.1, big: true });
      RUN.rings.push({ x: g.x, y: g.y, r: 10, maxR: 84, color: '#FDE047', t: 0, dur: 0.34 });
    }
  }

  function castDuoFinisher() {
    if (!RUN || paused || RUN.ended || RUN.duoGauge < 100 || RUN.squad.length < 2) return;
    AudioFX.init();
    RUN.duoGauge = 0;
    RUN.hitstop = 0.08;
    AudioFX.pulse();
    const g0 = RUN.squad[0], g1 = RUN.squad[1];
    const cx = (g0.x + g1.x) / 2, cy = (g0.y + g1.y) / 2;
    RUN.rings.push({ x: cx, y: cy, r: 16, maxR: 280, color: '#FDE047', t: 0, dur: 0.55 });
    RUN.rings.push({ x: cx, y: cy, r: 12, maxR: 240, color: '#38BDF8', t: 0, dur: 0.48 });
    RUN.floats.push({ x: cx, y: cy - 60, vy: -36, text: `🤝 TWIN RESONANCE: ${g0.def.name} × ${g1.def.name}!`, color: '#FDE047', t: 0, dur: 1.35, big: true });
    // Both heroes fire supercharged signature skills + heal both heroes +35 HP / +35 MP
    [g0, g1].forEach(g => {
      g.meditateTimer = 0;
      g.hp = Math.min(g.maxHp, g.hp + 40);
      g.mp = Math.min(g.maxMp, g.mp + 35);
      const t = RUN.demons.find(isDemonTargetable) || null;
      triggerSignatureSkillFor(g, t, g.def.power * g.powerMult * 2.4, true);
    });
    for (const d of RUN.demons) {
      if (d.hp > 0) purifyDemon(d, 75 + RUN.lvl * 18, true, 0, -1);
    }
  }

  function updateRun(dt) {
    if (!RUN || paused || RUN.ended) return;
    if (RUN.trauma > 0) RUN.trauma = Math.max(0, RUN.trauma - dt * 2.1);
    if (RUN.impactFlash > 0) RUN.impactFlash = Math.max(0, RUN.impactFlash - dt);
    if (RUN.hitstop > 0) {
      RUN.hitstop = Math.max(0, RUN.hitstop - dt);
      return;
    }
    const sdt = dt * speedMult;
    RUN.time += sdt;
    if (RUN.pulseCd > 0) RUN.pulseCd = Math.max(0, RUN.pulseCd - sdt);
    if (RUN.heroSkillCd > 0) RUN.heroSkillCd = Math.max(0, RUN.heroSkillCd - sdt);
    if (RUN.dashCd > 0) RUN.dashCd = Math.max(0, RUN.dashCd - sdt);
    if (RUN.overdriveTimer > 0) RUN.overdriveTimer = Math.max(0, RUN.overdriveTimer - sdt);
    const odMult = RUN.overdriveTimer > 0 ? 1.85 : 1.0;
    if (RUN.s1Cd > 0) RUN.s1Cd = Math.max(0, RUN.s1Cd - sdt * odMult);
    if (RUN.s2Cd > 0) RUN.s2Cd = Math.max(0, RUN.s2Cd - sdt * odMult);
    if (RUN.s3Cd > 0) RUN.s3Cd = Math.max(0, RUN.s3Cd - sdt * odMult);
    if (RUN.screenShake > 0) RUN.screenShake = Math.max(0, RUN.screenShake - sdt * 28);
    for (let i = RUN.decals.length - 1; i >= 0; i--) { RUN.decals[i].t += sdt; if (RUN.decals[i].t >= RUN.decals[i].dur) RUN.decals.splice(i, 1); }
    if (RUN.comboTimer > 0) {
      RUN.comboTimer -= sdt;
      if (RUN.comboTimer <= 0) RUN.combo = 0;
    }
    // Tick Enemy Purple Gloom Orbs
    for (let i = RUN.enemyOrbs.length - 1; i >= 0; i--) {
      const o = RUN.enemyOrbs[i];
      o.x += o.vx * sdt; o.y += o.vy * sdt; o.t += sdt;
      let hit = false;
      for (const g of RUN.squad) {
        if (g.meditateTimer <= 0 && g.invuln <= 0 && Math.hypot(g.x - o.x, g.y - o.y) <= 18) {
          g.hp = Math.max(0, g.hp - o.dmg);
          g.invuln = 0.55;
          RUN.screenShake = Math.max(RUN.screenShake, 5);
          RUN.floats.push({ x: g.x, y: g.y - 54, vy: -40, text: `-${o.dmg} HP`, color: '#FB7185', t: 0, dur: 0.85, big: false });
          if (g.hp <= 0) {
            handleHeroDowned(g, 3.5, true);
          }
          hit = true; break;
        }
      }
      if (!hit && RUN.pets && RUN.pets.length > 0) {
        for (const pt of RUN.pets) {
          if (!pt.downed && pt.invuln <= 0 && Math.hypot(pt.x - o.x, pt.y - o.y) <= 18) {
            damagePet(pt, o.dmg);
            hit = true; break;
          }
        }
      }
      if (hit || o.t > 4.2 || o.x < -20 || o.x > LOG_W + 20 || o.y < -20 || o.y > LOG_H + 20) RUN.enemyOrbs.splice(i, 1);
    }
    // Tick Magnetizing Cyan MP Orbs
    const mainG = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
    for (let i = RUN.mpOrbs.length - 1; i >= 0; i--) {
      const mo = RUN.mpOrbs[i];
      mo.t += sdt;
      if (mo.t < 0.25) {
        mo.x += mo.vx * sdt; mo.y += mo.vy * sdt;
      } else if (mainG) {
        const dx = mainG.x - mo.x, dy = (mainG.y - 24) - mo.y;
        const dist = Math.hypot(dx, dy) || 1;
        mo.x += (dx / dist) * 420 * sdt;
        mo.y += (dy / dist) * 420 * sdt;
        if (dist < 28) {
          mainG.mp = Math.min(mainG.maxMp, mainG.mp + mo.mp);
          RUN.floats.push({ x: mainG.x, y: mainG.y - 68, vy: -36, text: `+${mo.mp} MP`, color: '#38BDF8', t: 0, dur: 0.65, big: false });
          RUN.mpOrbs.splice(i, 1);
          continue;
        }
      }
      if (mo.t > 8) RUN.mpOrbs.splice(i, 1);
    }

    // === v4.0 INTERACTIVE ARENA TICK ===
    // 1) Explosive Sun Lanterns (spawn every ~7.5s, up to 3 on map; Dash or Skill to chain-detonate!)
    RUN.lanternCd -= sdt;
    if (RUN.lanternCd <= 0 && RUN.lanterns.length < 3 && RUN.wave > 0) {
      RUN.lanternCd = 7.5 + Math.random() * 2.5;
      RUN.lanterns.push({
        x: 75 + Math.random() * (LOG_W - 150),
        y: 230 + Math.random() * 410,
        t: 0, dur: 22, blown: false
      });
    }
    for (let i = RUN.lanterns.length - 1; i >= 0; i--) {
      const lt = RUN.lanterns[i];
      lt.t += sdt;
      if (mainG && RUN.dashTimer > 0 && !lt.blown && Math.hypot(mainG.x - lt.x, mainG.y - lt.y) <= 48) {
        detonateLantern(lt, 0);
      }
      if (lt.blown || lt.t >= lt.dur) RUN.lanterns.splice(i, 1);
    }

    // 2) Risk-Reward Golden Capture Shrines (stand inside 2.2s to summon Orbiting Sky Laser Turret!)
    RUN.shrineCd -= sdt;
    if (RUN.shrineCd <= 0 && RUN.shrines.length < 1 && RUN.wave >= 2) {
      RUN.shrineCd = 16 + Math.random() * 4;
      RUN.shrines.push({
        x: 95 + Math.random() * (LOG_W - 190),
        y: 260 + Math.random() * 340,
        r: 56, progress: 0, need: 2.2, t: 0, dur: 12.0, done: false
      });
      showToast('🪷 Golden Shrine appeared! Stand inside for 2.2s to summon Floating Spirit Pet!');
    }
    for (let i = RUN.shrines.length - 1; i >= 0; i--) {
      const sh = RUN.shrines[i];
      sh.t += sdt;
      if (mainG && mainG.meditateTimer <= 0 && Math.hypot(mainG.x - sh.x, mainG.y - sh.y) <= sh.r + 10) {
        sh.progress += sdt;
        if (sh.progress >= sh.need) {
          sh.done = true;
          AudioFX.petRevive();
          const petOrder = [4, 2, 0, 3, 1]; // Truth Gem, Ember, String, Droplet, Mantis
          const pDef = PYTHONIA_PETS[petOrder[(RUN.skyPetIdx || 0) % petOrder.length]] || PYTHONIA_PETS[0];
          RUN.skyPetIdx = (RUN.skyPetIdx || 0) + 1;
          RUN.skyPetDef = pDef;
          RUN.skyTurretTimer = (RUN.dailyMod && RUN.dailyMod.id === 'spirit_harmony') ? 14.0 : 10.0;
          mainG.mp = Math.min(mainG.maxMp, mainG.mp + 20);
          RUN.rings.push({ x: sh.x, y: sh.y, r: 12, maxR: 180, color: pDef.accent || '#FDE047', t: 0, dur: 0.45 });
          spawnComicPop(sh.x, sh.y - 44, 'SUMMON!', pDef.accent || '#FDE047', 1.05, true);
          spawnKirbyKrackle(sh.x, sh.y - 24, 12, pDef.accent || '#FDE047', 0.9);
          RUN.floats.push({ x: sh.x, y: sh.y - 38, vy: -42, text: `🐾 ${pDef.name} SPIRIT (10s)! +20 MP`, color: pDef.accent || '#FDE047', t: 0, dur: 1.35, big: true });
          RUN.demons.forEach(d => { if (d.hp > 0 && Math.hypot(d.x - sh.x, d.y - sh.y) < 185) purifyDemon(d, 90 + RUN.lvl * 16, true, 0, -1.2, 1); });
        }
      }
      if (sh.done || sh.t >= sh.dur) RUN.shrines.splice(i, 1);
    }

    // v7.0 Temporary Floating Spirit Pet (10s Shrine Summon replacing Sky Turret!)
    if (RUN.skyTurretTimer > 0 && mainG) {
      const prevTimer = RUN.skyTurretTimer;
      RUN.skyTurretTimer = Math.max(0, RUN.skyTurretTimer - sdt);
      const pDef = RUN.skyPetDef || PYTHONIA_PETS[4] || PYTHONIA_PETS[0];
      const tx = mainG.x + Math.cos(RUN.time * 2.8) * 52;
      const ty = mainG.y - 46 + Math.sin(RUN.time * 4.2) * 14;
      if (prevTimer > 0 && RUN.skyTurretTimer === 0) {
        spawnSparkles(tx, ty, 10, pDef.accent || '#FDE047');
        spawnDustPuff(tx, ty, 6, '#FEF08A', 22, 0.8);
      } else {
        RUN.skyTurretCd -= sdt;
        if (RUN.skyTurretCd <= 0) {
          RUN.skyTurretCd = 0.45;
          const tgt = RUN.demons.find(isDemonTargetable);
          if (tgt) {
            RUN.cinemaFx.push({ kind: 'turret_beam', x: tx, y: ty, tx: tgt.x, ty: tgt.y - 16, color: pDef.accent || '#38BDF8', t: 0, dur: 0.18, seed: 0 });
            spawnKirbyKrackle(tgt.x, tgt.y - 16, 4, pDef.accent || '#FDE047', 0.55);
            purifyDemon(tgt, 38 + RUN.lvl * 10, true, 0, -0.6, 0);
          }
        }
      }
    }

    // 3) Treasure Mischief Imp (sprints across map — chase & dash-tackle for Gold, MP, Fever & 6s Skill Overdrive!)
    RUN.goblinCd -= sdt;
    if (RUN.goblinCd <= 0 && RUN.goblins.length === 0 && RUN.wave >= 2) {
      RUN.goblinCd = 24 + Math.random() * 10;
      const fromLeft = Math.random() < 0.5;
      RUN.goblins.push({
        x: fromLeft ? 20 : LOG_W - 20,
        y: 260 + Math.random() * 280,
        vx: (fromLeft ? 1 : -1) * 92,
        t: 0, caught: false
      });
      showToast('🎁 Treasure Imp spotted! Dash-tackle it for Gold & Skill Overdrive!');
    }
    for (let i = RUN.goblins.length - 1; i >= 0; i--) {
      const gb = RUN.goblins[i];
      gb.t += sdt;
      gb.x += gb.vx * sdt;
      gb.y += Math.sin(gb.t * 6) * 38 * sdt;
      if (mainG && mainG.meditateTimer <= 0 && Math.hypot(mainG.x - gb.x, mainG.y - gb.y) <= 40) {
        gb.caught = true;
        AudioFX.bossClear();
        RUN.goldEarned += 65;
        RUN.gemsEarned += 15;
        mainG.mp = Math.min(mainG.maxMp, mainG.mp + 28);
        addFeverCharge(22);
        RUN.rings.push({ x: gb.x, y: gb.y, r: 8, maxR: 120, color: '#FDE047', t: 0, dur: 0.42 });
        RUN.floats.push({ x: gb.x, y: gb.y - 32, vy: -45, text: '🎁 +65🪙 +15💎 +28 MP + OVERDRIVE!', color: '#FDE047', t: 0, dur: 1.4, big: true });
        activateSkillOverdrive(6.5, 'TREASURE IMP: 6.5s SKILL OVERDRIVE!');
      }
      if (gb.caught || gb.x < -30 || gb.x > LOG_W + 30) RUN.goblins.splice(i, 1);
    }

    // 3b) Active Battlefield Twist Event Tick (Spirit Egg, Chime Relay, Shadow Rift, Vault Heist, Eclipse Meteor Counter)
    if (RUN.twistObj && RUN.activeTwist && !RUN.activeTwist.completed) {
      const obj = RUN.twistObj;
      obj.t += sdt;
      if (obj.hitFlash > 0) obj.hitFlash = Math.max(0, obj.hitFlash - sdt);
      if (obj.kind === 'spirit_egg') {
        const heroDist = mainG && mainG.meditateTimer <= 0 ? Math.hypot(mainG.x - obj.x, mainG.y - obj.y) : 9999;
        let bumped = false;
        for (const d of RUN.demons) {
          if (d.hp > 0 && Math.hypot(d.x - obj.x, d.y - obj.y) <= obj.r + 18) {
            bumped = true;
            // Gentle repulse pulse so a single demon bounces off after cracking the shell
            const bx = d.x - obj.x, by = d.y - obj.y, bd = Math.hypot(bx, by) || 1;
            d.kbX += (bx / bd) * 185;
            d.kbY += (by / bd) * 185 - 45;
            break;
          }
        }
        const prevHp = obj.hp;
        const outcome = (window.DMP_PACING && typeof window.DMP_PACING.stepSpiritEgg === 'function')
          ? window.DMP_PACING.stepSpiritEgg(obj, sdt, heroDist, bumped)
          : 'active';
        if (obj.hp < prevHp) {
          AudioFX.statueHit();
          RUN.screenShake = Math.max(RUN.screenShake, 7);
          RUN.rings.push({ x: obj.x, y: obj.y, r: 16, maxR: 110, color: '#FB7185', t: 0, dur: 0.34 });
          spawnComicPop(obj.x, obj.y - 38, 'CRACK!', '#FB7185', 0.92, true);
          showToast(`🥚 Spirit Egg bumped! ${obj.hp}/${obj.maxHp} shell hearts left — block demons!`);
        }
        if (obj.warming && Math.random() < sdt * 4.5) {
          spawnSparkles(obj.x + (Math.random() - 0.5) * 32, obj.y - 12, 1, '#FDE047');
        }
        if (outcome === 'hatched') {
          RUN.activeTwist.completed = true;
          RUN.twistObj = null;
          AudioFX.bossClear();
          RUN.trauma = Math.min(1, RUN.trauma + 0.68);
          RUN.impactFlash = Math.max(RUN.impactFlash, 0.09);
          RUN.rings.push({ x: obj.x, y: obj.y, r: 18, maxR: 250, color: '#FDE047', t: 0, dur: 0.56 });
          spawnKirbyKrackle(obj.x, obj.y, 20, '#FDE047', 1.3);
          spawnComicPop(obj.x, obj.y - 42, 'HATCHED!', '#FDE047', 1.3, true);
          // Push & purify demons right next to the nest!
          RUN.demons.forEach(d => {
            if (d.hp > 0 && Math.hypot(d.x - obj.x, d.y - obj.y) <= 230) {
              purifyDemon(d, 130 + RUN.lvl * 24, true, (d.x - obj.x) * 0.03, (d.y - obj.y) * 0.03, 2);
            }
          });
          // Hatch reward: Summon a brand-new Baby Spirit Pet (or Rank-Up & revive your companion!)
          let petRewardMsg = 'Bonus Spirit Companion joined!';
          if (!Array.isArray(RUN.pets)) RUN.pets = [];
          if (Array.isArray(PYTHONIA_PETS) && PYTHONIA_PETS.length > 0) {
            const ownedIds = new Set(RUN.pets.map(p => p.def.id));
            const nextDef = PYTHONIA_PETS.find(p => !ownedIds.has(p.id));
            if (nextDef && RUN.pets.length < 3) {
              const baby = makePetInstance(nextDef, RUN.pets.length);
              baby.x = obj.x;
              baby.y = obj.y - 8;
              RUN.pets.push(baby);
              petRewardMsg = `🐣 ${nextDef.name} hatched & joined your fight!`;
            } else if (RUN.pets.length > 0) {
              const p0 = RUN.pets[0];
              p0.lv = (p0.lv || 1) + 1;
              p0.downed = false;
              p0.hp = p0.maxHp = Math.round(p0.maxHp * 1.25);
              petRewardMsg = `🐣 ${p0.def.name} evolved to Lv.${p0.lv}!`;
            }
          }
          RUN.hp = Math.min(RUN.maxHp, RUN.hp + 250);
          if (mainG) { mainG.hp = Math.min(mainG.maxHp, mainG.hp + 60); mainG.mp = Math.min(mainG.maxMp, mainG.mp + 35); }
          addFeverCharge(28);
          RUN.goldEarned += 80;
          RUN.gemsEarned += 14;
          activateSkillOverdrive(8.0, `${petRewardMsg} + 8s OVERDRIVE!`);
        } else if (outcome === 'retreated') {
          RUN.activeTwist.completed = true;
          RUN.twistObj = null;
          RUN.rings.push({ x: obj.x, y: obj.y, r: 12, maxR: 120, color: '#F9A8D4', t: 0, dur: 0.42 });
          spawnSparkles(obj.x, obj.y - 10, 8, '#FBCFE8');
          showToast('🌸 The fragile Spirit Egg retreated safely in a petal cloud — guard it closer next time!');
        }
      } else if (obj.kind === 'resonance_bells') {
        if (obj.prismFlash > 0) {
          obj.prismFlash = Math.max(0, obj.prismFlash - sdt);
          if (obj.prismFlash <= 0) {
            RUN.activeTwist.completed = true;
            RUN.twistObj = null;
          }
        } else {
          const curBell = obj.bells[obj.nextIdx];
          if (curBell && mainG && mainG.meditateTimer <= 0 && Math.hypot(mainG.x - curBell.x, mainG.y - curBell.y) <= 48) {
            curBell.rung = true;
            curBell.pulse = 1.0;
            obj.nextIdx += 1;
            AudioFX.parryPing();
            RUN.rings.push({ x: curBell.x, y: curBell.y, r: 12, maxR: 135, color: '#34D399', t: 0, dur: 0.38 });
            spawnComicPop(curBell.x, curBell.y - 34, `CHIME ${obj.nextIdx}!`, '#34D399', 0.96, true);
            RUN.demons.forEach(d => {
              if (d.hp > 0 && Math.hypot(d.x - curBell.x, d.y - curBell.y) <= 135) {
                purifyDemon(d, 75 + RUN.lvl * 15, true, (d.x - curBell.x) * 0.03, (d.y - curBell.y) * 0.03, 1);
              }
            });
            // Reset Dash cooldown immediately on each bell for snappy relay movement!
            RUN.dashCd = 0;
            if (obj.nextIdx >= obj.bells.length) {
              // Complete the Golden Purify Prism Triangle!
              obj.prismFlash = 1.15;
              AudioFX.bossClear();
              RUN.trauma = Math.min(1, RUN.trauma + 0.65);
              RUN.impactFlash = Math.max(RUN.impactFlash, 0.09);
              spawnComicPop(LOG_W * 0.5, 440, 'GOLDEN PRISM!', '#FDE047', 1.32, true);
              const cx = 270, cy = 425;
              RUN.demons.forEach(d => {
                if (d.hp > 0 && Math.hypot(d.x - cx, d.y - cy) <= 245) {
                  purifyDemon(d, 220 + RUN.lvl * 30, true, (d.x - cx) * 0.02, -0.8, 3);
                }
              });
              addFeverCharge(35);
              RUN.goldEarned += 75;
              RUN.gemsEarned += 12;
              activateSkillOverdrive(8.0, '🔔 CHIME PRISM COMPLETE! +35% FEVER & 8s OVERDRIVE!');
            }
          }
          obj.bells.forEach(b => { if (b.pulse > 0) b.pulse = Math.max(0, b.pulse - sdt * 2.2); });
          if (obj.prismFlash <= 0 && obj.t >= obj.dur) {
            RUN.twistObj = null;
            RUN.activeTwist.completed = true;
            showToast('🔔 The Chime Relay faded — dash faster between bells next time!');
          }
        }
      } else if (obj.kind === 'shadow_rift') {
        obj.spawnCd -= sdt;
        if (obj.spawnCd <= 0 && RUN.demons.length < 48) {
          obj.spawnCd = 4.6;
          const dirNow = calcPowerDirector();
          RUN.rings.push({ x: obj.x, y: obj.y, r: 10, maxR: 72, color: '#C084FC', t: 0, dur: 0.36 });
          for (let k = 0; k < 2; k++) {
            const dDef = DEMON_DEFS.imp;
            const rHp = Math.round(dDef.hp * dirNow.hpMult * 0.72);
            RUN.demons.push({
              def: dDef, archetype: 'imp',
              x: Math.max(55, Math.min(LOG_W - 55, obj.x + (k === 0 ? -36 : 36))),
              y: obj.y + 18, hp: rHp, maxHp: rHp, spd: dDef.spd * dirNow.spdMult,
              slowTimer: 0, slowFactor: 1, wobble: Math.random() * 6, walkPhase: 0, facing: 1,
              kbX: 0, kbY: 0, sx: 1, sy: 1, stompCd: 0.5, hitFlash: 0,
              isBoss: false, isElite: false, grumpyShield: 0, staggerTimer: 0,
              chargeState: 'idle', chargeTimer: 2, chargeTx: 0, chargeTy: 0, shootCd: 2.2, enteredArena: true
            });
          }
        }
        // Close-range hero aura ticks rift when hero fights right next to it
        if (mainG && mainG.meditateTimer <= 0 && Math.hypot(mainG.x - obj.x, mainG.y - obj.y) <= obj.r + 36) {
          obj._meleeTick = (obj._meleeTick || 0) + sdt;
          if (obj._meleeTick >= 0.45) {
            obj._meleeTick = 0;
            damageTwistTarget(mainG.x, mainG.y, mainG.def.power * mainG.powerMult * 0.65, 85);
          }
        }
        if (RUN.twistObj && obj.t >= obj.dur) {
          RUN.twistObj = null;
          RUN.activeTwist.completed = true;
          showToast('Shadow Rift faded away — prepare for the next wave!');
        }
      } else if (obj.kind === 'vault_heist') {
        obj.x += obj.vx * sdt;
        obj.y += obj.vy * sdt;
        if (obj.x < 52) { obj.x = 52; obj.vx = Math.abs(obj.vx); }
        if (obj.x > LOG_W - 52) { obj.x = LOG_W - 52; obj.vx = -Math.abs(obj.vx); }
        if (mainG && mainG.meditateTimer <= 0 && Math.hypot(mainG.x - obj.x, mainG.y - obj.y) <= obj.r + 34) {
          obj._meleeTick = (obj._meleeTick || 0) + sdt;
          if (obj._meleeTick >= 0.42) {
            obj._meleeTick = 0;
            damageTwistTarget(mainG.x, mainG.y, mainG.def.power * mainG.powerMult * 0.72, 85);
          }
        }
        if (RUN.twistObj && (obj.t >= obj.dur || obj.y > STATUE_POS.y - 60)) {
          RUN.twistObj = null;
          RUN.activeTwist.completed = true;
          showToast('💎 The Crystal Vault escaped! Intercept faster next time!');
        }
      } else if (obj.kind === 'eclipse_counter') {
        if (RUN.twistMeteorsLeft > 0) {
          RUN.twistMeteorCd -= sdt;
          if (RUN.twistMeteorCd <= 0 && mainG) {
            RUN.twistMeteorCd = 2.05;
            RUN.twistMeteorsLeft -= 1;
            const mx = Math.max(70, Math.min(LOG_W - 70, mainG.x + (Math.random() - 0.5) * 140));
            const my = Math.max(240, Math.min(STATUE_POS.y - 70, mainG.y + (Math.random() - 0.5) * 110));
            RUN.hazards.push({ kind: 'eclipse_meteor', x: mx, y: my, r: 58, t: 0, dur: 1.45, dmg: 26 });
          }
        } else if (obj.t >= obj.dur) {
          RUN.twistObj = null;
          RUN.activeTwist.completed = true;
        }
      } else if (obj.kind === 'lantern_blitz') {
        if (obj.t >= obj.dur) {
          RUN.twistObj = null;
          RUN.activeTwist.completed = true;
        }
      }
    }

    // 4) Parried Golden Homing Stars
    for (let i = RUN.deflectedOrbs.length - 1; i >= 0; i--) {
      const dob = RUN.deflectedOrbs[i];
      dob.t += sdt;
      const tgt = RUN.demons.find(isDemonTargetable);
      if (tgt) {
        const dx = tgt.x - dob.x, dy = (tgt.y - 16) - dob.y;
        const dist = Math.hypot(dx, dy) || 1;
        dob.vx = (dx / dist) * 440; dob.vy = (dy / dist) * 440;
        if (dist < 26) {
          purifyDemon(tgt, dob.dmg, true, dx / dist, dy / dist, 1);
          RUN.rings.push({ x: tgt.x, y: tgt.y, r: 6, maxR: 54, color: '#FDE047', t: 0, dur: 0.25 });
          RUN.deflectedOrbs.splice(i, 1);
          continue;
        }
      }
      dob.x += dob.vx * sdt; dob.y += dob.vy * sdt;
      if (dob.t > 2.4) RUN.deflectedOrbs.splice(i, 1);
    }

    // 5) Tick Cinema VFX, Cut-In Banner & Living Fireflies
    for (let i = RUN.cinemaFx.length - 1; i >= 0; i--) {
      RUN.cinemaFx[i].t += sdt;
      if (RUN.cinemaFx[i].t >= RUN.cinemaFx[i].dur) RUN.cinemaFx.splice(i, 1);
    }
    for (let i = RUN.comicFx.length - 1; i >= 0; i--) {
      RUN.comicFx[i].t += sdt;
      if (RUN.comicFx[i].t >= RUN.comicFx[i].dur) RUN.comicFx.splice(i, 1);
    }
    for (let i = RUN.krackle.length - 1; i >= 0; i--) {
      const k = RUN.krackle[i];
      k.t += sdt; k.x += k.vx * sdt; k.y += k.vy * sdt;
      k.vx *= Math.pow(0.08, sdt); k.vy *= Math.pow(0.08, sdt);
      if (k.t >= k.dur) RUN.krackle.splice(i, 1);
    }
    for (let i = RUN.droplets.length - 1; i >= 0; i--) {
      const dr = RUN.droplets[i];
      dr.t += sdt; dr.x += dr.vx * sdt; dr.y += dr.vy * sdt; dr.vy += 320 * sdt;
      if (dr.t >= dr.dur) RUN.droplets.splice(i, 1);
    }
    for (let i = RUN.cracks.length - 1; i >= 0; i--) {
      RUN.cracks[i].t += sdt;
      if (RUN.cracks[i].t >= RUN.cracks[i].dur) RUN.cracks.splice(i, 1);
    }
    if (RUN.bwFreeze > 0) RUN.bwFreeze = Math.max(0, RUN.bwFreeze - sdt);
    if (RUN.impactDim > 0) RUN.impactDim = Math.max(0, RUN.impactDim - sdt * 1.15);
    if (RUN.speedlineFX) {
      RUN.speedlineFX.t += sdt;
      if (RUN.speedlineFX.t >= RUN.speedlineFX.dur) RUN.speedlineFX = null;
    }
    if (RUN.speedlines > 0) RUN.speedlines = Math.max(0, RUN.speedlines - sdt);

    // Tick active Marvel Comic Skill Archetypes (v6.2)
    for (let i = RUN.marvelSkills.length - 1; i >= 0; i--) {
      const fx = RUN.marvelSkills[i];
      fx.t += sdt;
      if (fx.kind === 'boomerang') {
        const p = Math.min(1, fx.t / fx.dur);
        const angle = p * Math.PI * 2;
        const cx = (fx.sx + fx.tx) * 0.5, cy = (fx.sy + fx.ty) * 0.5;
        const rx = 135, ry = Math.max(96, Math.hypot(fx.tx - fx.sx, fx.ty - fx.sy) * 0.56);
        fx.px = cx + Math.sin(angle) * rx * 0.86;
        fx.py = cy + Math.cos(angle) * ry;
        fx.trail.push({ x: fx.px, y: fx.py });
        if (fx.trail.length > 20) fx.trail.shift();
        if (Math.random() < 0.35) spawnKirbyKrackle(fx.px, fx.py, 1, '#00E5FF', 0.4);
        RUN.demons.forEach(d => {
          if (d.hp > 0 && Math.hypot(d.x - fx.px, d.y - fx.py) < 42 && d.hitFlash <= 0) {
            AudioFX.meleeSlam();
            purifyDemon(d, fx.pow, true, (d.x - fx.px) * 0.04, (d.y - fx.py) * 0.04, 0);
            spawnKirbyKrackle(d.x, d.y, 5, '#00E5FF', 0.65);
          }
        });
      } else if (fx.kind === 'pinball') {
        const segDur = 0.14;
        fx.segT += sdt;
        if (fx.seg < fx.pts.length - 1) {
          const a = fx.pts[fx.seg], b = fx.pts[fx.seg + 1];
          const u = Math.min(1, fx.segT / segDur);
          fx.bx = a.x + (b.x - a.x) * u;
          fx.by = a.y + (b.y - a.y) * u;
          if (fx.segT >= segDur) {
            fx.bolts.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, seed: Math.random() * 10, t: 0 });
            const rates = [1.0, 1.12, 1.26, 1.42, 1.60];
            AudioFX.parryPing();
            if (b.d && b.d.hp > 0) {
              purifyDemon(b.d, fx.pow, true, (b.x - a.x) * 0.01, (b.y - a.y) * 0.01, 0);
              spawnKirbyKrackle(b.x, b.y, 7, '#C084FC', 0.8);
              spawnComicPop(b.x, b.y - 26, fx.seg === fx.pts.length - 2 ? 'ZAP!!' : 'PING!', '#C084FC', 0.76 + fx.seg * 0.05, true);
            }
            fx.seg += 1; fx.segT = 0; RUN.screenShake = Math.max(RUN.screenShake, 5);
          }
        }
        fx.bolts.forEach(bl => bl.t += sdt);
      } else if (fx.kind === 'slash') {
        if (fx.t >= 0.42 && !fx.snapped) {
          fx.snapped = true;
          AudioFX.shieldBreak();
          RUN.bwFreeze = 0.075;
          RUN.impactDim = Math.max(RUN.impactDim, 0.42);
          RUN.speedlineFX = { x: fx.x, y: fx.y, t: 0, dur: 0.34 };
          spawnKirbyKrackle(fx.x, fx.y, 16, '#00E5FF', 1.15);
          spawnInkSplatter(fx.x, fx.y, 18, '#0D0E12', 1.15);
          spawnComicPop(fx.x - 30, fx.y + 18, 'SNAP!', '#00E5FF', 1.12, true);
          RUN.demons.forEach(d => {
            if (d.hp > 0 && Math.hypot(d.x - fx.x, d.y - fx.y) <= 155) {
              purifyDemon(d, fx.pow, true, 0, -1.6, fx.sb);
            }
          });
        }
      } else if (fx.kind === 'vortex') {
        if (fx.t < 1.02) {
          if (Math.random() < 0.30) spawnKirbyKrackle(fx.x, fx.y, 1, '#FF2A7A', 0.5);
          RUN.demons.forEach(d => {
            if (d.hp <= 0 || d.isBoss) return;
            const dx = fx.x - d.x, dy = fx.y - d.y;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist > 16 && dist < 190) {
              d.x += (dx / dist) * 145 * sdt;
              d.y += (dy / dist) * 145 * sdt;
            }
          });
        } else if (!fx.popped) {
          fx.popped = true;
          AudioFX.lanternBoom();
          RUN.bwFreeze = 0.075;
          RUN.impactDim = Math.max(RUN.impactDim, 0.48);
          RUN.speedlineFX = { x: fx.x, y: fx.y, t: 0, dur: 0.38 };
          spawnKirbyKrackle(fx.x, fx.y, 22, '#FDE047', 1.3);
          spawnInkSplatter(fx.x, fx.y, 20, '#0D0E12', 1.2);
          spawnComicPop(fx.x, fx.y - 24, 'KABOOM!', '#FF2A7A', 1.24, true);
          RUN.demons.forEach(d => {
            if (d.hp > 0 && Math.hypot(d.x - fx.x, d.y - fx.y) <= 165) {
              const dx = d.x - fx.x, dy = d.y - fx.y, dist = Math.hypot(dx, dy) || 1;
              purifyDemon(d, fx.pow, true, (dx / dist) * 2.2, (dy / dist) * 2.2, fx.sb);
            }
          });
        }
      } else if (fx.kind === 'lanterns') {
        const owner = fx.owner || mainG;
        if (owner) {
          const releaseT = 1.30;
          if (fx.t >= releaseT && !fx.released) {
            fx.released = true;
            AudioFX.lanternBoom();
            spawnKirbyKrackle(owner.x, owner.y - 22, 18, '#FB923C', 1.2);
            spawnComicPop(owner.x, owner.y - 72, 'BURST!', '#FB923C', 1.15, true);
          }
          const orbitR = fx.t < releaseT ? 84 : 84 + (fx.t - releaseT) * 320;
          for (let k = 0; k < 4; k++) {
            const a = fx.t * 5.0 + (Math.PI * 2 * k) / 4;
            const lx = owner.x + Math.cos(a) * orbitR;
            const ly = owner.y - 20 + Math.sin(a) * orbitR * 0.78;
            RUN.demons.forEach(d => {
              if (d.hp > 0 && Math.hypot(d.x - lx, d.y - ly) < 38 && d.hitFlash <= 0) {
                purifyDemon(d, fx.pow, false, (d.x - owner.x) * 0.03, (d.y - owner.y) * 0.03, 0);
                spawnKirbyKrackle(d.x, d.y, 4, '#FB923C', 0.6);
              }
            });
          }
        }
      } else if (fx.kind === 'stamp') {
        if (fx.t >= 0.28 && !fx.slammed) {
          fx.slammed = true;
          AudioFX.pillarDrop();
          RUN.bwFreeze = 0.085;
          RUN.impactDim = Math.max(RUN.impactDim, 0.48);
          RUN.speedlineFX = { x: fx.x, y: fx.y, t: 0, dur: 0.42 };
          RUN.trauma = Math.min(1, RUN.trauma + 0.72);
          spawnGroundCracks(fx.x, fx.y + 8, 125);
          spawnKirbyKrackle(fx.x, fx.y, 24, '#FDE047', 1.35);
          spawnInkSplatter(fx.x, fx.y, 22, '#0D0E12', 1.25);
          spawnComicPop(fx.x, fx.y - 52, 'BONK!', '#FDE047', 1.32, true);
          RUN.demons.forEach(d => {
            if (d.hp > 0 && Math.hypot(d.x - fx.x, d.y - fx.y) <= 165) {
              d.flatTimer = 0.85;
              d.dizzyTimer = 1.4;
              d.sx = 1.68; d.sy = 0.28;
              purifyDemon(d, fx.pow, true, (d.x - fx.x) * 0.02, (d.y - fx.y) * 0.02, fx.sb);
            }
          });
        }
      }
      if (fx.t >= fx.dur) RUN.marvelSkills.splice(i, 1);
    }

    // v7.3.1 Hardened Stand-Still Focus Tracker & S3 Channeling Update
    if (mainG && mainG.meditateTimer > 0 && RUN.s3Channel) {
      RUN.s3Channel = null;
      RUN.standStillTime = 0;
    }
    if (mainG && mainG.meditateTimer <= 0) {
      const movedDist = (RUN.lastHeroX === null) ? 0 : Math.hypot(mainG.x - RUN.lastHeroX, mainG.y - RUN.lastHeroY);
      RUN.lastHeroX = mainG.x;
      RUN.lastHeroY = mainG.y;
      const moveSpeed = movedDist / Math.max(sdt, 0.004);
      const rawMoving = moveSpeed > 45 || RUN.dashTimer > 0;
      if (rawMoving && RUN.dashTimer <= 0) {
        RUN.moveGraceTimer = (RUN.moveGraceTimer || 0) + sdt;
      } else if (!rawMoving) {
        RUN.moveGraceTimer = 0;
      }
      const isMoving = RUN.dashTimer > 0 || (rawMoving && (RUN.moveGraceTimer || 0) > 0.12);
      if (isMoving) {
        RUN.standStillTime = 0;
        if (RUN.s3Channel) {
          RUN.s3Channel = null;
          RUN.floats.push({ x: mainG.x, y: mainG.y - 68, vy: -32, text: 'MOVED — S3 CANCELLED (MP KEPT)', color: '#94A3B8', t: 0, dur: 0.75, big: false });
        }
      } else {
        RUN.standStillTime = Math.min(5.0, (RUN.standStillTime || 0) + sdt);
        if (RUN.s3Channel) {
          RUN.s3Channel.t += sdt;
          if (RUN.s3Channel.t >= RUN.s3Channel.dur) {
            RUN.s3Channel = null;
            castHeroActionSkill(3, true);
          }
        }
      }
    }

    // v7.0 Solo Elemental Auto-Proc Skills Update Loop (with Lv.3 ★ Awakened Enhancements & Signature Overdrive!)
    if (mainG && mainG.meditateTimer <= 0 && RUN.elemCds) {
      const baseElemPow = mainG.def.power * mainG.powerMult * (1 + SAVE.statue.powerRank * 0.08);
      const aliveDemons = RUN.demons.filter(isDemonTargetable);
      const evoStorm = RUN.evos.stormSigil > 0;
      const evoWildfire = RUN.evos.wildfireBlossom > 0;
      const evoGlacial = RUN.evos.glacialMeteor > 0;
      const elemTempo = RUN.overdriveTimer > 0 ? 2.2 : 1.0;

      // 1) ⚡ Electrical Sparks (Lv.3+ ★ Awakened: +2 extra arcs & cracks 1 Elite Shield!)
      if (RUN.evos.elecSparks > 0 && aliveDemons.length > 0) {
        RUN.elemCds.elecSparks -= sdt * elemTempo;
        if (RUN.elemCds.elecSparks <= 0) {
          const lv = RUN.evos.elecSparks;
          const awakened = lv >= 3;
          RUN.elemCds.elecSparks = Math.max(1.15, (2.8 - lv * 0.22) * (evoStorm ? 0.72 : 1.0));
          const hits = aliveDemons
            .slice().sort((a, b) => Math.hypot(a.x - mainG.x, a.y - mainG.y) - Math.hypot(b.x - mainG.x, b.y - mainG.y))
            .slice(0, 2 + lv + (evoStorm ? 2 : 0) + (awakened ? 2 : 0));
          const pts = [{ x: mainG.x, y: mainG.y - 24 }, ...hits.map(d => ({ x: d.x, y: d.y - 16 }))];
          hits.forEach(d => {
            purifyDemon(d, baseElemPow * (0.72 + lv * 0.16) * (awakened ? 1.18 : 1.0), true, 0, -0.5, awakened ? 1 : 0);
            spawnKirbyKrackle(d.x, d.y - 14, awakened ? 6 : 4, awakened ? '#FDE047' : '#38BDF8', 0.6);
          });
          AudioFX.parryPing();
          spawnComicPop(hits[0].x, hits[0].y - 34, awakened ? 'SUPER ZAP!' : 'ZAP!', awakened ? '#FDE047' : '#38BDF8', awakened ? 0.96 : 0.85, awakened);
          pushElemFx({ kind: 'sparks', pts, t: 0, dur: 0.34 });
        }
      }

      // 2) 🌿 Nature Binding (Lv.3+ ★ Awakened: wider blossom radius & burst!)
      if (RUN.evos.natureBind > 0 && aliveDemons.length > 0) {
        RUN.elemCds.natureBind -= sdt * elemTempo;
        if (RUN.elemCds.natureBind <= 0) {
          const lv = RUN.evos.natureBind;
          const awakened = lv >= 3;
          RUN.elemCds.natureBind = Math.max(2.1, 4.2 - lv * 0.28);
          const anchor = aliveDemons[Math.floor(Math.random() * aliveDemons.length)];
          AudioFX.click();
          const res = pushElemFx({
            kind: 'vines', x: anchor.x, y: anchor.y, r: 74 + lv * 8 + (awakened ? 28 : 0),
            pow: baseElemPow * (0.34 + lv * 0.10) * (awakened ? 1.22 : 1.0), tickCd: 0.05, t: 0, dur: 2.4 + lv * 0.2 + (awakened ? 0.5 : 0)
          });
          spawnComicPop(anchor.x, anchor.y - 36, res.merged ? 'BLOOM BOOST!' : (awakened ? 'BLOOM SNARE!' : 'SNARE!'), '#4ADE80', awakened ? 0.98 : 0.88, awakened);
        }
      }

      // 3) 🔥 Fire Wall (Lv.3+ ★ Awakened: erupts Twin Blazing Walls!)
      if (RUN.evos.fireWall > 0 && aliveDemons.length > 0) {
        RUN.elemCds.fireWall -= sdt * elemTempo;
        if (RUN.elemCds.fireWall <= 0) {
          const lv = RUN.evos.fireWall;
          const awakened = lv >= 3;
          RUN.elemCds.fireWall = Math.max(2.5, 4.8 - lv * 0.32);
          const near = aliveDemons.slice().sort((a, b) => Math.hypot(a.x - mainG.x, a.y - mainG.y) - Math.hypot(b.x - mainG.x, b.y - mainG.y))[0];
          const wx = near ? (mainG.x * 0.45 + near.x * 0.55) : mainG.x;
          const wy = near ? Math.max(150, mainG.y * 0.45 + near.y * 0.55) : Math.max(160, mainG.y - 80);
          AudioFX.dashWhoosh();
          const res = pushElemFx({
            kind: 'firewall', x: wx, y: wy, w: 150 + lv * 18, h: 34,
            pow: baseElemPow * (0.40 + lv * 0.12) * (awakened ? 1.15 : 1.0), tickCd: 0.05, t: 0, dur: 3.5 + lv * 0.25
          });
          spawnComicPop(wx, wy - 32, res.merged ? 'BLAZE BOOST!' : (awakened ? 'TWIN BLAZE!' : 'FWOOSH!'), '#FB923C', awakened ? 1.02 : 0.92, true);
          if (awakened) {
            pushElemFx({
              kind: 'firewall', x: wx, y: Math.max(150, wy - 68), w: 135 + lv * 14, h: 30,
              pow: baseElemPow * (0.36 + lv * 0.10), tickCd: 0.05, t: 0, dur: 3.2 + lv * 0.2
            });
          }
        }
      }

      // 4) 🔮 Rune Casting (Lv.3+ ★ Awakened: inscribes +1 extra Arcane Seal!)
      if (RUN.evos.runeCast > 0 && aliveDemons.length > 0) {
        RUN.elemCds.runeCast -= sdt * elemTempo;
        if (RUN.elemCds.runeCast <= 0) {
          const lv = RUN.evos.runeCast;
          const awakened = lv >= 3;
          RUN.elemCds.runeCast = Math.max(1.7, (3.6 - lv * 0.24) * (evoStorm ? 0.70 : 1.0));
          const cnt = 1 + Math.floor(lv / 2) + (awakened ? 1 : 0);
          AudioFX.beamFan();
          for (let k = 0; k < cnt; k++) {
            const tgt = aliveDemons[Math.floor(Math.random() * aliveDemons.length)];
            pushElemFx({
              kind: 'rune', x: tgt.x, y: tgt.y, r: 68 + lv * 6 + (awakened ? 16 : 0),
              pow: baseElemPow * (1.15 + lv * 0.22) * (awakened ? 1.15 : 1.0), blown: false, t: 0, dur: 0.92
            });
          }
        }
      }

      // 5) ❄️ Frost Nova Ring (Lv.3+ ★ Awakened: wider crystal pulse + higher chill!)
      if (RUN.evos.frostNova > 0 && aliveDemons.length > 0) {
        RUN.elemCds.frostNova = Math.max(0, RUN.elemCds.frostNova - sdt * elemTempo);
        if (RUN.elemCds.frostNova <= 0 && ((RUN.standStillTime || 0) >= (0.45 * getHeroMastery(mainG.def.id).channelMult) || RUN.overdriveTimer > 0)) {
          const lv = RUN.evos.frostNova;
          const awakened = lv >= 3;
          RUN.elemCds.frostNova = Math.max(2.7, 5.2 - lv * 0.34);
          const rad = 148 + lv * 18 + (awakened ? 42 : 0);
          AudioFX.shieldBreak();
          spawnComicPop(mainG.x, mainG.y - 52, awakened ? 'GLACIAL NOVA!' : 'CRACKLE!', '#7DD3FC', awakened ? 1.06 : 0.95, true);
          RUN.enemyOrbs = RUN.enemyOrbs.filter(o => Math.hypot(o.x - mainG.x, o.y - mainG.y) > rad);
          aliveDemons.forEach(d => {
            if (Math.hypot(d.x - mainG.x, d.y - mainG.y) <= rad) {
              d.slowFactor = Math.min(d.slowFactor || 1, awakened ? 0.32 : 0.42);
              d.slowTimer = Math.max(d.slowTimer || 0, awakened ? 3.2 : 2.4);
              purifyDemon(d, baseElemPow * (0.85 + lv * 0.18) * (awakened ? 1.25 : 1.0), true, (d.x - mainG.x) * 0.03, (d.y - mainG.y) * 0.03, awakened ? 1 : 0);
            }
          });
          pushElemFx({ kind: 'frostnova', x: mainG.x, y: mainG.y - 12, maxR: rad, t: 0, dur: 0.52 });
        }
      }

      // 6) ☄️ Starfall Rain (Lv.3+ ★ Awakened: +2 extra celestial comets!)
      if (RUN.evos.starfallRain > 0 && aliveDemons.length > 0) {
        RUN.elemCds.starfallRain = Math.max(0, RUN.elemCds.starfallRain - sdt * elemTempo);
        if (RUN.elemCds.starfallRain <= 0 && ((RUN.standStillTime || 0) >= (0.45 * getHeroMastery(mainG.def.id).channelMult) || RUN.overdriveTimer > 0)) {
          const lv = RUN.evos.starfallRain;
          const awakened = lv >= 3;
          RUN.elemCds.starfallRain = Math.max(2.6, 5.0 - lv * 0.32);
          const cnt = 3 + lv + (awakened ? 2 : 0);
          AudioFX.dashWhoosh();
          for (let k = 0; k < cnt; k++) {
            const tgt = aliveDemons[Math.floor(Math.random() * aliveDemons.length)];
            const ox = (Math.random() - 0.5) * 44, oy = (Math.random() - 0.5) * 34;
            pushElemFx({
              kind: 'starfall', tx: tgt.x + ox, ty: tgt.y + oy,
              pow: baseElemPow * (0.95 + lv * 0.18) * (awakened ? 1.18 : 1.0), delay: k * 0.11, hit: false, t: 0, dur: 0.65 + k * 0.11
            });
          }
        }
      }
    }

    // Tick active RUN.elemFx instances
    for (let i = (RUN.elemFx || []).length - 1; i >= 0; i--) {
      const ef = RUN.elemFx[i];
      ef.t += sdt;
      if (ef.boostFlash > 0) ef.boostFlash = Math.max(0, ef.boostFlash - sdt);
      if (ef.kind === 'vines') {
        ef.tickCd -= sdt;
        if (ef.tickCd <= 0) {
          ef.tickCd = 0.45;
          const isWild = RUN.evos.wildfireBlossom > 0;
          RUN.demons.forEach(d => {
            if (d.hp > 0 && Math.hypot(d.x - ef.x, d.y - ef.y) <= ef.r) {
              d.slowFactor = Math.min(d.slowFactor || 1, 0.45);
              d.slowTimer = Math.max(d.slowTimer || 0, 1.1);
              purifyDemon(d, ef.pow * (isWild ? 1.65 : 1.0), false, 0, 0, 0);
              if (isWild) spawnKirbyKrackle(d.x, d.y - 10, 3, '#FB923C', 0.45);
            }
          });
        }
      } else if (ef.kind === 'firewall') {
        ef.tickCd -= sdt;
        if (ef.tickCd <= 0) {
          ef.tickCd = 0.36;
          const isWild = RUN.evos.wildfireBlossom > 0;
          RUN.demons.forEach(d => {
            if (d.hp > 0 && Math.abs(d.x - ef.x) <= ef.w * 0.55 && Math.abs(d.y - ef.y) <= ef.h * 0.9) {
              const burstMult = (isWild && d.slowTimer > 0) ? 1.65 : 1.0;
              purifyDemon(d, ef.pow * burstMult, burstMult > 1, 0, -0.3, 0);
              if (burstMult > 1) spawnComicPop(d.x, d.y - 26, 'BLAZE!', '#F97316', 0.72, false);
            }
          });
        }
      } else if (ef.kind === 'rune') {
        if (!ef.blown && ef.t >= 0.58) {
          ef.blown = true;
          AudioFX.lanternBoom();
          spawnComicPop(ef.x, ef.y - 34, 'SIGIL!', '#C084FC', 0.92, true);
          spawnKirbyKrackle(ef.x, ef.y, 10, '#C084FC', 0.85);
          RUN.demons.forEach(d => {
            if (d.hp > 0 && Math.hypot(d.x - ef.x, d.y - ef.y) <= ef.r) {
              purifyDemon(d, ef.pow, true, 0, -0.8, 1);
            }
          });
          if (RUN.evos.stormSigil > 0) {
            const chainTgts = RUN.demons.filter(d => isDemonTargetable(d) && Math.hypot(d.x - ef.x, d.y - ef.y) <= 210).slice(0, 4);
            if (chainTgts.length > 0) {
              chainTgts.forEach(d => purifyDemon(d, ef.pow * 0.65, true, 0, -0.4, 0));
              pushElemFx({ kind: 'sparks', pts: [{ x: ef.x, y: ef.y }, ...chainTgts.map(d => ({ x: d.x, y: d.y - 14 }))], t: 0, dur: 0.30 });
            }
          }
        }
      } else if (ef.kind === 'starfall') {
        const localT = ef.t - ef.delay;
        if (!ef.hit && localT >= 0.34) {
          ef.hit = true;
          AudioFX.pillarDrop();
          const isGlac = RUN.evos.glacialMeteor > 0;
          spawnComicPop(ef.tx, ef.ty - 28, isGlac ? 'FREEZE!' : 'BOOM!', isGlac ? '#7DD3FC' : '#FACC15', 0.86, true);
          spawnKirbyKrackle(ef.tx, ef.ty, 8, isGlac ? '#7DD3FC' : '#FACC15', 0.78);
          RUN.demons.forEach(d => {
            if (d.hp > 0 && Math.hypot(d.x - ef.tx, d.y - ef.ty) <= 72) {
              if (isGlac) { d.slowFactor = Math.min(d.slowFactor || 1, 0.38); d.slowTimer = Math.max(d.slowTimer || 0, 2.2); }
              purifyDemon(d, ef.pow, true, 0, -0.9, isGlac ? 1 : 0);
            }
          });
          if (isGlac) pushElemFx({ kind: 'frostnova', x: ef.tx, y: ef.ty, maxR: 78, t: 0, dur: 0.34 });
        }
      }
      if (ef.t >= ef.dur) RUN.elemFx.splice(i, 1);
    }
    if (RUN.cutIn) {
      RUN.cutIn.t += sdt;
      if (RUN.cutIn.t >= RUN.cutIn.dur) RUN.cutIn = null;
    }
    RUN.fireflies.forEach(ff => {
      ff.x += ff.vx * sdt; ff.y += ff.vy * sdt; ff.ph += sdt * 3.5;
      if (ff.y < 100) { ff.y = 780; ff.x = Math.random() * LOG_W; }
      if (ff.x < 0) ff.x = LOG_W; if (ff.x > LOG_W) ff.x = 0;
    });
    if (RUN.perfectDodgeBuff > 0) RUN.perfectDodgeBuff = Math.max(0, RUN.perfectDodgeBuff - sdt);
    if (RUN.frenzyTimer > 0) RUN.frenzyTimer = Math.max(0, RUN.frenzyTimer - sdt);
    if (RUN.feverTimer > 0) {
      RUN.feverTimer = Math.max(0, RUN.feverTimer - sdt);
      RUN.fever = (RUN.feverTimer / 8.0) * 100;
    } else if (RUN.fever > 0 && RUN.fever < 100) {
      // Fever locks at 100% until activated; gentle decay only while still charging
      RUN.fever = Math.max(0, RUN.fever - sdt * 1.1);
    }
    // Tick boss stagger timers
    RUN.demons.forEach(d => { if (d.staggerTimer > 0) d.staggerTimer = Math.max(0, d.staggerTimer - sdt); });

    // v5.0 Boss 3-Pattern Telegraphed Attack Choreography + Standard Hazards
    if (RUN.demons.length > 0 && RUN.squad.length > 0) {
      const activeBoss = RUN.demons.find(d => d.hp > 0 && d.isBoss);
      const targetHero = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
      const abHz = getArenaBounds();
      if (activeBoss && targetHero && targetHero.meditateTimer <= 0) {
        RUN.bossPatternCd -= sdt;
        if (RUN.bossPatternCd <= 0 && (RUN.hazards || []).length < 4) {
          activeBoss.patIdx = ((activeBoss.patIdx || 0) + 1) % 5;
          const crowdDelay = RUN.demons.length > 35 ? 0.65 : 0;
          RUN.bossPatternCd = (activeBoss.enraged ? 2.4 : 3.3) + crowdDelay;
          if (activeBoss.patIdx === 0) {
            // Pattern 1: Radial Shockwave Ring around Boss
            for (let k = 0; k < 3; k++) {
              const ang = (Math.PI * 2 * k) / 3 + RUN.time;
              RUN.hazards.push({
                x: Math.max(58, Math.min(LOG_W - 58, activeBoss.x + Math.cos(ang) * 95)),
                y: Math.max(abHz.minY + 18, Math.min(abHz.maxY - 16, activeBoss.y + Math.sin(ang) * 75)),
                r: 62, t: 0, dur: 1.05, dmg: 44
              });
            }
          } else if (activeBoss.patIdx === 1) {
            // Pattern 2: Triple-Lane Barrage with Safe Corridors
            [LOG_W * 0.21, LOG_W * 0.5, LOG_W * 0.79].forEach((lx, idx) => {
              RUN.hazards.push({
                x: lx, y: Math.max(abHz.minY + 24, Math.min(abHz.maxY - 20, targetHero.y + (idx - 1) * 28)),
                r: 58, t: -idx * 0.16, dur: 1.15, dmg: 42
              });
            });
          } else if (activeBoss.patIdx === 2) {
            // Pattern 3: Parryable Spiral Gloom Orb Fan!
            const fanCnt = activeBoss.enraged ? 7 : 5;
            const baseAng = Math.atan2(targetHero.y - activeBoss.y, targetHero.x - activeBoss.x);
            for (let k = 0; k < fanCnt; k++) {
              const a = baseAng + (k - (fanCnt - 1) / 2) * 0.28;
              RUN.enemyOrbs.push({
                x: activeBoss.x, y: activeBoss.y - 12,
                vx: Math.cos(a) * 165, vy: Math.sin(a) * 165,
                dmg: 28, t: 0
              });
            }
            if (RUN.floats.length < 36) RUN.floats.push({ x: activeBoss.x, y: activeBoss.y - 68, vy: -32, text: '⚔️ DASH TO PARRY!', color: '#FDE047', t: 0, dur: 1.1, big: true });
          } else if (activeBoss.patIdx === 3) {
            // Pattern 4 (v7.2): Safe-Pocket Lantern Cross (+ cross leaving wide diagonal corners to Stand-Still Focus!)
            const cx = Math.max(120, Math.min(LOG_W - 120, targetHero.x));
            const cy = Math.max(abHz.minY + 56, Math.min(abHz.maxY - 66, targetHero.y));
            [
              { x: cx - 108, y: cy }, { x: cx + 108, y: cy },
              { x: cx, y: Math.max(abHz.minY + 28, cy - 92) }, { x: cx, y: Math.min(abHz.maxY - 18, cy + 92) }
            ].forEach((pt, idx) => {
              RUN.hazards.push({ x: Math.max(54, Math.min(LOG_W - 54, pt.x)), y: pt.y, r: 54, t: -idx * 0.08, dur: 1.18, dmg: 38 });
            });
            if (RUN.floats.length < 36) RUN.floats.push({ x: activeBoss.x, y: activeBoss.y - 68, vy: -30, text: '✨ SAFE CORNERS — FOCUS!', color: '#38BDF8', t: 0, dur: 1.15, big: true });
          } else {
            // Pattern 5 (v7.2): Hollow Jade Ring Wave (safe inside center OR outside outer edge — or Dash through!)
            const rx = Math.max(110, Math.min(LOG_W - 110, targetHero.x));
            const ry = Math.max(abHz.minY + 48, Math.min(abHz.maxY - 56, targetHero.y));
            RUN.hazards.push({ kind: 'ring_wave', x: rx, y: ry, r: 146, innerR: 78, t: 0, dur: 1.15, dmg: 40 });
            if (RUN.floats.length < 36) RUN.floats.push({ x: activeBoss.x, y: activeBoss.y - 68, vy: -30, text: '🌊 STEP INSIDE OR DASH!', color: '#2DD4BF', t: 0, dur: 1.15, big: true });
          }
        }
      } else {
        RUN.hazardCd -= sdt;
        if (RUN.hazardCd <= 0) {
          RUN.hazardCd = Math.max(2.6, 4.4 - RUN.wave * 0.06);
          if (targetHero && targetHero.meditateTimer <= 0) {
            RUN.hazards.push({
              x: Math.max(60, Math.min(LOG_W - 60, targetHero.x + (Math.random() - 0.5) * 44)),
              y: Math.max(abHz.minY + 20, Math.min(abHz.maxY - 12, targetHero.y + (Math.random() - 0.5) * 34)),
              r: 54, t: 0, dur: 1.15, dmg: 32
            });
          }
        }
      }
    }
    // Tick Hazards
    for (let i = RUN.hazards.length - 1; i >= 0; i--) {
      const hz = RUN.hazards[i];
      hz.t += sdt;
      if (hz.t >= hz.dur) {
        RUN.rings.push({ x: hz.x, y: hz.y, r: 8, maxR: hz.r, color: '#F43F5E', t: 0, dur: 0.28 });
        RUN.squad.forEach(g => {
          const hDist = Math.hypot(g.x - hz.x, g.y - hz.y);
          const inHit = hz.kind === 'ring_wave' ? (hDist <= hz.r && hDist >= (hz.innerR || 76)) : (hDist <= hz.r);
          if (g.meditateTimer <= 0 && g.invuln <= 0 && inHit) {
            g.hp = Math.max(0, g.hp - hz.dmg);
            g.invuln = 0.55;
            RUN.floats.push({ x: g.x, y: g.y - 54, vy: -40, text: `-${hz.dmg} HP`, color: '#FB7185', t: 0, dur: 0.85, big: false });
            if (g.hp <= 0) {
              handleHeroDowned(g, 5.0, false);
            }
          }
        });
        (RUN.pets || []).forEach(pt => {
          const pDist = Math.hypot(pt.x - hz.x, pt.y - hz.y);
          const pHit = hz.kind === 'ring_wave' ? (pDist <= hz.r && pDist >= (hz.innerR || 76)) : (pDist <= hz.r);
          if (!pt.downed && pt.invuln <= 0 && pHit) {
            damagePet(pt, hz.dmg);
          }
        });
        RUN.hazards.splice(i, 1);
      }
    }

    // Spawn Interactive Meadow Pickups (Frenzy Bell & Mana/Heal Lotus)
    RUN.pickupCd -= sdt;
    if (RUN.pickupCd <= 0 && RUN.pickups.length < 3 && RUN.wave > 0) {
      RUN.pickupCd = 8.5 + Math.random() * 3.5;
      RUN.pickups.push({
        kind: Math.random() < 0.48 ? 'frenzy_bell' : 'mana_lotus',
        x: 75 + Math.random() * (LOG_W - 150),
        y: 260 + Math.random() * 380,
        t: 0, dur: 12.0
      });
    }
    // Tick & Collect Pickups
    for (let i = RUN.pickups.length - 1; i >= 0; i--) {
      const pk = RUN.pickups[i];
      pk.t += sdt;
      let collected = false;
      for (const g of RUN.squad) {
        if (g.meditateTimer <= 0 && Math.hypot(g.x - pk.x, g.y - pk.y) <= 44) {
          collected = true;
          AudioFX.levelUp();
          if (pk.kind === 'frenzy_bell') {
            RUN.frenzyTimer = 6.0;
            addFeverCharge(18);
            RUN.floats.push({ x: pk.x, y: pk.y - 24, vy: -45, text: '🔔 FRENZY! 2x SPEED (6s)', color: '#FDE047', t: 0, dur: 1.1, big: true });
          } else if (pk.kind === 'mana_lotus') {
            RUN.squad.forEach(h => { h.hp = Math.min(h.maxHp, h.hp + 50); h.mp = Math.min(h.maxMp, h.mp + 45); });
            RUN.hp = Math.min(RUN.maxHp, RUN.hp + 120);
            RUN.xpGems.forEach(xg => { xg.magnet = true; });
            RUN.floats.push({ x: pk.x, y: pk.y - 24, vy: -45, text: '🪷 +50 HP • +45 MP • MAGNET!', color: '#4ADE80', t: 0, dur: 1.1, big: true });
          } else if (pk.kind === 'combo_star') {
            RUN.dashCd = 0;
            RUN.s1Cd = 0;
            RUN.perfectDodgeBuff = Math.max(RUN.perfectDodgeBuff || 0, 2.5);
            g.mp = Math.min(g.maxMp, g.mp + 20);
            addFeverCharge(10);
            RUN.rings.push({ x: pk.x, y: pk.y, r: 10, maxR: 105, color: '#38BDF8', t: 0, dur: 0.34 });
            spawnComicPop(pk.x, pk.y - 28, 'RESET!', '#38BDF8', 0.92, true);
            RUN.floats.push({ x: pk.x, y: pk.y - 24, vy: -48, text: '⚡ DASH & S1 RESET! +20 MP', color: '#7DD3FC', t: 0, dur: 1.1, big: true });
          } else if (pk.kind === 'sun_orb') {
            RUN.bossOrbsLeft = Math.max(0, RUN.bossOrbsLeft - 1);
            RUN.demons.forEach(d => {
              if (d.hp > 0 && d.isBoss && d.grumpyShield > 0) {
                d.grumpyShield = Math.max(0, d.grumpyShield - 1);
                if (d.grumpyShield === 0) {
                  d.staggerTimer = 4.5;
                  RUN.rings.push({ x: d.x, y: d.y, r: 16, maxR: 150, color: '#FDE047', t: 0, dur: 0.45 });
                  showToast('💥 BOSS SHIELD SHATTERED! 2x Purification Overdrive (4.5s)!');
                } else {
                  RUN.floats.push({ x: pk.x, y: pk.y - 24, vy: -45, text: `☀️ SUN ORB! (${d.grumpyShield} left)`, color: '#FDE047', t: 0, dur: 1.0, big: true });
                }
              }
            });
          }
          break;
        }
      }
      if (collected || pk.t >= pk.dur) RUN.pickups.splice(i, 1);
    }

    // Duo Kindness Tether Beam (active when both heroes stand within 180px!)
    RUN.tetherActive = false;
    if (RUN.squad.length === 2 && RUN.squad[0].meditateTimer <= 0 && RUN.squad[1].meditateTimer <= 0) {
      const a = RUN.squad[0], b = RUN.squad[1];
      if (Math.hypot(a.x - b.x, a.y - b.y) <= 185) {
        RUN.tetherActive = true;
        RUN.duoGauge = Math.min(100, RUN.duoGauge + sdt * 7.5);
        RUN.tetherTick += sdt;
        if (RUN.tetherTick >= 0.35) {
          RUN.tetherTick = 0;
          // Zap any demon touching the line segment between Hero A and Hero B!
          const ldx = b.x - a.x, ldy = b.y - a.y;
          const l2 = ldx * ldx + ldy * ldy || 1;
          RUN.demons.forEach(d => {
            if (d.hp <= 0) return;
            const proj = Math.max(0, Math.min(1, ((d.x - a.x) * ldx + (d.y - a.y) * ldy) / l2));
            const px = a.x + proj * ldx, py = a.y + proj * ldy;
            if (Math.hypot(d.x - px, d.y - py) < 34) {
              purifyDemon(d, 18 + RUN.lvl * 4, false, 0, -1);
              RUN.duoGauge = Math.min(100, RUN.duoGauge + 5);
            }
          });
        }
      }
    }

    // Tick Dash Afterimages
    for (let i = RUN.afterimages.length - 1; i >= 0; i--) {
      RUN.afterimages[i].t += sdt;
      if (RUN.afterimages[i].t >= RUN.afterimages[i].dur) RUN.afterimages.splice(i, 1);
    }
    if (RUN.statuePulse > 0) RUN.statuePulse = Math.max(0, RUN.statuePulse - sdt * 2.8);
    if (RUN.statueShake > 0) RUN.statueShake = Math.max(0, RUN.statueShake - sdt * 4.5);

    // Spawn queue
    // v7.3.1 Hardened FIFO caps to prevent W10-W30 mobile browser hangs/freezes
    if (RUN.rings.length > 40) RUN.rings.splice(0, RUN.rings.length - 40);
    if (RUN.floats.length > 36) RUN.floats.splice(0, RUN.floats.length - 36);
    if (RUN.elemFx && RUN.elemFx.length > 45) RUN.elemFx.splice(0, RUN.elemFx.length - 45);
    if (RUN.projs.length > 90) RUN.projs.splice(0, RUN.projs.length - 90);
    if (RUN.enemyOrbs.length > 60) RUN.enemyOrbs.splice(0, RUN.enemyOrbs.length - 60);
    if (RUN.mpOrbs.length > 45) RUN.mpOrbs.splice(0, RUN.mpOrbs.length - 45);
    if (RUN.cinemaFx.length > 24) RUN.cinemaFx.splice(0, RUN.cinemaFx.length - 24);
    while (RUN.xpGems.length > 70) {
      const extraGem = RUN.xpGems.pop();
      if (RUN.xpGems[0]) RUN.xpGems[0].xp += (extraGem.xp || 0);
    }
    if (RUN.spawnQueue.length > 0 && RUN.demons.length < 55) {
      RUN.spawnCd -= sdt;
      if (RUN.spawnCd <= 0) {
        spawnDemon(RUN.spawnQueue.shift());
        RUN.spawnCd = calcPowerDirector().spawnCd;
      }
    }

    const jt = getJewelTotals();
    const syns = getActiveSynergies();
    const synPower = syns.some(s => s.name === 'Sunbeam Radiance') ? 1.18 : 1.0;
    const synTempo = syns.some(s => s.name === 'Moonlight Harmony') ? 0.84 : 1.0;
    const synCrit  = syns.some(s => s.name === 'Blossom Chorus') ? 0.15 : 0;
    const aureliusBuff = RUN.squad.some(g => g.def.id === 'aurelius') ? 1.15 : 1.0;

    // v6.0 Update Pythonia Pets (inherit 10% Hero live stats +5%/lv, comic orbit & signature attacks)
    if (RUN.pets && RUN.pets.length > 0 && mainG) {
      const heroRunePow = (mainG.def.faction === 'Sunbeam' || mainG.def.faction === 'Moonlight') ? (1 + (SAVE.runes[mainG.def.faction] || 0) * 0.10) : 1.0;
      const heroBlossomSpd = mainG.def.faction === 'Blossom' ? (1 + (SAVE.runes.Blossom || 0) * 0.10) : 1.0;
      const heroGlobalPow = (1 + SAVE.statue.powerRank * 0.08 + jt.power / 100) * synPower * aureliusBuff * heroRunePow;
      const heroLivePow = mainG.def.power * mainG.powerMult * heroGlobalPow;
      const heroSpdMult = ((1 + SAVE.statue.tempoRank * 0.06 + jt.speed / 100) * heroBlossomSpd) / synTempo;
      const heroCrit = mainG.critBonus + jt.crit / 100 + synCrit + (RUN.pets.some(p => p.def.id === 'truthgem') ? 0.08 : 0);

      RUN.pets.forEach((pet, pIdx) => {
        if (pet.invuln > 0) pet.invuln = Math.max(0, pet.invuln - sdt);
        if (pet.hitFlash > 0) pet.hitFlash = Math.max(0, pet.hitFlash - sdt);
        if (pet.attackPop > 0) pet.attackPop = Math.max(0, pet.attackPop - sdt * 4.5);

        // Downed Pet -> Stand inside its Revive Circle to re-summon!
        if (pet.downed) {
          if (mainG.meditateTimer <= 0 && Math.hypot(mainG.x - pet.x, mainG.y - pet.y) <= 54) {
            pet.reviveProgress += sdt;
            if (pet.reviveProgress >= pet.reviveNeed) {
              pet.downed = false;
              pet.hp = pet.maxHp;
              pet.invuln = 1.6;
              pet.reviveProgress = 0;
              pet.attackPop = 1.4;
              AudioFX.petRevive();
              RUN.rings.push({ x: pet.x, y: pet.y, r: 10, maxR: 98, color: pet.def.accent, t: 0, dur: 0.45 });
              spawnKirbyKrackle(pet.x, pet.y, 16, pet.def.accent, 1.05);
              spawnComicPop(pet.x, pet.y - 34, 'REVIVE!', pet.def.accent, 1.15, true);
              showToast(`🐾 ${pet.def.name} REVIVED & back in action!`);
            }
          } else if (pet.reviveProgress > 0) {
            pet.reviveProgress = Math.max(0, pet.reviveProgress - sdt * 0.35);
          }
          return;
        }

        pet.hopPhase += sdt * 7.6;
        // Free-Roaming AI: actively chase/kite demons across the arena, or playfully patrol when clear!
        let nearestD = null, nearDist = Infinity;
        for (const d of RUN.demons) {
          if (!isDemonTargetable(d)) continue;
          const dist = Math.hypot(d.x - pet.x, d.y - pet.y);
          if (dist < nearDist) { nearDist = dist; nearestD = d; }
        }

        const isMeleePet = (pet.def.id === 'mantis' || pet.def.id === 'string');
        const petMoveSpd = (isMeleePet ? 158 : 132) * (1 + (pet.lv - 1) * 0.08);
        let moveX = 0, moveY = 0;
        if (nearestD) {
          const dx = nearestD.x - pet.x, dy = nearestD.y - pet.y;
          const dLen = Math.hypot(dx, dy) || 1;
          const ideal = pet.def.id === 'mantis' ? 58 : pet.def.id === 'string' ? 105 : 155;
          if (dLen > ideal + 16) {
            moveX = (dx / dLen) * petMoveSpd;
            moveY = (dy / dLen) * petMoveSpd;
          } else if (!isMeleePet && dLen < 68) {
            // Ranged pets kite slightly back when crowded
            moveX = -(dx / dLen) * petMoveSpd * 0.85;
            moveY = -(dy / dLen) * petMoveSpd * 0.85;
          } else {
            // Active strafe around target
            const strafeDir = (pIdx % 2 === 0 ? 1 : -1);
            moveX = (-dy / dLen) * petMoveSpd * 0.62 * strafeDir;
            moveY = (dx / dLen) * petMoveSpd * 0.62 * strafeDir;
          }
        } else {
          pet.roamTimer -= sdt;
          if (pet.roamTimer <= 0) {
            pet.roamTimer = 1.2 + Math.random() * 1.4;
            pet.roamAng = Math.random() * Math.PI * 2;
          }
          const rx = Math.max(46, Math.min(LOG_W - 46, mainG.x + Math.cos(pet.roamAng) * 98));
          const ry = Math.max(175, Math.min(LOG_H - 125, mainG.y + Math.sin(pet.roamAng) * 72));
          const dx = rx - pet.x, dy = ry - pet.y;
          const dLen = Math.hypot(dx, dy) || 1;
          if (dLen > 12) {
            moveX = (dx / dLen) * petMoveSpd * 0.72;
            moveY = (dy / dLen) * petMoveSpd * 0.72;
          }
        }
        pet.x = Math.max(34, Math.min(LOG_W - 34, pet.x + moveX * sdt));
        pet.y = Math.max(150, Math.min(LOG_H - 96, pet.y + moveY * sdt));
        if (Math.abs(moveX) > 8) pet.facing = moveX >= 0 ? 1 : -1;

        pet.cd -= sdt;
        if (pet.cd <= 0 && mainG.meditateTimer <= 0) {
          const tgt = (nearestD && nearDist <= pet.def.range) ? nearestD : null;
          if (tgt) {
            const statRatio = 0.10 + (pet.lv - 1) * 0.05;
            const isCrit = Math.random() < heroCrit;
            const petPow = Math.max(6, heroLivePow * statRatio * (isCrit ? 1.65 : 1.0));
            pet.cd = Math.max(0.32, pet.def.cd / (1 + (heroSpdMult - 1) * 0.10 + (pet.lv - 1) * 0.08));
            pet.attackPop = 1.0;
            pet.hitCount += 1;
            const dx = tgt.x - pet.x, dy = (tgt.y - 16) - (pet.y - 18);
            const dist = Math.hypot(dx, dy) || 1;
            if (Math.abs(dx) > 1) pet.facing = dx >= 0 ? 1 : -1;

            if (pet.def.id === 'string') {
              // Emerald bark splash burst
              RUN.cinemaFx.push({ kind: 'turret_beam', x: pet.x, y: pet.y - 20, tx: tgt.x, ty: tgt.y - 16, color: '#10B981', t: 0, dur: 0.16, seed: 1 });
              RUN.rings.push({ x: tgt.x, y: tgt.y - 10, r: 8, maxR: pet.def.splashR, color: '#10B981', t: 0, dur: 0.28 });
              RUN.demons.forEach(d => {
                if (d.hp > 0 && Math.hypot(d.x - tgt.x, d.y - tgt.y) <= pet.def.splashR) {
                  purifyDemon(d, d === tgt ? petPow : petPow * 0.65, isCrit, dx / dist * 0.4, dy / dist * 0.4, 0);
                }
              });
            } else if (pet.def.id === 'mantis') {
              // Rapid slash + Elite shield chip every 3rd hit
              const sb = (pet.hitCount % 3 === 0) ? 1 : 0;
              RUN.slashes.push({ x: tgt.x, y: tgt.y - 16, ang: Math.atan2(dy, dx), r: 34, color: '#2ECC71', t: 0, dur: 0.20 });
              purifyDemon(tgt, petPow * 1.1, isCrit, dx / dist * 0.5, dy / dist * 0.5, sb);
            } else if (pet.def.id === 'ember') {
              // Ruby AoE flame nova
              RUN.cinemaFx.push({ kind: 'turret_beam', x: pet.x, y: pet.y - 22, tx: tgt.x, ty: tgt.y - 16, color: '#F97316', t: 0, dur: 0.18, seed: 2 });
              RUN.rings.push({ x: tgt.x, y: tgt.y - 10, r: 10, maxR: pet.def.splashR, color: '#F97316', t: 0, dur: 0.34 });
              RUN.demons.forEach(d => {
                if (d.hp > 0 && Math.hypot(d.x - tgt.x, d.y - tgt.y) <= pet.def.splashR) {
                  purifyDemon(d, petPow * 1.15, isCrit, dx / dist * 0.5, dy / dist * 0.5, 0);
                }
              });
            } else if (pet.def.id === 'droplet') {
              // Aqua slow bubble
              RUN.cinemaFx.push({ kind: 'turret_beam', x: pet.x, y: pet.y - 20, tx: tgt.x, ty: tgt.y - 16, color: '#38BDF8', t: 0, dur: 0.17, seed: 3 });
              RUN.rings.push({ x: tgt.x, y: tgt.y - 10, r: 6, maxR: pet.def.splashR, color: '#38BDF8', t: 0, dur: 0.28 });
              tgt.slowTimer = Math.max(tgt.slowTimer || 0, 2.2); tgt.slowFactor = Math.min(tgt.slowFactor || 1, 0.75);
              purifyDemon(tgt, petPow, isCrit, dx / dist * 0.3, dy / dist * 0.3, 0);
            } else if (pet.def.id === 'truthgem') {
              // Crisp gold-emerald crit prism beam
              RUN.cinemaFx.push({ kind: 'turret_beam', x: pet.x, y: pet.y - 24, tx: tgt.x, ty: tgt.y - 18, color: '#FDE047', t: 0, dur: 0.18, seed: 4 });
              purifyDemon(tgt, petPow * 1.25, isCrit || (pet.hitCount % 3 === 0), dx / dist * 0.3, dy / dist * 0.3, 0);
            }
          }
        }
      });
    }

    // Update Guardians (2.5D spring-rig + attack windup/lunge/recoil + big VFX)
    RUN.squad.forEach(g => {
      g.bobPhase += sdt * 4.6;
      g.auraPhase += sdt * 2.2;
      if (g.popScale > 1) g.popScale = Math.max(1, g.popScale - sdt * 2.1);
      if (g.castFlash > 0) g.castFlash = Math.max(0, g.castFlash - sdt * 3.5);
      if (g.stepDustCd > 0) g.stepDustCd -= sdt;
      g.sx += (1 - g.sx) * Math.min(1, sdt * 14);
      g.sy += (1 - g.sy) * Math.min(1, sdt * 14);
      if (g.invuln > 0) g.invuln = Math.max(0, g.invuln - sdt);
      if (g.meditateTimer > 0) {
        g.meditateTimer = Math.max(0, g.meditateTimer - sdt);
        g.hp = Math.min(g.maxHp, g.hp + (g.maxHp * 0.13) * sdt);
        g.mp = Math.min(g.maxMp, g.mp + 14 * sdt);
        g.speed = 0;
        if (g.meditateTimer <= 0) {
          g.hp = Math.max(g.hp, Math.round(g.maxHp * 0.65));
          RUN.rings.push({ x: g.x, y: g.y, r: 8, maxR: 56, color: '#4ADE80', t: 0, dur: 0.35 });
          RUN.floats.push({ x: g.x, y: g.y - 54, vy: -42, text: '✨ RESTORED!', color: '#4ADE80', t: 0, dur: 0.9, big: false });
        }
        return;
      }
      const dewMult = (RUN.stage && RUN.stage.biomeTraitId === 'morning_dew') ? 1.12 : 1.0;
      const mpFlow = (1 + (SAVE.statue.mpRank || 0) * 0.15) * dewMult;
      g.mp = Math.min(g.maxMp, g.mp + (RUN.frenzyTimer > 0 ? 3.5 : 1.4) * mpFlow * sdt);
      g.cd -= sdt * (RUN.frenzyTimer > 0 ? 1.85 : 1.0) * (RUN.feverTimer > 0 ? 1.25 : 1.0);

      if (g.animState !== 'idle') {
        g.animT += sdt;
        if (g.animState === 'windup' && g.animT >= 0.09) { g.animState = 'lunge'; g.animT = 0; g.sx = 1.14; g.sy = 0.89; }
        else if (g.animState === 'lunge' && g.animT >= 0.17) { g.animState = 'recover'; g.animT = 0; g.sx = 0.94; g.sy = 1.06; }
        else if (g.animState === 'recover' && g.animT >= 0.10) { g.animState = 'idle'; g.animT = 0; }
      }

      // Find nearest visible grumpy demon (below HUD immunity line)
      let target = null, bestD = Infinity;
      for (const d of RUN.demons) {
        if (!isDemonTargetable(d)) continue;
        const dist = Math.hypot(d.x - g.x, d.y - g.y);
        if (dist < bestD) { bestD = dist; target = d; }
      }

      // DUO COMMAND MOVEMENT: Controlled Hero (WASD / Arrows / Tap-Drag) vs Auto AI Partner (Zero sine-wave jitter)
      const isPlayer = (g.slotIdx === RUN.controlledSlot);
      const ab = getArenaBounds();
      if (RUN.captureMode && isPlayer && RUN.capRespawnTimer > 0) {
        g.speed = 0;
      } else if (isPlayer && RUN.dashTimer > 0) {
        RUN.dashTimer = Math.max(0, RUN.dashTimer - sdt);
        RUN.afterimageCd = Math.max(0, (RUN.afterimageCd || 0) - sdt);
        g.x = Math.max(ab.minX, Math.min(ab.maxX, g.x + RUN.dashVx * sdt));
        g.y = Math.max(ab.minY, Math.min(ab.maxY, g.y + RUN.dashVy * sdt));
        g.speed = 560;
        g.walkPhase += sdt * 22;
        if (Math.abs(RUN.dashVx) > 10) g.facing = RUN.dashVx > 0 ? 1 : -1;
        if (RUN.afterimageCd <= 0) {
          RUN.afterimageCd = 0.028;
          const ghostSheet = (g.animState === 'idle') ? ANIM_WALK_SHEETS[g.def.id] : ANIM_CAST_SHEETS[g.def.id];
          const ghostFrame = (g.animState === 'idle')
            ? (Math.floor(g.walkPhase / (Math.PI * 0.5)) % 4)
            : (g.animState === 'windup' ? 1 : (g.animState === 'lunge' ? 2 : (g.animState === 'recover' ? 3 : 0)));
          RUN.afterimages.push({
            x: g.x, y: g.y,
            color: g.def.accent || '#38BDF8',
            sprite: g.def.sprite,
            sheetKey: ghostSheet || null,
            fIdx: ghostFrame,
            facing: g.facing || 1,
            vx: RUN.dashVx || 0,
            vy: RUN.dashVy || 0,
            sx: 1.12, sy: 0.90,
            t: 0, dur: 0.28
          });
          if (RUN.afterimages.length > 12) RUN.afterimages.splice(0, RUN.afterimages.length - 12);
        }
        if (RUN.dashTimer <= 0) {
          g.sx = 0.88;
          g.sy = 1.14;
          g.popScale = 1.06;
        }
      } else if (isPlayer) {
        let kx = (KEYS['KeyD'] || KEYS['ArrowRight'] ? 1 : 0) - (KEYS['KeyA'] || KEYS['ArrowLeft'] ? 1 : 0);
        let ky = (KEYS['KeyS'] || KEYS['ArrowDown'] ? 1 : 0) - (KEYS['KeyW'] || KEYS['ArrowUp'] ? 1 : 0);
        if (JOY.dragging && (Math.abs(JOY.dx) > 0.05 || Math.abs(JOY.dy) > 0.05)) {
          kx = JOY.dx; ky = JOY.dy;
        }
        const shrineSpdBoost = (RUN.captureMode && (RUN.capShrines || []).some(s => s.perk === 'speed' && s.owner === 'player')) ? 1.18 : 1.0;
        const moveSpd = Math.max(185, g.def.moveSpd * 1.45) * (RUN.frenzyTimer > 0 ? 1.30 : 1.0) * shrineSpdBoost;
        if (kx !== 0 || ky !== 0) {
          RUN.moveTarget = null;
          const kl = Math.hypot(kx, ky) || 1;
          const step = moveSpd * sdt;
          g.x = Math.max(ab.minX, Math.min(ab.maxX, g.x + (kx / kl) * step));
          g.y = Math.max(ab.minY, Math.min(ab.maxY, g.y + (ky / kl) * step));
          g.speed = moveSpd;
          g.walkPhase += sdt * 13.5;
          if (kx !== 0) g.facing = kx > 0 ? 1 : -1;
          if (g.stepDustCd <= 0) { spawnDustPuff(g.x, g.y + 2, 1, '#F3F4F6', 7, 0.5); g.stepDustCd = 0.22; }
        } else if (RUN.moveTarget) {
          const dx = RUN.moveTarget.x - g.x, dy = RUN.moveTarget.y - g.y;
          const distMove = Math.hypot(dx, dy);
          if (distMove > 6) {
            const step = Math.min(distMove, moveSpd * sdt);
            g.x = Math.max(ab.minX, Math.min(ab.maxX, g.x + (dx / distMove) * step));
            g.y = Math.max(ab.minY, Math.min(ab.maxY, g.y + (dy / distMove) * step));
            g.speed = step / Math.max(0.001, sdt);
            g.walkPhase += sdt * 13.5;
            if (Math.abs(dx) > 1.5) g.facing = dx >= 0 ? 1 : -1;
            if (g.stepDustCd <= 0) { spawnDustPuff(g.x, g.y + 2, 1, '#F3F4F6', 7, 0.5); g.stepDustCd = 0.22; }
          } else {
            RUN.moveTarget = null;
            g.speed *= 0.6;
          }
        } else {
          g.speed *= 0.72;
        }
      } else {
        // AUTO AI PARTNER: Intercepts nearest demon (melee) or holds clean protective flank (ranged)
        let tx = g.homeX, ty = g.homeY;
        if (target && g.def.role === 'melee' && target.y > 55) {
          tx = target.x + (g.x < target.x ? -24 : 24);
          ty = Math.min(ab.maxY, Math.max(ab.minY, target.y + 18));
        } else if (target && g.def.role === 'ranged' && bestD > g.range * 0.92) {
          tx = Math.max(ab.minX + 16, Math.min(ab.maxX - 16, target.x * 0.45 + (RUN.captureMode ? LOG_W * 0.5 : STATUE_POS.x) * 0.55));
          ty = Math.max(ab.minY + 16, Math.min(ab.maxY - 20, target.y + g.range * 0.52));
        }
        const dx = tx - g.x, dy = ty - g.y;
        const distMove = Math.hypot(dx, dy);
        if (distMove > 8) {
          const step = Math.min(distMove, g.def.moveSpd * sdt);
          g.x += (dx / distMove) * step;
          g.y += (dy / distMove) * step;
          g.speed = step / Math.max(0.001, sdt);
          g.walkPhase += sdt * (g.def.role === 'melee' ? 12.0 : 10.0);
          if (Math.abs(dx) > 1.5) g.facing = dx >= 0 ? 1 : -1;
          if (g.speed > 45 && g.stepDustCd <= 0) {
            spawnDustPuff(g.x, g.y + 2, 1, '#F3F4F6', 8, 0.55);
            g.stepDustCd = 0.24;
          }
        } else {
          g.speed *= 0.75;
        }
      }

      // Cast when target in range
      if (target && bestD <= g.range + 20 && g.cd <= 0) {
        const runePow = (g.def.faction === 'Sunbeam' || g.def.faction === 'Moonlight') ? (1 + (SAVE.runes[g.def.faction] || 0) * 0.10) : 1.0;
        const blossomSpd = g.def.faction === 'Blossom' ? (1 + (SAVE.runes.Blossom || 0) * 0.10) : 1.0;
        const lotusRuneLv = g.def.faction === 'Lotus' ? (SAVE.runes.Lotus || 0) : 0;
        const globalPow = (1 + SAVE.statue.powerRank * 0.08 + jt.power / 100) * synPower * aureliusBuff * runePow;
        const globalCd = (1 / ((1 + SAVE.statue.tempoRank * 0.06 + jt.speed / 100) * blossomSpd)) * synTempo;
        if (lotusRuneLv > 0 && target && target.hp > 0) {
          target.slowFactor = Math.min(target.slowFactor || 1, Math.max(0.45, 0.85 - lotusRuneLv * 0.07));
          target.slowTimer = Math.max(target.slowTimer || 0, 1.3 + lotusRuneLv * 0.35);
        }
        g.cd = g.def.cd * g.cdMult * globalCd;
        g.casts += 1;
        g.mp = Math.min(g.maxMp, g.mp + 1.2 + (RUN.evos.mpSiphon || 0) * 0.6);
        g.popScale = 1.14;
        g.castFlash = 1.0;

        // Always face target when casting (fixes stationary ranged backward shots!)
        const tdx = target.x - g.x, tdy = target.y - g.y;
        const tdist = Math.hypot(tdx, tdy) || 1;
        g.atkDx = tdx / tdist;
        g.atkDy = tdy / tdist;
        if (Math.abs(tdx) > 1) g.facing = tdx >= 0 ? 1 : -1;
        g.animState = 'windup';
        g.animT = 0;

        const petCritAura = (RUN.pets || []).some(p => p.def.id === 'truthgem') ? 0.08 : 0;
        const critChance = g.critBonus + jt.crit / 100 + synCrit + petCritAura;
        const isCrit = Math.random() < critChance;
        const finalPow = g.def.power * g.powerMult * globalPow * (isCrit ? 1.65 : 1.0);

        if (g.def.role === 'melee') {
          g.sx = 1.22; g.sy = 0.82;
          AudioFX.meleeSlam();
          RUN.rings.push({ x: g.x + g.atkDx * 14, y: g.y - 18 + g.atkDy * 10, r: 10, maxR: g.range * 0.78, color: g.def.accent, t: 0, dur: 0.28 });
          RUN.slashes.push({
            x: g.x + g.atkDx * 18,
            y: g.y - 26 + g.atkDy * 14,
            ang: Math.atan2(g.atkDy, g.atkDx),
            r: Math.min(72, g.range * 0.62),
            color: g.def.accent,
            flip: g.casts % 2 === 0 ? 1 : -1,
            t: 0, dur: 0.22
          });
          spawnDustPuff(target.x, target.y, 5, '#FFFFFF', 22, 1.0);
          let hits = 0;
          const maxHits = 1 + g.splash;
          for (const d of RUN.demons) {
            if (!isDemonTargetable(d)) continue;
            if (Math.hypot(d.x - g.x, d.y - g.y) <= g.range * 0.98) {
              const ddx = d.x - g.x, ddy = d.y - g.y;
              const dd = Math.hypot(ddx, ddy) || 1;
              purifyDemon(d, finalPow, isCrit, ddx / dd, ddy / dd);
              if (g.slow > 0) { d.slowTimer = Math.max(d.slowTimer, 1.8); d.slowFactor = Math.min(d.slowFactor, 1 - g.slow); }
              if (g.knockback > 0) { d.kbY -= g.knockback * 9; }
              hits++; if (hits >= maxHits) break;
            }
          }
        } else {
          g.sx = 0.86; g.sy = 1.16;
          AudioFX.volleyPop();
          const baseAng = Math.atan2(target.y - (g.y - 24), target.x - g.x);
          for (let m = 0; m < g.multi; m++) {
            const spread = (m - (g.multi - 1) / 2) * 0.22;
            const ang = baseAng + spread;
            RUN.projs.push({
              x: g.x + Math.cos(ang) * 14, y: g.y - 24 + Math.sin(ang) * 10,
              vx: Math.cos(ang) * 440, vy: Math.sin(ang) * 440,
              color: g.def.accent, power: finalPow, isCrit,
              pierceLeft: 1 + g.pierce, splash: g.splash, slow: g.slow,
              hitIds: new Set(), life: 1.4
            });
          }
        }
        if (g.healWave > 0 && g.casts % 3 === 0) {
          RUN.hp = Math.min(RUN.maxHp, RUN.hp + g.healWave);
          RUN.floats.push({ x: g.x, y: g.y - 54, vy: -46, text: `+${g.healWave} HP`, color: '#4ADE80', t: 0, dur: 0.95, big: false });
        }

        g.totalPurify += finalPow;
        // 8 COMPLETELY DISTINCT, NON-REPEATING SIGNATURE SKILL VFX (1 unique visual per Guardian!)
        if (g.def.id === 'kai' && g.casts % 3 === 0) {
          // Hero Kai: Cyan-Gold Sky Pillar + Prism Fan
          AudioFX.pillarDrop();
          RUN.pillars.push({ x: target.x, y: target.y, color: '#38BDF8', t: 0, dur: 0.40, w: isCrit ? 48 : 36 });
          RUN.rings.push({ x: target.x, y: target.y, r: 8, maxR: 76, color: '#7DD3FC', t: 0, dur: 0.34 });
          let bCnt = 0;
          for (const d of RUN.demons) {
            if (!isDemonTargetable(d) || bCnt >= 4) continue;
            if (Math.hypot(d.x - g.x, d.y - g.y) <= g.range + 110) {
              RUN.beams.push({ x1: g.x, y1: g.y - 34, x2: d.x, y2: d.y - 18, color: '#38BDF8', glow: '#FEF08A', t: 0, dur: 0.28, width: 5.5 });
              if (d !== target) { purifyDemon(d, finalPow * 0.42, false, (d.x - g.x) / 100, (d.y - g.y) / 100); g.totalPurify += finalPow * 0.42; }
              bCnt++;
            }
          }
        } else if (g.def.id === 'aurelius' && g.casts % 3 === 0 && RUN.zones.length < 4) {
          // Aurelius: Planted Radiant Solar Banner Aura
          AudioFX.pillarDrop();
          RUN.zones.push({ x: target.x, y: target.y, r: 62, color: '#FBBF24', kind: 'solar_banner', tickPow: finalPow * 0.30, tickCd: 0.48, t: 0, dur: 2.6 });
        } else if (g.def.id === 'wizard' && g.casts % 3 === 0) {
          // Great Wizard: Celestial Meteor Starfall Comets from upper sky
          AudioFX.pillarDrop();
          for (let m = 0; m < 2; m++) {
            const tx = target.x + (m === 0 ? -18 : 22), ty = target.y + (m === 0 ? -10 : 12);
            RUN.specialVfx.push({ kind: 'meteor', sx: tx - 140, sy: Math.max(0, ty - 280), tx, ty, t: 0, dur: 0.38, pow: finalPow * 0.55, owner: g, hitDone: false });
          }
        } else if (g.def.id === 'hana' && g.casts % 3 === 0 && RUN.zones.length < 4) {
          // Hana: Swirling Pink Sakura Petal Cyclone
          RUN.zones.push({ x: target.x, y: target.y, r: 64, color: '#F472B6', kind: 'sakura_cyclone', tickPow: finalPow * 0.28, tickCd: 0.42, t: 0, dur: 2.6 });
        } else if (g.def.id === 'kibo' && g.casts % 3 === 0) {
          // Kibo: Rapid Piercing 3-Arrow Mint-Emerald Star Fan
          const bAng = Math.atan2(target.y - (g.y - 24), target.x - g.x);
          for (let a = -1; a <= 1; a++) {
            const ang = bAng + a * 0.14;
            RUN.projs.push({
              x: g.x + Math.cos(ang) * 14, y: g.y - 24 + Math.sin(ang) * 10,
              vx: Math.cos(ang) * 560, vy: Math.sin(ang) * 560,
              color: '#34D399', power: finalPow * 0.55, isCrit: true,
              pierceLeft: 3, splash: 0, slow: 0, hitIds: new Set(), life: 1.2
            });
          }
        } else if (g.def.id === 'momo' && g.casts % 3 === 0) {
          // Momo: Dancing Pink Silk Ribbon + Heart-Bubble Pop
          RUN.specialVfx.push({ kind: 'momo_ribbon', sx: g.x, sy: g.y - 28, tx: target.x, ty: target.y - 16, t: 0, dur: 0.46, pow: finalPow * 0.5, owner: g, hitDone: false });
        } else if (g.def.id === 'noctis' && g.casts % 3 === 0) {
          // Noctis: Expanding Concentric Violet Crescent-Moon Bell Waves
          AudioFX.beamFan();
          RUN.specialVfx.push({ kind: 'bell_wave', x: g.x, y: g.y - 28, ang: Math.atan2(target.y - g.y, target.x - g.x), r: 18, maxR: 210, t: 0, dur: 0.52, pow: finalPow * 0.48, owner: g, hitSet: new Set() });
        } else if (g.def.id === 'sora' && g.casts % 3 === 0) {
          // Sora: Translucent Cyan Aegis Lotus-Petal Barrier Wave + Knockback
          AudioFX.pulse();
          const ang = Math.atan2(target.y - g.y, target.x - g.x);
          RUN.specialVfx.push({ kind: 'lotus_wave', x: g.x, y: g.y - 24, vx: Math.cos(ang) * 280, vy: Math.sin(ang) * 280, ang, t: 0, dur: 0.62, pow: finalPow * 0.6, owner: g, hitSet: new Set() });
        }
      }
    });

    // Update Persistent Ground AoE Zones
    for (let i = RUN.zones.length - 1; i >= 0; i--) {
      const z = RUN.zones[i];
      z.t += sdt;
      if (z.tickCd == null) z.tickCd = 0.25;
      z.tickCd -= sdt;
      if (z.tickCd <= 0) {
        z.tickCd = 0.50;
        const tPow = z.tickPow != null ? z.tickPow : (z.dps || 18);
        RUN.demons.forEach(d => {
          if (d.hp > 0 && Math.hypot(d.x - z.x, d.y - z.y) <= z.r) {
            d.slowTimer = Math.max(d.slowTimer, 0.7);
            d.slowFactor = Math.min(d.slowFactor, 0.74);
            purifyDemon(d, tPow, false, 0, -0.4);
          }
        });
      }
      if (z.t >= z.dur) RUN.zones.splice(i, 1);
    }

    // Update Chain-Purify Combo Window & Vacuum Pull Vortexes
    if (RUN.chainPopTimer > 0) {
      RUN.chainPopTimer = Math.max(0, RUN.chainPopTimer - sdt);
      if (RUN.chainPopTimer <= 0) RUN.chainPopCount = 0;
    }
    if (RUN.vortexes && RUN.vortexes.length > 0) {
      for (let i = RUN.vortexes.length - 1; i >= 0; i--) {
        const v = RUN.vortexes[i];
        v.t += sdt;
        if (v.t >= v.dur) { RUN.vortexes.splice(i, 1); continue; }
        const pullPower = (v.pull || 195) * (1 - 0.35 * (v.t / v.dur));
        for (const d of RUN.demons) {
          if (d.hp <= 0 || !isDemonTargetable(d)) continue;
          const dx = v.x - d.x, dy = v.y - d.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 10 && dist <= v.r) {
            const bossFactor = d.isBoss ? 0.28 : (d.isElite ? 0.65 : 1.0);
            const falloff = 0.45 + 0.55 * (1 - dist / v.r);
            const step = Math.min(dist - 8, pullPower * bossFactor * falloff * sdt);
            d.x = Math.max(28, Math.min(LOG_W - 28, d.x + (dx / dist) * step));
            d.y = Math.max(HUD_SAFE_Y, Math.min(STATUE_POS.y - 26, d.y + (dy / dist) * step));
            d.slowTimer = Math.max(d.slowTimer || 0, 0.25);
            d.slowFactor = Math.min(d.slowFactor || 1, 0.72);
          }
        }
      }
    }

    // Realm 2 Moonlight Lantern Towers Simulation (Inspire Aura + 4 Distinct Tower Weapons)
    if (RUN.tdMode && window.DMP_TD) {
      const td = window.DMP_TD;
      const heroLead = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
      for (const tower of RUN.tdTowers) {
        if (tower.recoil > 0) tower.recoil = Math.max(0, tower.recoil - sdt * 4.5);
        tower.inspired = !!(heroLead && heroLead.meditateTimer <= 0 && Math.hypot(heroLead.x - tower.x, heroLead.y - tower.y) <= td.INSPIRE_RADIUS);
        const haste = (tower.inspired ? td.INSPIRE_HASTE : 1.0) * (RUN.feverTimer > 0 ? 1.25 : 1.0);
        tower.cd -= sdt * haste;
        if (tower.cd <= 0) {
          const target = td.selectTowerTarget(tower, RUN.demons, RUN.tdPath);
          if (target) {
            const stats = td.getTowerStats(tower.type, tower.level);
            tower.cd = stats.fireCd;
            tower.recoil = 1.0;
            if (tower.type === 'bell') {
              AudioFX.volleyPop();
              const ang = Math.atan2((target.y - 16) - (tower.y - 26), target.x - tower.x);
              RUN.projs.push({
                x: tower.x + Math.cos(ang) * 12,
                y: tower.y - 26 + Math.sin(ang) * 10,
                vx: Math.cos(ang) * 530,
                vy: Math.sin(ang) * 530,
                color: '#FBBF24',
                power: stats.power,
                isCrit: tower.level >= 3 && Math.random() < 0.25,
                pierceLeft: tower.level >= 3 ? 2 : 1,
                splash: 0,
                slow: 0,
                hitIds: new Set(),
                life: 1.1,
              });
            } else if (tower.type === 'vortex') {
              AudioFX.pulse();
              RUN.vortexes.push({ x: target.x, y: target.y, r: stats.pullR, pull: 195 + tower.level * 25, t: 0, dur: 1.55, color: '#38BDF8' });
              RUN.rings.push({ x: target.x, y: target.y, r: 10, maxR: stats.pullR, color: '#7DD3FC', t: 0, dur: 0.36 });
              for (const d of RUN.demons) {
                if (d.hp > 0 && Math.hypot(d.x - target.x, d.y - target.y) <= stats.pullR) {
                  d.slowTimer = Math.max(d.slowTimer || 0, 2.2);
                  d.slowFactor = Math.min(d.slowFactor || 1, stats.slowFactor);
                  purifyDemon(d, stats.power, false, (target.x - d.x) / 60, (target.y - d.y) / 60);
                }
              }
            } else if (tower.type === 'mortar') {
              AudioFX.meleeSlam();
              RUN.tdMortars.push({
                sx: tower.x, sy: tower.y - 28,
                tx: target.x, ty: target.y,
                t: 0, dur: 0.48,
                power: stats.power,
                splashR: stats.splashR,
              });
            } else if (tower.type === 'prism') {
              AudioFX.beamFan();
              const hitSet = new Set([target]);
              const chain = [target];
              let cur = target;
              for (let c = 1; c < stats.chainCount; c++) {
                let nextD = null, bestDist = 148;
                for (const d of RUN.demons) {
                  if (d.hp <= 0 || hitSet.has(d) || !isDemonTargetable(d)) continue;
                  const dist = Math.hypot(d.x - cur.x, d.y - cur.y);
                  if (dist < bestDist) { bestDist = dist; nextD = d; }
                }
                if (!nextD) break;
                hitSet.add(nextD);
                chain.push(nextD);
                cur = nextD;
              }
              const pts = [{ x: tower.x, y: tower.y - 30 }, ...chain.map(c => ({ x: c.x, y: c.y - 16 }))];
              RUN.tdBeams.push({ pts, t: 0, dur: 0.24, color: '#C084FC' });
              chain.forEach((d, idx) => {
                purifyDemon(d, stats.power * (idx === 0 ? 1 : 0.78), idx === 0, 0, -0.4, idx === 0 ? 1 : 0);
              });
            }
          }
        }
      }
      // Update Mortar Shells
      for (let i = RUN.tdMortars.length - 1; i >= 0; i--) {
        const m = RUN.tdMortars[i];
        m.t += sdt;
        if (m.t >= m.dur) {
          RUN.tdMortars.splice(i, 1);
          AudioFX.pillarDrop();
          RUN.rings.push({ x: m.tx, y: m.ty, r: 10, maxR: m.splashR, color: '#F472B6', t: 0, dur: 0.34 });
          spawnSparkles(m.tx, m.ty - 10, 6, '#FBCFE8');
          for (const d of RUN.demons) {
            if (d.hp > 0 && Math.hypot(d.x - m.tx, d.y - m.ty) <= m.splashR) {
              purifyDemon(d, m.power, false, (d.x - m.tx) / 50, (d.y - m.ty) / 50);
            }
          }
        }
      }
      // Update Prism Chain Beams
      for (let i = RUN.tdBeams.length - 1; i >= 0; i--) {
        RUN.tdBeams[i].t += sdt;
        if (RUN.tdBeams[i].t >= RUN.tdBeams[i].dur) RUN.tdBeams.splice(i, 1);
      }
    }

    // Update Projectiles
    for (let i = RUN.projs.length - 1; i >= 0; i--) {
      const p = RUN.projs[i];
      p.x += p.vx * sdt; p.y += p.vy * sdt; p.life -= sdt;
      if (p.life <= 0 || p.x < -30 || p.x > LOG_W + 30 || p.y < -30 || p.y > LOG_H + 30) {
        RUN.projs.splice(i, 1); continue;
      }
      // Hero projectiles can smash active Battlefield Twist targets (Shadow Rift / Crystal Vault)!
      if (RUN.twistObj && damageTwistTarget(p.x, p.y, p.power, 14)) {
        p.pierceLeft -= 1;
        if (p.pierceLeft <= 0) { RUN.projs.splice(i, 1); continue; }
      }
      for (const d of RUN.demons) {
        if (d.hp <= 0 || p.hitIds.has(d)) continue;
        if (Math.hypot(d.x - p.x, d.y - p.y) < d.def.size * 0.55 + 10) {
          p.hitIds.add(d);
          const pLen = Math.hypot(p.vx, p.vy) || 1;
          purifyDemon(d, p.power, p.isCrit, p.vx / pLen, p.vy / pLen);
          spawnDustPuff(p.x, p.y, 2, '#FFFFFF', 10, 0.65);
          if (p.slow > 0) { d.slowTimer = Math.max(d.slowTimer, 1.8); d.slowFactor = Math.min(d.slowFactor, 1 - p.slow); }
          if (p.splash > 0) {
            let sCnt = 0;
            for (const d2 of RUN.demons) {
              if (d2 !== d && d2.hp > 0 && Math.hypot(d2.x - d.x, d2.y - d.y) < 88) {
                purifyDemon(d2, p.power * 0.65, false, (d2.x - d.x) / 60, (d2.y - d.y) / 60);
                sCnt++; if (sCnt >= p.splash) break;
              }
            }
          }
          p.pierceLeft -= 1;
          if (p.pierceLeft <= 0) { RUN.projs.splice(i, 1); break; }
        }
      }
    }

    // Update Demons (per-archetype gaits + facing flip + boid separation + knockback decay)
    for (let i = RUN.demons.length - 1; i >= 0; i--) {
      const d = RUN.demons[i];
      if (d.hp <= 0) { RUN.demons.splice(i, 1); continue; }
      d.wobble += sdt * 7;
      d.walkPhase += sdt * (d.archetype === 'golem' || d.isBoss ? 5.2 : d.archetype === 'bat' ? 11.5 : 9.2) * d.slowFactor;
      if (d.hitFlash > 0) d.hitFlash -= sdt;
      if (d.slowTimer > 0) { d.slowTimer -= sdt; if (d.slowTimer <= 0) d.slowFactor = 1; }

      // Spring-recover squash & knockback decay
      d.sx += (1 - d.sx) * Math.min(1, sdt * 12);
      d.sy += (1 - d.sy) * Math.min(1, sdt * 12);
      if (!Number.isFinite(d.hp)) { d.hp = 0; continue; }
      if (d.y >= HUD_SAFE_Y) d.enteredArena = true;
      if (Math.abs(d.kbX) > 0.5 || Math.abs(d.kbY) > 0.5) {
        const minY = d.enteredArena ? HUD_SAFE_Y : 20;
        d.x = Math.max(30, Math.min(LOG_W - 30, d.x + d.kbX * sdt));
        d.y = Math.max(minY, Math.min(STATUE_POS.y - 10, d.y + d.kbY * sdt));
        const damp = Math.pow(0.04, sdt);
        d.kbX *= damp;
        d.kbY *= damp;
      }

      // Soft boid separation so demons don't stack into one pixel
      let sepX = 0, sepY = 0;
      const minGap = d.def.size * 0.50;
      for (let j = 0; j < RUN.demons.length; j++) {
        if (i === j) continue;
        const o = RUN.demons[j];
        if (o.hp <= 0) continue;
        const ox = d.x - o.x, oy = d.y - o.y;
        const od = Math.hypot(ox, oy);
        if (od > 0.1 && od < minGap) {
          const push = (minGap - od) / minGap;
          sepX += (ox / od) * push * 42;
          sepY += (oy / od) * push * 42;
        }
      }

      const heroT = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
      // Boar & Cinder Boar Charge Archetype (telegraphs lane -> bull-rushes -> gets dizzy if dodged!)
      if ((d.archetype === 'boar' || d.archetype === 'cinder_boar') && heroT && heroT.meditateTimer <= 0 && d.y > 60 && d.staggerTimer <= 0) {
        const isCinder = d.archetype === 'cinder_boar';
        d.chargeTimer -= sdt;
        if (d.chargeState === 'idle' && d.chargeTimer <= 0 && Math.hypot(heroT.x - d.x, heroT.y - d.y) < (isCinder ? 310 : 280)) {
          d.chargeState = 'windup'; d.chargeTimer = isCinder ? 0.58 : 0.82;
          d.chargeTx = heroT.x; d.chargeTy = heroT.y;
        } else if (d.chargeState === 'windup') {
          if (d.chargeTimer <= 0) { d.chargeState = 'rush'; d.chargeTimer = isCinder ? 0.48 : 0.45; }
          continue;
        } else if (d.chargeState === 'rush') {
          const rx = d.chargeTx - d.x, ry = d.chargeTy - d.y;
          const rd = Math.hypot(rx, ry) || 1;
          const rushSpd = isCinder ? 375 : 310;
          const abRush = getArenaBounds();
          d.x = Math.max(26, Math.min(LOG_W - 26, d.x + (rx / rd) * rushSpd * sdt));
          d.y = Math.max(20, Math.min(abRush.maxY, d.y + (ry / rd) * rushSpd * sdt));
          if (heroT.invuln <= 0 && Math.hypot(heroT.x - d.x, heroT.y - d.y) < 24) {
            const rushDmg = isCinder ? 30 : 26;
            heroT.hp = Math.max(0, heroT.hp - rushDmg); heroT.invuln = 0.65; RUN.screenShake = 7;
            RUN.floats.push({ x: heroT.x, y: heroT.y - 54, vy: -40, text: `-${rushDmg} HP`, color: '#FB7185', t: 0, dur: 0.8, big: false });
            if (heroT.hp <= 0) { handleHeroDowned(heroT, 3.5, true); }
            d.chargeState = 'idle'; d.chargeTimer = isCinder ? 2.7 : 3.2;
          } else if (d.chargeTimer <= 0) {
            d.chargeState = 'idle'; d.chargeTimer = isCinder ? 2.9 : 3.4; d.staggerTimer = 1.5;
            RUN.floats.push({ x: d.x, y: d.y - 40, vy: -32, text: '😵 DIZZY!', color: '#FDE047', t: 0, dur: 0.85, big: false });
          }
          continue;
        }
      }
      // Bat & Frost Wisp Ranged Archetype (fires slow gloom/frost orbs toward your Hero!)
      if ((d.archetype === 'bat' || d.archetype === 'frost_wisp') && heroT && heroT.meditateTimer <= 0 && d.y > 70 && d.staggerTimer <= 0) {
        d.shootCd -= sdt;
        if (d.shootCd <= 0) {
          d.shootCd = (d.archetype === 'frost_wisp' ? 3.1 : 2.6) + Math.random() * 1.1;
          const bx = heroT.x - d.x, by = heroT.y - d.y;
          const bd = Math.hypot(bx, by) || 1;
          const spdOrb = d.archetype === 'frost_wisp' ? 132 : 145;
          RUN.enemyOrbs.push({ x: d.x, y: d.y - 14, vx: (bx / bd) * spdOrb, vy: (by / bd) * spdOrb, dmg: d.archetype === 'frost_wisp' ? 16 : 20, t: 0, color: d.archetype === 'frost_wisp' ? '#38BDF8' : '#A855F7' });
        }
      }
      // Contact Pressure vs Hero (gives real risk & reason to move/dash!)
      if (heroT && heroT.meditateTimer <= 0 && heroT.invuln <= 0 && Math.hypot(heroT.x - d.x, heroT.y - d.y) < 20) {
        const cDmg = d.isBoss ? 32 : d.isElite ? 22 : 14;
        heroT.hp = Math.max(0, heroT.hp - cDmg);
        heroT.invuln = 0.65;
        RUN.screenShake = Math.max(RUN.screenShake, 5);
        RUN.floats.push({ x: heroT.x, y: heroT.y - 54, vy: -40, text: `-${cDmg} HP`, color: '#FB7185', t: 0, dur: 0.75, big: false });
        if (heroT.hp <= 0) {
          handleHeroDowned(heroT, 3.5, true);
        }
      }
      // Contact Pressure vs Roaming Pets
      if (RUN.pets && RUN.pets.length > 0) {
        for (const pt of RUN.pets) {
          if (!pt.downed && pt.invuln <= 0 && Math.hypot(pt.x - d.x, pt.y - d.y) < 22) {
            damagePet(pt, d.isBoss ? 28 : d.isElite ? 20 : 12);
            break;
          }
        }
      }
      // Movement: Realm 3 Widescreen Tower Capture — Boss Commanders & Raiders march to capture Shrines A-E!
      if (RUN.captureMode && window.DMP_CAP && RUN.capShrines && RUN.capShrines.length > 0) {
        let tgt = RUN.capShrines.find(s => s.id === d.raidTargetId);
        if (!tgt || tgt.owner === 'enemy') {
          tgt = window.DMP_CAP.selectRaidTarget(RUN.capShrines, { x: d.x, y: d.y });
          if (tgt) d.raidTargetId = tgt.id;
        }
        if (tgt) {
          const heroNear = heroT && heroT.meditateTimer <= 0 && Math.hypot(heroT.x - tgt.x, heroT.y - tgt.y) <= tgt.radius + 36 && Math.hypot(heroT.x - d.x, heroT.y - d.y) < 130;
          const aimX = (!d.isBoss && heroNear) ? heroT.x : tgt.x;
          const aimY = (!d.isBoss && heroNear) ? heroT.y : tgt.y;
          const rdx = aimX - d.x, rdy = aimY - d.y;
          const rdist = Math.hypot(rdx, rdy) || 1;
          const holdDist = d.isBoss ? 18 : 26;
          if (rdist > holdDist) {
            const sp = d.spd * d.slowFactor * (d.isBoss ? 1.15 : 1.05) * sdt;
            d.x = Math.max(40, Math.min(LOG_W - 40, d.x + (rdx / rdist) * sp + sepX * sdt * 0.5));
            d.y = Math.max(46, Math.min(LOG_H - 42, d.y + (rdy / rdist) * sp + sepY * sdt * 0.5));
            if (Math.abs(rdx) > 0.2) d.facing = rdx >= 0 ? 1 : -1;
            if ((d.archetype === 'golem' || d.isBoss) && d.stompCd !== undefined) {
              d.stompCd -= sdt;
              if (d.stompCd <= 0) {
                spawnDustPuff(d.x, d.y + 2, 2, '#E5E7EB', 16, 0.85);
                d.stompCd = 0.65;
              }
            }
          }
        }
        continue;
      }
      // Movement: Realm 2 Tower Defense follows the winding S-curve moonlight trail!
      if (RUN.tdMode && window.DMP_TD && RUN.tdPath && RUN.tdPath.length > 1) {
        const sp = d.spd * d.slowFactor * sdt;
        const step = window.DMP_TD.advanceAlongPath(d, RUN.tdPath, sp);
        d.x = Math.max(26, Math.min(LOG_W - 26, step.x + sepX * sdt * 0.35));
        d.y = step.y + sepY * sdt * 0.2;
        d.wpIdx = step.wpIdx;
        d.pathProgress = step.progress;
        if (Math.abs(step.dx) > 0.15) d.facing = step.dx >= 0 ? 1 : -1;
        if ((d.archetype === 'golem' || d.isBoss) && d.y > 40) {
          d.stompCd -= sdt;
          if (d.stompCd <= 0) {
            spawnDustPuff(d.x, d.y + 2, 2, '#E5E7EB', 16, 0.85);
            d.stompCd = 0.65;
          }
        }
        if (step.reachedEnd || Math.hypot(STATUE_POS.x - d.x, (STATUE_POS.y - 26) - d.y) <= 36) {
          const drain = (d.isBoss ? 140 : 48) * sdt;
          RUN.hp = Math.max(0, RUN.hp - drain);
          RUN.statueShake = Math.min(1, RUN.statueShake + sdt * 3.5);
          AudioFX.statueHit();
          if (RUN.hp <= 0) { endRun(false); return; }
        }
        continue;
      }
      // Interactive target selection: flank toward active Spirit Egg, chase Hero if Imp, or march to Sanctuary!
      const eggObj = (RUN.twistObj && RUN.twistObj.kind === 'spirit_egg' && RUN.activeTwist && !RUN.activeTwist.completed) ? RUN.twistObj : null;
      const chaseEgg = !!(eggObj && !d.isBoss && (Math.hypot(eggObj.x - d.x, eggObj.y - d.y) < 265 || d.archetype === 'imp'));
      const chaseHero = !chaseEgg && ((d.archetype === 'imp' || d.behavior === 'orbiter') && heroT && heroT.meditateTimer <= 0 && Math.hypot(heroT.x - d.x, heroT.y - d.y) < 230);
      const tx = chaseEgg ? eggObj.x : (chaseHero ? heroT.x : STATUE_POS.x);
      const ty = chaseEgg ? eggObj.y : (chaseHero ? heroT.y : (STATUE_POS.y - 26));
      const dx = tx - d.x;
      const dy = ty - d.y;
      const dist = Math.hypot(dx, dy);
      if (dist > (chaseEgg ? 18 : (chaseHero ? 22 : 36))) {
        const sp = d.spd * d.slowFactor * sdt;
        let latX = 0, latY = 0;
        const perpX = -dy / dist, perpY = dx / dist;
        if (d.behavior === 'flanker') {
          const wave = Math.sin(d.walkPhase * 0.85 + d.wobble * 0.35) * 56 * d.slowFactor * sdt;
          latX = perpX * wave; latY = perpY * wave * 0.35;
        } else if (d.behavior === 'sprinter') {
          const dart = Math.sin(d.walkPhase * 1.15) * 44 * d.slowFactor * sdt;
          latX = perpX * dart;
        } else if (d.behavior === 'orbiter') {
          const orb = (d.orbitDir || 1) * 52 * d.slowFactor * sdt;
          latX = perpX * orb; latY = perpY * orb * 0.45;
        }
        const moveX = (dx / dist) * sp + sepX * sdt + latX;
        const moveY = (dy / dist) * sp + sepY * sdt + latY;
        d.x = Math.max(26, Math.min(LOG_W - 26, d.x + moveX));
        d.y += moveY;
        if (Math.abs(moveX) > 0.35) d.facing = moveX >= 0 ? 1 : -1;
        if ((d.archetype === 'golem' || d.isBoss) && d.y > 40) {
          d.stompCd -= sdt;
          if (d.stompCd <= 0) {
            spawnDustPuff(d.x, d.y + 2, 2, '#E5E7EB', 16, 0.85);
            d.stompCd = 0.65;
          }
        }
      } else {
        // Gentle grumpiness drains Sanctuary Harmony + shakes Statue
        const drain = (d.isBoss ? 140 : 48) * sdt;
        RUN.hp = Math.max(0, RUN.hp - drain);
        RUN.statueShake = Math.min(1, RUN.statueShake + sdt * 3.5);
        AudioFX.statueHit();
        if (RUN.hp <= 0) { endRun(false); return; }
      }
    }

    // Update Magnetizing Blue XP Diamonds
    for (let i = RUN.xpGems.length - 1; i >= 0; i--) {
      const gem = RUN.xpGems[i];
      gem.t += sdt;
      if (gem.phase === 'pop') {
        gem.vy += 320 * sdt;
        gem.x += gem.vx * sdt;
        gem.y += gem.vy * sdt;
        if (gem.y >= gem.groundY) {
          gem.y = gem.groundY;
          gem.vx *= 0.4;
          gem.vy = 0;
        }
        if (gem.t >= 0.30) gem.phase = 'magnet';
      } else {
        const tx = 140, ty = 56;
        const dx = tx - gem.x, dy = ty - gem.y;
        const dist = Math.hypot(dx, dy);
        const pullSpd = 640 + gem.t * 480;
        if (dist < 22 || gem.t > 1.8) {
          RUN.xp += gem.xp;
          AudioFX.xpPickup();
          RUN.xpGems.splice(i, 1);
          checkLevelUp();
          continue;
        }
        gem.x += (dx / dist) * pullSpd * sdt;
        gem.y += (dy / dist) * pullSpd * sdt;
      }
    }

    // Update Kindness Spirits floating skyward, Blooms, Rings, Pillars, Beams, Particles, Floats
    for (let i = RUN.spirits.length - 1; i >= 0; i--) {
      const s = RUN.spirits[i]; s.t += sdt; s.y -= 62 * sdt; s.x += Math.sin(s.t * 5.5) * 18 * sdt;
      s.sparkCd -= sdt;
      if (s.sparkCd <= 0 && s.t < s.dur * 0.8) {
        spawnSparkles(s.x, s.y - 16, 1, '#FEF08A');
        s.sparkCd = 0.24;
      }
      if (s.t >= s.dur) RUN.spirits.splice(i, 1);
    }
    for (let i = RUN.blooms.length - 1; i >= 0; i--) {
      RUN.blooms[i].t += sdt; if (RUN.blooms[i].t >= RUN.blooms[i].dur) RUN.blooms.splice(i, 1);
    }
    for (let i = RUN.rings.length - 1; i >= 0; i--) {
      RUN.rings[i].t += sdt; if (RUN.rings[i].t >= RUN.rings[i].dur) RUN.rings.splice(i, 1);
    }
    for (let i = RUN.pillars.length - 1; i >= 0; i--) {
      RUN.pillars[i].t += sdt; if (RUN.pillars[i].t >= RUN.pillars[i].dur) RUN.pillars.splice(i, 1);
    }
    for (let i = RUN.beams.length - 1; i >= 0; i--) {
      RUN.beams[i].t += sdt; if (RUN.beams[i].t >= RUN.beams[i].dur) RUN.beams.splice(i, 1);
    }
    for (let i = RUN.slashes.length - 1; i >= 0; i--) {
      RUN.slashes[i].t += sdt; if (RUN.slashes[i].t >= RUN.slashes[i].dur) RUN.slashes.splice(i, 1);
    }
    for (let i = RUN.specialVfx.length - 1; i >= 0; i--) {
      const sv = RUN.specialVfx[i];
      sv.t += sdt;
      if (sv.kind === 'meteor' && !sv.hitDone && sv.t >= sv.dur * 0.82) {
        sv.hitDone = true;
        RUN.rings.push({ x: sv.tx, y: sv.ty, r: 8, maxR: 70, color: '#FBBF24', t: 0, dur: 0.3 });
        for (const d of RUN.demons) {
          if (d.hp > 0 && Math.hypot(d.x - sv.tx, d.y - sv.ty) < 76) {
            purifyDemon(d, sv.pow, true, 0, -1);
            if (sv.owner) sv.owner.totalPurify += sv.pow;
          }
        }
      } else if (sv.kind === 'momo_ribbon' && !sv.hitDone && sv.t >= sv.dur * 0.55) {
        sv.hitDone = true;
        for (const d of RUN.demons) {
          if (d.hp > 0 && Math.hypot(d.x - sv.tx, d.y - sv.ty) < 78) {
            purifyDemon(d, sv.pow, false, 0, -1);
            d.slowTimer = Math.max(d.slowTimer, 1.6); d.slowFactor = Math.min(d.slowFactor, 0.55);
            if (sv.owner) sv.owner.totalPurify += sv.pow;
          }
        }
      } else if (sv.kind === 'bell_wave') {
        sv.r = 18 + (sv.t / sv.dur) * (sv.maxR - 18);
        for (const d of RUN.demons) {
          const dist = Math.hypot(d.x - sv.x, d.y - sv.y);
          if (d.hp > 0 && !sv.hitSet.has(d) && Math.abs(dist - sv.r) < 28) {
            sv.hitSet.add(d);
            purifyDemon(d, sv.pow, false, (d.x - sv.x) / (dist || 1), (d.y - sv.y) / (dist || 1));
            if (sv.owner) sv.owner.totalPurify += sv.pow;
          }
        }
      } else if (sv.kind === 'lotus_wave') {
        sv.x += sv.vx * sdt; sv.y += sv.vy * sdt;
        for (const d of RUN.demons) {
          if (d.hp > 0 && !sv.hitSet.has(d) && Math.hypot(d.x - sv.x, d.y - sv.y) < 58) {
            sv.hitSet.add(d);
            purifyDemon(d, sv.pow, true, 0, -1);
            d.kbY -= 55;
            if (sv.owner) sv.owner.totalPurify += sv.pow;
          }
        }
      }
      if (sv.t >= sv.dur) RUN.specialVfx.splice(i, 1);
    }
    for (let i = RUN.particles.length - 1; i >= 0; i--) {
      const pt = RUN.particles[i];
      pt.t += sdt;
      pt.x += pt.vx * sdt;
      pt.y += pt.vy * sdt;
      pt.vx *= Math.pow(0.15, sdt);
      pt.vy *= Math.pow(0.25, sdt);
      if (pt.t >= pt.dur) RUN.particles.splice(i, 1);
    }
    for (let i = RUN.floats.length - 1; i >= 0; i--) {
      const f = RUN.floats[i];
      f.t += sdt;
      f.y += (f.vy !== undefined ? f.vy : -36) * sdt;
      if (f.vy !== undefined) f.vy *= Math.pow(0.18, sdt);
      if (f.t >= f.dur) RUN.floats.splice(i, 1);
    }

    // Realm 3 Widescreen 16:9 Tower Capture ("Shrine Domination") Match Simulation
    if (RUN.captureMode && window.DMP_CAP && RUN.waveActive) {
      const cap = window.DMP_CAP;
      RUN.capTimeLeft = Math.max(0, RUN.capTimeLeft - sdt);
      if (RUN.capAlertTimer > 0) RUN.capAlertTimer = Math.max(0, RUN.capAlertTimer - sdt);

      // 5s Hero Respawn at West Sanctuary Gate
      const leadCap = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
      if (RUN.capRespawnTimer > 0 && leadCap) {
        RUN.capRespawnTimer = Math.max(0, RUN.capRespawnTimer - sdt);
        leadCap.meditateTimer = RUN.capRespawnTimer;
        if (RUN.capRespawnTimer <= 0) {
          leadCap.x = cap.PLAYER_SPAWN.x;
          leadCap.y = cap.PLAYER_SPAWN.y;
          leadCap.hp = leadCap.maxHp;
          leadCap.mp = Math.min(leadCap.maxMp, leadCap.mp + 45);
          leadCap.invuln = 2.0;
          RUN.rings.push({ x: leadCap.x, y: leadCap.y, r: 12, maxR: 72, color: '#FDE047', t: 0, dur: 0.4 });
          showToast(`✨ ${leadCap.def.name} returned to battle!`);
        }
      }

      // Boss Commander Raid Spawner (previously defeated bosses lead coordinated recapture squads!)
      RUN.capRaidCd -= sdt;
      const liveBossCount = RUN.demons.filter(d => d.isBoss && d.hp > 0).length;
      if (RUN.capRaidCd <= 0 && liveBossCount < 2 && RUN.demons.length < 20) {
        const roster = RUN.capBossRoster && RUN.capBossRoster.length > 0 ? RUN.capBossRoster : cap.buildBossCommanderRoster({});
        const cmd = roster[RUN.capRaidIdx % roster.length];
        RUN.capRaidIdx++;
        const gate = cap.RAID_GATES[(RUN.capRaidIdx - 1) % cap.RAID_GATES.length];
        const target = cap.selectRaidTarget(RUN.capShrines, gate);
        const elapsedRatio = 1 - (RUN.capTimeLeft / cap.MATCH_DURATION_SEC);
        const scaleHp = 1 + elapsedRatio * 0.45;
        if (target) {
          const bossIdxBefore = RUN.demons.length;
          spawnDemon({ type: cmd.type, x: gate.x, y: gate.y, hpMult: cmd.hpMult * scaleHp, spdMult: 1.15, isBoss: true });
          const bossObj = RUN.demons[bossIdxBefore];
          if (bossObj) {
            bossObj.raidTargetId = target.id;
            bossObj.commanderTitle = cmd.title;
            bossObj.returningRival = cmd.returningRival;
          }
          const escorts = ['boar', 'gremlin', 'bat'];
          for (let e = 0; e < cmd.escortCount; e++) {
            const eIdx = RUN.demons.length;
            spawnDemon({
              type: escorts[e % escorts.length],
              x: Math.max(54, Math.min(LOG_W - 54, gate.x + (Math.random() - 0.5) * 44)),
              y: Math.max(54, Math.min(LOG_H - 54, gate.y + (Math.random() - 0.5) * 44)),
              hpMult: 0.85 * scaleHp,
              spdMult: 1.12,
              isElite: e === 0,
            });
            if (RUN.demons[eIdx]) RUN.demons[eIdx].raidTargetId = target.id;
          }
          RUN.capAlertText = `${cmd.title}: ${cmd.name} raiding Shrine ${target.id} (${target.name})!`;
          RUN.capAlertTimer = 7.5;
          AudioFX.pulse();
          showToast(`⚔️ ${RUN.capAlertText}`);
        }
        RUN.capRaidCd = RUN.capTimeLeft < 60 ? 21 : 30;
      }

      // Light Scout Skirmishers between Boss Raids
      RUN.capSkirmishCd -= sdt;
      if (RUN.capSkirmishCd <= 0 && RUN.demons.length < 14) {
        const gate = cap.RAID_GATES[Math.floor(Math.random() * cap.RAID_GATES.length)];
        const target = cap.selectRaidTarget(RUN.capShrines, gate);
        if (target) {
          const scoutPool = ['gremlin', 'bat', 'boar'];
          for (let s = 0; s < 3; s++) {
            const sIdx = RUN.demons.length;
            spawnDemon({
              type: scoutPool[s % scoutPool.length],
              x: Math.max(54, Math.min(LOG_W - 54, gate.x + (Math.random() - 0.5) * 38)),
              y: Math.max(54, Math.min(LOG_H - 54, gate.y + (Math.random() - 0.5) * 38)),
              hpMult: 0.65,
              spdMult: 1.08,
            });
            if (RUN.demons[sIdx]) RUN.demons[sIdx].raidTargetId = target.id;
          }
        }
        RUN.capSkirmishCd = RUN.capTimeLeft < 60 ? 9.5 : 13.5;
      }

      // Step all 5 Shrines (15s Capture Rings, Contested Lock, Perks & Chime Defense Bolts)
      const heroAlive = leadCap && leadCap.meditateTimer <= 0 && RUN.capRespawnTimer <= 0;
      for (const s of RUN.capShrines) {
        if (s.pulse > 0) s.pulse = Math.max(0, s.pulse - sdt * 1.8);
        const playerPresent = !!(heroAlive && Math.hypot(leadCap.x - s.x, leadCap.y - s.y) <= s.radius);
        let enemyCount = 0;
        let bossPresent = false;
        for (const d of RUN.demons) {
          if (d.hp > 0 && Math.hypot(d.x - s.x, d.y - s.y) <= s.radius) {
            enemyCount++;
            if (d.isBoss) bossPresent = true;
          }
        }
        const prevStep = s.lastChimeStep || 0;
        const step = cap.stepShrineCapture(s, { playerPresent, enemyCount, bossPresent }, sdt);
        if (step.state === 'capturing_player') {
          const chimeStep = Math.floor(s.progress * 5);
          if (chimeStep > prevStep && chimeStep < 5) {
            s.lastChimeStep = chimeStep;
            AudioFX.xpPickup();
          }
        }
        if (step.flippedTo === 'player') {
          AudioFX.waveClear();
          RUN.capPlayerScore += 15;
          RUN.rings.push({ x: s.x, y: s.y, r: 16, maxR: s.radius * 1.45, color: '#FDE047', t: 0, dur: 0.48 });
          spawnSparkles(s.x, s.y - 16, 10, '#FDE047');
          spawnComicPop(s.x, s.y - 30, `SHRINE ${s.id} CAPTURED!`, '#FDE047', 1.18, true);
          RUN.xp += 28;
          checkLevelUp();
        } else if (step.flippedTo === 'enemy') {
          AudioFX.statueHit();
          RUN.rings.push({ x: s.x, y: s.y, r: 16, maxR: s.radius * 1.35, color: '#FB7185', t: 0, dur: 0.48 });
          spawnComicPop(s.x, s.y - 30, `SHRINE ${s.id} LOST!`, '#FB7185', 1.12, true);
          showToast(`☠ Shadow captured Shrine ${s.id} (${s.name})!`);
        }

        // Owned Shrine Perks & Chime Defense Bolts
        if (s.owner === 'player') {
          if (s.perk === 'heal' && heroAlive && Math.hypot(leadCap.x - s.x, leadCap.y - s.y) <= 145) {
            leadCap.hp = Math.min(leadCap.maxHp, leadCap.hp + 9 * sdt);
          } else if (s.perk === 'mp' && heroAlive) {
            leadCap.mp = Math.min(leadCap.maxMp, leadCap.mp + 2.8 * sdt);
          } else if (s.perk === 'bolts') {
            s.fireCd -= sdt;
            if (s.fireCd <= 0) {
              let bestD = null, bestDist = 215;
              for (const d of RUN.demons) {
                if (d.hp <= 0) continue;
                const dd = Math.hypot(d.x - s.x, d.y - s.y);
                if (dd < bestDist) { bestDist = dd; bestD = d; }
              }
              if (bestD) {
                s.fireCd = s.id === 'C' ? 0.78 : 1.05;
                const bdx = bestD.x - s.x, bdy = (bestD.y - 16) - (s.y - 26);
                const bl = Math.hypot(bdx, bdy) || 1;
                RUN.projs.push({
                  x: s.x, y: s.y - 26,
                  vx: (bdx / bl) * 430, vy: (bdy / bl) * 430,
                  pow: s.id === 'C' ? 42 : 30,
                  color: '#FDE047', r: 6.5, pierce: 0, slow: 0.12, knockback: 5,
                  owner: leadCap, hitSet: new Set(), life: 1.0,
                });
              } else {
                s.fireCd = 0.25;
              }
            }
          }
        }
      }

      // Tick Domination Scores (+1/s per Flank, +2/s for Grand Shrine C)
      const scoreTick = cap.tickDominationScores(RUN.capShrines, sdt);
      RUN.capPlayerScore += scoreTick.playerDelta;
      RUN.capEnemyScore += scoreTick.enemyDelta;
      RUN.capPlayerRate = scoreTick.playerRate;
      RUN.capEnemyRate = scoreTick.enemyRate;

      // Match Clock Finished -> Evaluate Domination Winner!
      if (RUN.capTimeLeft <= 0) {
        const res = cap.evaluateDominationResult(RUN.capPlayerScore, RUN.capEnemyScore, scoreTick.playerTowers);
        endRun(res.victory);
        return;
      }
      return;
    }

    // v5.0 Wave-clear 1.35s celebration beat + recovery burst
    if (RUN.waveClearDelay > 0) {
      RUN.waveClearDelay -= sdt;
      if (RUN.waveClearDelay <= 0) startNextWave();
    } else if (RUN.waveActive && RUN.spawnQueue.length === 0 && RUN.demons.length === 0) {
      while (RUN.xpGems.length > 0) {
        RUN.xp += RUN.xpGems.pop().xp;
      }
      checkLevelUp();
      RUN.waveActive = false;
      recordWaveMilestone(RUN.wave);
      if (RUN.wave >= RUN.maxWaves) {
        endRun(true);
      } else {
        AudioFX.waveClear();
        const leadG = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
        if (leadG) {
          leadG.mp = Math.min(leadG.maxMp, leadG.mp + 12);
          leadG.hp = Math.min(leadG.maxHp, leadG.hp + 15);
          if (RUN.floats.length < 36) RUN.floats.push({ x: LOG_W / 2, y: 260, vy: -22, text: `✨ WAVE ${RUN.wave} CLEARED! +12 MP`, color: '#FEF08A', t: 0, dur: 1.25, big: true });
        }
        RUN.waveClearDelay = calcPowerDirector().waveBreatherSec || 1.9;
      }
    }
  }

  // ===== CANVAS RENDERER (540x960 LOGICAL — 2.5D SPRING-RIG + BIG COMIC VFX) =====
  function renderCanvas() {
    // Bulletproof per-frame Retina 2x DPR canvas reset: prevents any transform, alpha, or dash leak!
    ctx.setTransform(CANVAS_DPR, 0, 0, CANVAS_DPR, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = getPerfPreset().tier === 2 ? 'medium' : 'low';
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.shadowBlur = 0;
    ctx.setLineDash([]);
    ctx.clearRect(0, 0, LOG_W, LOG_H);
    const mapKey = RUN ? RUN.stage.map : STAGES[SAVE.selectedStage - 1].map;
    const mapIm = IMGS[mapKey];
    if (mapIm && mapIm.complete && mapIm.naturalWidth > 0) {
      const cacheKey = `${mapKey}:${LOG_W}x${LOG_H}`;
      if (!renderCanvas._bgCache || renderCanvas._bgCacheKey !== cacheKey) {
        const bgCv = document.createElement('canvas');
        bgCv.width = LOG_W;
        bgCv.height = LOG_H;
        const bctx = bgCv.getContext('2d');
        bctx.imageSmoothingEnabled = true;
        bctx.imageSmoothingQuality = 'high';
        bctx.drawImage(mapIm, 0, 0, LOG_W, LOG_H);
        renderCanvas._bgCache = bgCv;
        renderCanvas._bgCacheKey = cacheKey;
      }
      ctx.drawImage(renderCanvas._bgCache, 0, 0, LOG_W, LOG_H);
    } else {
      ctx.fillStyle = '#6E7F5E'; ctx.fillRect(0, 0, LOG_W, LOG_H);
    }
    // v7.2 Stage 1-3 Distinct Arena Atmospheric Themes (pre-baked offscreen overlay + lightweight motes)
    const stId = RUN ? RUN.stage.id : SAVE.selectedStage;
    const tAtm = RUN ? RUN.time : (performance.now() * 0.001);
    const atmScale = getPerfPreset().particleScale || 1;
    ctx.save();
    const stOv = (RUN && RUN.captureMode) ? null : getStageOverlayCanvas(stId);
    if (stOv) ctx.drawImage(stOv, 0, 0, LOG_W, LOG_H);
    if (stId === 2) {
      const ffCnt = Math.max(4, Math.round(10 * atmScale));
      for (let i = 0; i < ffCnt; i++) {
        const fx = ((i * 67 + Math.sin(tAtm * 0.7 + i * 1.9) * 44) % LOG_W + LOG_W) % LOG_W;
        const fy = 210 + ((i * 73 + tAtm * 16 * (i % 2 === 0 ? 1 : -0.7)) % 560 + 560) % 560;
        const glowA = 0.45 + 0.45 * Math.sin(tAtm * 3.2 + i * 1.3);
        ctx.fillStyle = i % 3 === 0 ? `rgba(94, 234, 212, ${glowA * 0.45})` : `rgba(254, 240, 138, ${glowA * 0.45})`;
        ctx.beginPath(); ctx.arc(fx, fy, 7.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = i % 3 === 0 ? `rgba(204, 251, 241, ${glowA})` : `rgba(254, 249, 195, ${glowA})`;
        ctx.beginPath(); ctx.arc(fx, fy, 2.6, 0, Math.PI * 2); ctx.fill();
      }
    } else if (stId === 3) {
      const petCnt = Math.max(5, Math.round(10 * atmScale));
      for (let i = 0; i < petCnt; i++) {
        const px = ((i * 89 + tAtm * 24 + Math.sin(tAtm * 1.4 + i) * 24) % (LOG_W + 40)) - 20;
        const py = 50 + ((i * 61 + tAtm * 18) % Math.max(220, LOG_H - 90));
        const rot = tAtm * 1.8 + i * 0.9;
        ctx.save();
        ctx.translate(px, py); ctx.rotate(rot);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(251, 207, 232, 0.72)' : 'rgba(254, 240, 138, 0.68)';
        ctx.beginPath(); ctx.ellipse(0, 0, 5.2, 2.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    } else if (stId === 4) {
      const leafCnt = Math.max(5, Math.round(13 * atmScale));
      for (let i = 0; i < leafCnt; i++) {
        const lx = ((i * 59 + tAtm * 32 + Math.sin(tAtm * 1.6 + i) * 26) % (LOG_W + 40)) - 20;
        const ly = 160 + ((i * 67 + tAtm * 26) % 640);
        ctx.save();
        ctx.translate(lx, ly); ctx.rotate(tAtm * 2.1 + i * 1.1);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(239, 68, 68, 0.72)' : 'rgba(245, 158, 11, 0.76)';
        ctx.beginPath(); ctx.ellipse(0, 0, 5.6, 3.0, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    } else if (stId === 5) {
      const snowCnt = Math.max(6, Math.round(16 * atmScale));
      for (let i = 0; i < snowCnt; i++) {
        const sx = ((i * 47 + Math.sin(tAtm * 1.1 + i * 1.7) * 32 + tAtm * 12) % LOG_W + LOG_W) % LOG_W;
        const sy = 140 + ((i * 53 + tAtm * 30) % 680);
        const a = 0.42 + 0.35 * Math.sin(tAtm * 2.6 + i);
        ctx.fillStyle = i % 4 === 0 ? `rgba(103, 232, 249, ${a})` : `rgba(240, 249, 255, ${a})`;
        ctx.beginPath(); ctx.arc(sx, sy, i % 4 === 0 ? 3.2 : 2.2, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      const polCnt = Math.max(3, Math.round(6 * atmScale));
      for (let i = 0; i < polCnt; i++) {
        const sx = ((i * 97 + tAtm * 14 + Math.sin(tAtm + i) * 18) % LOG_W + LOG_W) % LOG_W;
        const sy = 230 + ((i * 89 + Math.cos(tAtm * 0.8 + i) * 22) % 520);
        ctx.fillStyle = 'rgba(254, 249, 195, 0.42)';
        ctx.beginPath(); ctx.arc(sx, sy, 2.4, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();

    if (!RUN) return;
    ctx.save();
    try {
    const reduceMotion = REDUCE_MOTION;
    if (!reduceMotion && (RUN.trauma > 0.02 || RUN.screenShake > 0.2)) {
      const mag = (RUN.trauma * RUN.trauma * 15) + (RUN.screenShake * 0.45);
      const tNow = performance.now() * 0.055;
      ctx.translate(Math.sin(tNow * 1.7) * mag, Math.cos(tNow * 2.3) * mag);
    }
    // Realm 3 Widescreen 16:9 Tower Capture: 5 Capturable Shrines (A-E) + 15s Radial Rings + Boss Raid Vectors
    if (RUN.captureMode && RUN.capShrines && RUN.capShrines.length > 0) {
      // Subtle Raid March Vector from any live Boss Commander to its targeted Shrine
      for (const d of RUN.demons) {
        if (!d.isBoss || d.hp <= 0 || !d.raidTargetId) continue;
        const tgt = RUN.capShrines.find(s => s.id === d.raidTargetId);
        if (!tgt) continue;
        ctx.save();
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.58)';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(tgt.x, tgt.y); ctx.stroke();
        ctx.restore();
      }

      for (const s of RUN.capShrines) {
        const isGrand = s.id === 'C';
        const isContested = s.state === 'contested';
        const fillTint = isContested
          ? 'rgba(245, 158, 11, 0.24)'
          : s.owner === 'player'
            ? 'rgba(246, 201, 94, 0.22)'
            : s.owner === 'enemy'
              ? 'rgba(225, 29, 72, 0.24)'
              : 'rgba(148, 163, 184, 0.16)';
        const ringColor = isContested
          ? '#F59E0B'
          : s.owner === 'player'
            ? '#F6C95E'
            : s.owner === 'enemy'
              ? '#FB7185'
              : '#CBD5E1';

        ctx.save();
        // Capture Zone Plaza Ring (76px / 84px for Grand Shrine C)
        ctx.fillStyle = fillTint;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#141418'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = ringColor; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2); ctx.stroke();

        // 15-Second Radial Progress Arc
        if (s.progress > 0.005) {
          const arcColor = s.state === 'contested'
            ? '#F59E0B'
            : s.challenger === 'player'
              ? '#34D399'
              : '#F43F5E';
          const startA = -Math.PI / 2;
          const endA = startA + Math.PI * 2 * s.progress;
          ctx.strokeStyle = '#141418'; ctx.lineWidth = 9.5; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.arc(s.x, s.y, s.radius - 6, startA, endA); ctx.stroke();
          ctx.strokeStyle = arcColor; ctx.lineWidth = 5.5;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.radius - 6, startA, endA); ctx.stroke();
        }

        // Comic-Ink Central Shrine Pedestal & Banner Flag
        const pScale = (isGrand ? 1.18 : 0.96) + (s.pulse || 0) * 0.14;
        ctx.translate(s.x, s.y);
        ctx.scale(pScale, pScale);
        ctx.fillStyle = s.owner === 'player' ? '#FEF08A' : s.owner === 'enemy' ? '#FDA4AF' : '#E2E8F0';
        ctx.strokeStyle = '#141418'; ctx.lineWidth = 2.4; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.ellipse(0, 4, 22, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = s.owner === 'player' ? '#D97706' : s.owner === 'enemy' ? '#9F1239' : '#475569';
        ctx.fillRect(-7, -26, 14, 26); ctx.strokeRect(-7, -26, 14, 26);
        // Pagoda Roof
        ctx.fillStyle = s.owner === 'player' ? '#F6C95E' : s.owner === 'enemy' ? '#E11D48' : '#64748B';
        ctx.beginPath(); ctx.moveTo(-20, -24); ctx.lineTo(0, -38); ctx.lineTo(20, -24); ctx.closePath(); ctx.fill(); ctx.stroke();

        // Crisp Shrine Letter Crest + Semantic Owner Symbol (never color-only!)
        const sym = s.owner === 'player' ? '✦' : s.owner === 'enemy' ? '☠' : '○';
        ctx.font = '800 13px "Baloo 2", "Fredoka", sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#141418'; ctx.lineWidth = 3.5;
        ctx.fillStyle = '#FFFFFF';
        const crestTxt = `${sym} ${s.id}`;
        ctx.strokeText(crestTxt, 0, -44);
        ctx.fillText(crestTxt, 0, -44);

        // Live Capture Countdown or Status Tag
        let subTxt = isGrand ? '2x PTS' : s.perkLabel;
        let subCol = '#FEF08A';
        if (s.state === 'contested') {
          subTxt = 'CONTESTED!';
          subCol = '#FBBF24';
        } else if (s.state === 'capturing_player') {
          subTxt = `CAPTURING ${Math.ceil(s.remainingSec)}s`;
          subCol = '#6EE7B7';
        } else if (s.state === 'capturing_enemy') {
          subTxt = `RAID ${Math.ceil(s.remainingSec)}s`;
          subCol = '#FDA4AF';
        } else if (s.owner === 'neutral') {
          subTxt = '15s CAPTURE';
          subCol = '#E2E8F0';
        }
        ctx.font = '800 10.5px "Fredoka", "Baloo 2", sans-serif';
        ctx.strokeStyle = '#141418'; ctx.lineWidth = 3;
        ctx.fillStyle = subCol;
        ctx.strokeText(subTxt, 0, 26);
        ctx.fillText(subTxt, 0, 26);
        ctx.restore();
      }

      // Hero Respawn Indicator over West Gate if downed
      if (RUN.capRespawnTimer > 0 && window.DMP_CAP) {
        const sp = window.DMP_CAP.PLAYER_SPAWN;
        ctx.save();
        ctx.font = '800 15px "Baloo 2", sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#141418'; ctx.lineWidth = 4;
        ctx.fillStyle = '#FDE047';
        const rTxt = `Respawning ${Math.ceil(RUN.capRespawnTimer)}s`;
        ctx.strokeText(rTxt, sp.x, sp.y - 34);
        ctx.fillText(rTxt, sp.x, sp.y - 34);
        ctx.restore();
      }
    }

    // Realm 2 Moonlight Tower Defense: Pre-baked Winding Moonlit S-Curve Road (0.05ms blit!) + 6 Stone Lantern Pads + Built Towers
    if (RUN.tdMode && RUN.tdPath && RUN.tdPath.length > 1) {
      if (!renderCanvas._tdRoadCv) {
        const rcv = document.createElement('canvas');
        rcv.width = LOG_W;
        rcv.height = LOG_H;
        const rctx = rcv.getContext('2d');
        const pts = RUN.tdPath;
        rctx.lineCap = 'round';
        rctx.lineJoin = 'round';
        rctx.beginPath();
        rctx.moveTo(pts[0].x, pts[0].y);
        for (let p = 1; p < pts.length; p++) rctx.lineTo(pts[p].x, pts[p].y);
        // Outer carved dark-indigo ink curb
        rctx.strokeStyle = 'rgba(15, 23, 42, 0.80)';
        rctx.lineWidth = 46;
        rctx.stroke();
        // Inner moonlit stone road surface
        rctx.strokeStyle = 'rgba(148, 185, 214, 0.44)';
        rctx.lineWidth = 36;
        rctx.stroke();
        // Crisp center moonlight guide dashes (baked once!)
        rctx.strokeStyle = 'rgba(186, 230, 253, 0.68)';
        rctx.lineWidth = 3;
        rctx.setLineDash([10, 14]);
        rctx.stroke();
        rctx.setLineDash([]);
        renderCanvas._tdRoadCv = rcv;
      }
      ctx.drawImage(renderCanvas._tdRoadCv, 0, 0, LOG_W, LOG_H);

      // 6 Tactical Lantern Build Pads & Placed Comic-Ink Towers
      const heroLead = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
      const td = window.DMP_TD;
      RUN.tdPads.forEach(pad => {
        const tower = RUN.tdTowers.find(t => t.padId === pad.id);
        const isSel = RUN.tdSelectedPad === pad.id;
        // Draw preview range ring when pad is selected
        if (isSel) {
          const rng = tower && td ? td.getTowerStats(tower.type, tower.level).range : 165;
          ctx.save();
          ctx.fillStyle = 'rgba(125, 211, 252, 0.12)';
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.82)';
          ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.arc(pad.x, pad.y, rng, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
        // Stone Pedestal Base
        ctx.save();
        ctx.fillStyle = isSel ? '#FEF08A' : '#334155';
        ctx.strokeStyle = '#141418';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.ellipse(pad.x, pad.y + 4, 24, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = tower ? '#475569' : '#1E293B';
        ctx.beginPath(); ctx.ellipse(pad.x, pad.y, 19, 11.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        if (!tower) {
          // Pulsing Build Socket "+" glyph
          const pulse = 0.65 + 0.35 * Math.sin(RUN.time * 4.2 + pad.id);
          ctx.strokeStyle = isSel ? '#141418' : `rgba(125, 211, 252, ${pulse})`;
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          ctx.moveTo(pad.x - 6, pad.y); ctx.lineTo(pad.x + 6, pad.y);
          ctx.moveTo(pad.x, pad.y - 6); ctx.lineTo(pad.x, pad.y + 6);
          ctx.stroke();
        } else {
          // Warm Hero Inspire link beam when Guardian stands near tower
          if (tower.inspired && heroLead) {
            ctx.save();
            ctx.strokeStyle = 'rgba(253, 224, 71, 0.62)';
            ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.moveTo(heroLead.x, heroLead.y - 24); ctx.lineTo(tower.x, tower.y - 20); ctx.stroke();
            ctx.restore();
          }
          // Comic-Ink Lantern Tower Silhouette
          const scale = 1 + (tower.level - 1) * 0.10;
          const kick = tower.recoil * 4.5;
          ctx.translate(pad.x, pad.y - kick);
          ctx.scale(scale, scale);
          ctx.strokeStyle = '#141418';
          ctx.lineWidth = 2.4;
          ctx.lineJoin = 'round';
          if (tower.type === 'bell') {
            ctx.fillStyle = '#78350F';
            ctx.fillRect(-5, -24, 10, 22); ctx.strokeRect(-5, -24, 10, 22);
            ctx.fillStyle = '#FBBF24';
            ctx.beginPath(); ctx.arc(0, -28, 12, Math.PI, 0); ctx.lineTo(14, -14); ctx.lineTo(-14, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#FEF08A';
            ctx.beginPath(); ctx.arc(0, -12, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          } else if (tower.type === 'vortex') {
            ctx.fillStyle = '#0369A1';
            ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(12, -16); ctx.lineTo(0, -4); ctx.lineTo(-12, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#7DD3FC';
            ctx.beginPath(); ctx.arc(0, -20, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          } else if (tower.type === 'mortar') {
            ctx.fillStyle = '#BE185D';
            ctx.beginPath(); ctx.ellipse(0, -12, 15, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#F472B6';
            ctx.beginPath(); ctx.ellipse(0, -24, 12, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#FEF08A';
            ctx.beginPath(); ctx.arc(0, -24, 4.5, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillStyle = '#6D28D9';
            ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(11, -20); ctx.lineTo(7, -4); ctx.lineTo(-7, -4); ctx.lineTo(-11, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#E9D5FF';
            ctx.beginPath(); ctx.arc(0, -24, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          // Level Stars above tower
          ctx.fillStyle = '#FDE047';
          ctx.font = '800 10px "Baloo 2", "Fredoka", sans-serif';
          ctx.textAlign = 'center';
          ctx.strokeStyle = '#141418'; ctx.lineWidth = 3;
          const lvTxt = '★'.repeat(tower.level);
          ctx.strokeText(lvTxt, 0, -46);
          ctx.fillText(lvTxt, 0, -46);
        }
        ctx.restore();
      });

      // Arcing Lotus Mortar Shells
      RUN.tdMortars.forEach(m => {
        const p = Math.max(0, Math.min(1, m.t / m.dur));
        const x = m.sx + (m.tx - m.sx) * p;
        const y = m.sy + (m.ty - m.sy) * p - Math.sin(p * Math.PI) * 76;
        ctx.save();
        ctx.fillStyle = '#F472B6'; ctx.strokeStyle = '#141418'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(x, y, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath(); ctx.arc(x - 2, y - 2, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // Chaining Aurora Prism Beams
      RUN.tdBeams.forEach(b => {
        const a = Math.max(0, 1 - b.t / b.dur);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.strokeStyle = '#A855F7'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath();
        b.pts.forEach((pt, idx) => { if (idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); });
        ctx.stroke();
        ctx.strokeStyle = '#FAF5FF'; ctx.lineWidth = 2.6;
        ctx.stroke();
        ctx.restore();
      });
    }

    // v5.0 Fading Ground Decals (purified lotus blooms & solar scorches)
    RUN.decals.forEach(dc => {
      const a = Math.max(0, (1 - dc.t / dc.dur) * 0.28);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = dc.color;
      ctx.beginPath(); ctx.ellipse(dc.x, dc.y, dc.r, dc.r * 0.54, 0, 0, Math.PI * 2); ctx.fill();
      if (dc.kind === 'lotus') {
        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(dc.x, dc.y, dc.r * 0.65, dc.r * 0.35, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    });

    // Persistent Sanctuary Ground AoE Zones
    RUN.zones.forEach(z => {
      const p = z.t / z.dur;
      const alpha = p < 0.15 ? (p / 0.15) : p > 0.8 ? ((1 - p) / 0.2) : 1;
      const pulse = 1 + Math.sin(z.t * 8) * 0.06;
      ctx.save();
      ctx.globalAlpha = 0.26 * alpha;
      ctx.fillStyle = z.color;
      ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r * pulse, z.r * 0.58 * pulse, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.78 * alpha;
      ctx.strokeStyle = z.color;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r * pulse, z.r * 0.58 * pulse, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    });

    // Vacuum Pull Vortex Fields (herds Swarm Packs inward for Chain-Purify pops!)
    if (RUN.vortexes && RUN.vortexes.length > 0) {
      RUN.vortexes.forEach(v => {
        const p = v.t / v.dur;
        const alpha = p < 0.12 ? (p / 0.12) : p > 0.78 ? ((1 - p) / 0.22) : 1;
        const spin = v.t * 6.5;
        const shrink = 1 - ((v.t * 1.4) % 1);
        ctx.save();
        ctx.translate(v.x, v.y);
        ctx.scale(1, 0.62);
        ctx.globalAlpha = 0.16 * alpha;
        ctx.fillStyle = v.color || '#38BDF8';
        ctx.beginPath(); ctx.arc(0, 0, v.r, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.72 * alpha;
        ctx.strokeStyle = v.color || '#38BDF8';
        ctx.lineWidth = 3;
        ctx.setLineDash([12, 8]);
        ctx.rotate(spin);
        ctx.beginPath(); ctx.arc(0, 0, v.r * 0.94, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 2.4;
        ctx.globalAlpha = 0.82 * alpha * shrink;
        ctx.beginPath(); ctx.arc(0, 0, Math.max(12, v.r * shrink), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      });
    }

    // 1b2. Telegraphed Demon Hazard Circles (step or Dash out before fill hits 100%!)
    if (RUN) {
      RUN.hazards.forEach(hz => {
        if (hz.t < 0) return;
        const p = Math.max(0, Math.min(1, hz.t / hz.dur));
        ctx.save();
        if (hz.kind === 'ring_wave') {
          const ir = hz.innerR || 76;
          // Outer danger boundary & safe inner jade pocket
          ctx.strokeStyle = p > 0.65 ? '#FDE047' : '#2DD4BF';
          ctx.lineWidth = Math.max(6, (hz.r - ir) * 0.34 * (0.4 + 0.6 * p));
          ctx.globalAlpha = 0.24 + p * 0.34;
          const midR = (hz.r + ir) * 0.5;
          ctx.beginPath(); ctx.ellipse(hz.x, hz.y, midR, midR * 0.58, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = '#5EEAD4'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 5]);
          ctx.beginPath(); ctx.ellipse(hz.x, hz.y, ir, ir * 0.58, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);
        } else {
          ctx.fillStyle = 'rgba(244,63,94,0.18)';
          ctx.strokeStyle = p > 0.65 ? '#FDE047' : 'rgba(244,63,94,0.85)';
          ctx.lineWidth = p > 0.65 ? 3.5 : 2.2;
          ctx.beginPath(); ctx.ellipse(hz.x, hz.y, hz.r, hz.r * 0.58, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Inner expanding fill circle
          ctx.fillStyle = p > 0.65 ? 'rgba(251,113,133,0.42)' : 'rgba(244,63,94,0.28)';
          ctx.beginPath(); ctx.ellipse(hz.x, hz.y, hz.r * p, hz.r * 0.58 * p, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      });

      // Interactive Meadow Pickups (Frenzy Bell, Mana/Heal Lotus, Boss Sun Orb)
      RUN.pickups.forEach(pk => {
        const bob = Math.sin(RUN.time * 6 + pk.x) * 5;
        const col = pk.kind === 'combo_star' ? '#38BDF8' : pk.kind === 'sun_orb' ? '#FDE047' : pk.kind === 'frenzy_bell' ? '#FBBF24' : '#4ADE80';
        const icon = pk.kind === 'combo_star' ? '⚡' : pk.kind === 'sun_orb' ? '☀️' : pk.kind === 'frenzy_bell' ? '🔔' : '🪷';
        ctx.save();
        ctx.strokeStyle = col; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(pk.x, pk.y + 8, 22 + Math.sin(RUN.time * 8) * 3, 9, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(15,23,42,0.72)';
        ctx.beginPath(); ctx.arc(pk.x, pk.y - 8 + bob, 19, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(icon, pk.x, pk.y - 7 + bob);
        if (pk.kind === 'combo_star') {
          ctx.font = '800 10px "Baloo 2", "Fredoka", sans-serif';
          ctx.lineWidth = 3; ctx.strokeStyle = '#141418';
          ctx.strokeText('RESET!', pk.x, pk.y - 31 + bob);
          ctx.fillStyle = '#E0F2FE'; ctx.fillText('RESET!', pk.x, pk.y - 31 + bob);
        }
        ctx.restore();
      });

      // Duo Kindness Tether Beam linking YOU & AUTO Partner
      if (RUN.tetherActive && RUN.squad.length === 2) {
        const a = RUN.squad[0], b = RUN.squad[1];
        ctx.save();
        ctx.strokeStyle = 'rgba(253,224,71,0.45)'; ctx.lineWidth = 10 + Math.sin(RUN.time * 18) * 3; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(a.x, a.y - 32); ctx.lineTo(b.x, b.y - 32); ctx.stroke();
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(a.x, a.y - 32); ctx.lineTo(b.x, b.y - 32); ctx.stroke();
        ctx.restore();
      }

      // Boar Red Charge Lanes
      RUN.demons.forEach(d => {
        if (d.chargeState === 'windup') {
          ctx.save();
          ctx.strokeStyle = d.archetype === 'cinder_boar' ? 'rgba(249,115,22,0.88)' : 'rgba(244,63,94,0.85)';
          ctx.lineWidth = d.archetype === 'cinder_boar' ? 24 : 22; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.chargeTx, d.chargeTy); ctx.stroke();
          ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 3; ctx.setLineDash([10, 6]);
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.chargeTx, d.chargeTy); ctx.stroke();
          ctx.restore();
        }
        // Elite / Boss Shield Pips above demon
        if (d.grumpyShield > 0) {
          ctx.save();
          const pipW = 10, gap = 4, tot = d.grumpyShield * (pipW + gap) - gap;
          for (let p = 0; p < d.grumpyShield; p++) {
            ctx.fillStyle = '#38BDF8'; ctx.strokeStyle = '#141418'; ctx.lineWidth = 1.5;
            ctx.fillRect(d.x - tot / 2 + p * (pipW + gap), d.y - d.def.size * 0.66 - 12, pipW, 5);
            ctx.strokeRect(d.x - tot / 2 + p * (pipW + gap), d.y - d.def.size * 0.66 - 12, pipW, 5);
          }
          ctx.restore();
        }
      });

      // Purple / Frost Enemy Orbs
      RUN.enemyOrbs.forEach(o => {
        ctx.save();
        ctx.fillStyle = o.color || '#A855F7'; ctx.strokeStyle = '#FDF4FF'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(o.x, o.y, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      });

      // === v4.0 INTERACTIVE ARENA RENDER ===
      // Dynamic Boss Twilight / Golden Fever Sky Atmosphere + Sunlit Fireflies
      const bossOnField = RUN.demons.some(d => d.hp > 0 && d.isBoss);
      if (bossOnField || RUN.feverTimer > 0) {
        ctx.save();
        ctx.fillStyle = RUN.feverTimer > 0 ? 'rgba(250,204,21,0.12)' : 'rgba(30,27,75,0.18)';
        ctx.fillRect(0, 0, LOG_W, LOG_H);
        ctx.restore();
      }
      ctx.save();
      RUN.fireflies.forEach(ff => {
        ctx.globalAlpha = 0.25 + Math.abs(Math.sin(ff.ph)) * 0.45;
        ctx.fillStyle = RUN.feverTimer > 0 ? '#FEF08A' : '#E0F2FE';
        ctx.beginPath(); ctx.arc(ff.x, ff.y, ff.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();

      // Eclipse Meteor Counter subtle twilight tint
      if (RUN.activeTwist && !RUN.activeTwist.completed && RUN.activeTwist.id === 'eclipse_counter') {
        ctx.save();
        ctx.fillStyle = 'rgba(42, 14, 68, 0.22)';
        ctx.fillRect(0, 0, LOG_W, LOG_H);
        ctx.restore();
      }

      // Linked Chain-Lantern Blitz golden fuse lines
      const blitzLanterns = RUN.lanterns.filter(lt => lt.blitz && !lt.blown);
      if (blitzLanterns.length >= 2) {
        ctx.save();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        blitzLanterns.forEach((lt, idx) => {
          const next = blitzLanterns[(idx + 1) % blitzLanterns.length];
          ctx.moveTo(lt.x, lt.y - 6);
          ctx.lineTo(next.x, next.y - 6);
        });
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Interactive Twist Arena Objects (Spirit Egg, Chime Relay, Shadow Rift Portal, Crystal Vault Heist)
      if (RUN.twistObj && RUN.activeTwist && !RUN.activeTwist.completed) {
        const obj = RUN.twistObj;
        if (obj.kind === 'spirit_egg') {
          const pct = Math.max(0, Math.min(1, (obj.hatchProgress || 0) / Math.max(1, obj.hatchNeed || 14.5)));
          const wob = Math.sin(RUN.time * (obj.wobbleAmp > 0 ? 34 : (pct > 0.7 ? 14 : 5))) * (obj.wobbleAmp > 0 ? 0.24 * obj.wobbleAmp : (0.04 + pct * 0.08));
          const eggGlow = getGlowSprite(obj.warming ? '#FDE047' : '#FEF08A');
          ctx.save();
          // Outer warmth zone ring (stand inside to warm 2x faster!)
          ctx.fillStyle = obj.warming ? 'rgba(253, 224, 71, 0.16)' : 'rgba(254, 249, 195, 0.08)';
          ctx.strokeStyle = obj.warming ? '#FDE047' : 'rgba(253, 224, 71, 0.62)';
          ctx.lineWidth = obj.warming ? 3.5 : 2.2;
          ctx.setLineDash(obj.warming ? [] : [9, 6]);
          ctx.beginPath(); ctx.ellipse(obj.x, obj.y + 8, obj.warmRadius, obj.warmRadius * 0.56, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.setLineDash([]);
          // Soft warm glow stamp
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = obj.warming ? 0.65 : 0.38;
          ctx.drawImage(eggGlow, obj.x - 54, obj.y - 62, 108, 108);
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = 1;
          // Woven golden lotus nest
          ctx.fillStyle = 'rgba(20, 20, 24, 0.34)';
          ctx.beginPath(); ctx.ellipse(obj.x, obj.y + 18, 34, 13, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#D97706'; ctx.strokeStyle = '#141418'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.ellipse(obj.x, obj.y + 12, 30, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FCD34D';
          ctx.beginPath(); ctx.ellipse(obj.x, obj.y + 10, 22, 8, 0, 0, Math.PI * 2); ctx.fill();
          // Wobbling Pearlescent Spirit Egg
          ctx.save();
          ctx.translate(obj.x, obj.y + 8);
          ctx.rotate(wob);
          ctx.fillStyle = obj.hitFlash > 0 ? '#FFFFFF' : '#FFFBEB';
          ctx.strokeStyle = '#141418'; ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(0, -34);
          ctx.bezierCurveTo(18, -32, 24, -10, 20, 4);
          ctx.bezierCurveTo(16, 12, -16, 12, -20, 4);
          ctx.bezierCurveTo(-24, -10, -18, -32, 0, -34);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
          // Golden spirit ribbon & rosy shimmer spots
          ctx.fillStyle = '#FDE047';
          ctx.beginPath(); ctx.ellipse(-7, -14, 5, 7, -0.3, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#F9A8D4';
          ctx.beginPath(); ctx.ellipse(8, -8, 4.5, 5.5, 0.25, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#38BDF8';
          ctx.beginPath(); ctx.arc(2, -23, 3.2, 0, Math.PI * 2); ctx.fill();
          // Progressive shell cracks when damaged!
          const cracks = Math.max(0, (obj.maxHp || 4) - (obj.hp || 0));
          if (cracks >= 1) {
            ctx.strokeStyle = '#141418'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(-11, -18); ctx.lineTo(-4, -11); ctx.lineTo(-8, -4); ctx.stroke();
          }
          if (cracks >= 2) {
            ctx.beginPath(); ctx.moveTo(10, -21); ctx.lineTo(3, -13); ctx.lineTo(9, -6); ctx.stroke();
          }
          if (cracks >= 3) {
            ctx.strokeStyle = '#F43F5E'; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.moveTo(-2, -29); ctx.lineTo(3, -19); ctx.lineTo(-4, -9); ctx.lineTo(2, 2); ctx.stroke();
          }
          ctx.restore();
          // Circular Hatch Progress Ring around the Egg
          ctx.strokeStyle = 'rgba(20,20,24,0.65)'; ctx.lineWidth = 6.5;
          ctx.beginPath(); ctx.arc(obj.x, obj.y - 6, 36, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = obj.warming ? '#34D399' : '#FDE047'; ctx.lineWidth = 4.2;
          ctx.beginPath(); ctx.arc(obj.x, obj.y - 6, 36, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct); ctx.stroke();
          // Shell Heart Pips below nest
          const maxH = obj.maxHp || 4;
          for (let h = 0; h < maxH; h++) {
            const hx = obj.x + (h - (maxH - 1) / 2) * 16;
            const hy = obj.y + 32;
            ctx.fillStyle = h < obj.hp ? '#FB7185' : '#334155';
            ctx.strokeStyle = '#141418'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(hx, hy, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          // Crisp comic status callout above egg
          const callTxt = obj.warming ? `🔥 2× WARMING · ${Math.round(pct * 100)}%` : `🥚 GUARD EGG · ${Math.round(pct * 100)}%`;
          ctx.font = '800 12.5px "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'center';
          ctx.lineWidth = 3.8; ctx.strokeStyle = '#141418';
          ctx.strokeText(callTxt, obj.x, obj.y - 50);
          ctx.fillStyle = obj.warming ? '#86EFAC' : '#FEF08A';
          ctx.fillText(callTxt, obj.x, obj.y - 50);
          ctx.restore();
        } else if (obj.kind === 'resonance_bells') {
          ctx.save();
          const bells = obj.bells || [];
          // Guide lines linking Bells 1 -> 2 -> 3
          if (bells.length === 3) {
            if (obj.prismFlash > 0) {
              // Giant Golden Purify Prism Triangle Blast!
              const pa = Math.min(1, obj.prismFlash * 1.1);
              ctx.globalAlpha = pa * 0.36;
              ctx.fillStyle = '#FDE047';
              ctx.beginPath();
              ctx.moveTo(bells[0].x, bells[0].y);
              ctx.lineTo(bells[1].x, bells[1].y);
              ctx.lineTo(bells[2].x, bells[2].y);
              ctx.closePath();
              ctx.fill();
              ctx.globalAlpha = pa;
              ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.stroke();
              ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 4; ctx.stroke();
            } else {
              ctx.strokeStyle = 'rgba(52, 211, 153, 0.48)';
              ctx.lineWidth = 3;
              ctx.setLineDash([10, 7]);
              ctx.beginPath();
              ctx.moveTo(bells[0].x, bells[0].y);
              ctx.lineTo(bells[1].x, bells[1].y);
              ctx.lineTo(bells[2].x, bells[2].y);
              ctx.closePath();
              ctx.stroke();
              ctx.setLineDash([]);
              // Bright solid golden laser between already rung bells
              if (obj.nextIdx >= 2) {
                ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 5;
                ctx.beginPath(); ctx.moveTo(bells[0].x, bells[0].y); ctx.lineTo(bells[1].x, bells[1].y); ctx.stroke();
              }
            }
          }
          // Draw each numbered Golden Sanctuary Bell
          const bellGlow = getGlowSprite('#34D399');
          bells.forEach((b, idx) => {
            const isNext = !b.rung && idx === obj.nextIdx;
            const pulse = isNext ? (1 + Math.sin(RUN.time * 9) * 0.14) : 1;
            ctx.save();
            if (isNext || b.rung) {
              ctx.globalCompositeOperation = 'lighter';
              ctx.globalAlpha = isNext ? 0.62 : 0.42;
              ctx.drawImage(bellGlow, b.x - 36 * pulse, b.y - 36 * pulse, 72 * pulse, 72 * pulse);
              ctx.globalCompositeOperation = 'source-over';
              ctx.globalAlpha = 1;
            }
            ctx.fillStyle = b.rung ? '#FDE047' : (isNext ? '#34D399' : 'rgba(30, 41, 59, 0.82)');
            ctx.strokeStyle = '#141418'; ctx.lineWidth = 3.2;
            ctx.beginPath(); ctx.arc(b.x, b.y, 23 * pulse, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.font = '900 16px "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillStyle = (b.rung || isNext) ? '#141418' : '#E2E8F0';
            ctx.fillText(b.rung ? '✓' : `${idx + 1}`, b.x, b.y + 1);
            if (isNext) {
              ctx.font = '800 11.5px "Baloo 2", "Fredoka", sans-serif';
              ctx.lineWidth = 3.5; ctx.strokeStyle = '#141418';
              ctx.strokeText(`🔔 DASH #${idx + 1}!`, b.x, b.y - 34);
              ctx.fillStyle = '#A7F3D0'; ctx.fillText(`🔔 DASH #${idx + 1}!`, b.x, b.y - 34);
            }
            ctx.restore();
          });
          ctx.restore();
        } else if (obj.kind === 'shadow_rift') {
          const pulse = 1 + Math.sin(RUN.time * 6) * 0.08;
          ctx.save();
          // Outer warning ring
          ctx.fillStyle = 'rgba(139, 92, 246, 0.20)';
          ctx.strokeStyle = '#C084FC';
          ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.arc(obj.x, obj.y, obj.r * pulse, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Swirling inner core
          ctx.fillStyle = obj.hitFlash > 0 ? '#FFFFFF' : '#2E1065';
          ctx.strokeStyle = '#141418';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(obj.x, obj.y, obj.r * 0.56, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Rotating arcane shards
          for (let k = 0; k < 4; k++) {
            const ang = RUN.time * 3.2 + (Math.PI / 2) * k;
            const sx = obj.x + Math.cos(ang) * (obj.r * 0.78);
            const sy = obj.y + Math.sin(ang) * (obj.r * 0.78);
            ctx.fillStyle = '#FDE047';
            ctx.beginPath(); ctx.arc(sx, sy, 4.5, 0, Math.PI * 2); ctx.fill();
          }
          // HP bar + callout
          const bw = 68, bh = 8, pct = Math.max(0, Math.min(1, obj.hp / Math.max(1, obj.maxHp)));
          ctx.fillStyle = '#141418'; ctx.fillRect(obj.x - bw / 2 - 2, obj.y + obj.r + 6, bw + 4, bh + 4);
          ctx.fillStyle = '#C084FC'; ctx.fillRect(obj.x - bw / 2, obj.y + obj.r + 8, bw * pct, bh);
          ctx.font = '800 12px "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'center';
          ctx.lineWidth = 3.5; ctx.strokeStyle = '#141418';
          ctx.strokeText('⚡ SMASH RIFT!', obj.x, obj.y - obj.r - 10);
          ctx.fillStyle = '#F3E8FF'; ctx.fillText('⚡ SMASH RIFT!', obj.x, obj.y - obj.r - 10);
          ctx.restore();
        } else if (obj.kind === 'vault_heist') {
          const bob = Math.sin(RUN.time * 8) * 4;
          ctx.save();
          ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(obj.x, obj.y + bob, obj.r + 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Crystal Vault hexagon
          ctx.fillStyle = obj.hitFlash > 0 ? '#FFFFFF' : '#0EA5E9';
          ctx.strokeStyle = '#141418';
          ctx.lineWidth = 3;
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const ang = (Math.PI / 3) * k - Math.PI / 6;
            const vx = obj.x + Math.cos(ang) * 24;
            const vy = obj.y + bob + Math.sin(ang) * 24;
            if (k === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FDE047';
          ctx.beginPath(); ctx.arc(obj.x, obj.y + bob, 8, 0, Math.PI * 2); ctx.fill();
          const bw = 62, bh = 8, pct = Math.max(0, Math.min(1, obj.hp / Math.max(1, obj.maxHp)));
          ctx.fillStyle = '#141418'; ctx.fillRect(obj.x - bw / 2 - 2, obj.y + 34, bw + 4, bh + 4);
          ctx.fillStyle = '#38BDF8'; ctx.fillRect(obj.x - bw / 2, obj.y + 36, bw * pct, bh);
          ctx.font = '800 12px "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'center';
          ctx.lineWidth = 3.5; ctx.strokeStyle = '#141418';
          ctx.strokeText('💎 SMASH VAULT!', obj.x, obj.y - 34 + bob);
          ctx.fillStyle = '#E0F2FE'; ctx.fillText('💎 SMASH VAULT!', obj.x, obj.y - 34 + bob);
          ctx.restore();
        }
      }

      // Golden Lotus Capture Shrines (stand inside 2.2s!)
      RUN.shrines.forEach(sh => {
        const pct = Math.min(1, sh.progress / sh.need);
        ctx.save();
        ctx.fillStyle = 'rgba(253,224,71,0.14)';
        ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.arc(sh.x, sh.y, sh.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);
        if (pct > 0) {
          ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(sh.x, sh.y, sh.r + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct); ctx.stroke();
        }
        ctx.font = '900 11px "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'center';
        ctx.fillStyle = '#FEF08A'; ctx.fillText(pct > 0 ? `🪷 ${Math.round(pct * 100)}%` : '🪷 STAND HERE!', sh.x, sh.y - sh.r - 8);
        ctx.restore();
      });

      // v5.0 Inked Vector Explosive Sun Lanterns (zero OS emoji drift!)
      const lanternGlow = getGlowSprite('#FB923C');
      RUN.lanterns.forEach(lt => {
        const pulse = 1 + Math.sin(RUN.time * 7 + lt.x) * 0.1;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.55;
        ctx.drawImage(lanternGlow, lt.x - 32 * pulse, lt.y - 38 * pulse, 64 * pulse, 64 * pulse);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        // Ground contact shadow
        ctx.fillStyle = 'rgba(20,20,24,0.32)';
        ctx.beginPath(); ctx.ellipse(lt.x, lt.y + 8, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
        // Paper lantern body
        ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = '#141418'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(lt.x, lt.y - 6, 13, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Inner warm highlight & ribs
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath(); ctx.ellipse(lt.x - 2, lt.y - 8, 6, 9, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#141418';
        ctx.fillRect(lt.x - 6, lt.y - 22, 12, 4);
        ctx.fillRect(lt.x - 5, lt.y + 8, 10, 3);
        ctx.restore();
      });

      // v5.0 Inked Vector Treasure Chest Imps
      const goldGlow = getGlowSprite('#FDE047');
      RUN.goblins.forEach(gb => {
        const hop = Math.abs(Math.sin(gb.t * 14)) * 9;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.5;
        ctx.drawImage(goldGlow, gb.x - 28, gb.y - 38 - hop, 56, 56);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(20,20,24,0.32)';
        ctx.beginPath(); ctx.ellipse(gb.x, gb.y + 4, 15, 6, 0, 0, Math.PI * 2); ctx.fill();
        // Inked Gift Chest
        ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#141418'; ctx.lineWidth = 2.5;
        ctx.fillRect(gb.x - 13, gb.y - 22 - hop, 26, 20);
        ctx.strokeRect(gb.x - 13, gb.y - 22 - hop, 26, 20);
        ctx.fillStyle = '#FDE047';
        ctx.fillRect(gb.x - 3, gb.y - 22 - hop, 6, 20);
        ctx.fillRect(gb.x - 13, gb.y - 14 - hop, 26, 5);
        ctx.font = '900 10px "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'center';
        ctx.lineWidth = 3; ctx.strokeStyle = '#141418';
        ctx.strokeText('CATCH!', gb.x, gb.y - 29 - hop);
        ctx.fillStyle = '#FDE047'; ctx.fillText('CATCH!', gb.x, gb.y - 29 - hop);
        ctx.restore();
      });

      // v7.3 Grandmaster Mastery Golden Aura (Tier III: 500+ Freed with active Hero)
      if (RUN.squad[0]) {
        const gmG = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
        if (gmG.meditateTimer <= 0 && getHeroMastery(gmG.def.id).tier >= 3) {
          ctx.save();
          const pulse = 1 + Math.sin(RUN.time * 4.5) * 0.08;
          ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(gmG.x, gmG.y + 4, 30 * pulse, 14 * pulse, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        }
      }

      // v7.1 Stand-Still Channeling Ring (S3 0.85s Magic Circle & Big-Spell 0.65s Focus Ring)
      if (RUN.squad[0]) {
        const chG = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
        if (RUN.s3Channel && chG.meditateTimer <= 0) {
          const cp = Math.min(1, RUN.s3Channel.t / RUN.s3Channel.dur);
          ctx.save();
          ctx.translate(chG.x, chG.y - 6);
          ctx.fillStyle = `rgba(250, 204, 21, ${0.14 + cp * 0.22})`;
          ctx.beginPath(); ctx.ellipse(0, 0, 48, 26, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#141418'; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.ellipse(0, 0, 48, 26, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * cp); ctx.stroke();
          ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.ellipse(0, 0, 48, 26, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * cp); ctx.stroke();
          ctx.font = '900 10px "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'center';
          ctx.strokeStyle = '#141418'; ctx.lineWidth = 3; ctx.strokeText('HOLD STILL • S3', 0, 38);
          ctx.fillStyle = '#FEF08A'; ctx.fillText('HOLD STILL • S3', 0, 38);
          ctx.restore();
        } else if (chG.meditateTimer <= 0 && RUN.elemCds &&
          ((RUN.evos.frostNova > 0 && RUN.elemCds.frostNova <= 0) || (RUN.evos.starfallRain > 0 && RUN.elemCds.starfallRain <= 0))) {
          const fp = Math.min(1, (RUN.standStillTime || 0) / (0.45 * getHeroMastery(chG.def.id).channelMult));
          if (fp > 0.08 && fp < 1) {
            ctx.save();
            ctx.translate(chG.x, chG.y - 4);
            ctx.strokeStyle = 'rgba(20, 20, 24, 0.7)'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.ellipse(0, 0, 36, 19, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * fp); ctx.stroke();
            ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.ellipse(0, 0, 36, 19, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * fp); ctx.stroke();
            ctx.font = '900 9px "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'center';
            ctx.strokeStyle = '#141418'; ctx.lineWidth = 2.5; ctx.strokeText('FOCUS...', 0, 29);
            ctx.fillStyle = '#7DD3FC'; ctx.fillText('FOCUS...', 0, 29);
            ctx.restore();
          }
        }
      }

      // v7.0 Temporary Floating Spirit Pet (10s Shrine Summon with Golden Halo & Countdown Ring)
      if (RUN.skyTurretTimer > 0 && RUN.squad[0]) {
        const leadG = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
        const pDef = RUN.skyPetDef || PYTHONIA_PETS[4] || PYTHONIA_PETS[0];
        const tx = leadG.x + Math.cos(RUN.time * 2.8) * 52;
        const ty = leadG.y - 46 + Math.sin(RUN.time * 4.2) * 14;
        const pct = Math.max(0, Math.min(1, RUN.skyTurretTimer / 10.0));
        const fade = RUN.skyTurretTimer < 1.0 ? Math.max(0.25, RUN.skyTurretTimer) : 1.0;
        const petImg = IMGS[pDef.sprite];
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(tx, ty);
        // Radiant Spirit Halo
        ctx.fillStyle = 'rgba(254, 240, 138, 0.28)';
        ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
        // 10s Circular Countdown Ring
        ctx.strokeStyle = 'rgba(20, 20, 24, 0.55)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = pDef.accent || '#FDE047'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct); ctx.stroke();
        // Floating Comic Pet Sprite
        if (petImg && petImg.complete && petImg.naturalWidth) {
          const face = Math.cos(RUN.time * 2.8) >= 0 ? 1 : -1;
          ctx.scale(face, 1);
          ctx.drawImage(petImg, -21, -21, 42, 42);
        } else {
          ctx.fillStyle = pDef.accent || '#FDE047'; ctx.strokeStyle = '#141418'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      }

      // Parried Golden Homing Stars (with pre-baked additive glow)
      RUN.deflectedOrbs.forEach(dob => {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(goldGlow, dob.x - 22, dob.y - 22, 44, 44);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(dob.x, dob.y, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // Glowing Cyan MP Orbs
      RUN.mpOrbs.forEach(mo => {
        ctx.save();
        ctx.fillStyle = '#38BDF8'; ctx.strokeStyle = '#141418'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(mo.x, mo.y, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#E0F2FE';
        ctx.beginPath(); ctx.arc(mo.x - 2, mo.y - 2, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // v8.1 Hero Dash Afterimage Ghost Trail (FIFO <= 12, additive elemental silhouette + speed streaks)
      RUN.afterimages.forEach(ai => {
        if (!ai || !Number.isFinite(ai.x) || !Number.isFinite(ai.y) || !Number.isFinite(ai.dur) || ai.dur <= 0) return;
        const p = Math.max(0, Math.min(1, ai.t / ai.dur));
        const fade = (1 - p) * (1 - p);
        if (fade <= 0.01) return;
        const col = ai.color || '#38BDF8';
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        // Soft elemental halo oval trailing behind the Hero
        ctx.globalAlpha = fade * 0.34;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(ai.x, ai.y - 26, Math.max(8, 24 * (1 - p * 0.25)), Math.max(12, 31 * (1 - p * 0.20)), 0, 0, Math.PI * 2);
        ctx.fill();
        // Trailing comic speed-line streak along inverse dash vector
        const spdLen = Math.hypot(ai.vx || 0, ai.vy || 0);
        if (spdLen > 1) {
          const ux = (ai.vx || 0) / spdLen;
          const uy = (ai.vy || 0) / spdLen;
          ctx.globalAlpha = fade * 0.55;
          ctx.strokeStyle = col;
          ctx.lineWidth = Math.max(1, 2.6 * (1 - p));
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ai.x - ux * 6, ai.y - 32 - uy * 6);
          ctx.lineTo(ai.x - ux * (22 + p * 10), ai.y - 32 - uy * (22 + p * 10));
          ctx.moveTo(ai.x - ux * 4 + uy * 12, ai.y - 22 - uy * 4 - ux * 12);
          ctx.lineTo(ai.x - ux * 18 + uy * 12, ai.y - 22 - uy * 18 - ux * 12);
          ctx.stroke();
        }
        // Matching 8-frame walk/cast cell ghost (or tinted static silhouette fallback)
        const sheetImg = ai.sheetKey ? IMGS[ai.sheetKey] : null;
        if (sheetImg && sheetImg.complete && sheetImg.naturalWidth >= 512) {
          const fw = sheetImg.naturalWidth / 2;
          const fh = sheetImg.naturalHeight / 2;
          const fi = (ai.fIdx || 0) % 4;
          const sxCell = (fi % 2) * fw;
          const syCell = Math.floor(fi / 2) * fh;
          const gSz = 68 * 0.92 * (1 - p * 0.08);
          ctx.globalAlpha = fade * 0.52;
          ctx.translate(ai.x, ai.y);
          ctx.scale((ai.facing || 1) * (ai.sx || 1), ai.sy || 1);
          ctx.drawImage(sheetImg, sxCell, syCell, fw, fh, -gSz / 2, -gSz * (225 / 256), gSz, gSz);
        } else {
          const sil = ai.sprite ? getHitFlashCanvas(ai.sprite, col) : null;
          ctx.globalAlpha = fade * 0.48;
          if (sil) {
            ctx.translate(ai.x, ai.y);
            ctx.scale(ai.facing || 1, 1);
            ctx.drawImage(sil, -34, -64, 68, 68);
          } else {
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.ellipse(ai.x, ai.y - 30, 18, 28, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      });
    }

    // Ground rings (optical double-concentric AoE ripples & Kindness Pulse)
    RUN.rings.forEach(rg => {
      const p = Math.min(1, rg.t / rg.dur);
      const ease = 1 - Math.pow(1 - p, 3);
      const rad = rg.r + (rg.maxR - rg.r) * ease;
      const a = 1 - p;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = a * 0.34;
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = (11 - p * 6);
      ctx.beginPath(); ctx.arc(rg.x, rg.y, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = a * 0.92;
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = Math.max(1.2, 4.2 * (1 - p * 0.55));
      ctx.beginPath(); ctx.arc(rg.x, rg.y, rad, 0, Math.PI * 2); ctx.stroke();
      if (rad > 14 && p < 0.78) {
        ctx.globalAlpha = a * 0.55;
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(rg.x, rg.y, rad * 0.88, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    });

    // Draw Sanctuary Statue Rear with breathing golden aura, pulse & gentle drain shake (Portrait Modes Only)
    if (!RUN.captureMode) {
      const stIm = IMGS.sanctuary_statue_rear;
      const stBreath = 1 + Math.sin(RUN.time * 2.4) * 0.018 + RUN.statuePulse * 0.14;
      const stShakeX = RUN.statueShake > 0 ? Math.sin(RUN.time * 55) * 4 * RUN.statueShake : 0;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.24 + Math.sin(RUN.time * 2.4) * 0.07 + RUN.statuePulse * 0.35;
      ctx.drawImage(getGlowSprite('#FEF08A'), STATUE_POS.x - 74, STATUE_POS.y - 119, 148, 148);
      ctx.restore();

      ctx.fillStyle = 'rgba(15,22,18,0.34)';
      ctx.beginPath(); ctx.ellipse(STATUE_POS.x + stShakeX, STATUE_POS.y + 4, 34 * stBreath, 10, 0, 0, Math.PI * 2); ctx.fill();
      if (stIm && stIm.complete) {
        ctx.save();
        ctx.translate(STATUE_POS.x + stShakeX, STATUE_POS.y + 10);
        ctx.scale(stBreath, 2 - stBreath > 0.85 ? stBreath : 1);
        ctx.drawImage(stIm, -46, -92, 92, 92);
        ctx.restore();
      }
    }

    // Y-sorted render list for Guardians & Demons (clean depth overlap)
    const drawables = [];
    RUN.demons.forEach(d => drawables.push({ y: d.y, kind: 'demon', obj: d }));
    RUN.squad.forEach(g => drawables.push({ y: g.y, kind: 'guardian', obj: g }));
    (RUN.pets || []).forEach(p => drawables.push({ y: p.y, kind: 'pet', obj: p }));
    drawables.sort((a, b) => a.y - b.y);

    drawables.forEach(item => {
      if (item.kind === 'pet') {
        const p = item.obj;
        const im = IMGS[p.def.sprite];
        const pSz = 44;
        if (p.downed) {
          const revPct = Math.min(1, p.reviveProgress / p.reviveNeed);
          const pulse = 1 + Math.sin(RUN.time * 5.5) * 0.05;
          ctx.save();
          ctx.fillStyle = 'rgba(253,224,71,0.14)';
          ctx.beginPath(); ctx.arc(p.x, p.y - 6, 46 * pulse, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#141418'; ctx.lineWidth = 5;
          ctx.setLineDash([7, 5]);
          ctx.beginPath(); ctx.arc(p.x, p.y - 6, 46 * pulse, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = p.def.accent; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(p.x, p.y - 6, 46 * pulse, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);
          if (revPct > 0.01) {
            ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.arc(p.x, p.y - 6, 46 * pulse, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * revPct); ctx.stroke();
          }
          if (im && im.complete && im.naturalWidth > 0) {
            ctx.globalAlpha = 0.45;
            ctx.drawImage(im, p.x - pSz / 2, p.y - pSz * 0.85, pSz, pSz);
          }
          ctx.globalAlpha = 1;
          ctx.font = '900 10px "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'center';
          ctx.lineWidth = 3; ctx.strokeStyle = '#141418';
          const lbl = revPct > 0.01 ? `🐾 REVIVING ${Math.round(revPct * 100)}%` : '🐾 REVIVE CIRCLE';
          ctx.strokeText(lbl, p.x, p.y - 54);
          ctx.fillStyle = '#FEF08A';
          ctx.fillText(lbl, p.x, p.y - 54);
          ctx.restore();
        } else {
          const hover = (p.def.id === 'droplet' || p.def.id === 'truthgem' || p.def.id === 'ember')
            ? (6 + Math.sin(p.hopPhase) * 4.5)
            : Math.abs(Math.sin(p.hopPhase)) * 5.5;
          const pop = 1 + p.attackPop * 0.22;
          ctx.save();
          ctx.fillStyle = 'rgba(20,24,20,0.28)';
          ctx.beginPath(); ctx.ellipse(p.x, p.y + 2, 14, 5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = p.def.accent;
          ctx.lineWidth = 2;
          ctx.globalAlpha = 0.72;
          ctx.beginPath(); ctx.ellipse(p.x, p.y + 2, 16, 6, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
          if (im && im.complete && im.naturalWidth > 0) {
            ctx.save();
            ctx.translate(p.x, p.y - hover);
            ctx.scale(p.facing * pop, pop);
            const drawIm = (p.hitFlash > 0 && getHitFlashCanvas(p.def.sprite)) || im;
            ctx.drawImage(drawIm, -pSz / 2, -pSz * 0.92, pSz, pSz);
            ctx.restore();
          }
          // Mini Pet HP Bar (+ Lv badge)
          const hbw = 30, hbx = p.x - hbw / 2, hby = p.y - pSz - hover - 4;
          ctx.save();
          ctx.fillStyle = '#141418'; ctx.fillRect(hbx - 1, hby - 1, hbw + 2, 6);
          ctx.fillStyle = '#374151'; ctx.fillRect(hbx, hby, hbw, 4);
          const hpFrac = Math.max(0, p.hp / (p.maxHp || 1));
          ctx.fillStyle = hpFrac > 0.35 ? '#4ADE80' : '#FB7185';
          ctx.fillRect(hbx, hby, hbw * hpFrac, 4);
          if (p.lv > 1) {
            ctx.font = '900 8px "Baloo 2", "Fredoka", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = p.def.accent;
            ctx.fillText(`Lv.${p.lv}`, p.x, hby - 3);
          }
          ctx.restore();
        }
      } else if (item.kind === 'demon') {
        const d = item.obj;
        const sz = d.def.size * 1.00;
        // Per-archetype procedural 2.5D gait (hop, hover, lean, squash)
        let hop = 0, lean = 0, gaitSx = 1, gaitSy = 1;
        if (d.archetype === 'bat') {
          hop = 9 + Math.sin(d.walkPhase) * 5.5;
          lean = Math.cos(d.walkPhase * 0.5) * 0.08;
          gaitSx = 1 + Math.sin(d.walkPhase * 2) * 0.08;
          gaitSy = 1 / gaitSx;
        } else if (d.archetype === 'boar') {
          hop = Math.abs(Math.sin(d.walkPhase)) * 7.5;
          lean = Math.sin(d.walkPhase) * 0.09;
          gaitSy = 1 + (hop > 3 ? 0.06 : -0.05);
          gaitSx = 1 / gaitSy;
        } else if (d.archetype === 'golem' || d.isBoss) {
          hop = Math.abs(Math.sin(d.walkPhase)) * 4.5;
          lean = Math.sin(d.walkPhase) * 0.055;
          gaitSx = 1 + (hop < 1.2 ? 0.06 : -0.03);
          gaitSy = 1 / gaitSx;
        } else {
          hop = Math.abs(Math.sin(d.walkPhase)) * 6.0;
          lean = Math.sin(d.walkPhase) * 0.085;
        }
        const shadowScale = Math.max(0.65, 1 - hop * 0.018);

        // Red enemy ground ring + dynamic shadow
        ctx.save();
        ctx.strokeStyle = d.isBoss ? 'rgba(239,68,68,0.88)' : 'rgba(239,68,68,0.62)';
        ctx.lineWidth = d.isBoss ? 3 : 2;
        ctx.beginPath(); ctx.ellipse(d.x, d.y + 2, sz * 0.34, sz * 0.12, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = d.isBoss ? 'rgba(185,28,28,0.32)' : 'rgba(20,24,20,0.32)';
        ctx.beginPath(); ctx.ellipse(d.x, d.y + 2, sz * 0.32 * shadowScale, sz * 0.10 * shadowScale, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        if (d.def.proc) {
          ctx.save();
          ctx.translate(d.x, d.y - hop);
          ctx.rotate(lean * 0.75);
          ctx.scale(d.facing * d.sx * gaitSx, d.sy * gaitSy);
          const r = sz * 0.44;
          const flash = d.hitFlash > 0;
          const ink = '#141418';
          ctx.lineWidth = 2.6;
          ctx.strokeStyle = ink;
          ctx.lineJoin = 'round';
          if (d.def.proc === 'bramble') {
            // Spiky cute-grumpy forest fuzzball with sprout
            ctx.fillStyle = flash ? '#FFFDF5' : '#4D7C0F';
            ctx.beginPath();
            for (let k = 0; k < 10; k++) {
              const a = (k / 10) * Math.PI * 2;
              const rad = k % 2 === 0 ? r * 1.15 : r * 0.82;
              const px = Math.cos(a) * rad, py = -r * 0.92 + Math.sin(a) * rad;
              if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = flash ? '#FFFDF5' : '#84CC16';
            ctx.beginPath(); ctx.arc(0, -r * 0.92, r * 0.74, 0, Math.PI * 2); ctx.fill();
            // Cute grumpy brows + eyes
            ctx.fillStyle = ink;
            ctx.beginPath(); ctx.arc(-r * 0.28, -r * 0.92, 2.6, 0, Math.PI * 2); ctx.arc(r * 0.28, -r * 0.92, 2.6, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.moveTo(-r * 0.45, -r * 1.18); ctx.lineTo(-r * 0.10, -r * 1.05); ctx.moveTo(r * 0.45, -r * 1.18); ctx.lineTo(r * 0.10, -r * 1.05); ctx.stroke();
          } else if (d.def.proc === 'moth') {
            // Crescent moon-wing moth
            const flap = Math.sin(d.walkPhase * 1.4) * 0.24;
            ctx.fillStyle = flash ? '#FFFDF5' : '#38BDF8';
            ctx.beginPath(); ctx.ellipse(-r * 0.72, -r * 1.05, r * 0.65, r * 0.44, -0.35 + flap, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(r * 0.72, -r * 1.05, r * 0.65, r * 0.44, 0.35 - flap, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = flash ? '#FFFDF5' : '#1E293B';
            ctx.beginPath(); ctx.ellipse(0, -r * 0.96, r * 0.48, r * 0.66, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#FEF08A';
            ctx.beginPath(); ctx.arc(-r * 0.18, -r * 1.04, 2.6, 0, Math.PI * 2); ctx.arc(r * 0.18, -r * 1.04, 2.6, 0, Math.PI * 2); ctx.fill();
          } else if (d.def.proc === 'gremlin') {
            // Cheeky gold-lantern gremlin
            ctx.fillStyle = flash ? '#FFFDF5' : '#4338CA';
            ctx.beginPath(); ctx.arc(0, -r * 0.92, r * 0.78, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Pointy ears
            ctx.beginPath(); ctx.moveTo(-r * 0.55, -r * 1.35); ctx.lineTo(-r * 1.15, -r * 1.55); ctx.lineTo(-r * 0.72, -r * 0.95); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(r * 0.55, -r * 1.35); ctx.lineTo(r * 1.15, -r * 1.55); ctx.lineTo(r * 0.72, -r * 0.95); ctx.closePath(); ctx.fill(); ctx.stroke();
            // Glowing lantern orb in hand
            ctx.fillStyle = '#FBBF24';
            ctx.beginPath(); ctx.arc(r * 0.78, -r * 0.65, r * 0.36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#FEF08A';
            ctx.beginPath(); ctx.arc(-r * 0.24, -r * 0.96, 2.7, 0, Math.PI * 2); ctx.arc(r * 0.24, -r * 0.96, 2.7, 0, Math.PI * 2); ctx.fill();
          } else if (d.def.proc === 'cinder_boar') {
            // Blazing amber-crimson horned charger boar
            ctx.fillStyle = flash ? '#FFFDF5' : '#EA580C';
            ctx.beginPath(); ctx.ellipse(0, -r * 0.88, r * 1.08, r * 0.82, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Flame mane
            ctx.fillStyle = '#FACC15';
            ctx.beginPath(); ctx.moveTo(-r * 0.55, -r * 1.48); ctx.lineTo(0, -r * 1.98); ctx.lineTo(r * 0.55, -r * 1.48); ctx.closePath(); ctx.fill(); ctx.stroke();
            // Ivory tusks
            ctx.fillStyle = '#FFFBEB';
            ctx.beginPath(); ctx.moveTo(r * 0.55, -r * 0.62); ctx.lineTo(r * 1.05, -r * 0.98); ctx.lineTo(r * 0.76, -r * 0.42); ctx.closePath(); ctx.fill(); ctx.stroke();
            // Angry glowing eyes
            ctx.fillStyle = '#FEF08A';
            ctx.beginPath(); ctx.arc(-r * 0.16, -r * 0.94, 3.0, 0, Math.PI * 2); ctx.arc(r * 0.34, -r * 0.94, 3.0, 0, Math.PI * 2); ctx.fill();
          } else if (d.def.proc === 'sproutling' || d.def.proc === 'mini_sprout') {
            // Acorn Sproutling (splitter) & Mini-Sprout
            const isMini = d.def.proc === 'mini_sprout';
            ctx.fillStyle = flash ? '#FFFDF5' : (isMini ? '#FDE047' : '#D97706');
            ctx.beginPath(); ctx.arc(0, -r * 0.82, r * 0.82, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Acorn cap
            ctx.fillStyle = flash ? '#FFFDF5' : '#78350F';
            ctx.beginPath(); ctx.ellipse(0, -r * 1.38, r * 0.88, r * 0.42, 0, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
            // Leaf sprout on top
            ctx.fillStyle = '#84CC16';
            ctx.beginPath(); ctx.ellipse(r * 0.25, -r * 1.82, r * 0.36, r * 0.18, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = ink;
            ctx.beginPath(); ctx.arc(-r * 0.26, -r * 0.82, 2.4, 0, Math.PI * 2); ctx.arc(r * 0.26, -r * 0.82, 2.4, 0, Math.PI * 2); ctx.fill();
          } else if (d.def.proc === 'frost_wisp') {
            // Crystalline floating Frost Wisp
            ctx.fillStyle = flash ? '#FFFDF5' : '#38BDF8';
            ctx.beginPath();
            ctx.moveTo(0, -r * 1.95);
            ctx.lineTo(r * 0.84, -r * 0.98);
            ctx.lineTo(0, -r * 0.12);
            ctx.lineTo(-r * 0.84, -r * 0.98);
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#E0F2FE';
            ctx.beginPath(); ctx.arc(0, -r * 1.02, r * 0.42, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#0F172A';
            ctx.beginPath(); ctx.arc(-r * 0.20, -r * 1.02, 2.4, 0, Math.PI * 2); ctx.arc(r * 0.20, -r * 1.02, 2.4, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        } else {
          const dAnimKey = DEMON_ANIM_SHEETS[d.def.sprite];
          const dSheet = dAnimKey ? IMGS[dAnimKey] : null;
          if (dSheet && dSheet.complete && dSheet.naturalWidth >= 512) {
            const dfIdx = Math.floor(d.walkPhase / Math.PI) % 2;
            const dw = dSheet.naturalWidth / 2, dh = dSheet.naturalHeight;
            ctx.save();
            ctx.translate(d.x, d.y - hop * 0.55);
            ctx.rotate(lean * 0.45);
            ctx.scale(d.facing * d.sx * gaitSx, d.sy * gaitSy);
            const flashSheet = d.hitFlash > 0 ? (getHitFlashCanvas(dAnimKey, '#FFFDF5') || dSheet) : dSheet;
            ctx.drawImage(flashSheet, dfIdx * dw, 0, dw, dh, -sz * 0.54, -sz * 0.90, sz * 1.08, sz * 1.08);
            ctx.restore();
          } else {
            const sp = d.hitFlash > 0 ? (getHitFlashCanvas(d.def.sprite) || IMGS[d.def.sprite]) : IMGS[d.def.sprite];
            if (sp && (sp.complete || sp instanceof HTMLCanvasElement)) {
              ctx.save();
              ctx.translate(d.x, d.y - hop);
              ctx.rotate(lean);
              ctx.scale(d.facing * d.sx * gaitSx, d.sy * gaitSy);
              ctx.drawImage(sp, -sz / 2, -sz * 0.88, sz, sz);
              ctx.restore();
            }
          }
        }
        // Golden Purification Meter above demon
        const bw = d.isBoss ? 68 : 34;
        const bh = d.isBoss ? 7 : 5;
        const pct = Math.max(0, Math.min(1, 1 - d.hp / d.maxHp));
        const bx = d.x - bw / 2, by = d.y - hop - sz * 0.86 - 10;
        ctx.fillStyle = '#141418'; ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
        ctx.fillStyle = '#374151'; ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = '#FBBF24'; ctx.fillRect(bx, by, bw * pct, bh);
      } else {
        const g = item.obj;
        const sz = 96 * g.popScale;
        const isMoving = g.speed > 12;
        const hop = isMoving ? Math.abs(Math.sin(g.walkPhase)) * 6.5 : 0;
        const lean = isMoving ? Math.sin(g.walkPhase) * 0.085 : Math.sin(g.bobPhase) * 0.018;
        const breathSy = isMoving ? (1 + (hop > 3 ? 0.055 : -0.045)) : (1 + Math.sin(g.bobPhase) * 0.026);
        const breathSx = 1 / breathSy;

        // Attack state machine displacement (windup pullback -> melee lunge or ranged recoil)
        let offX = 0, offY = 0;
        if (g.animState === 'windup') {
          const p = g.animT / 0.06;
          offX = -g.atkDx * 5 * p;
          offY = -g.atkDy * 5 * p;
        } else if (g.animState === 'lunge') {
          const p = Math.sin((g.animT / 0.11) * Math.PI);
          const distPush = g.def.role === 'melee' ? 19 : -7;
          offX = g.atkDx * distPush * p;
          offY = g.atkDy * distPush * p;
        } else if (g.animState === 'recover') {
          const p = 1 - g.animT / 0.14;
          const distPush = g.def.role === 'melee' ? 6 : -3;
          offX = g.atkDx * distPush * p;
          offY = g.atkDy * distPush * p;
        }

        const shadowScale = Math.max(0.7, 1 - hop * 0.02);

        // Rotating Caster Magic Aura Ring (Wizard, Noctis, Hana, Momo)
        if (CASTER_IDS.has(g.def.id)) {
          ctx.save();
          ctx.translate(g.x, g.y + 2);
          ctx.scale(1, 0.36);
          ctx.rotate(g.auraPhase);
          ctx.globalAlpha = 0.42 + g.castFlash * 0.45;
          ctx.strokeStyle = g.def.accent;
          ctx.lineWidth = 4;
          ctx.setLineDash([12, 8]);
          ctx.beginPath(); ctx.arc(0, 0, 24 + g.castFlash * 4, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        }

        // Duo Ground Ring: Gold Ring + YOU tag for Player-Controlled Hero, Emerald Ring + AUTO tag for AI Partner!
        const isControlled = RUN.controlledSlot === g.slotIdx;
        ctx.save();
        ctx.strokeStyle = isControlled ? '#FACC15' : 'rgba(74, 222, 128, 0.9)';
        ctx.lineWidth = isControlled ? 3.5 : 2.4;
        ctx.beginPath(); ctx.ellipse(g.x, g.y + 2, isControlled ? 22 : 19, isControlled ? 8 : 7, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(15,22,18,0.34)';
        ctx.beginPath(); ctx.ellipse(g.x + offX * 0.35, g.y + 2 + offY * 0.25, 18 * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2); ctx.fill();
        // Crisp tiny role tag below ring
        ctx.font = '900 10px "Baloo 2", "Fredoka", sans-serif';
        ctx.textAlign = 'center';
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#141418';
        const tagTxt = isControlled ? '★ YOU' : 'AUTO';
        ctx.strokeText(tagTxt, g.x, g.y + 18);
        ctx.fillStyle = isControlled ? '#FDE047' : '#86EFAC';
        ctx.fillText(tagTxt, g.x, g.y + 18);
        ctx.restore();

        if (g.animState !== 'idle') {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 0.34;
          ctx.fillStyle = g.def.accent || '#38BDF8';
          ctx.beginPath(); ctx.ellipse(g.x, g.y - 26, 30, 34, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
        const useWalkSheet = isMoving && g.animState === 'idle';
        const sheetKey = useWalkSheet ? ANIM_WALK_SHEETS[g.def.id] : ANIM_CAST_SHEETS[g.def.id];
        const animSheet = sheetKey ? IMGS[sheetKey] : null;
        if (animSheet && animSheet.complete && animSheet.naturalWidth >= 512) {
          // Zero-Drift 8-Frame SpriteAnimator (4F Walk + 4F Planted Cast, Head-Axis X=128 + Boot-Sole Y=225/256)
          let fIdx = 0;
          if (useWalkSheet) {
            fIdx = Math.floor(g.walkPhase / (Math.PI * 0.5)) % 4;
          } else if (g.animState === 'windup') {
            fIdx = 1;
          } else if (g.animState === 'lunge') {
            fIdx = 2;
          } else if (g.animState === 'recover') {
            fIdx = 3;
          }
          const fw = animSheet.naturalWidth / 2;
          const fh = animSheet.naturalHeight / 2;
          const sxCell = (fIdx % 2) * fw;
          const syCell = Math.floor(fIdx / 2) * fh;
          const animSz = sz * 0.82;
          ctx.save();
          ctx.translate(g.x + offX * 0.45, g.y + offY * 0.45);
          ctx.scale(g.facing * g.sx * breathSx, g.sy * breathSy);
          if (g.meditateTimer > 0) ctx.globalAlpha = 0.52;
          ctx.drawImage(animSheet, sxCell, syCell, fw, fh, -animSz / 2, -animSz * (225 / 256), animSz, animSz);
          ctx.restore();
          // World HP Bar (green) & MP Bar (cyan) above Guardian
          const hbw = 36, hbx = g.x - hbw / 2, hby = g.y - 68;
          ctx.fillStyle = '#141418'; ctx.fillRect(hbx - 1, hby - 1, hbw + 2, 11);
          ctx.fillStyle = '#374151'; ctx.fillRect(hbx, hby, hbw, 5);
          ctx.fillStyle = '#4ADE80'; ctx.fillRect(hbx, hby, hbw * Math.max(0, g.hp / g.maxHp), 5);
          ctx.fillStyle = '#1E293B'; ctx.fillRect(hbx, hby + 5, hbw, 4);
          ctx.fillStyle = '#38BDF8'; ctx.fillRect(hbx, hby + 5, hbw * Math.max(0, g.mp / g.maxMp), 4);
          if (g.meditateTimer > 0) {
            ctx.save();
            ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 3;
            ctx.fillStyle = 'rgba(253,224,71,0.18)';
            ctx.beginPath(); ctx.arc(g.x, g.y - 28, 25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.font = '900 11px "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'center';
            ctx.fillStyle = '#FEF08A'; ctx.fillText(`🧘 ${Math.ceil(g.meditateTimer)}s`, g.x, g.y - 26);
            ctx.restore();
          }
        } else {
          const sp = IMGS[g.def.sprite];
          if (sp && sp.complete) {
            ctx.save();
            ctx.translate(g.x + offX, g.y + offY - hop);
            ctx.rotate(lean);
            ctx.scale(g.facing * g.sx * breathSx, g.sy * breathSy);
            ctx.drawImage(sp, -sz / 2, -sz * 0.88, sz, sz);
            ctx.restore();
          }
        }
      }
    });

    // Comic-Ink White Dust Puffs & Golden Sparkles
    RUN.particles.forEach(pt => {
      const p = pt.t / pt.dur;
      ctx.save();
      ctx.globalAlpha = p < 0.5 ? 0.92 : (1 - (p - 0.5) / 0.5) * 0.92;
      if (pt.kind === 'dust') {
        const rad = pt.r * (0.65 + p * 0.85);
        ctx.fillStyle = pt.color;
        ctx.strokeStyle = '#141418';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        ctx.fillStyle = pt.color;
        ctx.translate(pt.x, pt.y);
        ctx.rotate(Math.PI / 4 + p * 2);
        const s = pt.r * (1 - p * 0.4);
        ctx.fillRect(-s, -s, s * 2, s * 2);
      }
      ctx.restore();
    });

    // Comic-Ink Crescent Melee Slash Smears (like Monster Must Die sword/banner sweeps)
    RUN.slashes.forEach(sl => {
      const p = Math.min(1, sl.t / sl.dur);
      const ease = 1 - Math.pow(1 - p, 2.5);
      const sr = sl.r * (0.84 + ease * 0.28);
      const startA = -1.25 + ease * 0.52;
      const endA = 1.18;
      ctx.save();
      ctx.translate(sl.x, sl.y);
      ctx.rotate(sl.ang);
      ctx.scale(1, sl.flip);
      ctx.lineCap = 'round';
      // Additive luminous bloom envelope
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = (1 - p) * 0.42;
      ctx.strokeStyle = sl.color;
      ctx.lineWidth = (28 - p * 12);
      ctx.beginPath(); ctx.arc(0, 0, sr, startA, endA); ctx.stroke();
      // Outer comic ink stroke
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = (1 - p) * 0.94;
      ctx.strokeStyle = '#141418';
      ctx.lineWidth = (17 - p * 7.5);
      ctx.beginPath(); ctx.arc(0, 0, sr, startA, endA); ctx.stroke();
      // Accent energy arc
      ctx.strokeStyle = sl.color;
      ctx.lineWidth = (12.5 - p * 5.8);
      ctx.beginPath(); ctx.arc(0, 0, sr, startA + 0.07, endA - 0.04); ctx.stroke();
      // Bright white optical smear core
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = (6.8 - p * 3.4);
      ctx.beginPath(); ctx.arc(0, 0, sl.r * (0.87 + ease * 0.28), startA + 0.14, endA - 0.07); ctx.stroke();
      // Leading-edge 4-point spark glint
      if (p < 0.72) {
        const gx = Math.cos(endA - 0.05) * sr;
        const gy = Math.sin(endA - 0.05) * sr;
        const gs = (11 - p * 10);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = (1 - p / 0.72) * 0.95;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(gx, gy - gs); ctx.lineTo(gx + gs * 0.28, gy - gs * 0.28);
        ctx.lineTo(gx + gs, gy); ctx.lineTo(gx + gs * 0.28, gy + gs * 0.28);
        ctx.lineTo(gx, gy + gs); ctx.lineTo(gx - gs * 0.28, gy + gs * 0.28);
        ctx.lineTo(gx - gs, gy); ctx.lineTo(gx - gs * 0.28, gy - gs * 0.28);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    });

    // Projectiles (sharp comic-ink luminous arrow/bolt streaks)
    RUN.projs.forEach(p => {
      const ang = Math.atan2(p.vy, p.vx);
      const len = p.isCrit ? 28 : 22;
      const halfW = p.isCrit ? 6.5 : 5;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(ang);
      // Soft additive motion-wake halo
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = p.isCrit ? 0.42 : 0.24;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(-len * 0.28, 0, len * 0.72, halfW * 1.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      // Outer ink silhouette arrow/bolt
      ctx.fillStyle = '#141418';
      ctx.beginPath();
      ctx.moveTo(11, 0);
      ctx.lineTo(-len, -halfW - 1.5);
      ctx.lineTo(-len + 6, 0);
      ctx.lineTo(-len, halfW + 1.5);
      ctx.closePath();
      ctx.fill();
      // Colored energy body
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-len + 3, -halfW + 0.8);
      ctx.lineTo(-len + 8, 0);
      ctx.lineTo(-len + 3, halfW - 0.8);
      ctx.closePath();
      ctx.fill();
      // Crisp white comic core
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(5, 0);
      ctx.lineTo(-len + 9, -2);
      ctx.lineTo(-len + 9, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    // Sky-Drop Celestial Light Pillars
    RUN.pillars.forEach(pl => {
      const p = pl.t / pl.dur;
      const w = pl.w * (p < 0.25 ? (p / 0.25) : (1 - (p - 0.25) / 0.75));
      ctx.save();
      ctx.globalAlpha = (1 - p) * 0.92;
      const grad = ctx.createLinearGradient(pl.x, 0, pl.x, pl.y);
      grad.addColorStop(0, 'rgba(255,255,255,0.1)');
      grad.addColorStop(0.6, pl.color);
      grad.addColorStop(1, '#FFFFFF');
      ctx.fillStyle = grad;
      ctx.fillRect(pl.x - w / 2, 0, w, pl.y);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(pl.x - w * 0.22, 0, w * 0.44, pl.y);
      ctx.restore();
    });

    // 5b2. Unique Signature Special VFX (Meteors, Momo Ribbon, Noctis Bell Waves, Sora Lotus Wave)
    RUN.specialVfx.forEach(sv => {
      const p = Math.min(1, sv.t / sv.dur);
      const a = 1 - p;
      ctx.save();
      if (sv.kind === 'meteor') {
        const cx = sv.sx + (sv.tx - sv.sx) * Math.min(1, p * 1.2);
        const cy = sv.sy + (sv.ty - sv.sy) * Math.min(1, p * 1.2);
        ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 10 * (1 - p * 0.5); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx - 42, cy - 82); ctx.lineTo(cx, cy); ctx.stroke();
        ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 2); ctx.fill();
      } else if (sv.kind === 'momo_ribbon') {
        ctx.globalAlpha = Math.max(0, a * 1.2);
        ctx.strokeStyle = '#F472B6'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath();
        for (let s = 0; s <= 12; s++) {
          const t = s / 12;
          const rx = sv.sx + (sv.tx - sv.sx) * t;
          const ry = sv.sy + (sv.ty - sv.sy) * t + Math.sin(t * Math.PI * 4 + sv.t * 18) * 18;
          if (s === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
        }
        ctx.stroke();
        ctx.fillStyle = '#F472B6'; ctx.beginPath(); ctx.arc(sv.tx, sv.ty, 12 * a + 4, 0, Math.PI * 2); ctx.fill();
      } else if (sv.kind === 'bell_wave') {
        ctx.globalAlpha = a * 0.9;
        ctx.strokeStyle = '#A78BFA'; ctx.lineWidth = 6 * a + 2;
        ctx.beginPath(); ctx.arc(sv.x, sv.y, sv.r, sv.ang - 0.65, sv.ang + 0.65); ctx.stroke();
        ctx.strokeStyle = '#EDE9FE'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(sv.x, sv.y, Math.max(4, sv.r - 6), sv.ang - 0.55, sv.ang + 0.55); ctx.stroke();
      } else if (sv.kind === 'lotus_wave') {
        ctx.globalAlpha = a;
        ctx.translate(sv.x, sv.y);
        ctx.rotate(sv.ang);
        ctx.fillStyle = 'rgba(34,211,238,0.32)'; ctx.strokeStyle = '#67E8F9'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.ellipse(0, 0, 22, 62, 0, -Math.PI * 0.55, Math.PI * 0.55); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    });

    // Multi-Beam Ultimate Fans
    RUN.beams.forEach(bm => {
      const p = Math.min(1, bm.t / bm.dur);
      const decay = 1 - Math.pow(p, 1.8);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = decay * 0.38;
      ctx.strokeStyle = bm.glow;
      ctx.lineWidth = bm.width * 3.1 * (1 - p * 0.35);
      ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = decay;
      ctx.strokeStyle = bm.glow;
      ctx.lineWidth = bm.width * 2.0 * (1 - p * 0.4);
      ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
      ctx.strokeStyle = bm.color;
      ctx.lineWidth = bm.width * (1 - p * 0.35);
      ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = Math.max(1.8, bm.width * 0.45 * (1 - p * 0.3));
      ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
      // Endpoint luminous impact burst
      const sr = bm.width * (1.85 - p * 0.8);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = decay * 0.9;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(bm.x2, bm.y2 - sr * 1.4); ctx.lineTo(bm.x2 + sr * 0.35, bm.y2 - sr * 0.35);
      ctx.lineTo(bm.x2 + sr * 1.4, bm.y2); ctx.lineTo(bm.x2 + sr * 0.35, bm.y2 + sr * 0.35);
      ctx.lineTo(bm.x2, bm.y2 + sr * 1.4); ctx.lineTo(bm.x2 - sr * 0.35, bm.y2 + sr * 0.35);
      ctx.lineTo(bm.x2 - sr * 1.4, bm.y2); ctx.lineTo(bm.x2 - sr * 0.35, bm.y2 - sr * 0.35);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    });

    // 4-Frame Purification Bloom VFX Strip
    const fxIm = IMGS.fx_purify_bloom_sheet;
    RUN.blooms.forEach(b => {
      const frame = Math.min(3, Math.floor((b.t / b.dur) * 4));
      if (fxIm && fxIm.complete) {
        const fw = fxIm.naturalWidth / 4, fh = fxIm.naturalHeight;
        ctx.drawImage(fxIm, frame * fw, 0, fw, fh, b.x - b.size / 2, b.y - b.size / 2, b.size, b.size);
      }
    });

    // Smiling Kindness Spirits floating skyward (elastic pop-in + gentle flutter)
    RUN.spirits.forEach(s => {
      const p = s.t / s.dur;
      const sp = IMGS[s.sprite];
      if (sp && sp.complete) {
        const pop = p < 0.14 ? (0.45 + (p / 0.14) * 0.72) : p < 0.24 ? (1.17 - ((p - 0.14) / 0.10) * 0.17) : 1.0;
        ctx.save();
        ctx.globalAlpha = p < 0.72 ? 1 : (1 - (p - 0.72) / 0.28);
        ctx.translate(s.x, s.y);
        ctx.rotate(Math.sin(s.t * 8.5) * 0.11);
        ctx.scale(pop, pop);
        const sz = s.size * 1.4;
        ctx.drawImage(sp, -sz / 2, -sz * 0.88, sz, sz);
        ctx.restore();
      }
    });

    // Magnetizing Blue XP Diamonds
    RUN.xpGems.forEach(gem => {
      ctx.save();
      ctx.translate(gem.x, gem.y);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#141418';
      ctx.fillRect(-6.5, -6.5, 13, 13);
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(-4.5, -4.5, 9, 9);
      ctx.fillStyle = '#E0F2FE';
      ctx.fillRect(-2.5, -2.5, 4, 4);
      ctx.restore();
    });

    // Elastic Pop-In Floating Comic Numbers
    RUN.floats.forEach(f => {
      const p = f.t / f.dur;
      const pop = p < 0.18 ? (1.38 - (p / 0.18) * 0.38) : 1.0;
      const alpha = p < 0.55 ? 1 : (1 - (p - 0.55) / 0.45);
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.translate(f.x, f.y);
      ctx.scale(pop, pop);
      ctx.font = `900 ${f.big ? 19 : 14}px "Baloo 2", "Fredoka", sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 4; ctx.strokeStyle = '#141418';
      ctx.strokeText(f.text, 0, 0);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, 0, 0);
      ctx.restore();
    });
    // === v4.0 LAYERED ANIME CINEMA SKILL VFX (ADDITIVE BLOOM GLOW!) ===
    if (RUN && RUN.cinemaFx.length > 0) {
      RUN.cinemaFx.forEach(fx => {
        if (fx.t < 0) return;
        const p = Math.min(1, fx.t / fx.dur);
        const alpha = p < 0.15 ? (p / 0.15) : (1 - (p - 0.15) / 0.85);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.max(0, alpha);
        if (fx.kind === 'turret_beam') {
          ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 7 * (1 - p); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(fx.x, fx.y); ctx.lineTo(fx.tx, fx.ty); ctx.stroke();
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.5 * (1 - p);
          ctx.beginPath(); ctx.moveTo(fx.x, fx.y); ctx.lineTo(fx.tx, fx.ty); ctx.stroke();
        } else if (fx.kind === 'solar_blast') {
          const rad = 28 + p * 162;
          const sg = getGlowSprite('#FDE047');
          ctx.drawImage(sg, fx.x - rad, fx.y - rad, rad * 2, rad * 2);
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5 * (1 - p);
          ctx.beginPath(); ctx.arc(fx.x, fx.y, rad * 0.78, 0, Math.PI * 2); ctx.stroke();
        } else if (fx.kind === 'meteor') {
          const sx = fx.x + 140 * (1 - p), sy = fx.y - 260 * (1 - p);
          const mg = getGlowSprite('#F59E0B');
          ctx.drawImage(mg, sx - 36, sy - 36, 72, 72);
          ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 14 * (1 - p * 0.4); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 55, sy - 95); ctx.stroke();
          ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(sx, sy, 14, 0, Math.PI * 2); ctx.fill();
          if (p > 0.72) {
            ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(fx.x, fx.y, (p - 0.72) * 240, 0, Math.PI * 2); ctx.stroke();
          }
        } else if (fx.kind === 'arrow_rain') {
          const ay = fx.y - 220 * (1 - p);
          ctx.strokeStyle = '#34D399'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(fx.x, ay - 26); ctx.lineTo(fx.x, ay + 6); ctx.stroke();
          ctx.fillStyle = '#ECFDF5'; ctx.beginPath(); ctx.arc(fx.x, ay + 6, 4.5, 0, Math.PI * 2); ctx.fill();
        } else if (fx.kind.startsWith('s2_')) {
          // v5.0 Hero-Unique S2 Layered Constructs + Pre-Baked Additive Glow!
          const heroId = fx.kind.slice(3);
          const rad = 52 + p * 82;
          const gl = getGlowSprite(fx.color);
          ctx.drawImage(gl, fx.x - rad * 1.1, fx.y - rad * 1.1, rad * 2.2, rad * 2.2);
          ctx.translate(fx.x, fx.y);
          if (heroId === 'hana' || heroId === 'sora') {
            // Swirling Petal / Lotus Tidal Spiral
            ctx.rotate(fx.t * 5.2);
            for (let k = 0; k < 8; k++) {
              const a = (Math.PI * 2 * k) / 8;
              ctx.save();
              ctx.rotate(a);
              ctx.fillStyle = k % 2 === 0 ? fx.color : '#FFFFFF';
              ctx.beginPath(); ctx.ellipse(rad * 0.65, 0, 18 * (1 - p * 0.35), 7, 0.4, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            }
          } else if (heroId === 'momo') {
            // Flowing Calligraphic Ribbons
            for (let k = 0; k < 3; k++) {
              ctx.strokeStyle = k === 0 ? '#FFFFFF' : fx.color; ctx.lineWidth = 6 - k * 1.5;
              ctx.beginPath();
              for (let a = 0; a < Math.PI * 2.4; a += 0.25) {
                const rr = (rad * 0.35) + a * 18 + Math.sin(a * 3 + fx.t * 8 + k) * 10;
                const px = Math.cos(a + fx.t * 4 + k * 2) * rr;
                const py = Math.sin(a + fx.t * 4 + k * 2) * rr * 0.72;
                if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
              }
              ctx.stroke();
            }
          } else if (heroId === 'noctis') {
            // Concentric Crescent Bell Soundwaves
            for (let k = 0; k < 3; k++) {
              const rRing = (rad * (0.45 + k * 0.28)) * (0.7 + p * 0.5);
              ctx.strokeStyle = k === 1 ? '#FFFFFF' : fx.color; ctx.lineWidth = 5 - k;
              ctx.beginPath(); ctx.arc(0, 0, rRing, fx.t * 3 + k, fx.t * 3 + k + Math.PI * 1.35); ctx.stroke();
            }
          } else {
            // Sun-Rune Mandala / Cyber Hex Matrix (kai, aurelius, wizard, kibo)
            ctx.rotate(fx.t * 3.8);
            const sides = heroId === 'aurelius' ? 8 : 6;
            ctx.strokeStyle = fx.color; ctx.lineWidth = 4;
            ctx.beginPath();
            for (let k = 0; k < sides; k++) {
              const a = (Math.PI * 2 * k) / sides;
              if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
              else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
            }
            ctx.closePath(); ctx.stroke();
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, 0, rad * 0.62, 0, Math.PI * 2); ctx.stroke();
          }
        } else if (fx.kind.startsWith('s3_')) {
          // v5.0 Full-Screen Anime Finisher: Additive Core Pillar + Dual Rotating Rings + Starburst!
          const gl = getGlowSprite(fx.color);
          const gSz = 260 + p * 180;
          ctx.drawImage(gl, fx.x - gSz / 2, fx.y - gSz / 2, gSz, gSz);
          const bw = 64 * (1 - p * 0.55);
          ctx.fillStyle = fx.color; ctx.globalAlpha = Math.max(0, alpha * 0.45);
          ctx.fillRect(fx.x - bw, 0, bw * 2, LOG_H);
          ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = Math.max(0, alpha * 0.78);
          ctx.fillRect(fx.x - bw * 0.28, 0, bw * 0.56, LOG_H);
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.translate(fx.x, fx.y);
          ctx.rotate(fx.t * 2.5);
          for (let r = 0; r < 12; r++) {
            const a = (Math.PI * 2 * r) / 12;
            ctx.strokeStyle = r % 2 === 0 ? '#FFFFFF' : fx.color;
            ctx.lineWidth = r % 2 === 0 ? 4 : 8;
            ctx.beginPath(); ctx.moveTo(Math.cos(a) * 20, Math.sin(a) * 20); ctx.lineTo(Math.cos(a) * (105 + p * 220), Math.sin(a) * (105 + p * 220)); ctx.stroke();
          }
        }
        ctx.restore();
      });
    }

    // === v6.2 MARVEL-GRADE 6-LAYER COMIC FX RENDERER ===
    if (!HT_DARK_PAT) HT_DARK_PAT = ctx.createPattern(HT_DARK_C, 'repeat');
    if (!HT_WHITE_PAT) HT_WHITE_PAT = ctx.createPattern(HT_WHITE_C, 'repeat');

    // Ground Ink Fracture Cracks
    if (RUN.cracks && RUN.cracks.length > 0) {
      RUN.cracks.forEach(cr => {
        const alpha = Math.max(0, 1 - cr.t / cr.dur);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        cr.segs.forEach(pts => {
          ctx.beginPath();
          pts.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
          ctx.strokeStyle = '#0D0E12'; ctx.lineWidth = 5.2; ctx.stroke();
          ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 1.8; ctx.stroke();
        });
        ctx.restore();
      });
    }

    // Active Marvel Comic Skill Archetypes
      // v7.0 Render Solo Elemental Auto-Proc Skills
      if (RUN.elemFx && RUN.elemFx.length > 0) {
        RUN.elemFx.forEach(ef => {
          if (!ef || !Number.isFinite(ef.t) || !Number.isFinite(ef.dur) || ef.dur <= 0) return;
          if (ef.kind !== 'sparks' && ef.kind !== 'starfall' && (!Number.isFinite(ef.x) || !Number.isFinite(ef.y))) return;
          if (ef.kind === 'starfall' && (!Number.isFinite(ef.tx) || !Number.isFinite(ef.ty) || !Number.isFinite(ef.delay))) return;
          if ((ef.kind === 'vines' || ef.kind === 'rune') && (!Number.isFinite(ef.r) || ef.r <= 2)) return;
          if (ef.kind === 'firewall' && (!Number.isFinite(ef.w) || ef.w <= 4)) return;
          if (ef.kind === 'frostnova' && (!Number.isFinite(ef.maxR) || ef.maxR <= 4)) return;
          const p = Math.max(0, Math.min(1, ef.t / Math.max(0.001, ef.dur)));
          const fadeOut = p > 0.78 ? Math.max(0, (1 - p) / 0.22) : 1;
          ctx.save();
          if (ef.kind === 'sparks' && ef.pts && ef.pts.length >= 2) {
            // 1) ⚡ After-Effects Arc Lightning + Additive Bloom + Secondary Fork + Node Starbursts
            const a = 1 - Math.pow(p, 1.5);
            ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            const buildBoltPath = (pts, jitterAmp, seedOff) => {
              ctx.beginPath();
              ctx.moveTo(pts[0].x, pts[0].y);
              for (let k = 1; k < pts.length; k++) {
                const pa = pts[k - 1], pb = pts[k];
                const dx = pb.x - pa.x, dy = pb.y - pa.y;
                const dist = Math.hypot(dx, dy) || 1;
                const nx = -dy / dist, ny = dx / dist;
                const segs = 3;
                for (let s = 1; s < segs; s++) {
                  const t = s / segs;
                  const j = Math.sin(ef.t * 58 + k * 7.3 + s * 4.1 + seedOff) * jitterAmp;
                  ctx.lineTo(pa.x + dx * t + nx * j, pa.y + dy * t + ny * j);
                }
                ctx.lineTo(pb.x, pb.y);
              }
            };
            // Wide additive electric bloom
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = a * 0.48;
            ctx.strokeStyle = '#38BDF8';
            ctx.lineWidth = 14 * (1 - p * 0.45);
            buildBoltPath(ef.pts, 15, 0); ctx.stroke();
            // Secondary jittering branch arc
            ctx.globalAlpha = a * 0.42;
            ctx.strokeStyle = '#E0F2FE';
            ctx.lineWidth = 2.6;
            buildBoltPath(ef.pts, 24, 2.7); ctx.stroke();
            // Crisp comic ink + cyan + white-hot core
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = a;
            buildBoltPath(ef.pts, 13, 0);
            ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 7.5; ctx.stroke();
            ctx.strokeStyle = '#0EA5E9'; ctx.lineWidth = 4.2; ctx.stroke();
            ctx.strokeStyle = '#FEF9C3'; ctx.lineWidth = 2.1; ctx.stroke();
            // Impact 4-point starbursts on every hit node
            ctx.globalCompositeOperation = 'lighter';
            ef.pts.forEach((pt, idx) => {
              const sr = (idx === 0 ? 9 : 13) * (1 - p * 0.65);
              ctx.globalAlpha = a * 0.92;
              ctx.fillStyle = idx === 0 ? '#7DD3FC' : '#FFFFFF';
              ctx.beginPath();
              ctx.moveTo(pt.x, pt.y - sr); ctx.lineTo(pt.x + sr * 0.28, pt.y - sr * 0.28);
              ctx.lineTo(pt.x + sr, pt.y); ctx.lineTo(pt.x + sr * 0.28, pt.y + sr * 0.28);
              ctx.lineTo(pt.x, pt.y + sr); ctx.lineTo(pt.x - sr * 0.28, pt.y + sr * 0.28);
              ctx.lineTo(pt.x - sr, pt.y); ctx.lineTo(pt.x - sr * 0.28, pt.y - sr * 0.28);
              ctx.closePath(); ctx.fill();
            });
          } else if (ef.kind === 'vines') {
            // 2) 🌿 Nature Binding: Cached Luminous Glow + Blooming Leaf Tendrils + Rising Pollen (zero per-frame gradient!)
            const pf = getPerfPreset();
            const easeIn = Math.min(1, p * 4.5);
            const alpha = fadeOut * easeIn;
            const boost = ef.boostFlash > 0 ? 1 + ef.boostFlash * 0.35 : 1;
            ctx.translate(ef.x, ef.y);
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = alpha * (ef.boostFlash > 0 ? 0.56 : 0.38);
            const vSpr = getGlowSprite('#4ADE80');
            ctx.drawImage(vSpr, -ef.r * 1.18 * boost, -ef.r * 0.66 * boost, ef.r * 2.36 * boost, ef.r * 1.32 * boost);
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = alpha * 0.94;
            ctx.strokeStyle = '#052E16'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.ellipse(0, 0, ef.r * 0.94, ef.r * 0.5, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = ef.boostFlash > 0 ? '#FEF08A' : '#4ADE80'; ctx.lineWidth = 2.6;
            ctx.setLineDash([12, 7]); ctx.lineDashOffset = -ef.t * 36;
            ctx.beginPath(); ctx.ellipse(0, 0, ef.r * 0.94, ef.r * 0.5, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);
            const leaves = 6;
            for (let k = 0; k < leaves; k++) {
              const ang = (k / leaves) * Math.PI * 2 + ef.t * 0.45;
              const lx = Math.cos(ang) * ef.r * 0.9;
              const ly = Math.sin(ang) * ef.r * 0.46;
              const sprout = Math.min(1, p * 5 - k * 0.08);
              if (sprout <= 0) continue;
              const ls = (9 + (k % 2) * 3) * sprout;
              ctx.save();
              ctx.translate(lx, ly);
              ctx.rotate(ang + Math.sin(ef.t * 4 + k) * 0.16);
              ctx.fillStyle = k % 2 === 0 ? '#22C55E' : '#86EFAC';
              ctx.strokeStyle = '#052E16'; ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.quadraticCurveTo(ls * 0.7, -ls * 0.85, ls * 1.4, -ls * 0.1);
              ctx.quadraticCurveTo(ls * 0.7, ls * 0.65, 0, 0);
              ctx.fill(); ctx.stroke();
              ctx.restore();
            }
            ctx.globalCompositeOperation = 'lighter';
            const polCnt = pf.pollenCount || 4;
            for (let m = 0; m < polCnt; m++) {
              const mt = (ef.t * 0.9 + m * 0.19) % 1;
              const mx = Math.sin(m * 2.4 + ef.t * 2) * ef.r * 0.68;
              const my = -mt * 38 + Math.cos(m * 1.7) * 8;
              ctx.globalAlpha = alpha * (1 - mt) * 0.88;
              ctx.fillStyle = '#BBF7D0';
              ctx.beginPath(); ctx.arc(mx, my, 2.2 + (1 - mt) * 1.8, 0, Math.PI * 2); ctx.fill();
            }
          } else if (ef.kind === 'firewall') {
            // 3) 🔥 Comic Fire Wall: Cached Heat Bloom + Magma Fissure + Adaptive 3-Layer Cel Flames (zero per-frame gradient!)
            const pf = getPerfPreset();
            const grow = Math.min(1, p * 5.2);
            const alpha = fadeOut * Math.min(1, p * 6);
            const halfW = ef.w * 0.5 * (0.28 + 0.72 * grow);
            const x0 = ef.x - halfW;
            const wCur = halfW * 2;
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = alpha * (ef.boostFlash > 0 ? 0.65 : 0.46);
            const fSpr = getGlowSprite(ef.boostFlash > 0 ? '#FEF08A' : '#FB923C');
            ctx.drawImage(fSpr, ef.x - halfW * 1.15, ef.y - 48, Math.max(40, halfW * 2.3), 86);
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = alpha * 0.88;
            ctx.fillStyle = 'rgba(124, 24, 14, 0.88)';
            ctx.beginPath(); ctx.ellipse(ef.x, ef.y + 4, Math.max(16, halfW * 1.02), 11, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(234, 88, 12, 0.84)';
            ctx.beginPath(); ctx.ellipse(ef.x, ef.y + 3, Math.max(12, halfW * 0.82), 5.2, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#FDBA74'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.ellipse(ef.x, ef.y + 3, Math.max(10, halfW * 0.74), 3.6, 0, 0, Math.PI * 2); ctx.stroke();
            // 3-Layer Cel-Shaded Flame Wall (batch path per layer for crisp 60fps performance!)
            const tongues = pf.flameTongues || 7;
            const step = wCur / tongues;
            for (let layer = 0; layer < 3; layer++) {
              const hScale = layer === 0 ? 1.16 : layer === 1 ? 0.86 : 0.54;
              const wScale = layer === 0 ? 0.78 : layer === 1 ? 0.56 : 0.34;
              if (layer === 2) ctx.globalCompositeOperation = 'lighter';
              ctx.globalAlpha = alpha * (layer === 0 ? 0.94 : layer === 1 ? 0.96 : 0.92);
              ctx.fillStyle = layer === 0 ? '#DC2626' : layer === 1 ? '#FB923C' : '#FEF9C3';
              ctx.beginPath();
              for (let k = 0; k < tongues; k++) {
                const env = Math.sin(((k + 0.5) / tongues) * Math.PI);
                const fx = x0 + (k + 0.5) * step;
                const sway = Math.sin(ef.t * 14 + k * 1.9 + layer * 0.9) * 5.5;
                const fh = (21 + Math.sin(ef.t * 17 + k * 1.6) * 8 + env * 18) * hScale * grow;
                const bw = Math.max(6, step * wScale);
                ctx.moveTo(fx - bw, ef.y + 6);
                ctx.bezierCurveTo(fx - bw * 0.9, ef.y - fh * 0.42, fx + sway * 0.4 - bw * 0.25, ef.y - fh * 0.82, fx + sway, ef.y - fh);
                ctx.bezierCurveTo(fx + sway * 0.4 + bw * 0.35, ef.y - fh * 0.76, fx + bw * 0.9, ef.y - fh * 0.38, fx + bw, ef.y + 6);
                ctx.closePath();
              }
              ctx.fill();
              if (layer === 0) {
                ctx.strokeStyle = '#2D0A0A'; ctx.lineWidth = 1.6; ctx.stroke();
              }
            }
            ctx.globalCompositeOperation = 'lighter';
            const embCnt = pf.emberCount || 6;
            for (let e = 0; e < embCnt; e++) {
              const et = (ef.t * 1.35 + e * 0.17) % 1;
              const ex = ef.x + Math.sin(e * 3.1 + ef.t * 3.2) * (halfW * 0.92);
              const ey = ef.y - et * (46 + (e % 3) * 14);
              const er = (1 - et) * 2.8 + 0.8;
              ctx.globalAlpha = alpha * (1 - et) * 0.95;
              ctx.fillStyle = e % 2 === 0 ? '#FEF08A' : '#FB923C';
              ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();
            }
          } else if (ef.kind === 'rune') {
            // 4) 🔮 Arcane Rune Seal: Cached Glow + Rotating Sacred Star + Detonation Burst
            ctx.translate(ef.x, ef.y);
            const rSpr = getGlowSprite('#E879F9');
            if (!ef.blown) {
              const cp = Math.min(1, ef.t / 0.58);
              const rad = ef.r * (0.72 + 0.28 * Math.min(1, cp * 2.1));
              ctx.globalCompositeOperation = 'lighter';
              ctx.globalAlpha = 0.34 + cp * 0.34;
              ctx.drawImage(rSpr, -rad * 1.15, -rad * 1.15, rad * 2.3, rad * 2.3);
              ctx.globalCompositeOperation = 'source-over';
              ctx.globalAlpha = 0.95;
              ctx.save();
              ctx.rotate(ef.t * 2.8);
              ctx.strokeStyle = '#3B0764'; ctx.lineWidth = 5;
              ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
              ctx.strokeStyle = '#C084FC'; ctx.lineWidth = 2.6;
              ctx.setLineDash([14, 6]);
              ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
              ctx.setLineDash([]);
              ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 2.1;
              for (let tri = 0; tri < 2; tri++) {
                ctx.beginPath();
                for (let s = 0; s <= 3; s++) {
                  const a = tri * (Math.PI / 3) + (s * Math.PI * 2) / 3;
                  const px = Math.cos(a) * rad * 0.86, py = Math.sin(a) * rad * 0.86;
                  if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                }
                ctx.stroke();
              }
              ctx.restore();
              ctx.globalCompositeOperation = 'lighter';
              ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.arc(0, 0, rad * (0.25 + cp * 0.52), 0, Math.PI * 2); ctx.stroke();
            } else {
              const bp = Math.min(1, (ef.t - 0.58) / 0.34);
              const ease = 1 - Math.pow(1 - bp, 3);
              const ba = 1 - bp;
              const bRad = ef.r * (0.9 + ease * 0.65);
              ctx.globalCompositeOperation = 'lighter';
              ctx.globalAlpha = ba * 0.72;
              ctx.drawImage(rSpr, -bRad, -bRad, bRad * 2, bRad * 2);
              ctx.globalCompositeOperation = 'source-over';
              ctx.globalAlpha = ba;
              ctx.strokeStyle = '#3B0764'; ctx.lineWidth = 6 * (1 - bp * 0.5);
              ctx.beginPath(); ctx.arc(0, 0, ef.r * (0.68 + ease * 0.62), 0, Math.PI * 2); ctx.stroke();
              ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 3 * (1 - bp * 0.5);
              ctx.beginPath(); ctx.arc(0, 0, ef.r * (0.68 + ease * 0.62), 0, Math.PI * 2); ctx.stroke();
              const fs = ef.r * (0.72 - bp * 0.45);
              ctx.globalCompositeOperation = 'lighter';
              ctx.fillStyle = '#FFFFFF';
              ctx.beginPath();
              ctx.moveTo(0, -fs); ctx.lineTo(fs * 0.24, -fs * 0.24);
              ctx.lineTo(fs, 0); ctx.lineTo(fs * 0.24, fs * 0.24);
              ctx.lineTo(0, fs); ctx.lineTo(-fs * 0.24, fs * 0.24);
              ctx.lineTo(-fs, 0); ctx.lineTo(-fs * 0.24, -fs * 0.24);
              ctx.closePath(); ctx.fill();
            }
          } else if (ef.kind === 'frostnova') {
            // 5) ❄️ Frost Nova: Cached Ring Ice Mist + Double Wavefront + Crystal Spikes
            const pf = getPerfPreset();
            const ease = 1 - Math.pow(1 - p, 3);
            const rad = Math.max(10, ef.maxR * ease);
            const a = 1 - p;
            ctx.translate(ef.x, ef.y);
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = a * 0.48;
            const iSpr = getRingGlowSprite('rgba(56, 189, 248, 0.72)');
            ctx.drawImage(iSpr, -rad * 1.12, -rad * 1.12, rad * 2.24, rad * 2.24);
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = a;
            ctx.strokeStyle = '#0C4A6E'; ctx.lineWidth = Math.max(2, 7.5 * (1 - p * 0.5));
            ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = Math.max(1.5, 4.2 * (1 - p * 0.5));
            ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.arc(0, 0, rad * 0.84, 0, Math.PI * 2); ctx.stroke();
            const spikes = pf.frostSpikes || 8;
            for (let k = 0; k < spikes; k++) {
              const ang = (k / spikes) * Math.PI * 2 + 0.25;
              const sl = (14 + (k % 2) * 8) * (1 - p * 0.35);
              ctx.save();
              ctx.rotate(ang);
              ctx.fillStyle = k % 2 === 0 ? '#E0F2FE' : '#38BDF8';
              ctx.strokeStyle = '#0C4A6E'; ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(rad - 6, -4.5);
              ctx.lineTo(rad + sl, 0);
              ctx.lineTo(rad - 6, 4.5);
              ctx.closePath(); ctx.fill(); ctx.stroke();
              ctx.restore();
            }
          } else if (ef.kind === 'starfall') {
            // 6) 🌠 Starfall Rain: Pulsing Target Reticle + Dual-Layer Golden Comet + Impact Starburst (zero gradient alloc!)
            const localT = ef.t - ef.delay;
            if (localT >= 0 && localT < 0.34) {
              const fp = localT / 0.34;
              const ease = fp * fp;
              const sx = ef.tx - 115 * (1 - ease);
              const sy = ef.ty - 250 * (1 - ease);
              ctx.globalAlpha = 0.85 * Math.min(1, fp * 2.2);
              ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 2.2;
              ctx.beginPath(); ctx.ellipse(ef.tx, ef.ty, 26 * (1.2 - fp * 0.3), 13 * (1.2 - fp * 0.3), 0, 0, Math.PI * 2); ctx.stroke();
              ctx.globalCompositeOperation = 'lighter';
              ctx.lineCap = 'round';
              ctx.strokeStyle = 'rgba(251, 191, 36, 0.56)'; ctx.lineWidth = 12;
              ctx.beginPath(); ctx.moveTo(sx - 44, sy - 92); ctx.lineTo(sx, sy); ctx.stroke();
              ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4.5;
              ctx.beginPath(); ctx.moveTo(sx - 20, sy - 42); ctx.lineTo(sx, sy); ctx.stroke();
              ctx.globalCompositeOperation = 'source-over';
              ctx.globalAlpha = 1;
              ctx.fillStyle = '#FEF08A'; ctx.strokeStyle = '#422006'; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.arc(sx, sy, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
              ctx.fillStyle = '#FFFFFF';
              ctx.beginPath();
              ctx.moveTo(sx, sy - 14); ctx.lineTo(sx + 3.5, sy - 3.5);
              ctx.lineTo(sx + 14, sy); ctx.lineTo(sx + 3.5, sy + 3.5);
              ctx.lineTo(sx, sy + 14); ctx.lineTo(sx - 3.5, sy + 3.5);
              ctx.lineTo(sx - 14, sy); ctx.lineTo(sx - 3.5, sy - 3.5);
              ctx.closePath(); ctx.fill();
            } else if (localT >= 0.34 && localT < 0.56) {
              const bp = (localT - 0.34) / 0.22;
              const ba = 1 - bp;
              ctx.globalCompositeOperation = 'lighter';
              ctx.globalAlpha = ba;
              ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 4 * ba + 1;
              ctx.beginPath(); ctx.ellipse(ef.tx, ef.ty, 14 + bp * 32, 7 + bp * 16, 0, 0, Math.PI * 2); ctx.stroke();
              const sr = 22 * (1 - bp * 0.55);
              ctx.fillStyle = '#FFFFFF';
              ctx.beginPath();
              ctx.moveTo(ef.tx, ef.ty - sr); ctx.lineTo(ef.tx + sr * 0.26, ef.ty - sr * 0.26);
              ctx.lineTo(ef.tx + sr, ef.ty); ctx.lineTo(ef.tx + sr * 0.26, ef.ty + sr * 0.26);
              ctx.lineTo(ef.tx, ef.ty + sr); ctx.lineTo(ef.tx - sr * 0.26, ef.ty + sr * 0.26);
              ctx.lineTo(ef.tx - sr, ef.ty); ctx.lineTo(ef.tx - sr * 0.26, ef.ty - sr * 0.26);
              ctx.closePath(); ctx.fill();
            }
          }
          ctx.restore();
        });
      }
    if (RUN.marvelSkills && RUN.marvelSkills.length > 0) {
      RUN.marvelSkills.forEach(fx => {
        if (fx.kind === 'boomerang' && fx.px !== undefined) {
          ctx.save();
          if (fx.trail.length > 2) {
            ctx.beginPath();
            fx.trail.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x - 4, pt.y) : ctx.lineTo(pt.x - 4, pt.y));
            ctx.strokeStyle = 'rgba(255,42,122,0.72)'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.stroke();
            ctx.beginPath();
            fx.trail.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
            ctx.strokeStyle = '#0D0E12'; ctx.lineWidth = 14; ctx.stroke();
            ctx.strokeStyle = '#00E5FF'; ctx.lineWidth = 8; ctx.stroke();
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.8; ctx.stroke();
          }
          ctx.translate(fx.px, fx.py); ctx.rotate(fx.t * 20);
          ctx.fillStyle = '#FFFDF5'; ctx.strokeStyle = '#0D0E12'; ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.roundRect(-14, -20, 28, 40, 4); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FF2A7A'; ctx.fillRect(-10, -16, 20, 4.5);
          ctx.fillStyle = '#00E5FF'; ctx.fillRect(-3.5, -9, 7, 24);
          ctx.restore();
        } else if (fx.kind === 'pinball') {
          ctx.save();
          fx.bolts.forEach(bl => {
            const a = Math.max(0, 1 - bl.t / 0.55);
            if (a <= 0) return;
            ctx.globalAlpha = a;
            const dx = bl.x2 - bl.x1, dy = bl.y2 - bl.y1, len = Math.hypot(dx, dy) || 1;
            const nx = -dy / len, ny = dx / len;
            const drawB = (ox, w, col) => {
              ctx.beginPath(); ctx.moveTo(bl.x1 + ox, bl.y1);
              for (let s = 1; s < 6; s++) {
                const u = s / 6, j = Math.sin(bl.seed + s * 4.3) * 14;
                ctx.lineTo(bl.x1 + ox + dx * u + nx * j, bl.y1 + dy * u + ny * j);
              }
              ctx.lineTo(bl.x2 + ox, bl.y2);
              ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
            };
            drawB(-3, 8, '#00E5FF'); drawB(0, 9.5, '#0D0E12'); drawB(0, 4.8, '#C084FC'); drawB(0, 1.8, '#FFFFFF');
          });
          if (fx.bx !== undefined && fx.seg < fx.pts.length - 1) {
            const rad = 12 + fx.seg * 2.4;
            ctx.globalAlpha = 1;
            ctx.translate(fx.bx, fx.by); ctx.rotate(RUN.time * 14);
            ctx.fillStyle = '#C084FC'; ctx.strokeStyle = '#0D0E12'; ctx.lineWidth = 3.2;
            ctx.beginPath();
            for (let k = 0; k < 6; k++) {
              const a = (Math.PI * 2 * k) / 6;
              if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
            }
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(-2.5, -2.5, rad * 0.35, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        } else if (fx.kind === 'slash') {
          const p = Math.min(1, fx.t / fx.dur);
          const snap = fx.t >= 0.42 ? Math.max(0, 1 - (fx.t - 0.42) / 0.34) : 1;
          ctx.save();
          ctx.translate(fx.x, fx.y); ctx.rotate(fx.ang);
          ctx.globalAlpha = Math.max(0, 1 - p * 0.8);
          ctx.strokeStyle = '#FF2A7A'; ctx.lineWidth = 28 * snap; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.arc(-4, 42, 130, -Math.PI * 0.83, -Math.PI * 0.17); ctx.stroke();
          ctx.strokeStyle = '#0D0E12'; ctx.lineWidth = 30 * snap;
          ctx.beginPath(); ctx.arc(0, 42, 130, -Math.PI * 0.83, -Math.PI * 0.17); ctx.stroke();
          ctx.strokeStyle = '#00E5FF'; ctx.lineWidth = 16 * snap;
          ctx.beginPath(); ctx.arc(0, 42, 130, -Math.PI * 0.81, -Math.PI * 0.19); ctx.stroke();
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5.5 * snap;
          ctx.beginPath(); ctx.arc(0, 42, 130, -Math.PI * 0.78, -Math.PI * 0.22); ctx.stroke();
          ctx.globalAlpha = snap;
          ctx.beginPath();
          ctx.moveTo(-155, -18); ctx.lineTo(-38, -26 * snap - 12); ctx.lineTo(38, -22 * snap - 12);
          ctx.lineTo(155, -18); ctx.lineTo(38, -10 + 13 * snap); ctx.lineTo(-38, -10 + 13 * snap);
          ctx.closePath();
          ctx.fillStyle = '#0D0E12'; ctx.fill();
          ctx.save(); ctx.clip(); ctx.fillStyle = HT_WHITE_PAT; ctx.fillRect(-165, -52, 330, 76); ctx.restore();
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3.2; ctx.stroke();
          ctx.restore();
        } else if (fx.kind === 'vortex') {
          const p = Math.min(1, fx.t / fx.dur);
          const rad = fx.t < 1.02 ? 118 * (1 - p * 0.22) : Math.max(0, 145 * (1 - (fx.t - 1.02) / 0.50));
          if (rad > 2) {
            ctx.save();
            ctx.translate(fx.x, fx.y);
            const well = ctx.createRadialGradient(0, 0, 8, 0, 0, rad);
            well.addColorStop(0, 'rgba(13,14,18,0.82)');
            well.addColorStop(0.55, 'rgba(255,42,122,0.32)');
            well.addColorStop(1, 'rgba(192,132,252,0)');
            ctx.fillStyle = well; ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.fill();
            ctx.save(); ctx.beginPath(); ctx.arc(0, 0, rad * 0.85, 0, Math.PI * 2); ctx.clip();
            ctx.fillStyle = HT_WHITE_PAT; ctx.fillRect(-rad, -rad, rad * 2, rad * 2); ctx.restore();
            ctx.rotate(fx.t * 7.2);
            for (let arm = 0; arm < 4; arm++) {
              ctx.beginPath();
              for (let s = 0; s < 24; s++) {
                const u = s / 23, a = arm * (Math.PI / 2) + u * 4.5, r = u * rad;
                if (s === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
              }
              ctx.strokeStyle = '#0D0E12'; ctx.lineWidth = 6.5; ctx.lineCap = 'round'; ctx.stroke();
              ctx.strokeStyle = arm % 2 === 0 ? '#FF2A7A' : '#00E5FF'; ctx.lineWidth = 3; ctx.stroke();
            }
            ctx.fillStyle = '#FDE047'; ctx.strokeStyle = '#0D0E12'; ctx.lineWidth = 3.2;
            ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.restore();
          }
        } else if (fx.kind === 'lanterns') {
          const owner = fx.owner || RUN.squad[0];
          if (owner) {
            const releaseT = 1.30;
            const orbitR = fx.t < releaseT ? 84 : 84 + (fx.t - releaseT) * 320;
            const alpha = fx.t > 1.75 ? Math.max(0, 1 - (fx.t - 1.75) / 0.40) : 1;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = '#0D0E12'; ctx.lineWidth = 9;
            ctx.beginPath(); ctx.ellipse(owner.x, owner.y - 20, orbitR, orbitR * 0.78, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = '#FB923C'; ctx.lineWidth = 4.5;
            ctx.beginPath(); ctx.ellipse(owner.x, owner.y - 20, orbitR, orbitR * 0.78, 0, 0, Math.PI * 2); ctx.stroke();
            for (let k = 0; k < 4; k++) {
              const a = fx.t * 5.0 + (Math.PI * 2 * k) / 4;
              const lx = owner.x + Math.cos(a) * orbitR, ly = owner.y - 20 + Math.sin(a) * orbitR * 0.78;
              ctx.fillStyle = '#FB923C'; ctx.strokeStyle = '#0D0E12'; ctx.lineWidth = 3.2;
              ctx.beginPath(); ctx.ellipse(lx, ly, 13, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
              ctx.fillStyle = '#FFF7AE'; ctx.beginPath(); ctx.ellipse(lx, ly, 6.5, 9, 0, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#0D0E12'; ctx.fillRect(lx - 7, ly - 18, 14, 4); ctx.fillRect(lx - 6, ly + 14, 12, 4);
              ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 2.4;
              ctx.beginPath(); ctx.moveTo(lx, ly + 18); ctx.lineTo(lx + Math.sin(RUN.time * 12 + k) * 4, ly + 28); ctx.stroke();
            }
            ctx.restore();
          }
        } else if (fx.kind === 'stamp') {
          const dropP = Math.min(1, fx.t / 0.28);
          const yOff = dropP < 1 ? -280 * (1 - dropP * dropP * dropP) : 0;
          const fade = fx.t > 0.92 ? Math.max(0, 1 - (fx.t - 0.92) / 0.43) : 1;
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.strokeStyle = '#FF2A7A'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.ellipse(fx.x, fx.y + 8, 72 * (1.2 - dropP * 0.2), 26 * (1.2 - dropP * 0.2), 0, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = 'rgba(13,14,18,0.36)';
          ctx.beginPath(); ctx.ellipse(fx.x, fx.y + 8, 66 * dropP, 24 * dropP, 0, 0, Math.PI * 2); ctx.fill();
          ctx.translate(fx.x, fx.y + yOff);
          ctx.fillStyle = '#0D0E12'; ctx.beginPath(); ctx.roundRect(-54, -56, 114, 70, 14); ctx.fill();
          const sg = ctx.createLinearGradient(0, -68, 0, 12);
          sg.addColorStop(0, '#FFF7AE'); sg.addColorStop(0.55, '#FDE047'); sg.addColorStop(1, '#FB923C');
          ctx.fillStyle = sg; ctx.strokeStyle = '#0D0E12'; ctx.lineWidth = 4.5;
          ctx.beginPath(); ctx.roundRect(-56, -66, 112, 70, 14); ctx.fill(); ctx.stroke();
          ctx.save(); ctx.beginPath(); ctx.roundRect(-54, -22, 108, 24, 10); ctx.clip();
          ctx.fillStyle = HT_DARK_PAT; ctx.fillRect(-56, -24, 112, 28); ctx.restore();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-24, -100, 48, 38, 10); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0D0E12'; ctx.font = '900 italic 24px Impact, "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('PURIFY', 0, -22);
          ctx.restore();
        }
      });
    }

    // Layer 2: Jack Kirby Krackle Orbs & Ink Splatter Droplets
    if (RUN.krackle && RUN.krackle.length > 0) {
      RUN.krackle.forEach(k => {
        const p = k.t / k.dur;
        const rad = k.r * (p < 0.2 ? (p / 0.2) : (1 - (p - 0.2) / 0.8));
        if (rad <= 0.6) return;
        ctx.save();
        ctx.fillStyle = k.rim; ctx.beginPath(); ctx.arc(k.x, k.y, rad + 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0D0E12'; ctx.beginPath(); ctx.arc(k.x, k.y, rad, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });
    }
    if (RUN.droplets && RUN.droplets.length > 0) {
      RUN.droplets.forEach(dr => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - dr.t / dr.dur);
        ctx.translate(dr.x, dr.y); ctx.rotate(Math.atan2(dr.vy, dr.vx));
        ctx.fillStyle = dr.color;
        ctx.beginPath(); ctx.ellipse(0, 0, dr.len, dr.w, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });
    }

    // Layer 5: 2-Frame Spider-Verse Halftone Impact Freeze & Impact-Anchored Speedlines
    if (RUN.bwFreeze > 0 && !reduceMotion) {
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, LOG_W, LOG_H);
      ctx.fillStyle = HT_DARK_PAT; ctx.fillRect(0, 0, LOG_W, LOG_H);
      ctx.restore();
    }
    if (RUN.speedlineFX && !reduceMotion) {
      const sp = RUN.speedlineFX.t / RUN.speedlineFX.dur;
      ctx.save();
      ctx.globalAlpha = Math.max(0, (1 - sp) * 0.82);
      ctx.translate(RUN.speedlineFX.x, RUN.speedlineFX.y);
      for (let i = 0; i < 32; i++) {
        const a = (Math.PI * 2 * i) / 32 + (i % 2) * 0.04;
        const innerR = 115 + (i % 4) * 28 + sp * 45;
        const outerR = 680;
        const w = i % 3 === 0 ? 0.032 : 0.016;
        ctx.fillStyle = i % 4 === 0 ? '#FFFFFF' : '#0D0E12';
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
        ctx.lineTo(Math.cos(a - w) * outerR, Math.sin(a - w) * outerR);
        ctx.lineTo(Math.cos(a + w) * outerR, Math.sin(a + w) * outerR);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    // Layer 4 & 6: Cached 4-Layer CMYK Marvel Starbursts + 3D Extruded Gradient Comic Onomatopoeia (1 drawImage per pop!)
    if (RUN.comicFx && RUN.comicFx.length > 0) {
      RUN.comicFx.forEach(cf => {
        const p = Math.min(1, cf.t / cf.dur);
        let popS = 1;
        if (p < 0.18) { const u = p / 0.18 - 1; popS = 1 + 2.4 * u * u * u + 1.4 * u * u; }
        else if (p > 0.72) { popS = 1 - (p - 0.72) / 0.28 * 0.22; }
        const alpha = p > 0.74 ? Math.max(0, 1 - (p - 0.74) / 0.26) : 1;
        const spr = getComicPopSprite(cf.word, cf.color, cf.starburst);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(cf.x, cf.y - p * 20);
        ctx.rotate(cf.rot);
        const sc = popS * cf.scale;
        ctx.drawImage(spr, -120 * sc, -58 * sc, 240 * sc, 116 * sc);
        ctx.restore();
      });
    }

    // v5.0 1-Frame High-Contrast Impact Flash on S3 / Shield Break / Parry / Boss Kill
    if (RUN.impactFlash > 0 && !reduceMotion) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(0.45, RUN.impactFlash * 5.2);
      ctx.fillStyle = '#FFFDF5';
      ctx.fillRect(0, 0, LOG_W, LOG_H);
      ctx.restore();
    }

    // === v5.0 EASE-OUT-BACK CLIPPED ANIME-COMIC SKILL CUT-IN BANNER ===
    if (RUN.cutIn && !reduceMotion) {
      const ci = RUN.cutIn;
      const p = Math.min(1, ci.t / ci.dur);
      let slide = 1;
      if (p < 0.22) {
        const u = p / 0.22 - 1;
        slide = 1 + 2.4 * u * u * u + 1.4 * u * u;
      } else if (p > 0.80) {
        slide = Math.max(0, (1 - p) / 0.20);
      }
      const bx = -LOG_W * (1 - slide);
      ctx.save();
      ctx.translate(bx, 185);
      // Angled comic slash strip + clip mask so portrait & speedlines stay razor-clean
      ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(LOG_W, -10); ctx.lineTo(LOG_W, 74); ctx.lineTo(0, 96); ctx.closePath();
      ctx.fillStyle = 'rgba(15,23,42,0.92)';
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 2;
      const spdOff = (RUN.time * 420) % 140;
      for (let s = 0; s < 8; s++) {
        const lx = 90 + ((s * 75 + spdOff) % (LOG_W + 60)) - 60;
        ctx.beginPath(); ctx.moveTo(lx, 4 + s * 11); ctx.lineTo(lx + 115, -8 + s * 11); ctx.stroke();
      }
      const sp = IMGS[ci.sprite];
      if (sp && sp.complete) ctx.drawImage(sp, 14, 4, 86, 86);
      ctx.restore();
      ctx.strokeStyle = ci.color; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(LOG_W, -10); ctx.lineTo(LOG_W, 74); ctx.lineTo(0, 96); ctx.closePath();
      ctx.stroke();
      ctx.font = '900 13px "Baloo 2", "Fredoka", sans-serif'; ctx.textAlign = 'left';
      ctx.lineWidth = 3; ctx.strokeStyle = '#141418';
      ctx.strokeText(ci.name.toUpperCase(), 112, 34);
      ctx.fillStyle = '#E2E8F0'; ctx.fillText(ci.name.toUpperCase(), 112, 34);
      ctx.font = '900 26px "Baloo 2", "Fredoka", sans-serif'; ctx.fillStyle = ci.color;
      ctx.lineWidth = 4; ctx.strokeStyle = '#141418';
      ctx.strokeText(ci.title, 112, 66);
      ctx.fillText(ci.title, 112, 66);
      ctx.restore();
    }

    // v3.2 BOLD INNOVATION: Floating Analog Virtual Joystick + Directional Aim Chevron
    if (JOY.dragging && RUN) {
      const leadG = RUN.squad[RUN.controlledSlot] || RUN.squad[0];
      if (leadG && (Math.abs(JOY.dx) > 0.05 || Math.abs(JOY.dy) > 0.05)) {
        const ang = Math.atan2(JOY.dy, JOY.dx);
        ctx.save();
        ctx.translate(leadG.x + Math.cos(ang) * 30, leadG.y + Math.sin(ang) * 18);
        ctx.rotate(ang);
        ctx.fillStyle = '#FDE047'; ctx.strokeStyle = '#141418'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(9, 0); ctx.lineTo(-5, -6); ctx.lineTo(-2, 0); ctx.lineTo(-5, 6); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.save();
      ctx.fillStyle = 'rgba(15,23,42,0.28)';
      ctx.strokeStyle = 'rgba(253,224,71,0.72)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(JOY.ox, JOY.oy, JOY.maxR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(253,224,71,0.82)';
      ctx.strokeStyle = '#141418';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(JOY.cx, JOY.cy, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    } finally {
      ctx.restore();
    }
  }

  // ===== SYNC BATTLE HUD & DESKTOP SIDE CONSOLES (v6.3 Cached DOM Refs) =====
  let HUD_EL = null;
  let lastDeskDockSig = '';
  let lastSkillsTraySig = '';
  function getHudEl() {
    if (HUD_EL) return HUD_EL;
    HUD_EL = {
      hudWave: document.getElementById('hud-wave'),
      deskWave: document.getElementById('desk-wave'),
      hudPurified: document.getElementById('hud-purified-pill'),
      deskPurified: document.getElementById('desk-purified'),
      deskLvl: document.getElementById('desk-lvl'),
      hudXpFill: document.getElementById('hud-xp-fill'),
      hudXpLbl: document.getElementById('hud-xp-lbl'),
      hudHpFill: document.getElementById('hud-hp-fill'),
      hudHpText: document.getElementById('hud-hp-text'),
      deskHp: document.getElementById('desk-hp'),
      deskDock: document.getElementById('desk-squad-list'),
      deskTitle: document.getElementById('desk-squad-title'),
      skillsTray: document.getElementById('hud-skills-tray'),
      threatPill: document.getElementById('hud-threat-pill'),
    };
    return HUD_EL;
  }
  function syncBattleHUD() {
    if (!RUN) return;
    const el = getHudEl();
    const maxLbl = RUN.mode === 'endless' ? '∞' : RUN.maxWaves;
    el.hudWave.textContent = `${RUN.mode === 'bossrush' ? 'Boss Rush · ' : RUN.mode === 'endless' ? 'Endless · ' : ''}Wave ${RUN.wave} / ${maxLbl}`;
    el.deskWave.textContent = `${RUN.wave} / ${maxLbl}`;
    const hudLayoutKey = `${RUN.wave >= 3 ? 1 : 0}|${(RUN.pickedSkills || []).length}|${(RUN.pets || []).length > 0 ? 1 : 0}|${RUN.activeTwist && !RUN.activeTwist.completed ? 1 : 0}`;
    if (hudLayoutKey !== syncBattleHUD._lastHudLayoutKey) {
      syncBattleHUD._lastHudLayoutKey = hudLayoutKey;
      syncHudSafeLine();
    }
    el.hudPurified.textContent = `${RUN.purified} Freed`;
    const dewHud = document.getElementById('hud-td-dew');
    if (dewHud) {
      if (RUN.tdMode) {
        dewHud.style.display = 'inline-flex';
        dewHud.textContent = `${RUN.tdDew || 0} Dew`;
      } else {
        dewHud.style.display = 'none';
      }
    }
    const capDomBar = document.getElementById('cap-dom-bar');
    const capAlertEl = document.getElementById('cap-raid-alert');
    if (capDomBar) {
      if (RUN.captureMode && window.DMP_CAP) {
        capDomBar.style.display = 'flex';
        const pEl = document.getElementById('cap-score-player');
        const eEl = document.getElementById('cap-score-enemy');
        const prEl = document.getElementById('cap-rate-player');
        const erEl = document.getElementById('cap-rate-enemy');
        const clkEl = document.getElementById('cap-match-clock');
        if (pEl) pEl.textContent = String(Math.round(RUN.capPlayerScore || 0));
        if (eEl) eEl.textContent = String(Math.round(RUN.capEnemyScore || 0));
        if (prEl) prEl.textContent = `+${RUN.capPlayerRate || 0}/s`;
        if (erEl) erEl.textContent = `+${RUN.capEnemyRate || 0}/s`;
        if (clkEl) {
          clkEl.textContent = window.DMP_CAP.formatMatchClock(RUN.capTimeLeft);
          clkEl.classList.toggle('urgent', (RUN.capTimeLeft || 0) <= 60);
        }
        (RUN.capShrines || []).forEach(s => {
          const node = capDomBar.querySelector(`[data-shrine-hud="${s.id}"]`);
          if (!node) return;
          node.className = `cap-node ${s.id === 'C' ? 'grand ' : ''}${s.state === 'contested' ? 'contested' : s.owner}${s.underAttack ? ' under-attack' : ''}`;
        });
        if (capAlertEl) {
          if (RUN.capAlertTimer > 0 && RUN.capAlertText) {
            capAlertEl.style.display = 'block';
            capAlertEl.textContent = RUN.capAlertText;
          } else {
            capAlertEl.style.display = 'none';
          }
        }
      } else {
        capDomBar.style.display = 'none';
        if (capAlertEl) capAlertEl.style.display = 'none';
      }
    }
    if (el.threatPill) {
      const dir = calcPowerDirector();
      if (RUN.wave >= 2 || RUN.mode === 'bossrush') {
        el.threatPill.style.display = 'inline-flex';
        el.threatPill.textContent = `Threat x${(dir.threatMult || dir.hpMult).toFixed(2)}`;
      } else {
        el.threatPill.style.display = 'none';
      }
    }
    el.deskPurified.textContent = RUN.purified;
    el.deskLvl.textContent = `Lv.${RUN.lvl}`;

    const xpPct = Math.min(100, Math.round((RUN.xp / RUN.xpNext) * 100));
    el.hudXpFill.style.width = `${xpPct}%`;
    el.hudXpLbl.textContent = `Lv.${RUN.lvl} · ${RUN.xp} / ${RUN.xpNext}`;

    const hpPct = Math.max(0, Math.round((RUN.hp / RUN.maxHp) * 100));
    el.hudHpFill.style.width = `${hpPct}%`;
    el.hudHpText.textContent = `${Math.ceil(RUN.hp)} / ${RUN.maxHp}`;
    el.deskHp.textContent = Math.ceil(RUN.hp).toLocaleString();

    const lead = RUN.squad[RUN.controlledSlot];
    const fFill = document.getElementById('hud-fever-fill');
    const fLbl = document.getElementById('hud-fever-lbl');
    if (fFill && fLbl) {
      const fvLockedReady = RUN.fever >= 100 && RUN.feverTimer <= 0;
      fFill.style.width = `${Math.min(100, Math.round(RUN.fever))}%`;
      if (fFill.parentElement) fFill.parentElement.classList.toggle('ready', fvLockedReady);
      fLbl.textContent = RUN.feverTimer > 0
        ? `Fever ${RUN.feverTimer.toFixed(1)}s (+45%)`
        : fvLockedReady
          ? 'FEVER READY! [F]'
          : `Fever ${Math.floor(RUN.fever)}%${RUN.combo >= 3 ? ` · x${RUN.combo}` : ''}`;
    }
    // v7.7 Dynamic Boss HP & Shield Bar, Pet Beacon, Low-HP Vignette & Wave Banner
    const bossBar = document.getElementById('boss-hud-bar');
    if (bossBar) {
      const boss = RUN.demons.find(d => (d.isBoss || d.boss) && d.hp > 0);
      if (boss) {
        if (bossBar.style.display !== 'block') {
          bossBar.style.display = 'block';
          syncHudSafeLine();
        }
        const bPct = Math.max(0, Math.min(100, (boss.hp / Math.max(1, boss.maxHp)) * 100));
        const bFill = document.getElementById('boss-hud-fill');
        const bName = document.getElementById('boss-hud-name');
        const bSh = document.getElementById('boss-hud-shield');
        const bTxt = document.getElementById('boss-hud-hp-txt');
        if (bFill) bFill.style.width = `${bPct.toFixed(1)}%`;
        if (bName) bName.textContent = `👑 ${boss.def && boss.def.name ? boss.def.name : 'Shadow Boss'}`;
        if (bSh) bSh.textContent = boss.grumpyShield > 0 ? '🛡️'.repeat(Math.min(5, Math.ceil(boss.grumpyShield))) : '';
        if (bTxt) bTxt.textContent = `${Math.ceil(boss.hp)} / ${Math.ceil(boss.maxHp)}`;
      } else if (bossBar.style.display !== 'none') {
        bossBar.style.display = 'none';
        syncHudSafeLine();
      }
    }
    const petPill = document.getElementById('hud-pet-pill');
    if (petPill) {
      const pets = RUN.pets || [];
      if (pets.length > 0) {
        const downedPet = pets.find(pt => pt.downed);
        petPill.style.display = 'inline-flex';
        if (downedPet) {
          petPill.classList.add('down');
          petPill.textContent = `↺ Revive ${downedPet.def && downedPet.def.name ? downedPet.def.name.split(' ')[0] : 'Pet'}!`;
        } else {
          petPill.classList.remove('down');
          const leadPet = pets[0];
          const pp = Math.max(0, Math.round(((leadPet.hp || 0) / Math.max(1, leadPet.maxHp || 1)) * 100));
          petPill.textContent = `🐾 ${pets.length > 1 ? pets.length + ' Pets' : (leadPet.def && leadPet.def.name ? leadPet.def.name.split(' ')[0] : 'Pet')} ${pp}%`;
        }
      } else {
        petPill.style.display = 'none';
        petPill.classList.remove('down');
      }
    }
    const vig = document.getElementById('danger-vignette');
    if (vig) {
      const heroLow = lead && lead.maxHp > 0 && (lead.hp / lead.maxHp) < 0.30;
      const statueLow = RUN.maxHp > 0 && (RUN.hp / RUN.maxHp) < 0.30;
      vig.classList.toggle('active', !!(!RUN.ended && (heroLow || statueLow)));
    }
    const twistPill = document.getElementById('hud-twist-pill');
    if (twistPill) {
      if (RUN.activeTwist && !RUN.activeTwist.completed && RUN.twistObj) {
        const obj = RUN.twistObj;
        let lbl = `⚡ ${RUN.activeTwist.shortLabel}`;
        if (obj.kind === 'spirit_egg') {
          const pct = Math.min(100, Math.round(((obj.hatchProgress || 0) / Math.max(1, obj.hatchNeed || 14.5)) * 100));
          lbl = `🥚 Egg · ${pct}% · ${obj.hp}/${obj.maxHp}❤️`;
        } else if (obj.kind === 'resonance_bells') {
          lbl = `🔔 Bells · ${Math.min(3, obj.nextIdx || 0)}/3`;
        } else if ((obj.kind === 'shadow_rift' || obj.kind === 'vault_heist') && obj.maxHp > 0) {
          lbl = `${obj.kind === 'shadow_rift' ? '⚡ Rift' : '💎 Vault'} · ${Math.ceil((obj.hp / obj.maxHp) * 100)}%`;
        } else if (obj.kind === 'lantern_blitz') {
          lbl = `🏮 Chain ${obj.remaining}/${obj.total} Lanterns`;
        } else if (obj.kind === 'eclipse_counter') {
          lbl = `🌑 Counter ${obj.countered}/${obj.targetCount} Meteors`;
        }
        twistPill.style.display = 'inline-flex';
        twistPill.textContent = lbl;
      } else {
        twistPill.style.display = 'none';
      }
    }
    const odPill = document.getElementById('hud-overdrive-pill');
    if (odPill) {
      if (RUN.overdriveTimer > 0) {
        odPill.style.display = 'inline-flex';
        odPill.textContent = `★ Overdrive ${RUN.overdriveTimer.toFixed(1)}s`;
      } else {
        odPill.style.display = 'none';
      }
    }
    const wbEl = document.getElementById('wave-banner-toast');
    if (wbEl && RUN.captureMode) {
      wbEl.classList.remove('show');
      wbEl.setAttribute('aria-hidden', 'true');
    } else if (wbEl && RUN.wave > 0 && !paused && !RUN.ended && syncBattleHUD._lastBannerWave !== RUN.wave) {
      syncBattleHUD._lastBannerWave = RUN.wave;
      const isBossWave = RUN.demons.some(d => d.isBoss || d.boss) || RUN.wave % 5 === 0 || RUN.mode === 'bossrush';
      const hasTwist = !!(RUN.activeTwist && !RUN.activeTwist.completed);
      wbEl.classList.toggle('boss', isBossWave && !hasTwist);
      wbEl.classList.toggle('twist', hasTwist);
      if (hasTwist) {
        wbEl.innerHTML = `⚡ WAVE ${RUN.wave} · ${RUN.activeTwist.title}<span class="wave-banner-sub">${RUN.activeTwist.subtitle}</span>`;
      } else {
        wbEl.textContent = isBossWave ? `👑 WAVE ${RUN.wave} • BOSS INCOMING!` : `✨ WAVE ${RUN.wave}`;
      }
      wbEl.setAttribute('aria-hidden', 'false');
      wbEl.classList.add('show');
      clearTimeout(syncBattleHUD._bannerTimer);
      syncBattleHUD._bannerTimer = setTimeout(() => { wbEl.classList.remove('show'); wbEl.setAttribute('aria-hidden', 'true'); }, hasTwist ? 2400 : 1650);
    }
    // v3.0 Solo Action Command Bar Sync!
    if (lead) {
      const av = document.getElementById('solo-avatar-img');
      if (av && av.dataset.hero !== lead.def.id) {
        av.src = ASSETS_DATA[lead.def.sprite];
        av.dataset.hero = lead.def.id;
      }
      const nm = document.getElementById('solo-hero-name');
      if (nm) nm.textContent = `${lead.def.name} • Lv.${1 + lead.upgradesTaken}${RUN.squad.length > 1 ? ' (+Ally)' : ''}`;
      const cb = document.getElementById('solo-combo-badge');
      if (cb) {
        cb.classList.toggle('active', RUN.combo >= 2);
        cb.textContent = `🔥 x${RUN.combo}`;
      }
      const hpP = Math.max(0, Math.min(100, Math.round((lead.hp / lead.maxHp) * 100)));
      const mpP = Math.max(0, Math.min(100, Math.round((lead.mp / lead.maxMp) * 100)));
      const hpF = document.getElementById('solo-hp-fill'); if (hpF) hpF.style.width = `${hpP}%`;
      const mpF = document.getElementById('solo-mp-fill'); if (mpF) mpF.style.width = `${mpP}%`;
      const hpT = document.getElementById('solo-hp-txt'); if (hpT) hpT.textContent = lead.meditateTimer > 0 ? `🧘 ${Math.ceil(lead.meditateTimer)}s` : `HP ${Math.ceil(lead.hp)}/${lead.maxHp}`;
      const mpT = document.getElementById('solo-mp-txt'); if (mpT) mpT.textContent = `MP ${Math.floor(lead.mp)}/${lead.maxMp}`;

      const kit = HERO_SKILL_KITS[lead.def.id] || { s1: 'Burst', s2: 'Zone', s3: 'Nova' };
      const l1 = document.getElementById('lbl-s1'); if (l1) l1.textContent = kit.s1.split(' ')[0];
      const l2 = document.getElementById('lbl-s2'); if (l2) l2.textContent = kit.s2.split(' ')[0];
      const l3 = document.getElementById('lbl-s3'); if (l3) l3.textContent = kit.s3.split(' ')[0];

      const syncActBtn = (btnId, lockId, cdVal, mpNeed) => {
        const b = document.getElementById(btnId);
        const lk = document.getElementById(lockId);
        if (!b || !lk) return;
        b.classList.toggle('no-mp', mpNeed > 0 && lead.mp < mpNeed);
        if (cdVal > 0) { lk.style.display = 'flex'; lk.textContent = `${cdVal.toFixed(1)}s`; }
        else { lk.style.display = 'none'; }
      };
      syncActBtn('act-btn-dash', 'lock-dash', RUN.dashCd, 0);
      syncActBtn('act-btn-s1', 'lock-s1', RUN.s1Cd, 20);
      syncActBtn('act-btn-s2', 'lock-s2', RUN.s2Cd, 35);
      syncActBtn('act-btn-s3', 'lock-s3', RUN.s3Cd, 50);

      const fvBtn = document.getElementById('act-btn-fever');
      const fvCost = document.getElementById('cost-fever');
      if (fvBtn && fvCost) {
        const fvReady = RUN.fever >= 100 && RUN.feverTimer <= 0;
        fvBtn.classList.toggle('ready', fvReady);
        fvCost.textContent = RUN.feverTimer > 0 ? `${RUN.feverTimer.toFixed(0)}s` : fvReady ? 'GO!' : `${Math.floor(RUN.fever)}%`;
      }
    }

    // 4-Slot Squad Dock (Mobile bottom + Desktop right console)
    const mobDock = document.getElementById('battle-squad-grid');
    const deskDock = document.getElementById('desk-squad-list');
    let mobHtml = '', deskHtml = '';
    for (let i = 0; i < 2; i++) {
      const g = RUN.squad[i];
      const isCtrl = RUN.controlledSlot === i;
      if (g) {
        const cdPct = Math.max(0, Math.min(100, Math.round((1 - g.cd / (g.def.cd * g.cdMult)) * 100)));
        const hpP = Math.max(0, Math.min(100, Math.round((g.hp / g.maxHp) * 100)));
        const mpP = Math.max(0, Math.min(100, Math.round((g.mp / g.maxMp) * 100)));
        mobHtml += `<div class="squad-slot filled" data-focus-slot="${i}" style="${isCtrl ? 'border-color:#FACC15;' : ''}">
          <span class="duo-role-pill ${isCtrl ? 'you' : 'auto'}">${isCtrl ? '👑 YOU' : '🤖 AUTO'}</span>
          <span class="slot-lv">Lv.${1 + g.upgradesTaken}</span>
          <img src="${ASSETS_DATA[g.def.sprite]}" alt="${g.def.name}">
          <div class="mini-bars">
            <div class="mini-bar"><div class="mini-bar-hp" style="width:${hpP}%"></div></div>
            <div class="mini-bar"><div class="mini-bar-mp" style="width:${mpP}%"></div></div>
          </div>
        </div>`;
        deskHtml += `<div class="studio-squad-card ${isCtrl ? 'active' : ''}" data-focus-slot="${i}">
          <img src="${ASSETS_DATA[g.def.sprite]}" alt="${g.def.name}">
          <div style="flex:1; min-width:0;">
            <div style="font-weight:700; font-size:13px; color:#FAF6EC; display:flex; justify-content:space-between; align-items:center;">
              <span>${g.def.name}</span>
              <span style="font-size:11px; font-weight:700; color:${isCtrl ? '#F6C95E' : '#5BD49B'};">${isCtrl ? 'Controlled' : 'Auto Ally'}</span>
            </div>
            <div data-slot-stat="${i}" style="font-size:11px; color:#9FAEA3; margin:2px 0 4px; font-variant-numeric:tabular-nums;">HP ${Math.ceil(g.hp)}/${g.maxHp} · MP ${Math.floor(g.mp)}/${g.maxMp}</div>
            <div class="mini-bar" style="margin-bottom:3px;"><div class="mini-bar-hp" data-slot-hp="${i}" style="width:${hpP}%"></div></div>
            <div class="mini-bar"><div class="mini-bar-mp" data-slot-mp="${i}" style="width:${mpP}%"></div></div>
          </div>
        </div>`;
      } else {
        mobHtml += `<div class="squad-slot"><span class="slot-empty-icon">${i === 0 ? 'Lead' : 'Ally'}</span></div>`;
        deskHtml += `<div class="studio-squad-empty">${i === 0 ? 'Playable Lead Slot' : 'Auto Partner Slot (Unlocks Wave 5)'}</div>`;
      }
    }
    // v6.3.1 Compact Picked Skills Icon + Level Tray
    if (el.skillsTray) {
      const skList = RUN.pickedSkills || [];
      const skSig = skList.map(s => `${s.key}:${s.lv}`).join('|');
      if (skSig !== lastSkillsTraySig) {
        lastSkillsTraySig = skSig;
        if (skList.length === 0) {
          el.skillsTray.style.display = 'none';
          el.skillsTray.innerHTML = '';
        } else {
          el.skillsTray.style.display = 'flex';
          el.skillsTray.innerHTML = skList.map((s, idx) =>
            `<button type="button" class="hud-skill-ico ${s.rarity}" data-sk-idx="${idx}" title="${s.name} (Lv.${s.lv} • ${s.rarity.toUpperCase()}) — ${s.desc}">${s.icon}<span class="hud-skill-lv">${s.lv}</span></button>`
          ).join('');
          el.skillsTray.querySelectorAll('[data-sk-idx]').forEach(btn => {
            btn.addEventListener('click', e => {
              e.stopPropagation();
              const sk = (RUN && RUN.pickedSkills || [])[Number(btn.dataset.skIdx)];
              if (sk) showToast(`${sk.icon} ${sk.name} (Lv.${sk.lv} • ${sk.rarity.toUpperCase()}): ${sk.desc}`);
            });
          });
        }
      }
    }
    if (el.deskTitle) el.deskTitle.textContent = RUN.squad.length > 1 ? 'Active Guardian + Auto Ally' : 'Active Guardian (Solo)';
    const dockStructSig = RUN.controlledSlot + '|' + RUN.squad.map(g => `${g.def.id}:${g.upgradesTaken}`).join(',');
    if (dockStructSig !== lastDeskDockSig && el.deskDock) {
      lastDeskDockSig = dockStructSig;
      el.deskDock.innerHTML = deskHtml;
      el.deskDock.querySelectorAll('[data-focus-slot]').forEach(node => {
        const sIdx = Number(node.dataset.focusSlot);
        node.onclick = () => {
          if (!RUN || !RUN.squad[sIdx]) return;
          RUN.controlledSlot = sIdx;
          RUN.moveTarget = null;
          showToast(`👑 Now controlling ${RUN.squad[sIdx].def.name}! Partner set to AUTO.`);
          syncBattleHUD();
        };
      });
    } else if (el.deskDock) {
      for (let i = 0; i < RUN.squad.length; i++) {
        const g = RUN.squad[i];
        const stEl = el.deskDock.querySelector(`[data-slot-stat="${i}"]`);
        if (stEl) stEl.textContent = `HP ${Math.ceil(g.hp)}/${g.maxHp} · MP ${Math.floor(g.mp)}/${g.maxMp}`;
        const hpEl = el.deskDock.querySelector(`[data-slot-hp="${i}"]`);
        if (hpEl) hpEl.style.width = `${Math.max(0, Math.min(100, Math.round((g.hp / g.maxHp) * 100)))}%`;
        const mpEl = el.deskDock.querySelector(`[data-slot-mp="${i}"]`);
        if (mpEl) mpEl.style.width = `${Math.max(0, Math.min(100, Math.round((g.mp / g.maxMp) * 100)))}%`;
      }
    }

    // Desktop Synergies & Jewel Stats (dirty-key guarded: zero wasted innerHTML thrashing!)
    const jt = getJewelTotals();
    const syns = getActiveSynergies();
    const synSig = `${jt.power}|${jt.speed}|${jt.crit}|${syns.map(s => s.name).join(',')}`;
    const synEl = document.getElementById('desk-synergies');
    if (synEl && syncBattleHUD._lastSynSig !== synSig) {
      syncBattleHUD._lastSynSig = synSig;
      synEl.innerHTML =
        `<div>Jewels: <strong>+${jt.power}%</strong> Pow, <strong>+${jt.speed}%</strong> Spd, <strong>+${jt.crit}%</strong> Crit</div>` +
        (syns.length ? syns.map(s => `<div style="color:#FDE047; margin-top:3px;">★ ${s.name} (${s.bonus})</div>`).join('') : '<div style="opacity:0.7; margin-top:3px;">Pair 2 same-faction Guardians for Synergy.</div>');
    }
  }

  function syncControlLabels() {
    const bp = document.getElementById('btn-pause');
    if (bp) {
      bp.innerHTML = paused ? SVG_PLAY : SVG_PAUSE;
      bp.setAttribute('aria-label', paused ? 'Resume Battle' : 'Pause Battle');
      bp.title = paused ? 'Resume Battle (Space / Esc)' : 'Pause Battle (Space / Esc)';
    }
    const dbp = document.getElementById('desk-btn-pause');
    if (dbp) dbp.textContent = paused ? 'Resume' : 'Pause';
    const bs = document.getElementById('btn-speed');
    if (bs) bs.textContent = `${speedMult}x`;
    const dbs = document.getElementById('desk-btn-speed');
    if (dbs) dbs.textContent = `Speed ${speedMult}x`;
    const muted = AudioFX.isMuted();
    const bm = document.getElementById('btn-mute-mob');
    if (bm) bm.innerHTML = muted ? SVG_VOL_OFF : SVG_VOL_ON;
    const dbm = document.getElementById('desk-btn-mute');
    if (dbm) dbm.textContent = muted ? 'Sound Off' : 'Sound On';
    if (RUN && !RUN.ended) {
      document.body.dataset.state = paused ? 'paused' : 'playing';
    }
  }

  // ===== MAIN LOOP =====
  let hudTick = 0;
  function loop(ts) {
    rafId = requestAnimationFrame(loop);
    try {
      if (!lastTs) lastTs = ts;
      const rawFrameMs = ts - lastTs;
      const dt = Math.min(0.05, Math.max(0, rawFrameMs / 1000));
      lastTs = ts;
      const staticKey = !RUN
        ? `home:${SAVE.selectedStage}`
        : (paused || RUN.ended)
          ? `p:${RUN.wave}:${RUN.purified}:${RUN.squad.length}:${Math.round(RUN.hp)}:${Math.round(RUN.fever)}:${RUN.tdSelectedPad}:${(RUN.tdTowers || []).length}:${RUN.tdDew}:${Math.round(RUN.capTimeLeft || 0)}:${Math.round(RUN.capPlayerScore || 0)}`
          : '';
      if (staticKey && loop._lastStaticKey === staticKey) return;
      loop._lastStaticKey = staticKey;
      if (RUN && !paused && !RUN.ended) {
        const gov = PERF_GOV.sample(rawFrameMs);
        if (gov && gov.changed) syncCanvasDPR();
      }
      updateRun(dt);
      renderCanvas();
      hudTick += dt;
      if (RUN && (!staticKey ? hudTick >= 0.12 : true)) { hudTick = 0; syncBattleHUD(); }
    } catch (err) {
      loop._errCnt = (loop._errCnt || 0) + 1;
      if (loop._errCnt <= 5 && window.console && console.error) console.error('[DMP loop guard]', err);
    }
  }

  // ===== EVENT WIRING (ZERO DEAD CONTROLS) =====
  function enterSanctuary() {
    AudioFX.init(); AudioFX.pulse();
    document.getElementById('screen-splash').style.display = 'none';
    document.body.dataset.state = 'sanctuary';
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    syncCurrencies(); switchHomeTab('battle'); renderLeadStudio();
  }
  document.getElementById('btn-enter-sanctuary').addEventListener('click', enterSanctuary);
  const btnChangeLead = document.getElementById('btn-change-lead');
  if (btnChangeLead) {
    btnChangeLead.addEventListener('click', () => {
      AudioFX.click();
      switchHomeTab('hero');
    });
  }
  const deskCodexBattle = document.getElementById('desk-btn-codex-battle');
  if (deskCodexBattle) {
    deskCodexBattle.addEventListener('click', () => openCodexModal('evos'));
  }

  document.getElementById('btn-stage-prev').addEventListener('click', () => {
    AudioFX.click();
    SAVE.selectedStage = SAVE.selectedStage > 1 ? SAVE.selectedStage - 1 : STAGES.length;
    persistSave(); renderStageCard();
  });
  document.getElementById('btn-stage-next').addEventListener('click', () => {
    AudioFX.click();
    SAVE.selectedStage = SAVE.selectedStage < STAGES.length ? SAVE.selectedStage + 1 : 1;
    persistSave(); renderStageCard();
  });

  function syncModePills() {
    document.querySelectorAll('.mode-pill-btn').forEach(b => {
      const active = b.dataset.mode === (SAVE.selectedMode || 'story');
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const bestEl = document.getElementById('stage-card-best');
    if (bestEl) {
      const selSt = STAGES.find(s => s.id === SAVE.selectedStage) || STAGES[0];
      const selStars = (SAVE.stars && SAVE.stars[SAVE.selectedStage]) || 0;
      if (selSt && selSt.gameplayMode === 'tower_capture') {
        const bestCap = SAVE.bestCaptureScore || 0;
        bestEl.textContent = bestCap > 0
          ? `Best Domination · ${bestCap} pts · ${selStars} / 3 ★`
          : `5:00 Domination Match · ${selStars} / 3 ★`;
      } else if (SAVE.selectedMode === 'bossrush') {
        bestEl.textContent = `Boss Rush Best · ${SAVE.bestBossRush || 0} / 10 (2× Rewards)`;
      } else if (SAVE.selectedMode === 'endless') {
        bestEl.textContent = `Endless Best Wave · ${SAVE.bestEndless || 0}`;
      } else {
        bestEl.textContent = `Best Wave · ${Math.min(12, SAVE.bestWave[SAVE.selectedStage] || 0)} / 12 · ${selStars} / 3 ★`;
      }
    }
  }
  document.querySelectorAll('.mode-pill-btn').forEach(b => {
    b.addEventListener('click', () => {
      AudioFX.click();
      SAVE.selectedMode = b.dataset.mode;
      persistSave();
      syncModePills();
    });
  });
  syncModePills();
  const testWaveSel = document.getElementById('test-wave-select');
  if (testWaveSel) {
    for (let w = 1; w <= 30; w++) {
      const opt = document.createElement('option');
      opt.value = String(w);
      opt.textContent = w === 10 ? 'W10 (Pet!)' : `W${w}`;
      testWaveSel.appendChild(opt);
    }
    document.querySelectorAll('.test-wave-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        AudioFX.click();
        testWaveSel.value = btn.dataset.wave; document.querySelectorAll('.test-wave-chip').forEach(c => c.classList.toggle('active', c.dataset.wave === btn.dataset.wave));
        showToast(`🧪 Start Wave set to Wave ${btn.dataset.wave}`);
      });
    });
  }
  const deskSkipBtn = document.getElementById('desk-btn-skipwave');
  if (deskSkipBtn) {
    deskSkipBtn.addEventListener('click', () => {
      if (!RUN || RUN.ended || RUN.wave === 0) return;
      AudioFX.click();
      RUN.spawnQueue = [];
      RUN.demons = [];
      RUN.waveClearDelay = 0;
      startNextWave();
    });
  }
  document.getElementById('btn-start-battle').addEventListener('click', () => startRun(SAVE.selectedStage));

  document.getElementById('btn-blitz').addEventListener('click', () => {
    const best = SAVE.bestWave[SAVE.selectedStage] || 0;
    if (best < 6) { showToast('Reach Wave 6 to unlock free Blitz!'); return; }
    const g = best * 8, l = Math.floor(best / 5);
    SAVE.gold += g; SAVE.lotus += l;
    AudioFX.levelUp(); persistSave(); syncCurrencies();
    showToast(`⚡ Free Blitz Sweep! +${g} 🪙 +${l} 🪷`);
  });

  function openGardenModal() {
    const mins = Math.min(720, Math.floor((Date.now() - SAVE.gardenLastClaim) / 60000));
    const goldGain = Math.max(15, Math.floor(mins * 2.5));
    const gemGain = Math.floor(mins / 15);
    openModal('🏡 Kindness Garden (Idle Territory)',
      `<div>Your peaceful Sanctuary Garden accumulates blessings up to 12 hours while you rest.</div>
       <div class="comic-box" style="padding:10px; margin-top:8px; background:var(--sage-card); text-align:center;">
         <strong>Accumulated (${mins} min / 720 max)</strong><br>
         🪙 +${goldGain} Gold &nbsp;•&nbsp; 💎 +${gemGain} Gems
       </div>`,
      [{
        label: '✨ Claim Harvest', cls: 'gold', onClick: () => {
          SAVE.gold += goldGain; SAVE.gems += gemGain; SAVE.gardenLastClaim = Date.now();
          AudioFX.levelUp(); persistSave(); syncCurrencies(); closeModal();
          showToast(`Claimed +${goldGain} 🪙 +${gemGain} 💎!`);
        }
      }]
    );
  }
  document.getElementById('btn-territory').addEventListener('click', openGardenModal);
  document.getElementById('desk-btn-garden').addEventListener('click', openGardenModal);

  document.querySelectorAll('.nav-tab-btn, .desk-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      AudioFX.click();
      const targetTab = btn.dataset.tab;
      const splashEl = document.getElementById('screen-splash');
      if (splashEl && splashEl.style.display !== 'none') {
        enterSanctuary();
      }
      if (RUN && !RUN.ended) {
        paused = true;
        syncControlLabels();
        openModal('Return to Sanctuary?', 'Your active run will be saved automatically so you can resume right where you left off.', [
          { label: 'Keep Fighting', cls: '', onClick: () => { closeModal(); paused = false; syncControlLabels(); } },
          { label: 'Save & Return', cls: 'gold', onClick: () => { closeModal(); exitToHome(); switchHomeTab(targetTab); } }
        ]);
        return;
      }
      switchHomeTab(targetTab);
    });
  });

  // Hero sub-tabs & Jewel Crafting
  document.getElementById('subtab-btn-roster').addEventListener('click', () => {
    AudioFX.click();
    document.getElementById('subtab-btn-roster').classList.add('gold');
    document.getElementById('subtab-btn-jewels').classList.remove('gold');
    document.getElementById('hero-roster-view').style.display = 'grid';
    document.getElementById('hero-jewels-view').style.display = 'none';
  });
  document.getElementById('subtab-btn-jewels').addEventListener('click', () => {
    AudioFX.click();
    document.getElementById('subtab-btn-jewels').classList.add('gold');
    document.getElementById('subtab-btn-roster').classList.remove('gold');
    document.getElementById('hero-roster-view').style.display = 'none';
    document.getElementById('hero-jewels-view').style.display = 'flex';
  });
  document.getElementById('btn-craft-jewel').addEventListener('click', () => {
    if (SAVE.gold < 120) { showToast('Need 120 🪙 to craft a Kindness Jewel!'); return; }
    const emptyIdx = SAVE.jewels.findIndex(j => j === null);
    const pool = [
      { name: 'Sunbeam Quartz', stat: 'power', val: 10, color: '#FBBF24' },
      { name: 'Moonlight Opal', stat: 'speed', val: 8,  color: '#A855F7' },
      { name: 'Sakura Pearl',   stat: 'crit',  val: 8,  color: '#FF7EB6' },
      { name: 'Lotus Jade',     stat: 'hp',    val: 200, color: '#38BDF8' },
    ];
    const j = pool[Math.floor(Math.random() * pool.length)];
    SAVE.gold -= 120;
    SAVE.jewels[emptyIdx >= 0 ? emptyIdx : Math.floor(Math.random() * 9)] = j;
    AudioFX.levelUp(); persistSave(); syncCurrencies(); renderHeroTab();
    showToast(`Socketed ${j.name}!`);
  });

  // Statue Free Instant Reset
  document.getElementById('btn-statue-reset').addEventListener('click', () => {
    let refund = 0;
    const base = { hpRank: 80, powerRank: 100, tempoRank: 110, xpRank: 90, draftRank: 180, mpRank: 90, dashRank: 100 };
    for (const [k, b] of Object.entries(base)) {
      const start = k === 'hpRank' ? 1 : 0;
      for (let r = start; r < SAVE.statue[k]; r++) refund += b + r * 65;
      SAVE.statue[k] = start;
    }
    SAVE.gold += refund;
    AudioFX.click(); persistSave(); syncCurrencies(); renderStatueTab();
    showToast(`100% Free Reset! Refunded ${refund} 🪙`);
  });

  // Battle Controls
  function togglePause() {
    if (!RUN || RUN.ended || document.getElementById('modal-draft').classList.contains('open')) return;
    paused = !paused; syncControlLabels();
    if (paused) {
      openModal('⏸ Sanctuary Paused', 'Take a breath—your Guardians are holding the meadow.', [
        { label: '🏠 Retreat to Home', cls: '', onClick: () => { closeModal(); exitToHome(); } },
        { label: '▶ Resume', cls: 'gold', onClick: () => { closeModal(); paused = false; syncControlLabels(); } }
      ]);
    } else closeModal();
  }
  // ===== v7.3 SPIRIT CODEX, EVOLUTION RECIPES & HERO MASTERY MODAL =====
  const DEMON_TIPS = {
    boar: 'Charges straight down — sidestep or snare with Nature Binding!',
    imp: 'Fast flanker — Electrical Sparks & Fire Wall clear packs cleanly.',
    bat: 'Quick aerial swooper — keep moving until Frost Nova is primed.',
    golem: 'Armored Elite — crack its Grumpy Shield with S2/S3 or Rune Casting!',
    grumble: 'Watch for Lantern Cross safe corners & Dash to parry his Gloom Orbs!',
    empress: 'Step inside her Hollow Jade Ring (or Dash through) to plant & channel S3!',
  };
  function openCodexModal(activeTab = 'evos', resumeOnClose = null) {
    if (RUN && RUN.ended) return;
    ensureCodexState();
    releaseJoystick();
    const wasRunning = resumeOnClose !== null ? resumeOnClose : !!(RUN && !RUN.ended && !paused);
    if (RUN && !RUN.ended && !paused) { paused = true; syncControlLabels(); }
    const discCount = LEGENDARY_EVOLUTIONS.filter(l => SAVE.codex.discoveredEvos[l.id]).length;
    const totalEvos = LEGENDARY_EVOLUTIONS.length;

    const tabBtn = (id, lbl) => `<button type="button" class="comic-btn ${activeTab === id ? 'gold' : ''}" data-codex-tab="${id}" style="flex:1; padding:6px 4px; font-size:11px;">${lbl}</button>`;
    let contentHtml = '';

    if (activeTab === 'evos') {
      const combos = LEGENDARY_EVOLUTIONS.filter(l => !l.heroId);
      const heroLegs = LEGENDARY_EVOLUTIONS.filter(l => l.heroId);
      const renderCard = (leg) => {
        const unlocked = !!SAVE.codex.discoveredEvos[leg.id];
        return `<div style="padding:7px 9px; border-radius:10px; border:2px solid ${unlocked ? '#EAB308' : '#CBD5E1'}; background:${unlocked ? '#FEF9C3' : '#F8FAFC'}; margin-bottom:6px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
            <strong style="font-size:12px; color:${unlocked ? '#854D0E' : '#334155'};">${leg.name}</strong>
            <span style="font-size:10px; font-weight:900; padding:2px 6px; border-radius:99px; background:${unlocked ? '#CA8A04' : '#64748B'}; color:#FFF;">${unlocked ? '★ FOUND' : '🔒 RECIPE'}</span>
          </div>
          <div style="font-size:10.5px; font-weight:800; color:#B45309; margin-top:2px;">Recipe: ${leg.recipeHint}</div>
          <div style="font-size:11px; color:#475569; margin-top:2px; line-height:1.3;">${leg.desc}</div>
        </div>`;
      };
      contentHtml = `<div style="font-size:11px; font-weight:900; color:#92400E; margin:4px 0 6px;">⚡ COMBO ★ LEGENDARIES (${combos.filter(l => SAVE.codex.discoveredEvos[l.id]).length}/${combos.length})</div>`
        + combos.map(renderCard).join('')
        + `<div style="font-size:11px; font-weight:900; color:#92400E; margin:10px 0 6px;">👑 HERO-SPECIFIC ★ LEGENDARIES (${heroLegs.filter(l => SAVE.codex.discoveredEvos[l.id]).length}/${heroLegs.length})</div>`
        + heroLegs.map(renderCard).join('');
    } else if (activeTab === 'bestiary') {
      contentHtml = Object.entries(DEMON_DEFS).map(([k, d]) => {
        const cnt = SAVE.codex.purifiedByType[k] || 0;
        return `<div style="display:flex; align-items:center; gap:8px; padding:7px; border-radius:10px; border:2px solid #141418; background:#FFF; margin-bottom:6px; text-align:left;">
          <img src="${ASSETS_DATA[d.sprite]}" alt="${d.name}" style="width:36px; height:36px; object-fit:contain; background:#1F2937; border-radius:8px; padding:2px;">
          <span style="font-size:13px; font-weight:900; color:#10B981;">→</span>
          <img src="${ASSETS_DATA[d.spirit]}" alt="${d.spiritName}" style="width:36px; height:36px; object-fit:contain; background:#ECFDF5; border-radius:8px; padding:2px;">
          <div style="flex:1; min-width:0;">
            <div style="display:flex; justify-content:space-between; font-size:11.5px; font-weight:900;">
              <span>${d.name} → ${d.spiritName}</span>
              <span style="color:#059669;">✨ ${cnt}</span>
            </div>
            <div style="font-size:10.5px; color:#4B5563; margin-top:2px; line-height:1.25;">${DEMON_TIPS[k] || ''}</div>
          </div>
        </div>`;
      }).join('');
    } else if (activeTab === 'records') {
      const lb = Array.isArray(SAVE.leaderboard) ? SAVE.leaderboard : [];
      const rows = lb.length ? lb.map((r, idx) => {
        const hDef = GUARDIAN_DEFS.find(h => h.id === r.heroId);
        const mTag = r.mode === 'bossrush' ? '👑 Boss Rush' : r.mode === 'endless' ? '♾️ Endless' : '⚔️ Story';
        return `<div style="display:flex; align-items:center; gap:7px; padding:6px 8px; border-radius:9px; border:2px solid ${idx === 0 ? '#EAB308' : '#CBD5E1'}; background:${idx === 0 ? '#FEF9C3' : '#FFF'}; margin-bottom:5px; text-align:left;">
          <strong style="font-size:13px; width:20px; color:#92400E;">#${idx + 1}</strong>
          ${hDef ? `<img src="${ASSETS_DATA[hDef.sprite]}" style="width:28px; height:28px; object-fit:contain; background:#30353B; border-radius:6px;">` : ''}
          <div style="flex:1; min-width:0;">
            <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:900;">
              <span>${r.heroName} • ${mTag}</span>
              <span style="color:#15803D;">S${r.stageId} W${r.wave}${r.victory ? ' ★' : ''}</span>
            </div>
            <div style="font-size:10px; color:#475569; margin-top:1px;">✨ ${r.purified} Freed • ⚔️ x${r.peakThreat} ${r.daily ? `• ${r.daily}` : ''} • ${r.date}</div>
          </div>
        </div>`;
      }).join('') : '<div style="text-align:center; padding:18px; font-size:12px; color:#64748B;">Complete a run to log your first record on the leaderboard!</div>';
      contentHtml = `<div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:8px; font-size:11.5px;">
        <div class="comic-box" style="padding:6px; background:#FEF3C7;">👑 Best Boss Rush:<br><strong>Wave ${SAVE.bestBossRush || 0} / 10</strong></div>
        <div class="comic-box" style="padding:6px; background:#E0F2FE;">♾️ Best Endless:<br><strong>Wave ${SAVE.bestEndless || 0}</strong></div>
      </div>
      <div style="font-size:11px; font-weight:900; color:#92400E; margin-bottom:6px;">🏆 TOP 8 RUN HISTORY</div>` + rows;
    } else {
      const petCards = PYTHONIA_PETS.map(p => `<div style="display:flex; align-items:center; gap:8px; padding:7px; border-radius:10px; border:2px solid ${p.accent}; background:#FFF; margin-bottom:6px; text-align:left;">
        <img src="${ASSETS_DATA[p.sprite]}" alt="${p.name}" style="width:38px; height:38px; object-fit:contain; background:#1E293B; border-radius:8px; padding:2px;">
        <div style="flex:1;">
          <div style="font-size:12px; font-weight:900;">${p.name} <span style="font-size:10px; background:#141418; color:${p.accent}; padding:1px 6px; border-radius:6px;">${p.tag}</span></div>
          <div style="font-size:10.5px; color:#4B5563; margin-top:2px;">Unlocks Wave 10+ • Inherits 10% (+5%/lv) Hero stats • Stand in circle 2.2s to revive.</div>
        </div>
      </div>`).join('');
      const masteryCards = GUARDIAN_DEFS.map(h => {
        const hm = getHeroMastery(h.id);
        const pct = hm.tier >= 3 ? 100 : Math.min(100, Math.round((hm.freed / hm.nextReq) * 100));
        return `<div style="display:flex; align-items:center; gap:7px; padding:6px 8px; border-radius:9px; border:2px solid #CBD5E1; background:#FFFBEB; margin-bottom:5px; text-align:left;">
          <img src="${ASSETS_DATA[h.sprite]}" alt="${h.name}" style="width:30px; height:30px; object-fit:contain; background:#30353B; border-radius:6px;">
          <div style="flex:1;">
            <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:900;">
              <span>${h.name} ${hm.badge}</span>
              <span style="color:#92400E;">${hm.label} (${hm.freed}/${hm.nextReq})</span>
            </div>
            <div style="height:5px; background:#E5E7EB; border-radius:99px; overflow:hidden; margin-top:3px;">
              <div style="height:100%; width:${pct}%; background:#F59E0B;"></div>
            </div>
          </div>
        </div>`;
      }).join('');
      contentHtml = `<div style="font-size:11px; font-weight:900; color:#92400E; margin:2px 0 6px;">🎖️ HERO MASTERY (50: +5% Pow • 200: +15 MP &amp; +1 Reroll • 500: -10% Channel + Aura)</div>`
        + masteryCards
        + `<div style="font-size:11px; font-weight:900; color:#047857; margin:10px 0 6px;">🐾 PYTHONIA PETS (WAVE 10+)</div>`
        + petCards;
    }

    openModal(
      '📖 Spirit Codex & Mastery',
      `<div style="display:flex; gap:4px; margin-bottom:8px; flex-wrap:wrap;">
        ${tabBtn('evos', `🌟 Recipes (${discCount}/${totalEvos})`)}
        ${tabBtn('bestiary', '👻 Bestiary')}
        ${tabBtn('mastery', '🎖️ Mastery')}
        ${tabBtn('records', '🏆 Records')}
      </div>
      <div style="max-height:54vh; overflow-y:auto; padding-right:2px;">${contentHtml}</div>`,
      [{ label: (RUN && !RUN.ended) ? '▶ Resume Battle' : 'Close', cls: 'gold', onClick: () => { closeModal(); if (RUN && !RUN.ended && !document.getElementById('modal-draft').classList.contains('open')) { paused = false; syncControlLabels(); } } }]
    );
    document.querySelectorAll('[data-codex-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-codex-tab');
        closeModal();
        openCodexModal(nextTab, wasRunning);
      });
    });
  }

  // ===== v7.4 SAVE / LOAD MANAGER MODAL (LOCAL + JSON FILE + COPY/PASTE CODE) =====
  function openSaveManagerModal() {
    const wasRunning = !!(RUN && !RUN.ended && !paused);
    if (wasRunning) { releaseJoystick(); paused = true; syncControlLabels(); }
    const hasRun = !!(SAVE.activeRun && SAVE.activeRun.wave >= 1);
    const savedTime = SAVE.activeRun && SAVE.activeRun.savedAt ? new Date(SAVE.activeRun.savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'None';
    openModal(
      '💾 Save & Load Game',
      `<div style="text-align:left; font-size:12px;">
        <div class="comic-box" style="padding:8px; background:#F0FDF4; margin-bottom:8px;">
          <div><strong>Auto-Save Active:</strong> Heroes, Jewels, Mastery, Codex, Leaderboard &amp; Wave Checkpoints auto-save to this browser.</div>
          <div style="margin-top:4px; font-size:11px; color:#166534;">
            Saved Run: <strong>${hasRun ? `Stage ${SAVE.activeRun.stageId} • Wave ${SAVE.activeRun.wave} (${savedTime})` : 'None'}</strong> &nbsp;|&nbsp; Total Freed: <strong>${SAVE.totalPurified || 0}</strong>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:8px;">
          <button type="button" class="comic-btn gold" id="save-act-now" style="padding:8px; font-size:12px;">💾 Save Now</button>
          <button type="button" class="comic-btn" id="save-act-download" style="padding:8px; font-size:12px; background:#E0F2FE; color:#075985;">📤 Export .json</button>
          <button type="button" class="comic-btn" id="save-act-copy" style="padding:8px; font-size:12px;">📋 Copy Code</button>
          <label class="comic-btn" style="padding:8px; font-size:12px; cursor:pointer; justify-content:center; background:#DCFCE7; color:#166534;">
            📥 Import .json
            <input type="file" id="save-act-file" accept=".json,application/json" style="display:none;">
          </label>
        </div>
        <div style="font-size:11px; font-weight:800; margin-bottom:4px;">Or Paste Save Code to Restore:</div>
        <div style="display:flex; gap:5px; margin-bottom:8px;">
          <input type="text" id="save-paste-input" placeholder="Paste JSON save code here..." style="flex:1; padding:6px 8px; border:2px solid #141418; border-radius:8px; font-size:11px;">
          <button type="button" class="comic-btn" id="save-act-paste" style="padding:6px 10px; font-size:11px;">Load</button>
        </div>
        <button type="button" class="comic-btn" id="save-act-reset" style="width:100%; padding:6px; font-size:11px; background:#FEE2E2; color:#991B1B; border-color:#DC2626;">🗑️ Reset All Save Data</button>
      </div>`,
      [{ label: wasRunning ? '▶ Resume Battle' : 'Close', cls: 'gold', onClick: () => { closeModal(); if (wasRunning && RUN && !RUN.ended) { paused = false; syncControlLabels(); } } }]
    );
    const applyImportedJson = (rawText) => {
      try {
        const parsed = JSON.parse(rawText.trim());
        if (!parsed || typeof parsed !== 'object' || !parsed.heroes) throw new Error('Invalid save format');
        const base = defaultSave();
        const merged = Object.assign({}, base, parsed);
        ['statue', 'heroes', 'chests', 'bestWave', 'stars', 'runes', 'codex', 'mastery'].forEach(k => {
          if (parsed[k] && typeof parsed[k] === 'object') merged[k] = Object.assign({}, base[k], parsed[k]);
        });
        SAVE = merged;
        persistSave();
        syncCurrencies();
        syncDailyAndResumeUI();
        closeModal();
        showToast('✅ Save Data Restored!');
      } catch (e) {
        showToast('❌ Invalid save file or code.');
      }
    };
    document.getElementById('save-act-now').addEventListener('click', () => {
      if (RUN && !RUN.ended) captureActiveRunSnapshot(false);
      else { persistSave(); showToast('💾 Progress Saved to Browser!'); }
      syncDailyAndResumeUI();
    });
    document.getElementById('save-act-download').addEventListener('click', () => {
      if (RUN && !RUN.ended) captureActiveRunSnapshot(true);
      const blob = new Blob([JSON.stringify(SAVE, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `demons_must_purify_save_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('📤 Backup .json downloaded!');
    });
    document.getElementById('save-act-copy').addEventListener('click', () => {
      if (RUN && !RUN.ended) captureActiveRunSnapshot(true);
      const txt = JSON.stringify(SAVE);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast('📋 Save code copied!')).catch(() => showToast('Copy blocked — use Export .json'));
      } else {
        showToast('Use Export .json on this browser');
      }
    });
    document.getElementById('save-act-file').addEventListener('change', (ev) => {
      const f = ev.target.files && ev.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => applyImportedJson(String(r.result || ''));
      r.readAsText(f);
    });
    document.getElementById('save-act-paste').addEventListener('click', () => {
      const val = document.getElementById('save-paste-input').value;
      if (val) applyImportedJson(val);
    });
    let resetArmed = false;
    document.getElementById('save-act-reset').addEventListener('click', (ev) => {
      if (!resetArmed) {
        resetArmed = true;
        ev.currentTarget.textContent = '⚠️ Tap Again to Confirm Full Reset';
        return;
      }
      SAVE = defaultSave();
      persistSave();
      syncCurrencies();
      syncDailyAndResumeUI();
      closeModal();
      showToast('🔄 Save data reset to fresh start.');
    });
  }

  document.getElementById('btn-codex-home').addEventListener('click', () => openCodexModal('evos'));
  document.getElementById('btn-codex-mob').addEventListener('click', () => openCodexModal('evos'));
  document.getElementById('desk-btn-codex').addEventListener('click', () => openCodexModal('evos'));
  document.getElementById('btn-save-home').addEventListener('click', openSaveManagerModal);
  document.getElementById('desk-btn-save').addEventListener('click', openSaveManagerModal);
  document.getElementById('btn-daily-toggle').addEventListener('click', () => {
    SAVE.dailyEnabled = !SAVE.dailyEnabled;
    persistSave();
    syncDailyAndResumeUI();
    const mod = getTodayDailyModifier();
    showToast(SAVE.dailyEnabled ? `🎯 Daily ON: ${mod.name} — ${mod.desc}` : 'Daily Challenge OFF');
  });
  document.getElementById('btn-resume-run').addEventListener('click', resumeSavedRun);
  document.getElementById('btn-discard-run').addEventListener('click', () => {
    SAVE.activeRun = null;
    persistSave();
    syncDailyAndResumeUI();
    showToast('🗑️ Saved run discarded.');
  });
  syncDailyAndResumeUI();
  document.getElementById('btn-pause').addEventListener('click', togglePause);
  document.getElementById('desk-btn-pause').addEventListener('click', togglePause);

  function toggleSpeed() {
    AudioFX.click();
    speedMult = speedMult === 1 ? 2 : 1;
    syncControlLabels();
  }
  document.getElementById('btn-speed').addEventListener('click', toggleSpeed);
  document.getElementById('desk-btn-speed').addEventListener('click', toggleSpeed);

  function toggleMute() {
    AudioFX.toggleMute();
    syncControlLabels();
  }
  document.getElementById('btn-mute-mob').addEventListener('click', toggleMute);
  document.getElementById('desk-btn-mute').addEventListener('click', toggleMute);
  document.getElementById('desk-btn-home').addEventListener('click', () => { if (RUN) exitToHome(); });

  // v3.2: Kindness Pulse consolidated into Golden Fever & S2/S3
  document.getElementById('btn-jewel-stats').addEventListener('click', () => {
    if (!RUN || RUN.ended || document.getElementById('modal-draft').classList.contains('open')) return;
    releaseJoystick();
    const jt = getJewelTotals();
    const syns = getActiveSynergies();
    paused = true;
    syncControlLabels();
    openModal('💎 Live Jewel & Synergy Stats',
      `<div><strong>Jewel Bonuses:</strong> +${jt.power}% Purify, +${jt.speed}% Tempo, +${jt.crit}% Crit Joy, +${jt.hp} HP</div>
       <div style="margin-top:8px;"><strong>Active Synergies:</strong><br>${syns.length ? syns.map(s => `★ ${s.name}: ${s.bonus}`).join('<br>') : 'None active yet (pair 2 Guardians of the same Faction).'}</div>`,
      [{ label: 'Resume Battle', cls: 'gold', onClick: () => { closeModal(); paused = false; syncControlLabels(); } }]
    );
  });

  // Draft Refresh & Take All
  document.getElementById('btn-draft-refresh').addEventListener('click', () => {
    if (!RUN || RUN.refreshLeft <= 0) return;
    RUN.refreshLeft -= 1;
    RUN.draftOptions = generateDraftOptions(RUN.draftMode);
    AudioFX.click();
    renderDraftModal();
  });
  document.getElementById('btn-draft-all').addEventListener('click', () => {
    if (!RUN || RUN.allLeft <= 0) return;
    RUN.allLeft -= 1;
    applyDraftPick(0, true);
    showToast('🌟 Took All 3 Kindness Blessings!');
  });

  // v3.3 TRUE TWO-THUMB MOBILE MULTI-TOUCH: Trigger on pointerdown (works while steering!) + keyboard click fallback
  function bindMultiTouchAction(id, fn) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('pointerdown', e => {
      e.preventDefault();
      e.stopPropagation();
      fn();
    });
    el.addEventListener('click', e => {
      if (e.detail === 0) fn(); // Keyboard Enter/Space activation only (prevents double-fire on touch/mouse)
    });
  }
  bindMultiTouchAction('act-btn-dash', triggerDash);
  bindMultiTouchAction('act-btn-s1', () => castHeroActionSkill(1));
  bindMultiTouchAction('act-btn-s2', () => castHeroActionSkill(2));
  bindMultiTouchAction('act-btn-s3', () => castHeroActionSkill(3));
  bindMultiTouchAction('act-btn-fever', triggerGoldenFever);
  // v3.2: Dead v2.x listeners purged

  // v3.2 BOLD INNOVATION: Floating Analog Virtual Joystick (Drag) + Quick Tap-to-Move!
  const JOY = { active: false, dragging: false, pointerId: null, ox: 0, oy: 0, cx: 0, cy: 0, dx: 0, dy: 0, maxR: 54 };
  function canvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return { x: LOG_W / 2, y: LOG_H / 2 };
    return {
      x: ((e.clientX - rect.left) / rect.width) * LOG_W,
      y: ((e.clientY - rect.top) / rect.height) * LOG_H,
    };
  }
  canvas.addEventListener('pointerdown', e => {
    if (!RUN || RUN.ended || JOY.active) return;
    AudioFX.init();
    const pt = canvasCoords(e);
    if (RUN.tdMode && RUN.tdPads && RUN.tdPads.length > 0) {
      const hitPad = RUN.tdPads.find(p => Math.hypot(p.x - pt.x, p.y - pt.y) <= 44);
      if (hitPad) {
        openTdBuildBar(hitPad.id);
        return;
      }
      if (RUN.tdSelectedPad >= 0) closeTdBuildBar();
    }
    if (paused) return;
    JOY.active = true;
    JOY.dragging = false;
    JOY.pointerId = e.pointerId;
    JOY.ox = pt.x; JOY.oy = pt.y;
    JOY.cx = pt.x; JOY.cy = pt.y;
    JOY.dx = 0; JOY.dy = 0;
    pointerDragging = true;
  });
  window.addEventListener('pointermove', e => {
    if (!JOY.active || e.pointerId !== JOY.pointerId || !RUN || paused || RUN.ended) return;
    const pt = canvasCoords(e);
    const rx = pt.x - JOY.ox, ry = pt.y - JOY.oy;
    const dist = Math.hypot(rx, ry);
    if (dist > 10) {
      JOY.dragging = true;
      RUN.moveTarget = null;
      const clamped = Math.min(dist, JOY.maxR);
      JOY.cx = JOY.ox + (rx / dist) * clamped;
      JOY.cy = JOY.oy + (ry / dist) * clamped;
      JOY.dx = rx / dist;
      JOY.dy = ry / dist;
    } else {
      JOY.cx = pt.x; JOY.cy = pt.y;
      JOY.dx = 0; JOY.dy = 0;
    }
  });
  function releaseJoystick(e) {
    if (e && typeof e.pointerId === 'number' && JOY.pointerId !== null && e.pointerId !== JOY.pointerId) return;
    if (JOY.active && !JOY.dragging && RUN && !paused && !RUN.ended) {
      const abTap = getArenaBounds();
      RUN.moveTarget = {
        x: Math.max(abTap.minX, Math.min(abTap.maxX, JOY.ox)),
        y: Math.max(abTap.minY, Math.min(abTap.maxY, JOY.oy)),
      };
      RUN.rings.push({ x: RUN.moveTarget.x, y: RUN.moveTarget.y, r: 6, maxR: 30, color: '#FACC15', t: 0, dur: 0.24 });
    }
    // v3.3: No pointerCapture lock -> right thumb taps buttons freely while left thumb steers!
    JOY.active = false;
    JOY.dragging = false;
    JOY.pointerId = null;
    JOY.dx = 0; JOY.dy = 0;
    pointerDragging = false;
  }
  window.addEventListener('pointerup', releaseJoystick);
  window.addEventListener('pointercancel', releaseJoystick);

  // FIX 2 (MWG v1.0.4): Auto-pause battle & suspend audio when tab/phone goes background!
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      releaseJoystick();
      Object.keys(KEYS).forEach(k => { KEYS[k] = false; });
      AudioFX.suspend();
      if (RUN && !RUN.ended && !paused) {
        paused = true;
        syncControlLabels();
        if (!document.getElementById('modal-draft').classList.contains('open') &&
            !document.getElementById('modal-generic').classList.contains('open')) {
          openModal(
            '⏸ Battle Paused',
            '<div style="text-align:center; font-size:13px;">Paused automatically while you stepped away. Ready to jump back in?</div>',
            [
              { label: '🏠 Home', cls: '', onClick: () => { closeModal(); exitToHome(); } },
              { label: '▶ Resume Battle', cls: 'gold', onClick: () => { closeModal(); AudioFX.init(); paused = false; syncControlLabels(); } }
            ]
          );
        }
      }
    }
  });
  window.addEventListener('blur', () => {
    releaseJoystick();
    Object.keys(KEYS).forEach(k => { KEYS[k] = false; });
  });

  // Desktop Keyboard Controls (Enter/Space on Splash, Esc Modal/Pause, WASD Move, Shift Dash, 1-3 Skills, F Fever)
  window.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return;
    const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;

    const splashEl = document.getElementById('screen-splash');
    const splashVisible = splashEl && splashEl.style.display !== 'none';
    if (splashVisible) {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        enterSanctuary();
      }
      return;
    }

    const genericOpen = document.getElementById('modal-generic') && document.getElementById('modal-generic').classList.contains('open');
    const draftOpen = document.getElementById('modal-draft') && document.getElementById('modal-draft').classList.contains('open');
    if (genericOpen) {
      if (e.code === 'Escape') {
        e.preventDefault();
        document.getElementById('modal-close-btn').click();
      }
      return;
    }
    if (draftOpen) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (performance.now() - draftOpenedAt < 220) return;
      let pickIdx = -1;
      if (e.key === '1' || e.code === 'Digit1' || e.code === 'Numpad1') pickIdx = 0;
      else if (e.key === '2' || e.code === 'Digit2' || e.code === 'Numpad2') pickIdx = 1;
      else if (e.key === '3' || e.code === 'Digit3' || e.code === 'Numpad3') pickIdx = 2;
      if (pickIdx >= 0 && RUN && Array.isArray(RUN.draftOptions) && pickIdx < RUN.draftOptions.length) {
        e.preventDefault();
        applyDraftPick(pickIdx);
        return;
      }
      if ((e.key === 'r' || e.key === 'R') && RUN && RUN.refreshLeft > 0) {
        e.preventDefault();
        document.getElementById('btn-draft-refresh').click();
        return;
      }
      if ((e.key === 'a' || e.key === 'A') && RUN && RUN.allLeft > 0 && RUN.draftMode === 'upgrade') {
        e.preventDefault();
        document.getElementById('btn-draft-all').click();
        return;
      }
      return;
    }
    KEYS[e.code] = true;
    if (e.key) {
      const kl = e.key.toLowerCase();
      if (kl === 'w') KEYS['KeyW'] = true;
      else if (kl === 'a') KEYS['KeyA'] = true;
      else if (kl === 's') KEYS['KeyS'] = true;
      else if (kl === 'd') KEYS['KeyD'] = true;
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if (e.code === 'Space' || e.code === 'Escape') togglePause();
    if (e.key === '1' || e.key === 'e' || e.key === 'E') castHeroActionSkill(1);
    if (e.key === '2' || e.key === 'q' || e.key === 'Q') castHeroActionSkill(2);
    if (e.key === '3' || e.key === 'r' || e.key === 'R') castHeroActionSkill(3);
    if (e.key === 'f' || e.key === 'F') triggerGoldenFever();
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') triggerDash();
  });
  window.addEventListener('keyup', e => {
    KEYS[e.code] = false;
    if (e.key) {
      const kl = e.key.toLowerCase();
      if (kl === 'w') KEYS['KeyW'] = false;
      else if (kl === 'a') KEYS['KeyA'] = false;
      else if (kl === 's') KEYS['KeyS'] = false;
      else if (kl === 'd') KEYS['KeyD'] = false;
    }
  });

  // Boot
  window.onload = () => {
    initStaticImages();
    syncCurrencies();
    switchHomeTab('battle');
    syncControlLabels();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(loop);
    // Support ?autostart=1 for instant entry into Sanctuary / Battle
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        enterSanctuary();
        const wParam = parseInt(params.get('wave') || '1', 10);
        startRun(SAVE.selectedStage);
        if (RUN && Number.isFinite(wParam) && wParam >= 1 && wParam <= 30) {
          RUN.startWave = wParam;
        }
        if (params.get('stress') === '1' && RUN) {
          ['elecSparks', 'natureBind', 'fireWall', 'runeCast', 'frostNova', 'starfallRain'].forEach(k => {
            RUN.evos[k] = 3;
            RUN.elemCds[k] = 0.05;
          });
          RUN.fever = 100;
          RUN.overdriveTimer = 8;
          RUN.pickups.push({ kind: 'combo_star', x: 165, y: 465, t: 0, dur: 14 });
        }
      }
    } catch {}
  };
})();
