// Bundles MIDNIGHT APEX 3D into ./docs/ (GitHub Pages root) including real .GLB models, Draco WASM & real audio!

import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('.');
const outDir = path.join(root, 'docs');

fs.mkdirSync(outDir, { recursive: true });

// Bundle JS as native ES module (required by Three.js r188 DRACOLoader import.meta.url)
const jsResult = await build({
  entryPoints: [path.join(root, 'src/main.js')],
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2020'],
  write: false,
  legalComments: 'none',
});
const bundledJs = jsResult.outputFiles[0].text;
const css = fs.readFileSync(path.join(root, 'src/style.css'), 'utf8');
const htmlRaw = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

fs.writeFileSync(path.join(outDir, 'bundle.js'), bundledJs);
fs.writeFileSync(path.join(outDir, 'style.css'), css);
fs.copyFileSync(path.join(root, 'manifest.json'), path.join(outDir, 'manifest.json'));
const builtHtml = htmlRaw
  .replace('<link rel="stylesheet" href="src/style.css" />', '<link rel="stylesheet" href="style.css?v=7" />')
  .replace('<script type="module" src="src/main.js"></script>', '<script type="module" src="bundle.js?v=7"></script>');
fs.writeFileSync(path.join(outDir, 'index.html'), builtHtml);

// Sync optimized static assets from public/ -> docs/ when public/ exists
function syncDir(srcSub, dstSub, filterFn = () => true) {
  const src = path.join(root, srcSub);
  const dst = path.join(outDir, dstSub);
  if (!fs.existsSync(src)) return 0;
  fs.mkdirSync(dst, { recursive: true });
  let count = 0;
  for (const name of fs.readdirSync(src)) {
    if (!filterFn(name)) continue;
    const sp = path.join(src, name);
    const dp = path.join(dst, name);
    if (fs.statSync(sp).isFile()) {
      fs.copyFileSync(sp, dp);
      count++;
    }
  }
  return count;
}

const nModels = syncDir('public/models', 'models', (n) => n.endsWith('.glb'));
const nAudio  = syncDir('public/audio', 'audio', (n) => n.endsWith('.mp3') || n.endsWith('.wav') || n.endsWith('.ogg'));
const nDraco  = syncDir('public/draco', 'draco');

console.log(
  `Built docs/ — JS: ${(bundledJs.length / 1024).toFixed(1)} KB, CSS: ${(css.length / 1024).toFixed(1)} KB, ` +
  `models: ${nModels}, audio: ${nAudio}, draco: ${nDraco}`
);
