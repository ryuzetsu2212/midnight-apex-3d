// Bundles MIDNIGHT APEX 3D into:
// 1) ./dist/ (clean GitHub Pages static site)
// 2) single-file self-contained HTML artifact for instant offline preview!

import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('.');
const distDir = path.join(root, 'dist');
const artifactHtml = process.argv[2] || '';

fs.mkdirSync(distDir, { recursive: true });

// Bundle JS
const jsResult = await build({
  entryPoints: [path.join(root, 'src/main.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  write: false,
  legalComments: 'none',
});
const bundledJs = jsResult.outputFiles[0].text;
const css = fs.readFileSync(path.join(root, 'src/style.css'), 'utf8');
const htmlRaw = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// Write dist/ version (GitHub Pages ready)
fs.writeFileSync(path.join(distDir, 'bundle.js'), bundledJs);
fs.writeFileSync(path.join(distDir, 'style.css'), css);
fs.copyFileSync(path.join(root, 'manifest.json'), path.join(distDir, 'manifest.json'));
const distHtml = htmlRaw
  .replace('<link rel="stylesheet" href="src/style.css" />', '<link rel="stylesheet" href="style.css" />')
  .replace('<script type="module" src="src/main.js"></script>', '<script src="bundle.js"></script>');
fs.writeFileSync(path.join(distDir, 'index.html'), distHtml);

console.log(`Built dist/ — JS: ${(bundledJs.length / 1024).toFixed(1)} KB, CSS: ${(css.length / 1024).toFixed(1)} KB`);

// Write self-contained single-file HTML if path passed
if (artifactHtml) {
  const inlineHtml = htmlRaw
    .replace('<link rel="manifest" href="manifest.json" />', '')
    .replace('<link rel="stylesheet" href="src/style.css" />', () => `<style>${css}</style>`)
    .replace('<script type="module" src="src/main.js"></script>', () => `<script>${bundledJs}</script>`);
  fs.mkdirSync(path.dirname(artifactHtml), { recursive: true });
  fs.writeFileSync(artifactHtml, inlineHtml);
  console.log(`Built self-contained HTML: ${artifactHtml} (${(Buffer.byteLength(inlineHtml) / 1024).toFixed(1)} KB)`);
}
