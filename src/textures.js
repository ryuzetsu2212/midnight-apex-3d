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

/**
 * High-Definition 1024x1024 Architectural Curtain-Wall Glass Skyscraper Texture Pair!
 * Returns { map, emissiveMap } so unlit glass stays dark & mirror-reflective while
 * lit office floors glow crisply with realistic interior depth (zero blocky pastel squares!).
 */
export function createBuildingTexture(variant = 0, litChance = 0.48) {
  const w = 1024;
  const h = 1024;
  const mapCanvas = document.createElement('canvas');
  mapCanvas.width = w;
  mapCanvas.height = h;
  const mctx = mapCanvas.getContext('2d');

  const emCanvas = document.createElement('canvas');
  emCanvas.width = w;
  emCanvas.height = h;
  const ectx = emCanvas.getContext('2d');

  const rng = mulberry32(4200 + variant * 317);

  // Realistic dark architectural steel & tinted glass base tones
  const facadeBases = [
    ['#0c1524', '#16243a'], // Midnight Sapphire Glass
    ['#10151f', '#1d2534'], // Charcoal Obsidian Steel
    ['#0d1a22', '#172e3a'], // Deep Teal Curtain Wall
    ['#14131e', '#242136'], // Smoked Graphite Tower
  ];
  const [colDark, colGlass] = facadeBases[variant % facadeBases.length];

  const bgGrad = mctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, colGlass);
  bgGrad.addColorStop(0.5, colDark);
  bgGrad.addColorStop(1, '#080c14');
  mctx.fillStyle = bgGrad;
  mctx.fillRect(0, 0, w, h);

  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  const floors = 24;
  const bays = variant % 2 === 0 ? 16 : 12;
  const floorH = h / floors;
  const bayW = w / bays;

  // Realistic warm/cool interior lighting palettes (authentic Tokyo / Dubai skyscrapers!)
  const warmCols = ['#ffe3b3', '#ffd494', '#ffebb8', '#f7d8a8'];
  const coolCols = ['#d6ecff', '#eef6ff', '#c2e2ff', '#e4f0ff'];

  for (let r = 0; r < floors; r++) {
    const y = r * floorH;
    const isMechFloor = (r === 0 || r === 12);

    // Concrete / brushed aluminum spandrel floor slab divider
    mctx.fillStyle = '#0b0f18';
    mctx.fillRect(0, y, w, floorH * 0.24);
    mctx.fillStyle = 'rgba(180, 210, 255, 0.14)';
    mctx.fillRect(0, y + floorH * 0.24, w, 2);

    if (isMechFloor) {
      // Dark architectural louver vents on mechanical floor
      mctx.fillStyle = '#070a10';
      mctx.fillRect(0, y + floorH * 0.26, w, floorH * 0.72);
      mctx.fillStyle = 'rgba(120, 155, 200, 0.08)';
      for (let lx = 8; lx < w; lx += 16) {
        mctx.fillRect(lx, y + floorH * 0.32, 6, floorH * 0.56);
      }
      continue;
    }

    // Realistic office cluster lighting (several adjacent bays lit in one office suite!)
    let suiteLit = rng() < litChance;
    let suiteColor = rng() < 0.62
      ? warmCols[Math.floor(rng() * warmCols.length)]
      : coolCols[Math.floor(rng() * coolCols.length)];
    let suiteBrightness = 0.55 + rng() * 0.42;

    for (let c = 0; c < bays; c++) {
      if (c % 3 === 0 && rng() < 0.55) {
        suiteLit = rng() < litChance;
        suiteColor = rng() < 0.62
          ? warmCols[Math.floor(rng() * warmCols.length)]
          : coolCols[Math.floor(rng() * coolCols.length)];
        suiteBrightness = 0.48 + rng() * 0.48;
      }

      const x = c * bayW;
      const wx = x + 4;
      const wy = y + floorH * 0.28;
      const ww = bayW - 8;
      const wh = floorH * 0.66;

      if (suiteLit && rng() > 0.14) {
        // Interior room depth gradient (bright ceiling fluorescent strip -> softer desk zone!)
        const wg = mctx.createLinearGradient(0, wy, 0, wy + wh);
        wg.addColorStop(0.0, '#ffffff');
        wg.addColorStop(0.28, suiteColor);
        wg.addColorStop(1.0, 'rgba(30, 38, 52, 0.72)');
        mctx.globalAlpha = suiteBrightness;
        mctx.fillStyle = wg;
        mctx.fillRect(wx, wy, ww, wh);

        // Matching crisp emissive glow ONLY inside the lit window pane
        const eg = ectx.createLinearGradient(0, wy, 0, wy + wh);
        eg.addColorStop(0.0, suiteColor);
        eg.addColorStop(0.45, suiteColor);
        eg.addColorStop(1.0, 'rgba(20, 24, 34, 0.25)');
        ectx.globalAlpha = suiteBrightness * 0.92;
        ectx.fillStyle = eg;
        ectx.fillRect(wx, wy, ww, wh);

        // Occasional subtle half-drawn window blinds or vertical office partition
        if (rng() > 0.62) {
          mctx.globalAlpha = 0.42;
          mctx.fillStyle = '#090d16';
          mctx.fillRect(wx, wy, ww, wh * (0.25 + rng() * 0.35));
          ectx.globalAlpha = 0.55;
          ectx.fillStyle = '#000000';
          ectx.fillRect(wx, wy, ww, wh * 0.28);
        }
      } else {
        // Dark reflective architectural glass pane with subtle diagonal sky sheen
        const dg = mctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
        dg.addColorStop(0, 'rgba(70, 108, 156, 0.24)');
        dg.addColorStop(0.5, 'rgba(16, 26, 44, 0.85)');
        dg.addColorStop(1, 'rgba(8, 12, 22, 0.96)');
        mctx.globalAlpha = 1;
        mctx.fillStyle = dg;
        mctx.fillRect(wx, wy, ww, wh);
      }
    }
    mctx.globalAlpha = 1;
    ectx.globalAlpha = 1;
  }

  // Razor-crisp brushed aluminum vertical curtain-wall mullions
  for (let c = 0; c <= bays; c++) {
    const x = Math.round(c * bayW);
    mctx.fillStyle = '#090d14';
    mctx.fillRect(x - 3, 0, 6, h);
    mctx.fillStyle = 'rgba(180, 210, 245, 0.22)';
    mctx.fillRect(x - 1, 0, 2, h);
    ectx.fillStyle = '#000000';
    ectx.fillRect(x - 3, 0, 6, h);
  }

  // Subtle architectural white/amber crown light line at top edge only (NO cheap pink borders!)
  const crownCols = ['#e6f4ff', '#ffe2a8', '#8ce8ff', '#fff0d4'];
  const cc = crownCols[variant % crownCols.length];
  mctx.fillStyle = cc;
  mctx.fillRect(0, 0, w, 6);
  ectx.fillStyle = cc;
  ectx.fillRect(0, 0, w, 6);

  const map = new THREE.CanvasTexture(mapCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.RepeatWrapping;
  emissiveMap.anisotropy = 8;

  return { map, emissiveMap };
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
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, theme.envTop);
  g.addColorStop(0.44, theme.envMid);
  g.addColorStop(0.495, '#ffffff');
  g.addColorStop(0.53, theme.neonA || '#00f0ff');
  g.addColorStop(0.62, theme.envMid);
  g.addColorStop(1.0, theme.envBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Crisp studio & highway overhead reflection strips for razor-sharp car clearcoat & glass skyscrapers
  const strips = [
    { x: 50,  y: 44,  rw: 290, rh: 30, col: '#ffffff' },
    { x: 390, y: 36,  rw: 340, rh: 34, col: '#fff5e6' },
    { x: 770, y: 52,  rw: 220, rh: 28, col: '#d8f4ff' },
    { x: 30,  y: 176, rw: 220, rh: 24, col: theme.neonA || '#00f0ff' },
    { x: 490, y: 188, rw: 260, rh: 28, col: theme.neonB || '#ff2ba6' },
    { x: 820, y: 168, rw: 180, rh: 24, col: '#ffc65c' },
  ];
  for (const st of strips) {
    ctx.fillStyle = st.col;
    ctx.shadowColor = st.col;
    ctx.shadowBlur = 28;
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

/**
 * 1024x1024 PBR Wet Tokyo Urban Avenue (Albedo + Puddle RoughnessMap + Subtle Neon Reflection EmissiveMap!)
 */
export function createCityAvenuePBR() {
  const S = 1024;
  const rng = mulberry32(8123);

  // 1. Albedo Map (deep charcoal wet asphalt, tar seams, worn tire tracks, crisp double amber & dashed lanes)
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#11151f';
  ctx.fillRect(0, 0, S, S);

  // Subtle asphalt tonal variation & concrete drainage gutters on far left/right
  ctx.fillStyle = '#1b202d';
  ctx.fillRect(0, 0, 28, S);
  ctx.fillRect(S - 28, 0, 28, S);

  // Glossy dark worn tire tracks in all 4 lanes
  for (const lx of [145, 385, 639, 879]) {
    for (const wo of [-42, 42]) {
      const g = ctx.createLinearGradient(lx + wo - 28, 0, lx + wo + 28, 0);
      g.addColorStop(0, 'rgba(5,7,12,0)');
      g.addColorStop(0.5, 'rgba(4,6,10,0.62)');
      g.addColorStop(1, 'rgba(5,7,12,0)');
      ctx.fillStyle = g;
      ctx.fillRect(lx + wo - 28, 0, 56, S);
    }
  }

  // Fine asphalt stone grain
  for (let i = 0; i < 36000; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const v = 14 + Math.floor(rng() * 34);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 7},0.28)`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle transverse asphalt tar expansion seams
  ctx.fillStyle = 'rgba(6, 8, 12, 0.55)';
  for (let y = 120; y < S; y += 256) {
    ctx.fillRect(28, y, S - 56, 3);
  }

  // Outer solid white lines + subtle red/white racing gutter ticks
  ctx.fillStyle = 'rgba(232, 242, 255, 0.85)';
  ctx.fillRect(32, 0, 8, S);
  ctx.fillRect(S - 40, 0, 8, S);

  // Double bright amber-gold center divider
  ctx.fillStyle = '#ffbe2e';
  ctx.fillRect(S / 2 - 11, 0, 8, S);
  ctx.fillRect(S / 2 + 3, 0, 8, S);

  // Dashed lane lines + glowing cat's-eye road studs
  ctx.fillStyle = 'rgba(238, 246, 255, 0.86)';
  for (let y = 32; y < S; y += 170) {
    ctx.fillRect(262, y, 8, 86);
    ctx.fillRect(S - 270, y, 8, 86);
  }
  ctx.fillStyle = '#6cf4ff';
  for (let y = 128; y < S; y += 256) {
    ctx.beginPath();
    ctx.arc(266, y, 5, 0, Math.PI * 2);
    ctx.arc(S - 266, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#ffd046';
  for (let y = 64; y < S; y += 256) {
    ctx.beginPath();
    ctx.arc(S / 2, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Roughness Map (bright = dry rough asphalt 0.72, dark organic puddles = mirror-wet 0.08!)
  const rc = document.createElement('canvas');
  rc.width = 512; rc.height = 512;
  const rctx = rc.getContext('2d');
  rctx.fillStyle = '#b4b4b4'; // ~0.70 dry/damp base so roads look dark charcoal, NOT washed-out blue!
  rctx.fillRect(0, 0, 512, 512);
  // Organic shimmering rain puddles along lanes & gutters
  for (let i = 0; i < 42; i++) {
    const px = 20 + rng() * 472;
    const py = rng() * 512;
    const rx = 22 + rng() * 68;
    const ry = 34 + rng() * 95;
    const g = rctx.createRadialGradient(px, py, 4, px, py, Math.max(rx, ry));
    g.addColorStop(0, 'rgba(18, 18, 18, 0.92)');
    g.addColorStop(0.55, 'rgba(42, 42, 42, 0.65)');
    g.addColorStop(1, 'rgba(180, 180, 180, 0)');
    rctx.fillStyle = g;
    rctx.save();
    rctx.translate(px, py);
    rctx.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry));
    rctx.beginPath();
    rctx.arc(0, 0, Math.max(rx, ry), 0, Math.PI * 2);
    rctx.fill();
    rctx.restore();
  }

  // 3. Subtle Neon Gutter Reflection Emissive Map
  const ec = document.createElement('canvas');
  ec.width = 512; ec.height = 512;
  const ectx = ec.getContext('2d');
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, 512, 512);
  const lg = ectx.createLinearGradient(0, 0, 120, 0);
  lg.addColorStop(0, 'rgba(0, 220, 255, 0.22)');
  lg.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ectx.fillStyle = lg;
  ectx.fillRect(0, 0, 120, 512);
  const rg = ectx.createLinearGradient(512, 0, 392, 0);
  rg.addColorStop(0, 'rgba(255, 55, 165, 0.22)');
  rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ectx.fillStyle = rg;
  ectx.fillRect(392, 0, 120, 512);

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(rc);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.anisotropy = 4;

  const emissiveMap = new THREE.CanvasTexture(ec);
  emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
  emissiveMap.colorSpace = THREE.SRGBColorSpace;

  return { map, roughnessMap, emissiveMap };
}

/**
 * 1024x1024 Tokyo Shibuya Zebra Crosswalk Intersection Texture!
 */
export function createIntersectionCrosswalkTexture() {
  const S = 1024;
  const rng = mulberry32(5512);
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#121622';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 18000; i++) {
    const v = 14 + Math.floor(rng() * 28);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 7},0.25)`;
    ctx.fillRect(rng() * S, rng() * S, 2, 2);
  }

  // Crisp white stop bars & zebra pedestrian stripes on all 4 sides of the intersection!
  ctx.fillStyle = 'rgba(235, 242, 255, 0.82)';
  // Stop bars
  ctx.fillRect(150, 20, S - 300, 14);
  ctx.fillRect(150, S - 34, S - 300, 14);
  ctx.fillRect(20, 150, 14, S - 300);
  ctx.fillRect(S - 34, 150, 14, S - 300);

  // Zebra crosswalk bars
  for (let p = 175; p < S - 195; p += 52) {
    ctx.fillRect(p, 52, 28, 92);           // North crossing
    ctx.fillRect(p, S - 144, 28, 92);      // South crossing
    ctx.fillRect(52, p, 92, 28);           // West crossing
    ctx.fillRect(S - 144, p, 92, 28);      // East crossing
  }

  // Subtle center diamond junction marking + iron manhole cover
  ctx.strokeStyle = 'rgba(255, 195, 55, 0.24)';
  ctx.lineWidth = 6;
  ctx.strokeRect(320, 320, S - 640, S - 640);
  ctx.fillStyle = '#1f2533';
  ctx.beginPath();
  ctx.arc(S / 2 + 54, S / 2 - 42, 18, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * 1024x512 Street-Level Tokyo Neon Storefront & Arcade Podium Facade (Map + EmissiveMap)!
 */
export function createStorefrontPodiumTexture() {
  const W = 1024;
  const H = 512;
  const rng = mulberry32(3199);

  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');

  const ec = document.createElement('canvas');
  ec.width = W; ec.height = H;
  const ectx = ec.getContext('2d');

  // Dark brushed concrete architectural ground podium
  ctx.fillStyle = '#121622';
  ctx.fillRect(0, 0, W, H);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, W, H);

  const shops = [
    { label: 'APEX TUNING',    sub: 'TURBO · ECU',     col: '#00f0ff', warm: '#d8f6ff' },
    { label: 'SHIBUYA DRIFT',  sub: '24H GARAGE',      col: '#ff2ba6', warm: '#ffe0f2' },
    { label: 'TOKYO RAMEN',    sub: 'MIDNIGHT BAR',    col: '#ffae24', warm: '#fff0c8' },
    { label: 'NITRO LABS',     sub: 'CUSTOM PARTS',    col: '#38ef7d', warm: '#dcffea' },
  ];

  const bayW = W / shops.length;
  shops.forEach((sh, i) => {
    const x0 = i * bayW;
    // Structural dark metal pillars
    ctx.fillStyle = '#1b2232';
    ctx.fillRect(x0, 0, 14, H);
    ctx.fillRect(x0 + bayW - 14, 0, 14, H);

    // Bright glass display window (lower half)
    const wg = ctx.createLinearGradient(0, 210, 0, 465);
    wg.addColorStop(0, sh.warm);
    wg.addColorStop(0.55, 'rgba(40, 52, 78, 0.92)');
    wg.addColorStop(1, '#101624');
    ctx.fillStyle = wg;
    ctx.fillRect(x0 + 22, 210, bayW - 44, 255);

    const ewg = ectx.createLinearGradient(0, 210, 0, 465);
    ewg.addColorStop(0, sh.warm);
    ewg.addColorStop(0.5, 'rgba(65, 78, 110, 0.45)');
    ewg.addColorStop(1, '#000000');
    ectx.fillStyle = ewg;
    ectx.fillRect(x0 + 22, 210, bayW - 44, 255);

    // Vertical glass mullions
    ctx.fillStyle = '#111622';
    ectx.fillStyle = '#000000';
    for (let m = 1; m <= 3; m++) {
      const mx = x0 + 22 + ((bayW - 44) * m) / 4;
      ctx.fillRect(mx - 2, 210, 4, 255);
      ectx.fillRect(mx - 2, 210, 4, 255);
    }

    // Glowing neon storefront signboard above window
    ctx.fillStyle = '#0a0e1a';
    ctx.fillRect(x0 + 18, 62, bayW - 36, 118);
    ctx.strokeStyle = sh.col;
    ctx.lineWidth = 6;
    ctx.strokeRect(x0 + 21, 65, bayW - 42, 112);

    ectx.strokeStyle = sh.col;
    ectx.lineWidth = 7;
    ectx.strokeRect(x0 + 21, 65, bayW - 42, 112);

    ctx.fillStyle = sh.col;
    ctx.font = '900 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(sh.label, x0 + bayW / 2, 118);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 16px sans-serif';
    ctx.fillText(sh.sub, x0 + bayW / 2, 152);

    ectx.fillStyle = sh.col;
    ectx.font = '900 28px sans-serif';
    ectx.textAlign = 'center';
    ectx.fillText(sh.label, x0 + bayW / 2, 118);
    ectx.fillStyle = '#dce8ff';
    ectx.font = '800 16px sans-serif';
    ectx.fillText(sh.sub, x0 + bayW / 2, 152);

    // Upper floor horizontal cornice accent bar
    ctx.fillStyle = rng() > 0.5 ? '#00f0ff' : '#ff2ba6';
    ctx.fillRect(x0 + 14, 18, bayW - 28, 7);
    ectx.fillStyle = ctx.fillStyle;
    ectx.fillRect(x0 + 14, 18, bayW - 28, 7);
  });

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const emissiveMap = new THREE.CanvasTexture(ec);
  emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  return { map, emissiveMap };
}

/**
 * 512x512 Japanese Mountain Touge Pass Tarmac Texture!
 */
export function createTougeRoadTexture() {
  const S = 512;
  const rng = mulberry32(6044);
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#181c24';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 14000; i++) {
    const v = 16 + Math.floor(rng() * 32);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 5},0.28)`;
    ctx.fillRect(rng() * S, rng() * S, 2, 2);
  }
  // Crisp white mountain pass edge lines + yellow center dashed line
  ctx.fillStyle = 'rgba(238, 244, 255, 0.85)';
  ctx.fillRect(22, 0, 8, S);
  ctx.fillRect(S - 30, 0, 8, S);
  ctx.fillStyle = '#ffbe30';
  for (let y = 20; y < S; y += 96) {
    ctx.fillRect(S / 2 - 4, y, 8, 52);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

