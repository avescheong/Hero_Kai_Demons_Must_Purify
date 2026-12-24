# Demons Must Purify v8.1 — Portable Web Release

## Package Layout
- `index.html` — Lean split-asset entry point (`23,042` bytes)
- `css/styles.css` — Extracted Sanctuary & Combat HUD stylesheet (`49,705` bytes)
- `js/game.js` — Game loop, v8.0 Cold-Check fixes, v7.8 AE spell VFX, v8.1 Dash afterimage ghost trail (`354,508` bytes)
- `assets/*.webp` — 56 extracted WebP images (`1,678,568` bytes total; `splash_key_art_9x16.webp` + 8-frame character & pet sheets)
- `netlify.toml` & `_redirects` — SPA fallback + immutable `/assets/*` caching headers
- `.gitignore` — Excludes archives, ZIPs, chunks, PDFs, PSDs, and `node_modules/`
- `scripts/verify_release.js` — Asset integrity check (`node scripts/verify_release.js`)

## Quick Local Run
Serve over HTTP (do not open via `file://` if testing service/browser policies):
```bash
npx serve .
# or
python3 -m http.server 8080
```

## Netlify Deploy
Drag and drop this unzipped folder into Netlify Drop, or connect the repository root — `netlify.toml` and `_redirects` are preconfigured.

## Verification
```bash
node --check js/game.js
node scripts/verify_release.js
```
