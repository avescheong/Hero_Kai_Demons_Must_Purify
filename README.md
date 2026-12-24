<p align="center">
  <img src="assets/logo_demons_must_purify.webp" alt="Demons Must Purify" width="320">
</p>

<h1 align="center">Demons Must Purify — Comic-Ink Kindness TD (v8.1)</h1>

<p align="center">
  Zero-violence, zero-blood, zero-pay-to-win roguelike kindness tower defense for mobile &amp; desktop browsers.
</p>

<p align="center">
  <a href="https://avescheong.github.io/Hero_Kai_Demons_Must_Purify/">
    <strong>&#9654;&#xFE0F; Play Now on GitHub Pages</strong>
  </a>
</p>

---

## Highlights
- **Zero-Violence Kindness Loop:** Fill every demon's golden Purification Meter and transform them into smiling Kindness Spirits floating upward with warm speech bubbles.
- **Hero Kai &amp; 7 Kindness Guardians:** Assemble up to 4 auto-casting Guardians around the Lotus Summoning Sanctuary, complete with 8-frame WebP sprites, Dash afterimage ghost trails, and squash-and-stretch combat feel.
- **6 Elemental Spells &amp; Duo Synergies:** Cast `firewall`, `sparks`, `vines`, `rune`, `frostnova`, and `starfall` with After-Effects comic VFX, 3-card Roguelike Blessing drafts, and permanent Starlight Talents.
- **Modes &amp; Telemetry:** Story waves, Boss Rush, Daily Modifiers (`golden_surge`, `arcane_focus`, `spirit_harmony`), Sanctuary menu, Boss HUD bar, and Spirit Codex.
- **Lean Split-Asset Web Release:** Self-contained HTML5 + Canvas 2D + CSS + Web Audio API with 56 optimized WebP assets (~2 MB total).

## Controls
| Action | Desktop | Mobile |
| --- | --- | --- |
| Move | `WASD` / Tap | Virtual joystick (with coyote-time) |
| Dash | `Shift` | Dash button |
| Skill 1 (20 MP) | `1` / `E` | Skill button 1 |
| Skill 2 (35 MP) | `2` / `Q` | Skill button 2 |
| Skill 3 (50 MP) | `3` / `R` | Skill button 3 |
| Golden Fever | `F` | Fever button |
| Pause / Resume | `Space` | Pause button |
| Draft Card | `1` / `2` / `3` | Tap card |
| Draft Refresh | `R` | Refresh button |
| Draft Take All | `A` | Take All button |

## Run Locally
Serve over HTTP rather than opening `index.html` via `file://`:

```bash
python -m http.server 8080
# or
npx serve .
```

Then open `http://localhost:8080`.

## Verification
```bash
node --check js/game.js
node scripts/verify_release.js
```
