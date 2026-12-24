#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(root, 'js', 'game.js'), 'utf8');

if (!html.includes('css/styles.css') || !html.includes('js/game.js')) {
  throw new Error('index.html missing css/styles.css or js/game.js reference');
}

const m = js.match(/const\s+ASSETS_DATA\s*=\s*(\{[\s\S]*?\})\s*;/);
if (!m) throw new Error('ASSETS_DATA not found in js/game.js');
const assets = JSON.parse(m[1]);
const keys = Object.keys(assets);
let missing = 0;
for (const k of keys) {
  const rel = assets[k];
  if (typeof rel === 'string' && !rel.startsWith('data:')) {
    const p = path.join(root, rel);
    if (!fs.existsSync(p)) {
      console.error('MISSING ASSET:', k, rel);
      missing++;
    }
  }
}
if (missing > 0) process.exit(1);
console.log(`PASS: index.html=${Buffer.byteLength(html)}B, js/game.js=${Buffer.byteLength(js)}B, ${keys.length} assets verified on disk.`);
