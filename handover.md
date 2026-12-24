# Handover: Demons Must Purify

- Last Updated: 2026-12-24 10:50 MYT
- Status: Active — Live on GitHub Pages with Draft `1`/`2`/`3` Keyboard Shortcuts (`https://avescheong.github.io/Hero_Kai_Demons_Must_Purify/`)
- Workspace: `Hero_Kai_Demons_Must_Purify` (from Google Drive `010. Demons must purify`)

## 1. Build Objective & Scope
Build **Demons Must Purify**, a zero-violence, zero-blood, zero-pay-to-win mobile & desktop solo action-roguelike inspired by Monster Must Die.

## 2. Completed Milestones & Verification Proof
- **v7.5–v7.8:** Custom 720×1280 WebP Hero Kai + String + 7 Kindness Guardians key art splash, optical VFX polish, Sanctuary Gameplay Menu (`#screen-home`), Combat Telemetry HUD & Boss Bar (`#boss-hud-bar`, `#hud-pet-pill`, `#danger-vignette`, `#wave-banner-toast`), and After-Effects Comic Spell VFX overhaul for all 6 elemental spells (`firewall`, `sparks`, `vines`, `rune`, `frostnova`, `starfall`).
- **v8.0 (Cold-Check Council v2.0 11/11 Fixes + Balance + Hero Polish):** Fixed P0 Retreat → Resume reward dupe, P1 Codex `demon.archetype`, P1 Droplet `slowFactor`, P1 Daily Modifiers (`golden_surge`, `arcane_focus`, `spirit_harmony`), P1 Momo ranged `healWave`, P1 Story chest guard on Boss Rush, P1 modal/input keydown hijack, P2 resume/Twin Cast/defeat wave display, `calcPowerDirector()` HP cap 1.85×, mobile joystick coyote-time (45 px/s + 0.12s), Boss hazard cap <= 4, `ctx.imageSmoothingQuality = 'high'`, and additive cast rim halo.
- **v8.1 (Dash Afterimage Ghost Trail & Squash-and-Stretch Juice):** FIFO-capped (<= 12) evenly spaced (0.028s, `afterimageCd`) 8-frame walk/cast cell ghost silhouettes with additive elemental halo ovals & directional speed-line streaks, Dash launch squash-and-stretch (1.24/0.80), takeoff ring, landing micro-pop (0.88/1.14), cast spring kicks, and `endRun()` cleanup.
- **v8.1 Split-Asset Portable Web Release:** `index.html` (23,042 B, < 500 KB ceiling), `css/styles.css` (49,705 B), `js/game.js` (354,508 B), 56 extracted `assets/*.webp` (1,678,568 B, 0 remaining inline `data:image/` URIs), `netlify.toml`, `_redirects`, `.gitignore`, `scripts/verify_release.js`, and `ANTIGRAVITY_HANDOVER.md`.
- **GitHub Check-In (`main`):** Extracted clean v8.1 release into `Hero_Kai_Demons_Must_Purify`, hardened `.gitignore` (`Thumbs.db`, `.env`, `.env.*`), converted continuity docs (`agent.md`, `MEMORY.md`, `handover.md`), and pushed initial commit `cea2962` (67 files) to `https://github.com/avescheong/Hero_Kai_Demons_Must_Purify.git` with the Drive export `.zip` ignored.
- **GitHub Pages Setup:** Added `.nojekyll`, `README.md` with Play Now link, and WebP favicon + Open Graph metadata in `index.html` (`615fcc0`). GitHub Pages (`main` / root) and repo About metadata are enabled and live at `https://avescheong.github.io/Hero_Kai_Demons_Must_Purify/` (HTTP 200).
- **Draft Card Keyboard Shortcuts:** Added `1`/`2`/`3` (and Numpad `1`/`2`/`3`) card selection across Solo Hero, Guardian Recruit, Pythonia Pet, and Skill Evolution drafts with a 220ms open/refresh debounce, clean `draftOpen` early-return guard (so combat keys never fire behind the modal), `[1]`/`[2]`/`[3]` corner keycap badges, `R`/`A` button key hints (hidden on touch-only devices), and updated side-console/`README.md` shortcuts.
- **Verification Proof:** `node --check js/game.js` rc=0, `node scripts/verify_release.js` PASS (56 assets verified on disk), hygiene scan 0 findings, prior ZIP SHA-256 `a2c38c6f74c999d9f6130aa70afed0fef290833b8c7985a5d444cb2c705aa53b`.

## 3. Project File Inventory
- `.nojekyll` — Disables Jekyll on GitHub Pages so static files/assets serve directly
- `README.md` — Repo landing page with logo, Play Now GitHub Pages link, controls, and local run steps
- `index.html` — Lean split-asset entry point (with WebP favicon & Open Graph tags)
- `css/styles.css` — Extracted Sanctuary & Combat HUD stylesheet (49,705 B)
- `js/game.js` — Game loop, v8.0 fixes, v7.8 AE spell VFX, v8.1 Dash afterimage ghost trail (354,508 B)
- `assets/*.webp` — 56 optimized WebP sprite/map/UI assets
- `netlify.toml` & `_redirects` — Netlify SPA fallback & immutable `/assets/*` caching headers
- `.gitignore` — Excludes archives, ZIPs, chunks, PDFs, PSDs, `node_modules/`, OS metadata, and `.env*`
- `scripts/verify_release.js` — Automated asset & entry-point integrity check
- `ANTIGRAVITY_HANDOVER.md` — Portable release quickstart guide
- `agent.md` — Static project rules & boot router (Zone 1 Read-Only Core, verbatim from `agent.md.docx`)
- `MEMORY.md` — Live execution state (synced to v8.1 + Git staging)
- `handover.md` — Single canonical handover (synced to v8.1 + Git staging)

## 4. Open Questions & Blockers
- No active blockers.

## 5. Recommended Next Steps (Always 3)
1. **Playtest Live Build End-to-End:** Open `https://avescheong.github.io/Hero_Kai_Demons_Must_Purify/` on desktop & mobile to verify draft `1`/`2`/`3` (`R` Refresh, `A` Take All), Dash ghost trail pacing, Retreat → Resume, Boss Rush / 10, Momo `healWave`, Droplet slow, Daily Modifiers, and AE Fire Wall.
2. **Collect Further UX Tweaks:** Note any follow-up shortcut, HUD, or mobile-layout polish requests after playtesting.
3. **Optional Local Cleanup:** Archive or remove the ignored `010. Demons must purify-20261224T020126Z-1-001.zip` export once verified in Drive and GitHub.
