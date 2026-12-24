# MEMORY.md - Live Execution State

- Last Updated: 2026-12-24 10:37 MYT
- Active Phase: v8.1 Split-Asset Portable Web Release — GitHub Pages Setup (`https://avescheong.github.io/Hero_Kai_Demons_Must_Purify/`)
- Current Blocker: None
- Last Gate Verdict: PASS (`node --check js/game.js` rc=0, `node scripts/verify_release.js` PASS, 56/56 split WebP assets verified, hygiene scan 0 findings, `index.html` 23,042 B pre-meta)
- Exact Resume Pointer: Enable GitHub Pages (`main` / root) and update repo About metadata at `https://github.com/avescheong/Hero_Kai_Demons_Must_Purify`, then verify live playability at `https://avescheong.github.io/Hero_Kai_Demons_Must_Purify/`.

## Completed Checkpoints (Do Not Redo)
- v3.0–v7.4.1 (prior snapshot `demons_must_purify_v7_4_1.html`).
- v7.5: Custom 720×1280 WebP Hero Kai + String + 7 Kindness Guardians key art splash + additive optical polish (`RUN.rings`, `RUN.slashes`, `RUN.projs`, `RUN.beams`).
- v7.6: Sanctuary Gameplay Menu (`#screen-home`) cinema polish (4-tier hierarchy, frosted topbar, spotlight boss pedestal, Mode Segmented Dock, dark-glass utility strip, collapsible Quick Wave Jump drawer).
- v7.7: Combat Telemetry HUD & Boss Bar (`#boss-hud-bar`, `#hud-pet-pill`, `#danger-vignette`, `#wave-banner-toast`, compact dual XP/Fever micro-bars, `resetBattleTelemetryUI()`).
- v7.8: After-Effects Comic Spell VFX Overhaul across all 6 elemental spells (`firewall`, `sparks`, `vines`, `rune`, `frostnova`, `starfall`) with `Number.isFinite` guards & single-build sparks path.
- v8.0 (`demons_must_purify_v8_0.html` — Cold-Check Council v2.0 11/11 Fixes + Balance + Hero Polish): P0 Retreat → Resume reward dupe fix, P1 Codex `demon.archetype`, P1 Droplet 25% `slowFactor`, P1 Daily Modifiers (`golden_surge`, `arcane_focus`, `spirit_harmony`), P1 Momo ranged `healWave`, P1 Boss Rush Story chest guard, P1 modal/input keydown hijack protection, P2 `dailyModId`/fever/pet HP resume & Twin Cast 0.55× lone-Boss echo, `calcPowerDirector()` HP cap 2.65× → 1.85×, mobile joystick coyote-time (45 px/s + 0.12s), Boss hazard cap <= 4, `ctx.imageSmoothingQuality = 'high'`, additive cast rim halo.
- v8.1 (`demons_must_purify_v8_1.html`, 2,664,823 B): FIFO-capped (<= 12) evenly spaced (0.028s, `afterimageCd`) 8-frame walk/cast cell Dash afterimage ghost trail with additive elemental halo ovals & directional speed-line streaks, Dash launch squash-and-stretch (1.24/0.80), takeoff ring, landing micro-pop (0.88/1.14), cast lunge/recover spring kicks, and `endRun()` clearing.
- v8.1 Portable Web Release ZIP (`demons_must_purify_v8_1_portable.zip`, 1,794,997 B / 1.71 MB, SHA-256 `a2c38c6f74c999d9f6130aa70afed0fef290833b8c7985a5d444cb2c705aa53b`): Split-asset layout (`index.html` 23,042 B, `css/styles.css` 49,705 B, `js/game.js` 354,508 B, 56 `assets/*.webp`, 0 inline `data:image/` URIs, `netlify.toml`, `_redirects`, `.gitignore`, `scripts/verify_release.js`, `ANTIGRAVITY_HANDOVER.md`).
- GitHub Check-In (`Hero_Kai_Demons_Must_Purify`): Extracted clean v8.1 portable web release + converted continuity docs (`agent.md`, `MEMORY.md`, `handover.md`), hardened `.gitignore` (`Thumbs.db`, `.env`, `.env.*`), verified `node --check` & `verify_release.js`, and created initial commit & push (`cea2962`) to `https://github.com/avescheong/Hero_Kai_Demons_Must_Purify.git` on `main` (Drive export `.zip` ignored).
- GitHub Pages Setup: Added `.nojekyll`, `README.md` with Play Now link, and WebP favicon + Open Graph metadata in `index.html` for `https://avescheong.github.io/Hero_Kai_Demons_Must_Purify/`.

## Verified Decisions & Environment Facts
- Zone 1 Lock: `agent.md` is Read-Only Core — never silently overwrite.
- Maintain 256×256 WebP 8-Frame Sprites (do NOT switch Heroes to SVG line art).
- Local repo tracks only the lean v8.1 split-asset web release + Markdown continuity docs; Google Drive export `.zip` remains ignored via `*.zip`.

## Dead Ends / Do-Not-Repeat
- Never bank `RUN.*Earned` in `exitToHome()` while keeping `SAVE.activeRun`.
- Never check `demon.type` instead of `demon.archetype` in Bestiary tracking.
- Never put `g.healWave` inside `if (g.def.role === 'melee')`.

## Next Queue
1. Enable GitHub Pages (`main` / `/ (root)`) and update the repo About section (description, website URL, topics) for `avescheong/Hero_Kai_Demons_Must_Purify`.
2. Playtest the live GitHub Pages build at `https://avescheong.github.io/Hero_Kai_Demons_Must_Purify/` end-to-end on phone & desktop (Dash ghost trail, Retreat → Resume, Boss Rush / 10, Momo `healWave`, Droplet slow, Daily Modifiers, AE Fire Wall).
3. Optional Local Cleanup: Archive or remove the ignored `010. Demons must purify-20261224T020126Z-1-001.zip` export once verified in Drive and GitHub.
