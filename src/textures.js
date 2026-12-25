// Procedural high-craft Canvas textures (zero external requests, crisp on mobile)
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
  const rng = mulberry32(1337);

  // Base dark asphalt
  ctx.fillStyle = '#262a34';
  ctx.fillRect(0, 0, w, h);

  // Deck spans 17.2m: shoulder 1.4m | road 14.4m (4 * 3.6m) | shoulder 1.4m
  const toX = (m) => ((m + 8.6) / 17.2) * w;

  // Shoulders slightly lighter textured concrete/asphalt
  ctx.fillStyle = '#313644';
  ctx.fillRect(0, 0, toX(-7.2), h);
  ctx.fillRect(toX(7.2), 0, w - toX(7.2), h);

  // Subtle wet tire-wear tracks in each of the 4 lanes
  const lanes = [-5.4, -1.8, 1.8, 5.4];
  for (const lx of lanes) {
    for (const wheelOff of [-0.72, 0.72]) {
      const gx = toX(lx + wheelOff);
      const grad = ctx.createLinearGradient(gx - 28, 0, gx + 28, 0);
      grad.addColorStop(0, 'rgba(10,12,18,0)');
      grad.addColorStop(0.5, 'rgba(8,10,16,0.42)');
      grad.addColorStop(1, 'rgba(10,12,18,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(gx - 28, 0, 56, h);
    }
    // Center subtle oil sheen stripe
    const cx = toX(lx);
    const cg = ctx.createLinearGradient(cx - 22, 0, cx + 22, 0);
    cg.addColorStop(0, 'rgba(90,105,135,0)');
    cg.addColorStop(0.5, 'rgba(110,130,165,0.09)');
    cg.addColorStop(1, 'rgba(90,105,135,0)');
    ctx.fillStyle = cg;
    ctx.fillRect(cx - 22, 0, 44, h);
  }

  // Asphalt fine aggregate grain
  for (let i = 0; i < 28000; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const shade = 22 + Math.floor(rng() * 44);
    ctx.fillStyle = `rgba(${shade},${shade + 2},${shade + 8},0.22)`;
    const s = 1 + rng() * 1.8;
    ctx.fillRect(x, y, s, s);
  }

  // Subtle horizontal expansion seams
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(0, 0, w, 3);
  ctx.fillRect(0, h / 2, w, 2);

  // Outer solid yellow/white edge lines
  const drawSolidLine = (meters, widthPx, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(toX(meters) - widthPx / 2, 0, widthPx, h);
  };
  drawSolidLine(-7.15, 11, '#f4b92a');
  drawSolidLine(-6.90, 5, 'rgba(255,215,100,0.45)');
  drawSolidLine(7.15, 11, '#eef2f7');

  // Rumble strips on outer shoulders
  for (let y = 0; y < h; y += 32) {
    ctx.fillStyle = (y / 32) % 2 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.18)';
    ctx.fillRect(toX(-7.7), y, 22, 16);
    ctx.fillRect(toX(7.35), y, 22, 16);
  }

  // Dashed white lane dividers at -3.6, 0, +3.6 (tile covers 18m longitudinally)
  const drawDashed = (meters, color, widthPx) => {
    ctx.fillStyle = color;
    for (let rep = 0; rep < 2; rep++) {
      const yStart = rep * (h / 2) + 46;
      ctx.fillRect(toX(meters) - widthPx / 2, yStart, widthPx, h / 4 - 22);
    }
  };
  drawDashed(-3.6, '#e8eef8', 7);
  drawDashed(0.0, '#ffe394', 8); // double-toned center divider accent
  drawDashed(3.6, '#e8eef8', 7);

  // Reflective cat's eye studs along lane dividers
  for (const m of [-7.15, -3.6, 0.0, 3.6, 7.15]) {
    ctx.fillStyle = m === -7.15 || m === 0.0 ? '#ffcf4d' : '#a8e8ff';
    ctx.beginPath();
    ctx.arc(toX(m), h * 0.25, 4.2, 0, Math.PI * 2);
    ctx.arc(toX(m), h * 0.75, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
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

  ctx.fillStyle = '#929292';
  ctx.fillRect(0, 0, w, h);

  // Damp glossy patches + worn smooth wheel tracks
  const toX = (m) => ((m + 8.6) / 17.2) * w;
  for (const lx of [-5.4, -1.8, 1.8, 5.4]) {
    for (const wo of [-0.72, 0.72]) {
      const gx = toX(lx + wo);
      const grad = ctx.createLinearGradient(gx - 10, 0, gx + 10, 0);
      grad.addColorStop(0, 'rgba(70,70,70,0)');
      grad.addColorStop(0.5, 'rgba(40,40,40,0.8)');
      grad.addColorStop(1, 'rgba(70,70,70,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(gx - 10, 0, 20, h);
    }
  }
  for (let i = 0; i < 650; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const r = 4 + rng() * 14;
    const dark = rng() > 0.55;
    ctx.fillStyle = dark ? 'rgba(35,35,35,0.16)' : 'rgba(200,200,200,0.12)';
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.55, r * 1.4, 0, 0, Math.PI * 2);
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

  ctx.fillStyle = '#3f4552';
  ctx.fillRect(0, 0, 512, 128);

  // Subtle concrete paneling
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 4;
  for (let x = 0; x < 512; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 128);
    ctx.stroke();
  }

  // Hazard reflective top stripe
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 14, 512, 22);
  ctx.clip();
  ctx.fillStyle = '#20242c';
  ctx.fillRect(0, 14, 512, 22);
  ctx.fillStyle = '#ffbf2e';
  for (let x = -64; x < 576; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 36);
    ctx.lineTo(x + 22, 14);
    ctx.lineTo(x + 42, 14);
    ctx.lineTo(x + 20, 36);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Lower trim shadow
  const grad = ctx.createLinearGradient(0, 80, 0, 128);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 80, 512, 48);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBuildingTexture(variant = 0, litChance = 0.58) {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(4200 + variant * 173);

  const baseColors = ['#101526', '#15192e', '#1a1a2e', '#121a2a'];
  ctx.fillStyle = baseColors[variant % baseColors.length];
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural ribs
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let x = 0; x < w; x += 32) {
    ctx.fillRect(x, 0, 3, h);
  }

  const cols = variant % 2 === 0 ? 8 : 6;
  const rows = 26;
  const padX = 6;
  const padY = 5;
  const cellW = w / cols;
  const cellH = h / rows;

  const palettes = [
    ['#ffe7b0', '#9fd8ff', '#ffd0f0', '#b7fff4'],
    ['#ffd48a', '#70baff', '#ff70b8', '#eef6ff'],
    ['#98e7ff', '#ffbb6e', '#d6f5ff', '#b99cff'],
  ];
  const pal = palettes[variant % palettes.length];

  for (let r = 1; r < rows - 1; r++) {
    // Occasional dark mechanical floor
    if (r % 9 === 0) {
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(0, r * cellH, w, cellH);
      continue;
    }
    const rowLit = rng() > 0.25;
    for (let c = 0; c < cols; c++) {
      const lit = rowLit && rng() < litChance;
      if (lit) {
        const col = pal[Math.floor(rng() * pal.length)];
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.55 + rng() * 0.45;
        ctx.fillRect(c * cellW + padX, r * cellH + padY, cellW - padX * 2, cellH - padY * 2);
      } else {
        ctx.fillStyle = 'rgba(8,10,18,0.85)';
        ctx.globalAlpha = 1;
        ctx.fillRect(c * cellW + padX, r * cellH + padY, cellW - padX * 2, cellH - padY * 2);
      }
    }
  }
  ctx.globalAlpha = 1;

  // Neon rooftop band & mid-tower accent
  const neonColors = ['#00f0ff', '#ff2ba6', '#ffb800', '#5b7cff'];
  const nc = neonColors[variant % neonColors.length];
  ctx.fillStyle = nc;
  ctx.fillRect(0, 4, w, 6);
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.fillRect(0, 6, w, 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createHighwaySignTexture(title, subtitle, accent = '#00a86b') {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Express green sign board with white frame
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 1024, 256);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 12;
  ctx.strokeRect(10, 10, 1004, 236);

  // Shield badge on left
  ctx.fillStyle = '#0c4f99';
  ctx.fillRect(36, 52, 138, 152);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 52, 138, 152);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 56px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('C1', 105, 112);
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.fillText('LOOP', 105, 166);

  // Main text
  ctx.textAlign = 'left';
  ctx.font = '900 78px system-ui, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(title, 206, 108);

  ctx.font = '600 38px system-ui, sans-serif';
  ctx.fillStyle = '#d9f7e8';
  ctx.fillText(subtitle, 208, 178);

  // Downward lane arrows on right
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
    { bg: '#0c0622', border: '#00f0ff', main: 'APEX', sub: 'TURBO CLUB', c1: '#00f0ff', c2: '#ff2ba6' },
    { bg: '#1e0614', border: '#ff2b8a', main: 'WANGAN', sub: 'MIDNIGHT', c1: '#ff3696', c2: '#ffe16b' },
    { bg: '#061522', border: '#ff9500', main: 'DAIKOKU', sub: 'BAYSHORE PA', c1: '#ffa51c', c2: '#ffffff' },
    { bg: '#0e0c24', border: '#7b5bff', main: 'NITRO-X', sub: 'TWIN SCROLL', c1: '#6bf2ff', c2: '#9a7bff' },
  ];
  const cfg = configs[index % configs.length];
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = cfg.bg;
  ctx.fillRect(0, 0, 512, 192);

  // Diagonal cyber stripes
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let x = -100; x < 620; x += 64) {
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
  ctx.shadowBlur = 18;
  ctx.fillStyle = cfg.c1;
  ctx.font = 'italic 900 84px system-ui, sans-serif';
  ctx.fillText(cfg.main, 256, 82);

  ctx.shadowColor = cfg.c2;
  ctx.shadowBlur = 10;
  ctx.fillStyle = cfg.c2;
  ctx.font = '700 32px system-ui, sans-serif';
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

  // Soft rounded car footprint shadow
  const g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, h * 0.48);
  g.addColorStop(0, 'rgba(0,0,0,0.88)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.62)');
  g.addColorStop(0.84, 'rgba(0,0,0,0.22)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.save();
  ctx.scale(1.0, 1.0);
  ctx.beginPath();
  ctx.roundRect(8, 12, w - 16, h - 24, 34);
  ctx.fill();
  ctx.restore();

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
  grad.addColorStop(0, '#2a3248');
  grad.addColorStop(0.52, '#181e2d');
  grad.addColorStop(0.75, '#0f1320');
  grad.addColorStop(1, '#080a12');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, s, s);

  // Fine hexagonal showroom tile lines
  ctx.strokeStyle = 'rgba(130, 165, 255, 0.08)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < s; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, s);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(s, i);
    ctx.stroke();
  }

  // Concentric brushed rings
  ctx.strokeStyle = 'rgba(0,240,255,0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 152, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,52,162,0.20)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 186, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createEnvironmentMap(renderer, theme) {
  // Fast procedural studio/city equirectangular PMREM reflection map for glossy car paint!
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, theme.envTop);
  g.addColorStop(0.45, theme.envMid);
  g.addColorStop(0.50, '#ffffff');
  g.addColorStop(0.55, theme.envMid);
  g.addColorStop(1.0, theme.envBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Overhead showroom / highway light strips that streak across glossy bodywork!
  const strips = [
    { x: 40,  y: 28, rw: 120, rh: 14, col: '#eaf4ff' },
    { x: 200, y: 20, rw: 150, rh: 16, col: '#ffe8d6' },
    { x: 380, y: 34, rw: 100, rh: 12, col: '#c4e8ff' },
    { x: 10,  y: 96, rw: 90,  rh: 12, col: '#00f0ff' },
    { x: 260, y: 102, rw: 110, rh: 14, col: '#ff36a0' },
    { x: 420, y: 94, rw: 80,  rh: 10, col: '#ffbe4d' },
  ];
  for (const st of strips) {
    ctx.fillStyle = st.col;
    ctx.shadowColor = st.col;
    ctx.shadowBlur = 16;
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
  ctx.fillStyle = '#14161b';
  ctx.fillRect(0, 0, s, s);
  ctx.strokeStyle = '#242830';
  ctx.lineWidth = 4;
  for (let y = 0; y < s; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(s * 0.45, y + 8);
    ctx.moveTo(s, y);
    ctx.lineTo(s * 0.55, y + 8);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
