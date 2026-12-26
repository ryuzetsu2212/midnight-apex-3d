// Procedural Asphalt-9-grade Canvas textures (wet reflective road, curbs, ramps, skyscrapers, PMREM)
import * as THREE from 'three';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createRoadTexture() {
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(7777);

  // Deep wet carbon-black asphalt
  ctx.fillStyle = '#1b1f2a';
  ctx.fillRect(0, 0, w, h);

  // Deck spans 17.8m: shoulder 1.5m | road 14.8m (4 * 3.7m) | shoulder 1.5m
  const toX = (m) => ((m + 8.9) / 17.8) * w;

  // Shoulders dark slate concrete
  ctx.fillStyle = '#252a38';
  ctx.fillRect(0, 0, toX(-7.4), h);
  ctx.fillRect(toX(7.4), 0, w - toX(7.4), h);

  // Red & white motorsport apex curbing right on the shoulder edge (instant Asphalt 9 race feel!)
  const curbW = 24;
  for (let y = 0; y < h; y += 64) {
    const isRed = (y / 64) % 2 === 0;
    ctx.fillStyle = isRed ? '#e52436' : '#edf2fa';
    ctx.fillRect(toX(-7.65), y, curbW, 64);
    ctx.fillRect(toX(7.35), y, curbW, 64);
  }

  // Glossy wet tire-track bands in each of the 4 lanes
  const lanes = [-5.55, -1.85, 1.85, 5.55];
  for (const lx of lanes) {
    for (const wo of [-0.74, 0.74]) {
      const gx = toX(lx + wo);
      const grad = ctx.createLinearGradient(gx - 30, 0, gx + 30, 0);
      grad.addColorStop(0, 'rgba(6,8,14,0)');
      grad.addColorStop(0.5, 'rgba(5,7,12,0.52)');
      grad.addColorStop(1, 'rgba(6,8,14,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(gx - 30, 0, 60, h);
    }
    const cx = toX(lx);
    const cg = ctx.createLinearGradient(cx - 26, 0, cx + 26, 0);
    cg.addColorStop(0, 'rgba(90,120,170,0)');
    cg.addColorStop(0.5, 'rgba(115,145,200,0.12)');
    cg.addColorStop(1, 'rgba(90,120,170,0)');
    ctx.fillStyle = cg;
    ctx.fillRect(cx - 26, 0, 52, h);
  }

  // Fine asphalt grain
  for (let i = 0; i < 32000; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const shade = 16 + Math.floor(rng() * 44);
    ctx.fillStyle = `rgba(${shade},${shade + 3},${shade + 10},0.22)`;
    const s = 1 + rng() * 1.9;
    ctx.fillRect(x, y, s, s);
  }

  // Subtle longitudinal rain/wet streaks for speed sensation
  for (let i = 0; i < 160; i++) {
    const x = toX(-7.2 + rng() * 14.4);
    const y = rng() * h;
    const len = 60 + rng() * 160;
    ctx.fillStyle = 'rgba(140,180,255,0.065)';
    ctx.fillRect(x, y, 2 + rng() * 3, len);
  }

  // Outer solid lane borders
  ctx.fillStyle = '#00e5ff';
  ctx.fillRect(toX(-7.32) - 4, 0, 8, h);
  ctx.fillStyle = '#f2f6ff';
  ctx.fillRect(toX(7.32) - 4, 0, 8, h);

  // Dashed lane lines at -3.7, 0, +3.7
  const drawDashed = (meters, color, widthPx) => {
    ctx.fillStyle = color;
    for (let rep = 0; rep < 2; rep++) {
      const yStart = rep * (h / 2) + 42;
      ctx.fillRect(toX(meters) - widthPx / 2, yStart, widthPx, h / 4 - 16);
    }
  };
  drawDashed(-3.7, '#eef4ff', 8);
  drawDashed(0.0, '#ffd452', 9);
  drawDashed(3.7, '#eef4ff', 8);

  // Reflective glowing road studs
  for (const m of [-7.32, -3.7, 0.0, 3.7, 7.32]) {
    ctx.fillStyle = m === 0.0 ? '#ffcf40' : '#70f2ff';
    ctx.beginPath();
    ctx.arc(toX(m), h * 0.25, 4.5, 0, Math.PI * 2);
    ctx.arc(toX(m), h * 0.75, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Wet Neon Puddle Emissive Reflection Map — creates Asphalt 9 shimmering city reflections on wet asphalt!
 */
export function createRoadEmissiveTexture() {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(4040);

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, w, h);

  // Left cyan edge neon bleed + right magenta edge neon bleed
  const leftG = ctx.createLinearGradient(0, 0, w * 0.34, 0);
  leftG.addColorStop(0, 'rgba(0, 225, 255, 0.42)');
  leftG.addColorStop(0.35, 'rgba(0, 180, 255, 0.16)');
  leftG.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = leftG;
  ctx.fillRect(0, 0, w * 0.34, h);

  const rightG = ctx.createLinearGradient(w, 0, w * 0.66, 0);
  rightG.addColorStop(0, 'rgba(255, 45, 165, 0.42)');
  rightG.addColorStop(0.35, 'rgba(255, 45, 165, 0.16)');
  rightG.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = rightG;
  ctx.fillRect(w * 0.66, 0, w * 0.34, h);

  // Shimmering vertical wet reflection streaks (like streetlights & skyline reflecting on rain-slicked road!)
  const colors = ['rgba(0,240,255,0.22)', 'rgba(255,45,170,0.18)', 'rgba(255,205,115,0.20)', 'rgba(130,170,255,0.18)'];
  for (let i = 0; i < 90; i++) {
    const x = 36 + rng() * (w - 72);
    const y = rng() * h;
    const rw = 4 + rng() * 14;
    const rh = 45 + rng() * 140;
    const col = colors[Math.floor(rng() * colors.length)];
    const g = ctx.createLinearGradient(x, y, x, y + rh);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.5, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, rw, rh);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRoadRoughnessTexture() {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(99);

  ctx.fillStyle = '#707070';
  ctx.fillRect(0, 0, w, h);

  // Glossy wet puddles (very low roughness = dark pixels -> mirror-like reflections!)
  for (let i = 0; i < 420; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const r = 5 + rng() * 18;
    const wet = rng() > 0.42;
    ctx.fillStyle = wet ? 'rgba(18,18,18,0.28)' : 'rgba(190,190,190,0.12)';
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.55, r * 1.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createBarrierTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#2d3342';
  ctx.fillRect(0, 0, 512, 128);

  ctx.strokeStyle = 'rgba(0,0,0,0.38)';
  ctx.lineWidth = 4;
  for (let x = 0; x < 512; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 128);
    ctx.stroke();
  }

  // Racing carbon & neon chevron band
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 18, 512, 24);
  ctx.clip();
  ctx.fillStyle = '#151924';
  ctx.fillRect(0, 18, 512, 24);
  ctx.fillStyle = '#ffc42e';
  for (let x = -64; x < 576; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 42);
    ctx.lineTo(x + 22, 18);
    ctx.lineTo(x + 40, 18);
    ctx.lineTo(x + 18, 42);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  const grad = ctx.createLinearGradient(0, 76, 0, 128);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.65)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 76, 512, 52);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Glowing Asphalt 9 Boost Ramp Chevron Deck Texture!
 */
export function createRampTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 512, 0, 0);
  bg.addColorStop(0, '#071c36');
  bg.addColorStop(0.6, '#0a3a68');
  bg.addColorStop(1, '#00c8ff');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 512);

  // Glowing side rails
  ctx.fillStyle = '#00f2ff';
  ctx.fillRect(0, 0, 16, 512);
  ctx.fillRect(240, 0, 16, 512);

  // Bold Asphalt-style glowing upward chevron arrows!
  ctx.strokeStyle = '#ffffff';
  ctx.shadowColor = '#00f0ff';
  ctx.shadowBlur = 18;
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let y = 440; y >= 90; y -= 95) {
    ctx.beginPath();
    ctx.moveTo(46, y);
    ctx.lineTo(128, y - 52);
    ctx.lineTo(210, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBuildingTexture(variant = 0, litChance = 0.65) {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(4200 + variant * 173);

  const baseColors = ['#0c1226', '#131630', '#18142e', '#0e192b'];
  ctx.fillStyle = baseColors[variant % baseColors.length];
  ctx.fillRect(0, 0, w, h);

  // Glass skyscraper vertical steel mullions
  ctx.fillStyle = 'rgba(130, 180, 255, 0.06)';
  for (let x = 0; x < w; x += 24) {
    ctx.fillRect(x, 0, 3, h);
  }

  const cols = variant % 2 === 0 ? 8 : 6;
  const rows = 28;
  const padX = 5;
  const padY = 4;
  const cellW = w / cols;
  const cellH = h / rows;

  const palettes = [
    ['#ffebb5', '#88d8ff', '#ff92d8', '#74fff0'],
    ['#ffd484', '#5cb4ff', '#ff5cb8', '#eef8ff'],
    ['#7ef0ff', '#ffaa54', '#c8f4ff', '#a888ff'],
  ];
  const pal = palettes[variant % palettes.length];

  for (let r = 1; r < rows - 1; r++) {
    if (r % 9 === 0) {
      ctx.fillStyle = 'rgba(0,0,0,0.52)';
      ctx.fillRect(0, r * cellH, w, cellH);
      continue;
    }
    const rowLit = rng() > 0.22;
    for (let c = 0; c < cols; c++) {
      if (rowLit && rng() < litChance) {
        ctx.fillStyle = pal[Math.floor(rng() * pal.length)];
        ctx.globalAlpha = 0.55 + rng() * 0.45;
        ctx.fillRect(c * cellW + padX, r * cellH + padY, cellW - padX * 2, cellH - padY * 2);
      } else {
        ctx.fillStyle = 'rgba(6,8,16,0.88)';
        ctx.globalAlpha = 1;
        ctx.fillRect(c * cellW + padX, r * cellH + padY, cellW - padX * 2, cellH - padY * 2);
      }
    }
  }
  ctx.globalAlpha = 1;

  // Vertical glowing cyberpunk accent strips on building corners!
  const neons = ['#00f0ff', '#ff2ba6', '#ffb800', '#6d7cff'];
  const nc = neons[variant % neons.length];
  ctx.fillStyle = nc;
  ctx.fillRect(0, 4, w, 7);
  ctx.fillRect(0, 0, 5, h);
  ctx.fillRect(w - 5, 0, 5, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createHighwaySignTexture(title, subtitle, accent = '#009e60') {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 1024, 256);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 12;
  ctx.strokeRect(10, 10, 1004, 236);

  ctx.fillStyle = '#094a96';
  ctx.fillRect(36, 52, 138, 152);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 52, 138, 152);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 54px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('A9', 105, 112);
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.fillText('APEX', 105, 166);

  ctx.textAlign = 'left';
  ctx.font = '900 76px system-ui, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(title, 206, 108);

  ctx.font = '600 36px system-ui, sans-serif';
  ctx.fillStyle = '#d9f7e8';
  ctx.fillText(subtitle, 208, 178);

  ctx.fillStyle = '#ffe159';
  for (let i = 0; i < 2; i++) {
    const ax = 870 + i * 76;
    ctx.beginPath();
    ctx.moveTo(ax, 194);
    ctx.lineTo(ax - 22, 150);
    ctx.lineTo(ax - 8, 150);
    ctx.lineTo(ax - 8, 72);
    ctx.lineTo(ax + 8, 72);
    ctx.lineTo(ax + 8, 150);
    ctx.lineTo(ax + 22, 150);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createNeonBillboardTexture(index = 0) {
  const configs = [
    { bg: '#09041f', border: '#00f0ff', main: 'APEX 9',  sub: 'SHOCKWAVE SERIES', c1: '#00f0ff', c2: '#ff2ba6' },
    { bg: '#1e0414', border: '#ff2b8a', main: 'TOKYO',   sub: 'MIDNIGHT LEGENDS', c1: '#ff3696', c2: '#ffe16b' },
    { bg: '#051524', border: '#ff9500', main: 'HYPER',   sub: '400+ KM/H CLUB',   c1: '#ffa51c', c2: '#ffffff' },
    { bg: '#0d0924', border: '#8c5bff', main: 'NITRO-X', sub: 'DOUBLE TAP BOOST', c1: '#6bf2ff', c2: '#b28bff' },
  ];
  const cfg = configs[index % configs.length];
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = cfg.bg;
  ctx.fillRect(0, 0, 512, 192);

  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  for (let x = -100; x < 620; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 192);
    ctx.lineTo(x + 26, 0);
    ctx.lineTo(x + 42, 0);
    ctx.lineTo(x + 16, 192);
    ctx.closePath();
    ctx.fill();
  }

  ctx.strokeStyle = cfg.border;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 496, 176);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = cfg.c1;
  ctx.shadowBlur = 22;
  ctx.fillStyle = cfg.c1;
  ctx.font = 'italic 900 84px system-ui, sans-serif';
  ctx.fillText(cfg.main, 256, 82);

  ctx.shadowColor = cfg.c2;
  ctx.shadowBlur = 12;
  ctx.fillStyle = cfg.c2;
  ctx.font = '700 30px system-ui, sans-serif';
  ctx.fillText(cfg.sub, 256, 146);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGlowTexture(inner = '#ffffff', mid = 'rgba(255,255,255,0.45)') {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, inner);
  g.addColorStop(0.28, mid);
  g.addColorStop(0.65, 'rgba(255,255,255,0.08)');
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createContactShadowTexture() {
  const w = 128;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  const g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, h * 0.48);
  g.addColorStop(0, 'rgba(0,0,0,0.90)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.62)');
  g.addColorStop(0.84, 'rgba(0,0,0,0.22)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(8, 12, w - 16, h - 24, 34);
  ctx.fill();
  return new THREE.CanvasTexture(canvas);
}

export function createGarageFloorTexture() {
  const s = 512;
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d');
  const cx = s / 2;
  const cy = s / 2;

  const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, s / 2);
  grad.addColorStop(0, '#222a40');
  grad.addColorStop(0.55, '#121726');
  grad.addColorStop(0.82, '#0a0e19');
  grad.addColorStop(1, '#05070f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, s, s);

  ctx.strokeStyle = 'rgba(130, 175, 255, 0.08)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < s; i += 32) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(s, i); ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(0,240,255,0.28)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, 152, 0, Math.PI * 2); ctx.stroke();

  ctx.strokeStyle = 'rgba(255,48,162,0.24)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy, 192, 0, Math.PI * 2); ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createEnvironmentMap(renderer, theme) {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, theme.envTop);
  g.addColorStop(0.44, theme.envMid);
  g.addColorStop(0.49, '#ffffff');
  g.addColorStop(0.53, theme.neonA || '#00f0ff');
  g.addColorStop(0.62, theme.envMid);
  g.addColorStop(1.0, theme.envBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // High-contrast studio & highway light strips that create razor reflections across clearcoat cars!
  const strips = [
    { x: 25,  y: 22, rw: 145, rh: 18, col: '#ffffff' },
    { x: 195, y: 18, rw: 170, rh: 20, col: '#fff1e0' },
    { x: 385, y: 26, rw: 110, rh: 16, col: '#d4f3ff' },
    { x: 15,  y: 88, rw: 110, rh: 14, col: theme.neonA || '#00f0ff' },
    { x: 245, y: 94, rw: 130, rh: 16, col: theme.neonB || '#ff2ba6' },
    { x: 410, y: 84, rw: 90,  rh: 14, col: '#ffbe4d' },
  ];
  for (const st of strips) {
    ctx.fillStyle = st.col;
    ctx.shadowColor = st.col;
    ctx.shadowBlur = 18;
    ctx.fillRect(st.x, st.y, st.rw, st.rh);
  }
  ctx.shadowBlur = 0;

  const srcTex = new THREE.CanvasTexture(canvas);
  srcTex.mapping = THREE.EquirectangularReflectionMapping;
  srcTex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const rt = pmrem.fromEquirectangular(srcTex);
  srcTex.dispose();
  pmrem.dispose();
  return rt.texture;
}

export function createWheelTireTexture() {
  const s = 128;
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#12151b';
  ctx.fillRect(0, 0, s, s);
  ctx.strokeStyle = '#252a34';
  ctx.lineWidth = 4;
  for (let y = 0; y < s; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y); ctx.lineTo(s * 0.45, y + 8);
    ctx.moveTo(s, y); ctx.lineTo(s * 0.55, y + 8);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
