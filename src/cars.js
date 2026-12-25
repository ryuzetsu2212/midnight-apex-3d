// Parametric sculpted 3D vehicles: Veloce V12, Scuderia F8, Skyline R34, Supra MK4
// Plus 6 traffic vehicle archetypes and optional .GLB custom car importer.
// Canonical orientation: -Z is FORWARD, +Z is REAR, +Y is UP, +X is RIGHT. Tires touch y = 0.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { CARS, PAINT_SWATCHES } from './config.js';
import {
  createContactShadowTexture,
  createGlowTexture,
  createWheelTireTexture,
} from './textures.js';

let sharedShadowTex = null;
let sharedGlowWhite = null;
let sharedGlowRed = null;
let sharedGlowAmber = null;
let sharedGlowBlue = null;
let sharedGlowCyan = null;
let sharedTireTex = null;
let sharedUnderglowTex = null;

function ensureSharedAssets() {
  if (sharedShadowTex) return;
  sharedShadowTex = createContactShadowTexture();
  sharedGlowWhite = createGlowTexture('#ffffff', 'rgba(210,235,255,0.65)');
  sharedGlowRed = createGlowTexture('#ff3344', 'rgba(255,20,40,0.55)');
  sharedGlowAmber = createGlowTexture('#ffae22', 'rgba(255,140,0,0.5)');
  sharedGlowBlue = createGlowTexture('#88f4ff', 'rgba(0,180,255,0.65)');
  sharedGlowCyan = createGlowTexture('#e2ffff', 'rgba(0,240,255,0.55)');
  sharedTireTex = createWheelTireTexture();

  // Feathered elliptical underglow texture (zero hard rectangle borders!)
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 512);
  ctx.save();
  ctx.translate(128, 256);
  ctx.scale(1.0, 2.0);
  const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 118);
  g.addColorStop(0.0, 'rgba(255,255,255,0.92)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.76, 'rgba(255,255,255,0.16)');
  g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 120, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  sharedUnderglowTex = new THREE.CanvasTexture(c);
}

export function getSharedGlowTextures() {
  ensureSharedAssets();
  return {
    white: sharedGlowWhite,
    red: sharedGlowRed,
    amber: sharedGlowAmber,
    blue: sharedGlowBlue,
    cyan: sharedGlowCyan,
    shadow: sharedShadowTex,
  };
}

/**
 * Builds a closed, smooth-shaded symmetric lofted mesh from longitudinal stations.
 * Ordered from FRONT (-Z) to REAR (+Z).
 * Winding verified mathematically: side walls, top, bottom, FRONT cap (-Z), REAR cap (+Z) ALL face OUTWARD!
 */
function buildLoftedBody(stations, material) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const ringCount = 12;

  const getRing = (s) => {
    const yb = s.yBot;
    const wb = s.wBot;
    const yl = s.yLow ?? (yb + (s.yMid - yb) * 0.42);
    const wl = s.wLow ?? s.wMid;
    const ym = s.yMid;
    const wm = s.wMid;
    const ybe = s.yBelt;
    const wbe = s.wBelt;
    const yr = s.yRoof ?? (ybe + 0.03);
    const wr = s.wRoof ?? (wbe * 0.88);
    const yc = s.yCrown ?? (yr + 0.015);
    return [
      [0, yb],          // 0 bottom center
      [wb, yb],         // 1 right bottom
      [wl, yl],         // 2 right lower rocker
      [wm, ym],         // 3 right mid fender/door
      [wbe, ybe],       // 4 right beltline shoulder
      [wr, yr],         // 5 right deck/roof edge
      [0, yc],          // 6 center crown
      [-wr, yr],        // 7 left deck/roof edge
      [-wbe, ybe],      // 8 left beltline shoulder
      [-wm, ym],        // 9 left mid fender/door
      [-wl, yl],        // 10 left lower rocker
      [-wb, yb],        // 11 left bottom
    ];
  };

  const zMin = stations[0].z;
  const zMax = stations[stations.length - 1].z;
  const zSpan = Math.max(0.001, zMax - zMin);

  for (let i = 0; i < stations.length; i++) {
    const s = stations[i];
    const ring = getRing(s);
    const v = (s.z - zMin) / zSpan;
    for (let j = 0; j < ringCount; j++) {
      positions.push(ring[j][0], ring[j][1], s.z);
      uvs.push(j / ringCount, v);
    }
  }

  for (let i = 0; i < stations.length - 1; i++) {
    const rowA = i * ringCount;
    const rowB = (i + 1) * ringCount;
    for (let j = 0; j < ringCount; j++) {
      const jNext = (j + 1) % ringCount;
      const a = rowA + j;
      const b = rowB + j;
      const c = rowB + jNext;
      const d = rowA + jNext;
      indices.push(a, c, b);
      indices.push(a, d, c);
    }
  }

  // Front cap (-Z outward normal): ring goes CCW around +Z, so (center, jNext, j) gives -Z normal!
  const s0 = stations[0];
  const fCenterIdx = positions.length / 3;
  const fCenterY = (s0.yBot + (s0.yCrown ?? s0.yBelt)) * 0.5;
  positions.push(0, fCenterY, s0.z);
  uvs.push(0.5, 0);
  for (let j = 0; j < ringCount; j++) {
    const jNext = (j + 1) % ringCount;
    indices.push(fCenterIdx, jNext, j);
  }

  // Rear cap (+Z outward normal): (center, rowL+j, rowL+jNext) gives +Z normal!
  const lastIdx = stations.length - 1;
  const sL = stations[lastIdx];
  const rowL = lastIdx * ringCount;
  const rCenterIdx = positions.length / 3;
  const rCenterY = (sL.yBot + (sL.yCrown ?? sL.yBelt)) * 0.5;
  positions.push(0, rCenterY, sL.z);
  uvs.push(0.5, 1);
  for (let j = 0; j < ringCount; j++) {
    const jNext = (j + 1) % ringCount;
    indices.push(rCenterIdx, rowL + j, rowL + jNext);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  return new THREE.Mesh(geo, material);
}

function makeBox(w, h, d, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
}

/**
 * Exact endpoint-to-endpoint pillar builder (guaranteed flush, NEVER floating or sticking out!).
 */
function addPillar(parent, p1, p2, thickness, mat) {
  const a = new THREE.Vector3(...p1);
  const b = new THREE.Vector3(...p2);
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 0.01) return;
  const geo = new THREE.BoxGeometry(thickness, len, thickness * 1.15);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(mesh);
}

function makeRimMaterial(rimStyle) {
  switch (rimStyle) {
    case 'gold':
      return new THREE.MeshStandardMaterial({ color: '#d4a644', metalness: 0.90, roughness: 0.22 });
    case 'black':
      return new THREE.MeshStandardMaterial({ color: '#2b303a', metalness: 0.72, roughness: 0.28 });
    case 'white':
      return new THREE.MeshStandardMaterial({ color: '#eef2f7', metalness: 0.22, roughness: 0.26 });
    case 'chrome':
      return new THREE.MeshStandardMaterial({ color: '#e4ecf5', metalness: 0.98, roughness: 0.07 });
    default:
      return new THREE.MeshStandardMaterial({ color: '#c8d2df', metalness: 0.92, roughness: 0.18 });
  }
}

function makeMaterials(carSpec, paintHex, rimStyle) {
  const swatch = PAINT_SWATCHES.find((p) => p.hex.toLowerCase() === (paintHex || '').toLowerCase());
  const paint = new THREE.MeshStandardMaterial({
    color: paintHex || '#ff5d00',
    metalness: swatch ? swatch.metalness : 0.72,
    roughness: swatch ? swatch.roughness : 0.22,
    envMapIntensity: 1.5,
  });
  const carbon = new THREE.MeshStandardMaterial({
    color: '#191c24',
    metalness: 0.45,
    roughness: 0.36,
  });
  const trim = new THREE.MeshStandardMaterial({
    color: '#101319',
    metalness: 0.32,
    roughness: 0.52,
  });
  const glass = new THREE.MeshStandardMaterial({
    color: '#0b1628',
    metalness: 0.94,
    roughness: 0.06,
    envMapIntensity: 1.9,
  });
  const grille = new THREE.MeshStandardMaterial({
    color: '#080a0e',
    metalness: 0.35,
    roughness: 0.78,
  });
  const metal = new THREE.MeshStandardMaterial({
    color: '#cbd4e2',
    metalness: 0.94,
    roughness: 0.16,
  });
  const titanium = new THREE.MeshStandardMaterial({
    color: '#7393ff',
    metalness: 0.95,
    roughness: 0.15,
  });
  const headlight = new THREE.MeshBasicMaterial({ color: '#f5fbff' });
  const drl = new THREE.MeshBasicMaterial({ color: '#e6f9ff' });
  const taillight = new THREE.MeshBasicMaterial({ color: '#ff1f2d' });
  const amber = new THREE.MeshBasicMaterial({ color: '#ffaa11' });
  const reverse = new THREE.MeshBasicMaterial({ color: '#eef4ff' });
  const rim = makeRimMaterial(rimStyle);
  const caliper = new THREE.MeshStandardMaterial({
    color: carSpec.caliperColor || '#ff4400',
    metalness: 0.58,
    roughness: 0.26,
  });
  const engineRed = new THREE.MeshStandardMaterial({
    color: '#d41824',
    metalness: 0.48,
    roughness: 0.34,
  });
  return {
    paint, carbon, trim, glass, grille, metal, titanium,
    headlight, drl, taillight, amber, reverse, rim, caliper, engineRed,
  };
}

/**
 * Multi-spoke alloy wheel with open sidewalls so alloy spokes, brake rotor & colored caliper GLEAM!
 */
function buildWheel(radius, width, isRight, mats, spokeCount = 10, rimMatRef) {
  ensureSharedAssets();
  const steerPivot = new THREE.Group();
  const spinGroup = new THREE.Group();
  steerPivot.add(spinGroup);

  const side = isRight ? 1 : -1;

  const tireMat = new THREE.MeshStandardMaterial({
    color: '#191c22',
    map: sharedTireTex,
    roughness: 0.78,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });

  // Open-ended tire tread cylinder (doesn't cover the alloy spokes!)
  const treadGeo = new THREE.CylinderGeometry(radius, radius, width, 24, 1, true);
  treadGeo.rotateZ(Math.PI / 2);
  spinGroup.add(new THREE.Mesh(treadGeo, tireMat));

  // Hollow tire sidewalls (ring from rim lip to outer tread!)
  const sidewallGeo = new THREE.RingGeometry(radius * 0.71, radius, 24);
  sidewallGeo.rotateY(Math.PI / 2);
  const outerWall = new THREE.Mesh(sidewallGeo, tireMat);
  outerWall.position.x = side * (width * 0.495);
  const innerWall = new THREE.Mesh(sidewallGeo, tireMat);
  innerWall.position.x = -side * (width * 0.495);
  spinGroup.add(outerWall, innerWall);

  // Dark inner backing barrel (depth behind rotor)
  const barrelGeo = new THREE.CylinderGeometry(radius * 0.70, radius * 0.70, width * 0.85, 20, 1, true);
  barrelGeo.rotateZ(Math.PI / 2);
  const barrel = new THREE.Mesh(barrelGeo, new THREE.MeshBasicMaterial({ color: '#090b10', side: THREE.DoubleSide }));
  spinGroup.add(barrel);

  // Inner backing disc so you can't see through the wheel
  const backDiscGeo = new THREE.CircleGeometry(radius * 0.70, 20);
  backDiscGeo.rotateY(side > 0 ? Math.PI / 2 : -Math.PI / 2);
  const backDisc = new THREE.Mesh(backDiscGeo, new THREE.MeshBasicMaterial({ color: '#0c0e14', side: THREE.DoubleSide }));
  backDisc.position.x = side * (width * 0.05);
  spinGroup.add(backDisc);

  // Gleaming deep-dish alloy rim lip
  const lipGeo = new THREE.TorusGeometry(radius * 0.70, 0.032, 8, 24);
  lipGeo.rotateY(Math.PI / 2);
  const lip = new THREE.Mesh(lipGeo, mats.rim);
  lip.position.x = side * (width * 0.48);
  spinGroup.add(lip);
  rimMatRef.push(lip);

  // Drilled metallic brake rotor disc clearly visible behind the spokes!
  const rotorGeo = new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, 0.035, 20);
  rotorGeo.rotateZ(Math.PI / 2);
  const rotor = new THREE.Mesh(rotorGeo, mats.metal);
  rotor.position.x = side * (width * 0.25);
  spinGroup.add(rotor);

  // Alloy spokes proud on the outer face
  const spokeLen = radius * 0.67;
  const spokeGeo = new THREE.BoxGeometry(0.032, spokeLen, spokeCount >= 8 ? 0.032 : 0.052);
  for (let i = 0; i < spokeCount; i++) {
    const a = (i / spokeCount) * Math.PI * 2;
    const sp = new THREE.Mesh(spokeGeo, mats.rim);
    sp.position.set(
      side * (width * 0.44),
      Math.cos(a) * spokeLen * 0.48,
      Math.sin(a) * spokeLen * 0.48
    );
    sp.rotation.x = a;
    spinGroup.add(sp);
    rimMatRef.push(sp);
  }

  // Center lock / lug hub cap
  const hubGeo = new THREE.CylinderGeometry(radius * 0.17, radius * 0.19, 0.06, 12);
  hubGeo.rotateZ(Math.PI / 2);
  const hub = new THREE.Mesh(hubGeo, mats.rim);
  hub.position.x = side * (width * 0.46);
  spinGroup.add(hub);
  rimMatRef.push(hub);

  const nut = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.08, radius * 0.08, 0.08, 6).rotateZ(Math.PI / 2), mats.caliper);
  nut.position.x = side * (width * 0.47);
  spinGroup.add(nut);

  // Bright painted brake caliper visible through the spokes!
  const caliper = makeBox(0.08, radius * 0.36, radius * 0.21, mats.caliper, side * (width * 0.32), radius * 0.14, -radius * 0.32);
  steerPivot.add(caliper);

  return { steerPivot, spinGroup };
}

function addWheelWellArches(parent, xPos, zF, zR, r, mat) {
  const wellMat = new THREE.MeshBasicMaterial({ color: '#05060a', side: THREE.DoubleSide });
  const backingGeo = new THREE.CylinderGeometry(r * 1.12, r * 1.12, 0.34, 16, 1, false, 0, Math.PI * 2);
  backingGeo.rotateZ(Math.PI / 2);
  const archGeo = new THREE.TorusGeometry(r * 1.09, 0.042, 8, 18, Math.PI * 1.06);
  archGeo.rotateY(Math.PI / 2);

  for (const z of [zF, zR]) {
    for (const side of [-1, 1]) {
      // Dark arch liner hugging wheel well cleanly
      const well = new THREE.Mesh(archGeo, mat);
      well.position.set(side * (xPos + 0.11), r * 1.00, z);
      well.rotation.x = -0.04;
      parent.add(well);
      const back = new THREE.Mesh(backingGeo, wellMat);
      back.position.set(side * (xPos - 0.12), r * 1.01, z);
      parent.add(back);
    }
  }
}

function addGlowSprite(parent, tex, color, x, y, z, sx, sy, opacity = 0.85) {
  const mat = new THREE.SpriteMaterial({
    map: tex,
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sp = new THREE.Sprite(mat);
  sp.position.set(x, y, z);
  sp.scale.set(sx, sy, 1);
  parent.add(sp);
  return sp;
}

function addHeadlightBeams(parent, halfW, y, zFront, tex) {
  const beamMat = new THREE.MeshBasicMaterial({
    map: tex,
    color: '#d8eeff',
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const geo = new THREE.PlaneGeometry(1.75, 9.2);
  geo.rotateX(-Math.PI / 2);
  for (const side of [-1, 1]) {
    const b = new THREE.Mesh(geo, beamMat);
    b.position.set(side * halfW * 0.72, 0.035, zFront - 4.6);
    parent.add(b);
  }
}

function addNitroFlames(parent, exhaustPositions) {
  ensureSharedAssets();
  const flames = [];
  const outerGeo = new THREE.ConeGeometry(0.11, 1.35, 10, 1, true);
  outerGeo.rotateX(Math.PI / 2);
  const innerGeo = new THREE.ConeGeometry(0.06, 0.92, 8, 1, true);
  innerGeo.rotateX(Math.PI / 2);

  const outerMat = new THREE.MeshBasicMaterial({
    color: '#1fb6ff',
    transparent: true,
    opacity: 0.86,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const innerMat = new THREE.MeshBasicMaterial({
    color: '#e8fbff',
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  for (const [ex, ey, ez, sc = 1] of exhaustPositions) {
    const g = new THREE.Group();
    g.position.set(ex, ey, ez);
    const fo = new THREE.Mesh(outerGeo, outerMat);
    fo.position.z = 0.65 * sc;
    fo.scale.set(sc, sc, sc);
    const fi = new THREE.Mesh(innerGeo, innerMat);
    fi.position.z = 0.44 * sc;
    fi.scale.set(sc, sc, sc);
    const gl = addGlowSprite(g, sharedGlowBlue, '#39d2ff', 0, 0, 0.16, 0.75 * sc, 0.75 * sc, 0.9);
    g.add(fo, fi);
    g.visible = false;
    parent.add(g);
    flames.push({ group: g, outer: fo, inner: fi, glow: gl });
  }
  return flames;
}

function addUnderglow(parent, width, length, hex) {
  ensureSharedAssets();
  const mat = new THREE.MeshBasicMaterial({
    map: sharedUnderglowTex,
    color: hex || '#00f0ff',
    transparent: true,
    opacity: hex ? 0.62 : 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width * 1.95, length * 1.48), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.025;
  mesh.visible = Boolean(hex);
  parent.add(mesh);
  return mesh;
}

function addContactShadow(parent, width, length) {
  ensureSharedAssets();
  const mat = new THREE.MeshBasicMaterial({
    map: sharedShadowTex,
    transparent: true,
    opacity: 0.90,
    depthWrite: false,
  });
  const s = new THREE.Mesh(new THREE.PlaneGeometry(width * 1.24, length * 1.18), mat);
  s.rotation.x = -Math.PI / 2;
  s.position.y = 0.015;
  parent.add(s);
  return s;
}

function addSideMirror(parent, mats, x, y, z) {
  const stalk = makeBox(0.14, 0.03, 0.05, mats.carbon, x * 0.93, y - 0.025, z, 0, 0, x > 0 ? 0.25 : -0.25);
  const cap = makeBox(0.19, 0.07, 0.12, mats.paint, x, y, z + 0.02, 0, x > 0 ? -0.18 : 0.18, 0);
  parent.add(stalk, cap);
}

// ---------------------------------------------------------------------------
// 1. VELOCE V12 — Wedge Hypercar (inspired by Lamborghini Aventador / Revuelto)
// ---------------------------------------------------------------------------
function buildVeloceV12(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 1.04
  const zF = -1.36;
  const zR = 1.36;

  // Main painted LOWER hull stops cleanly at the beltline so the wraparound glass canopy shines!
  const stations = [
    { z: -2.38, wBot: 0.72, yBot: 0.15, wLow: 0.87, yLow: 0.26, wMid: 0.90, yMid: 0.40, wBelt: 0.84, yBelt: 0.50, wRoof: 0.66, yRoof: 0.52, yCrown: 0.50 },
    { z: -1.96, wBot: 0.85, yBot: 0.15, wLow: 0.98, yLow: 0.30, wMid: 1.00, yMid: 0.48, wBelt: 0.94, yBelt: 0.63, wRoof: 0.72, yRoof: 0.65, yCrown: 0.62 },
    { z: -1.38, wBot: 0.84, yBot: 0.20, wLow: 1.02, yLow: 0.44, wMid: 1.04, yMid: 0.60, wBelt: 0.98, yBelt: 0.75, wRoof: 0.76, yRoof: 0.76, yCrown: 0.74 },
    { z: -0.78, wBot: 0.88, yBot: 0.15, wLow: 0.96, yLow: 0.32, wMid: 0.99, yMid: 0.56, wBelt: 0.95, yBelt: 0.77, wRoof: 0.78, yRoof: 0.78, yCrown: 0.77 },
    { z: -0.10, wBot: 0.88, yBot: 0.15, wLow: 0.96, yLow: 0.34, wMid: 0.99, yMid: 0.58, wBelt: 0.95, yBelt: 0.79, wRoof: 0.80, yRoof: 0.80, yCrown: 0.79 },
    { z:  0.58, wBot: 0.90, yBot: 0.15, wLow: 1.02, yLow: 0.36, wMid: 1.05, yMid: 0.64, wBelt: 1.01, yBelt: 0.84, wRoof: 0.82, yRoof: 0.85, yCrown: 0.84 },
    { z:  1.32, wBot: 0.86, yBot: 0.20, wLow: 1.05, yLow: 0.46, wMid: 1.07, yMid: 0.68, wBelt: 1.01, yBelt: 0.88, wRoof: 0.78, yRoof: 0.90, yCrown: 0.89 },
    { z:  2.05, wBot: 0.84, yBot: 0.18, wLow: 1.00, yLow: 0.38, wMid: 1.02, yMid: 0.62, wBelt: 0.96, yBelt: 0.86, wRoof: 0.78, yRoof: 0.88, yCrown: 0.87 },
    { z:  2.36, wBot: 0.78, yBot: 0.22, wLow: 0.92, yLow: 0.38, wMid: 0.96, yMid: 0.58, wBelt: 0.91, yBelt: 0.82, wRoof: 0.74, yRoof: 0.84, yCrown: 0.83 },
  ];
  g.add(buildLoftedBody(stations, mats.paint));

  // Wraparound stealth glass cockpit sitting PROUD on the beltline!
  const canopy = [
    { z: -0.96, wBot: 0.74, yBot: 0.75, wLow: 0.72, yLow: 0.77, wMid: 0.68, yMid: 0.78, wBelt: 0.64, yBelt: 0.79, wRoof: 0.56, yRoof: 0.80, yCrown: 0.81 },
    { z: -0.20, wBot: 0.80, yBot: 0.77, wLow: 0.77, yLow: 0.87, wMid: 0.71, yMid: 0.96, wBelt: 0.63, yBelt: 1.06, wRoof: 0.54, yRoof: 1.11, yCrown: 1.13 },
    { z:  0.46, wBot: 0.80, yBot: 0.81, wLow: 0.76, yLow: 0.90, wMid: 0.70, yMid: 0.98, wBelt: 0.62, yBelt: 1.06, wRoof: 0.53, yRoof: 1.10, yCrown: 1.12 },
    { z:  1.06, wBot: 0.72, yBot: 0.86, wLow: 0.69, yLow: 0.89, wMid: 0.64, yMid: 0.92, wBelt: 0.56, yBelt: 0.94, wRoof: 0.45, yRoof: 0.95, yCrown: 0.95 },
  ];
  g.add(buildLoftedBody(canopy, mats.glass));

  // Flush carbon roof panel + exact A-pillars hugging the windshield
  g.add(makeBox(1.06, 0.035, 0.66, mats.carbon, 0, 1.115, 0.13));
  for (const side of [-1, 1]) {
    addPillar(g, [side * 0.74, 0.76, -0.92], [side * 0.54, 1.11, -0.20], 0.048, mats.carbon);
    addPillar(g, [side * 0.54, 1.10, 0.45],  [side * 0.74, 0.86, 1.02],  0.075, mats.paint);
  }

  // Louvered V12 rear engine bay deck with red manifold glimpses
  g.add(makeBox(0.88, 0.04, 0.98, mats.trim, 0, 0.90, 1.32, 0.04, 0, 0));
  for (let i = 0; i < 4; i++) {
    g.add(makeBox(0.76, 0.025, 0.09, mats.carbon, 0, 0.945 - i * 0.012, 0.98 + i * 0.22, 0.18, 0, 0));
  }
  g.add(makeBox(0.16, 0.028, 0.68, mats.engineRed, -0.20, 0.91, 1.32, 0.04, 0, 0));
  g.add(makeBox(0.16, 0.028, 0.68, mats.engineRed,  0.20, 0.91, 1.32, 0.04, 0, 0));

  // Flush carbon front splitter & recessed sharp angular front bumper intakes
  g.add(makeBox(1.86, 0.045, 0.34, mats.carbon, 0, 0.14, -2.30));
  g.add(makeBox(0.56, 0.17, 0.08, mats.grille, -0.52, 0.28, -2.39, 0.05, 0.10, 0));
  g.add(makeBox(0.56, 0.17, 0.08, mats.grille,  0.52, 0.28, -2.39, 0.05, -0.10, 0));
  g.add(makeBox(0.42, 0.14, 0.07, mats.grille, 0, 0.26, -2.39));

  // Side skirts, sharp boomerang intakes, mirrors
  for (const side of [-1, 1]) {
    g.add(makeBox(0.16, 0.06, 1.88, mats.carbon, side * 0.96, 0.15, 0.02));
    g.add(makeBox(0.09, 0.32, 0.68, mats.grille, side * 0.99, 0.59, 0.58, 0, side * -0.06, 0));
    g.add(makeBox(0.05, 0.33, 0.12, mats.carbon, side * 1.03, 0.59, 0.36, 0.28, 0, 0));
    addSideMirror(g, mats, side * 1.03, 0.81, -0.52);
  }

  // Flush iconic Y-shaped LED DRL headlights seated cleanly along the sloping wedge nose!
  for (const side of [-1, 1]) {
    const hx = side * 0.68;
    const hz = -2.02;
    g.add(makeBox(0.32, 0.032, 0.36, mats.trim, hx, 0.595, hz, -0.32, side * 0.14, 0));
    g.add(makeBox(0.22, 0.022, 0.045, mats.drl, hx, 0.612, hz - 0.10, -0.32, side * 0.16, 0));
    g.add(makeBox(0.14, 0.022, 0.04, mats.drl, hx + side * 0.07, 0.625, hz + 0.02, -0.32, side * -0.40, 0));
    g.add(makeBox(0.14, 0.022, 0.04, mats.drl, hx + side * 0.06, 0.605, hz + 0.06, -0.32, side * 0.60, 0));
    addGlowSprite(g, sharedGlowWhite, '#eaf8ff', hx, 0.58, -2.28, 0.80, 0.40, 0.78);
  }

  // Flush rear vent grille & razor Y-shaped LED taillights!
  g.add(makeBox(1.74, 0.24, 0.06, mats.grille, 0, 0.68, 2.36));
  for (const side of [-1, 1]) {
    const tx = side * 0.60;
    g.add(makeBox(0.26, 0.032, 0.04, mats.taillight, tx, 0.71, 2.395));
    g.add(makeBox(0.12, 0.028, 0.04, mats.taillight, tx + side * -0.11, 0.745, 2.395, 0, 0, side * 0.52));
    g.add(makeBox(0.12, 0.028, 0.04, mats.taillight, tx + side * -0.11, 0.675, 2.395, 0, 0, side * -0.52));
    addGlowSprite(g, sharedGlowRed, '#ff2030', tx, 0.71, 2.43, 0.86, 0.36, 0.86);
  }

  // Integrated rear carbon diffuser + fins + triple hexagonal central exhausts!
  g.add(makeBox(1.52, 0.20, 0.14, mats.carbon, 0, 0.28, 2.34));
  for (const fx of [-0.62, -0.32, 0, 0.32, 0.62]) {
    g.add(makeBox(0.032, 0.18, 0.18, mats.trim, fx, 0.26, 2.36, 0.14, 0, 0));
  }
  const exGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.14, 6);
  exGeo.rotateX(Math.PI / 2);
  for (const ex of [-0.14, 0, 0.14]) {
    const tip = new THREE.Mesh(exGeo, mats.metal);
    tip.position.set(ex, 0.49, 2.37);
    g.add(tip);
  }

  // Stealth swan-neck carbon GT wing
  g.add(makeBox(1.86, 0.038, 0.27, mats.carbon, 0, 1.07, 2.20, 0.10, 0, 0));
  for (const side of [-1, 1]) {
    addPillar(g, [side * 0.44, 0.87, 2.08], [side * 0.44, 1.07, 2.20], 0.045, mats.carbon);
    g.add(makeBox(0.028, 0.17, 0.33, mats.paint, side * 0.94, 1.06, 2.21, 0.08, 0, 0));
  }

  addWheelWellArches(g, halfW - 0.14, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, 0.52, -2.35, sharedGlowWhite);
  const flames = addNitroFlames(g, [[-0.14, 0.49, 2.43, 0.88], [0, 0.49, 2.44, 1.0], [0.14, 0.49, 2.43, 0.88]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.14, exhaustFlames: flames, spokeCount: 10 };
}

// ---------------------------------------------------------------------------
// 2. SCUDERIA F8 — Curvaceous Mid-Engine V8 (inspired by Ferrari F8 / 488)
// ---------------------------------------------------------------------------
function buildScuderiaF8(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 1.00
  const zF = -1.33;
  const zR = 1.33;

  // Flowing lower body below beltline
  const stations = [
    { z: -2.30, wBot: 0.72, yBot: 0.15, wLow: 0.86, yLow: 0.28, wMid: 0.88, yMid: 0.42, wBelt: 0.82, yBelt: 0.55, wRoof: 0.62, yRoof: 0.56, yCrown: 0.52 },
    { z: -1.84, wBot: 0.81, yBot: 0.16, wLow: 0.95, yLow: 0.36, wMid: 0.98, yMid: 0.54, wBelt: 0.91, yBelt: 0.71, wRoof: 0.70, yRoof: 0.72, yCrown: 0.66 },
    { z: -1.33, wBot: 0.80, yBot: 0.22, wLow: 0.99, yLow: 0.48, wMid: 1.01, yMid: 0.64, wBelt: 0.96, yBelt: 0.80, wRoof: 0.74, yRoof: 0.80, yCrown: 0.75 },
    { z: -0.70, wBot: 0.85, yBot: 0.15, wLow: 0.92, yLow: 0.34, wMid: 0.95, yMid: 0.58, wBelt: 0.92, yBelt: 0.80, wRoof: 0.76, yRoof: 0.81, yCrown: 0.80 },
    { z: -0.05, wBot: 0.86, yBot: 0.15, wLow: 0.93, yLow: 0.35, wMid: 0.96, yMid: 0.60, wBelt: 0.94, yBelt: 0.82, wRoof: 0.78, yRoof: 0.83, yCrown: 0.82 },
    { z:  0.60, wBot: 0.88, yBot: 0.15, wLow: 0.98, yLow: 0.38, wMid: 1.02, yMid: 0.66, wBelt: 0.99, yBelt: 0.86, wRoof: 0.80, yRoof: 0.87, yCrown: 0.86 },
    { z:  1.33, wBot: 0.84, yBot: 0.22, wLow: 1.01, yLow: 0.48, wMid: 1.04, yMid: 0.70, wBelt: 0.99, yBelt: 0.91, wRoof: 0.76, yRoof: 0.92, yCrown: 0.91 },
    { z:  1.98, wBot: 0.82, yBot: 0.20, wLow: 0.96, yLow: 0.40, wMid: 0.99, yMid: 0.64, wBelt: 0.93, yBelt: 0.88, wRoof: 0.76, yRoof: 0.91, yCrown: 0.89 },
    { z:  2.29, wBot: 0.76, yBot: 0.24, wLow: 0.88, yLow: 0.40, wMid: 0.92, yMid: 0.60, wBelt: 0.87, yBelt: 0.84, wRoof: 0.72, yRoof: 0.89, yCrown: 0.87 },
  ];
  g.add(buildLoftedBody(stations, mats.paint));

  // Teardrop glossy dark glass canopy clearly visible on top of beltline!
  const canopy = [
    { z: -0.92, wBot: 0.72, yBot: 0.79, wLow: 0.70, yLow: 0.81, wMid: 0.66, yMid: 0.82, wBelt: 0.62, yBelt: 0.83, wRoof: 0.52, yRoof: 0.84, yCrown: 0.85 },
    { z: -0.18, wBot: 0.77, yBot: 0.81, wLow: 0.75, yLow: 0.90, wMid: 0.70, yMid: 1.00, wBelt: 0.62, yBelt: 1.11, wRoof: 0.52, yRoof: 1.17, yCrown: 1.20 },
    { z:  0.48, wBot: 0.77, yBot: 0.84, wLow: 0.74, yLow: 0.92, wMid: 0.69, yMid: 1.01, wBelt: 0.61, yBelt: 1.10, wRoof: 0.51, yRoof: 1.16, yCrown: 1.18 },
    { z:  0.96, wBot: 0.68, yBot: 0.89, wLow: 0.65, yLow: 0.92, wMid: 0.61, yMid: 0.95, wBelt: 0.54, yBelt: 0.99, wRoof: 0.44, yRoof: 1.00, yCrown: 1.00 },
  ];
  g.add(buildLoftedBody(canopy, mats.glass));

  // Painted roof cap + exact A-pillars + iconic flying buttresses!
  g.add(makeBox(1.02, 0.04, 0.64, mats.paint, 0, 1.185, 0.14));
  for (const side of [-1, 1]) {
    addPillar(g, [side * 0.72, 0.80, -0.88], [side * 0.52, 1.17, -0.18], 0.046, mats.paint);
    addPillar(g, [side * 0.51, 1.16, 0.48],  [side * 0.60, 0.91, 1.66],  0.11,  mats.paint);
  }
  const engGlass = new THREE.MeshStandardMaterial({
    color: '#0e1d30',
    metalness: 0.55,
    roughness: 0.12,
    transparent: true,
    opacity: 0.28,
  });
  g.add(makeBox(0.76, 0.028, 0.94, mats.trim, 0, 0.925, 1.28, 0.04, 0, 0));
  g.add(makeBox(0.16, 0.036, 0.66, mats.engineRed, -0.18, 0.942, 1.28, 0.04, 0, 0));
  g.add(makeBox(0.16, 0.036, 0.66, mats.engineRed,  0.18, 0.942, 1.28, 0.04, 0, 0));
  g.add(makeBox(0.08, 0.032, 0.58, mats.metal, 0, 0.944, 1.28, 0.04, 0, 0));
  g.add(makeBox(0.74, 0.015, 0.92, engGlass, 0, 0.964, 1.28, 0.04, 0, 0));

  // Hood S-duct & flush front mouth splitter
  g.add(makeBox(0.44, 0.032, 0.36, mats.grille, 0, 0.675, -1.78, -0.24, 0, 0));
  g.add(makeBox(1.74, 0.045, 0.26, mats.carbon, 0, 0.15, -2.23));
  g.add(makeBox(1.46, 0.18, 0.07, mats.grille, 0, 0.30, -2.30));
  g.add(makeBox(0.10, 0.16, 0.08, mats.paint, 0, 0.30, -2.315));

  // Deep side scoops, skirts, yellow Scuderia fender shields, mirrors
  for (const side of [-1, 1]) {
    g.add(makeBox(0.15, 0.06, 1.84, mats.carbon, side * 0.93, 0.155, 0.02));
    g.add(makeBox(0.09, 0.26, 0.58, mats.grille, side * 0.96, 0.62, 0.54, 0, side * -0.06, 0));
    g.add(makeBox(0.06, 0.038, 0.56, mats.paint, side * 0.99, 0.62, 0.54));
    g.add(makeBox(0.02, 0.085, 0.065, new THREE.MeshBasicMaterial({ color: '#ffd400' }), side * 0.99, 0.66, -0.78));
    addSideMirror(g, mats, side * 1.00, 0.84, -0.50);
  }

  // Flush swept-back L-blade headlights angled along fender slope!
  for (const side of [-1, 1]) {
    const hx = side * 0.68;
    g.add(makeBox(0.20, 0.028, 0.50, mats.trim, hx, 0.69, -1.80, -0.26, side * 0.14, 0));
    g.add(makeBox(0.09, 0.022, 0.42, mats.drl, hx + side * 0.02, 0.708, -1.82, -0.26, side * 0.14, 0));
    addGlowSprite(g, sharedGlowWhite, '#fffdf2', hx, 0.62, -2.16, 0.84, 0.42, 0.80);
  }

  // Subtle integrated ducktail lip
  g.add(makeBox(1.58, 0.08, 0.20, mats.paint, 0, 0.92, 2.22, -0.22, 0, 0));
  g.add(makeBox(1.50, 0.025, 0.14, mats.carbon, 0, 0.95, 2.26, -0.22, 0, 0));

  // Iconic twin QUAD-ROUND Ferrari taillights flush on the solid rear fascia!
  const ringGeo = new THREE.TorusGeometry(0.082, 0.025, 8, 18);
  const innerGeo = new THREE.CircleGeometry(0.056, 14);
  for (const side of [-1, 1]) {
    for (const off of [0.48, 0.70]) {
      const tx = side * off;
      const ring = new THREE.Mesh(ringGeo, mats.taillight);
      ring.position.set(tx, 0.74, 2.305);
      const disc = new THREE.Mesh(innerGeo, mats.trim);
      disc.position.set(tx, 0.74, 2.30);
      g.add(ring, disc);
    }
    addGlowSprite(g, sharedGlowRed, '#ff1825', side * 0.59, 0.74, 2.35, 0.88, 0.44, 0.90);
  }

  // Integrated rear diffuser + dual high-mount round exhausts!
  g.add(makeBox(1.50, 0.22, 0.14, mats.carbon, 0, 0.30, 2.27));
  for (const fx of [-0.54, -0.27, 0, 0.27, 0.54]) {
    g.add(makeBox(0.03, 0.19, 0.16, mats.trim, fx, 0.28, 2.29, 0.12, 0, 0));
  }
  const exGeo = new THREE.CylinderGeometry(0.062, 0.062, 0.14, 16);
  exGeo.rotateX(Math.PI / 2);
  for (const ex of [-0.42, 0.42]) {
    const pipe = new THREE.Mesh(exGeo, mats.metal);
    pipe.position.set(ex, 0.50, 2.30);
    g.add(pipe);
  }

  addWheelWellArches(g, halfW - 0.14, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, 0.58, -2.28, sharedGlowWhite);
  const flames = addNitroFlames(g, [[-0.42, 0.50, 2.36, 1.0], [0.42, 0.50, 2.36, 1.0]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.14, exhaustFlames: flames, spokeCount: 5 };
}

// ---------------------------------------------------------------------------
// 3. SKYLINE R34 — Iconic Boxy JDM AWD Legend (inspired by Nissan GT-R R34)
// ---------------------------------------------------------------------------
function buildSkylineR34(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 0.93
  const zF = -1.33;
  const zR = 1.34;

  // Authentic boxy muscular 90s coupe lower hull stopping cleanly at beltline!
  const stations = [
    { z: -2.30, wBot: 0.78, yBot: 0.16, wLow: 0.87, yLow: 0.30, wMid: 0.88, yMid: 0.52, wBelt: 0.85, yBelt: 0.72, wRoof: 0.78, yRoof: 0.75, yCrown: 0.76 },
    { z: -1.92, wBot: 0.82, yBot: 0.16, wLow: 0.90, yLow: 0.34, wMid: 0.92, yMid: 0.58, wBelt: 0.88, yBelt: 0.80, wRoof: 0.80, yRoof: 0.82, yCrown: 0.83 },
    { z: -1.33, wBot: 0.79, yBot: 0.24, wLow: 0.93, yLow: 0.46, wMid: 0.95, yMid: 0.66, wBelt: 0.91, yBelt: 0.84, wRoof: 0.81, yRoof: 0.86, yCrown: 0.87 },
    { z: -0.78, wBot: 0.82, yBot: 0.16, wLow: 0.89, yLow: 0.34, wMid: 0.91, yMid: 0.60, wBelt: 0.89, yBelt: 0.86, wRoof: 0.81, yRoof: 0.88, yCrown: 0.88 },
    { z: -0.22, wBot: 0.82, yBot: 0.16, wLow: 0.89, yLow: 0.34, wMid: 0.91, yMid: 0.60, wBelt: 0.89, yBelt: 0.87, wRoof: 0.81, yRoof: 0.89, yCrown: 0.89 },
    { z:  0.65, wBot: 0.82, yBot: 0.16, wLow: 0.89, yLow: 0.35, wMid: 0.92, yMid: 0.62, wBelt: 0.89, yBelt: 0.89, wRoof: 0.81, yRoof: 0.90, yCrown: 0.90 },
    { z:  1.34, wBot: 0.79, yBot: 0.24, wLow: 0.93, yLow: 0.47, wMid: 0.95, yMid: 0.67, wBelt: 0.91, yBelt: 0.91, wRoof: 0.80, yRoof: 0.93, yCrown: 0.93 },
    { z:  2.02, wBot: 0.81, yBot: 0.19, wLow: 0.89, yLow: 0.38, wMid: 0.91, yMid: 0.62, wBelt: 0.88, yBelt: 0.89, wRoof: 0.79, yRoof: 0.92, yCrown: 0.92 },
    { z:  2.30, wBot: 0.78, yBot: 0.20, wLow: 0.86, yLow: 0.36, wMid: 0.88, yMid: 0.60, wBelt: 0.84, yBelt: 0.86, wRoof: 0.76, yRoof: 0.89, yCrown: 0.89 },
  ];
  g.add(buildLoftedBody(stations, mats.paint));

  // Upright crisp R34 glass greenhouse sitting PROUD above the Bayside Blue shoulders!
  const canopy = [
    { z: -0.78, wBot: 0.78, yBot: 0.87, wLow: 0.77, yLow: 0.89, wMid: 0.74, yMid: 0.90, wBelt: 0.70, yBelt: 0.91, wRoof: 0.62, yRoof: 0.92, yCrown: 0.92 },
    { z: -0.24, wBot: 0.79, yBot: 0.88, wLow: 0.78, yLow: 1.00, wMid: 0.74, yMid: 1.12, wBelt: 0.68, yBelt: 1.24, wRoof: 0.61, yRoof: 1.31, yCrown: 1.33 },
    { z:  0.64, wBot: 0.79, yBot: 0.89, wLow: 0.78, yLow: 1.00, wMid: 0.73, yMid: 1.12, wBelt: 0.67, yBelt: 1.24, wRoof: 0.60, yRoof: 1.30, yCrown: 1.32 },
    { z:  1.26, wBot: 0.75, yBot: 0.91, wLow: 0.73, yLow: 0.93, wMid: 0.70, yMid: 0.95, wBelt: 0.64, yBelt: 0.97, wRoof: 0.56, yRoof: 0.97, yCrown: 0.97 },
  ];
  g.add(buildLoftedBody(canopy, mats.glass));

  // Painted roof panel + exact endpoint A/B/C pillars framing the side windows!
  g.add(makeBox(1.22, 0.042, 0.92, mats.paint, 0, 1.325, 0.20));
  for (const side of [-1, 1]) {
    addPillar(g, [side * 0.78, 0.88, -0.76], [side * 0.61, 1.31, -0.24], 0.048, mats.paint);
    addPillar(g, [side * 0.79, 0.89, 0.20],  [side * 0.61, 1.31, 0.20],  0.042, mats.trim);
    addPillar(g, [side * 0.75, 0.92, 1.22],  [side * 0.60, 1.30, 0.64],  0.085, mats.paint);
    addSideMirror(g, mats, side * 0.95, 0.90, -0.50);
    g.add(makeBox(0.14, 0.075, 1.92, mats.paint, side * 0.88, 0.175, 0.0));
  }

  // Long hood NACA duct & twin vents
  g.add(makeBox(0.24, 0.022, 0.34, mats.carbon, 0.18, 0.865, -1.52, 0.06, 0, 0));
  g.add(makeBox(0.18, 0.02, 0.24, mats.grille, -0.26, 0.865, -1.32, 0.06, 0, 0));

  // Iconic boxy R34 bumper: lower lip, huge black intercooler mouth + aluminum core!
  g.add(makeBox(1.74, 0.045, 0.22, mats.carbon, 0, 0.155, -2.28));
  g.add(makeBox(1.04, 0.22, 0.06, mats.grille, 0, 0.32, -2.31));
  g.add(makeBox(0.86, 0.18, 0.04, mats.metal, 0, 0.32, -2.325));
  for (let i = -2; i <= 2; i++) {
    g.add(makeBox(0.86, 0.015, 0.045, mats.trim, 0, 0.32 + i * 0.036, -2.33));
  }
  // Side brake ducts + upper slatted grille with red badge
  g.add(makeBox(0.24, 0.19, 0.06, mats.grille, -0.68, 0.33, -2.30));
  g.add(makeBox(0.24, 0.19, 0.06, mats.grille,  0.68, 0.33, -2.30));
  g.add(makeBox(0.76, 0.11, 0.06, mats.grille, 0, 0.63, -2.305));
  g.add(makeBox(0.12, 0.06, 0.025, mats.engineRed, 0.06, 0.63, -2.335));

  // Flush angular horizontal R34 headlights with amber corners!
  for (const side of [-1, 1]) {
    g.add(makeBox(0.42, 0.12, 0.07, mats.trim, side * 0.62, 0.63, -2.295, 0, side * 0.06, 0));
    g.add(makeBox(0.29, 0.085, 0.04, mats.headlight, side * 0.58, 0.63, -2.32, 0, side * 0.06, 0));
    g.add(makeBox(0.08, 0.085, 0.04, mats.amber, side * 0.78, 0.63, -2.305, 0, side * 0.12, 0));
    addGlowSprite(g, sharedGlowWhite, '#eef6ff', side * 0.60, 0.63, -2.37, 0.85, 0.48, 0.78);
  }

  // UNMISTAKABLE GT-R R34 QUAD-RING TAILLIGHTS flush on solid Bayside Blue rear!
  const outerRingGeo = new THREE.TorusGeometry(0.102, 0.027, 8, 22);
  const innerRingGeo = new THREE.TorusGeometry(0.080, 0.023, 8, 20);
  for (const side of [-1, 1]) {
    const out = new THREE.Mesh(outerRingGeo, mats.taillight);
    out.position.set(side * 0.62, 0.70, 2.31);
    const inn = new THREE.Mesh(innerRingGeo, mats.taillight);
    inn.position.set(side * 0.38, 0.70, 2.31);
    const dotOut = new THREE.Mesh(new THREE.CircleGeometry(0.056, 12), mats.amber);
    dotOut.position.set(side * 0.62, 0.70, 2.305);
    const dotInn = new THREE.Mesh(new THREE.CircleGeometry(0.042, 12), mats.reverse);
    dotInn.position.set(side * 0.38, 0.70, 2.305);
    g.add(out, inn, dotOut, dotInn);
    addGlowSprite(g, sharedGlowRed, '#ff1c2c', side * 0.50, 0.70, 2.36, 0.94, 0.46, 0.94);
  }
  g.add(makeBox(0.14, 0.055, 0.025, mats.engineRed, 0, 0.71, 2.31));

  // Boxy iconic tall R34 rear wing with painted endplates
  for (const side of [-1, 1]) {
    g.add(makeBox(0.055, 0.25, 0.20, mats.paint, side * 0.58, 1.03, 2.04));
    g.add(makeBox(0.032, 0.21, 0.32, mats.paint, side * 0.80, 1.13, 2.04));
  }
  g.add(makeBox(1.58, 0.04, 0.25, mats.carbon, 0, 1.17, 2.04, 0.08, 0, 0));

  // Rear diffuser lip + burnt-titanium cannonball exhaust
  g.add(makeBox(1.48, 0.14, 0.14, mats.carbon, 0, 0.26, 2.27));
  const canonGeo = new THREE.CylinderGeometry(0.080, 0.075, 0.26, 16);
  canonGeo.rotateX(Math.PI / 2);
  const canon = new THREE.Mesh(canonGeo, mats.titanium);
  canon.position.set(0.50, 0.27, 2.29);
  canon.rotation.y = -0.14;
  const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.04, 14).rotateX(Math.PI / 2), mats.grille);
  bore.position.set(0.482, 0.27, 2.41);
  bore.rotation.y = -0.14;
  g.add(canon, bore);

  addWheelWellArches(g, halfW - 0.12, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, 0.58, -2.32, sharedGlowWhite);
  const flames = addNitroFlames(g, [[0.48, 0.27, 2.42, 1.25]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.12, exhaustFlames: flames, spokeCount: 6 };
}

// ---------------------------------------------------------------------------
// 4. SUPRA MK4 — Voluptuous Curved JDM Icon (inspired by Toyota Supra A80)
// ---------------------------------------------------------------------------
function buildSupraMK4(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 0.94
  const zF = -1.29;
  const zR = 1.29;

  // Voluptuous curved lower hull stopping cleanly at the beltline!
  const stations = [
    { z: -2.26, wBot: 0.72, yBot: 0.16, wLow: 0.84, yLow: 0.30, wMid: 0.87, yMid: 0.46, wBelt: 0.81, yBelt: 0.62, wRoof: 0.68, yRoof: 0.65, yCrown: 0.66 },
    { z: -1.82, wBot: 0.80, yBot: 0.16, wLow: 0.90, yLow: 0.36, wMid: 0.93, yMid: 0.56, wBelt: 0.87, yBelt: 0.75, wRoof: 0.73, yRoof: 0.78, yCrown: 0.79 },
    { z: -1.29, wBot: 0.79, yBot: 0.24, wLow: 0.94, yLow: 0.46, wMid: 0.96, yMid: 0.64, wBelt: 0.92, yBelt: 0.81, wRoof: 0.78, yRoof: 0.84, yCrown: 0.85 },
    { z: -0.60, wBot: 0.83, yBot: 0.16, wLow: 0.90, yLow: 0.34, wMid: 0.92, yMid: 0.60, wBelt: 0.90, yBelt: 0.84, wRoof: 0.79, yRoof: 0.86, yCrown: 0.86 },
    { z:  0.04, wBot: 0.84, yBot: 0.16, wLow: 0.91, yLow: 0.36, wMid: 0.94, yMid: 0.62, wBelt: 0.91, yBelt: 0.86, wRoof: 0.80, yRoof: 0.88, yCrown: 0.88 },
    { z:  0.64, wBot: 0.84, yBot: 0.16, wLow: 0.94, yLow: 0.38, wMid: 0.97, yMid: 0.66, wBelt: 0.94, yBelt: 0.89, wRoof: 0.80, yRoof: 0.90, yCrown: 0.90 },
    { z:  1.29, wBot: 0.80, yBot: 0.24, wLow: 0.96, yLow: 0.48, wMid: 0.99, yMid: 0.70, wBelt: 0.95, yBelt: 0.91, wRoof: 0.78, yRoof: 0.93, yCrown: 0.92 },
    { z:  1.96, wBot: 0.80, yBot: 0.20, wLow: 0.90, yLow: 0.40, wMid: 0.93, yMid: 0.64, wBelt: 0.88, yBelt: 0.88, wRoof: 0.75, yRoof: 0.90, yCrown: 0.89 },
    { z:  2.26, wBot: 0.76, yBot: 0.22, wLow: 0.84, yLow: 0.38, wMid: 0.87, yMid: 0.60, wBelt: 0.82, yBelt: 0.84, wRoof: 0.70, yRoof: 0.86, yCrown: 0.85 },
  ];
  g.add(buildLoftedBody(stations, mats.paint));

  // Teardrop curved Supra glass greenhouse sitting PROUD above the wide hips!
  const canopy = [
    { z: -0.58, wBot: 0.74, yBot: 0.85, wLow: 0.73, yLow: 0.87, wMid: 0.69, yMid: 0.89, wBelt: 0.64, yBelt: 0.90, wRoof: 0.56, yRoof: 0.91, yCrown: 0.91 },
    { z:  0.04, wBot: 0.77, yBot: 0.87, wLow: 0.75, yLow: 0.96, wMid: 0.71, yMid: 1.08, wBelt: 0.63, yBelt: 1.19, wRoof: 0.54, yRoof: 1.25, yCrown: 1.27 },
    { z:  0.64, wBot: 0.77, yBot: 0.89, wLow: 0.74, yLow: 0.97, wMid: 0.69, yMid: 1.09, wBelt: 0.61, yBelt: 1.19, wRoof: 0.52, yRoof: 1.24, yCrown: 1.26 },
    { z:  1.42, wBot: 0.67, yBot: 0.92, wLow: 0.65, yLow: 0.94, wMid: 0.61, yMid: 0.95, wBelt: 0.54, yBelt: 0.96, wRoof: 0.44, yRoof: 0.97, yCrown: 0.97 },
  ];
  g.add(buildLoftedBody(canopy, mats.glass));

  // Painted roof cap + exact endpoint A/B/C pillars + flush side intake scoops
  g.add(makeBox(1.06, 0.04, 0.68, mats.paint, 0, 1.26, 0.34));
  for (const side of [-1, 1]) {
    addPillar(g, [side * 0.74, 0.86, -0.56], [side * 0.54, 1.25, 0.04], 0.046, mats.paint);
    addPillar(g, [side * 0.75, 0.89, 0.56],  [side * 0.53, 1.24, 0.60], 0.040, mats.trim);
    addPillar(g, [side * 0.68, 0.92, 1.38],  [side * 0.53, 1.24, 0.64], 0.072, mats.paint);
    g.add(makeBox(0.06, 0.22, 0.38, mats.grille, side * 0.94, 0.54, 0.62, 0, side * -0.04, 0));
    g.add(makeBox(0.14, 0.065, 1.84, mats.carbon, side * 0.89, 0.165, 0.0));
    addSideMirror(g, mats, side * 0.94, 0.88, -0.32);
  }

  // Famous smiling Supra MK4 wide front bumper mouth + intercooler!
  g.add(makeBox(1.64, 0.045, 0.22, mats.carbon, 0, 0.155, -2.23));
  const mouthGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.90, 16);
  mouthGeo.rotateZ(Math.PI / 2);
  const mouth = new THREE.Mesh(mouthGeo, mats.grille);
  mouth.position.set(0, 0.32, -2.24);
  mouth.scale.set(1, 0.80, 0.50);
  g.add(mouth);
  g.add(makeBox(0.76, 0.15, 0.04, mats.metal, 0, 0.32, -2.275));

  // Twin fog intakes + sleek dark-housed rounded triple-projector headlights flush on curved nose!
  for (const side of [-1, 1]) {
    g.add(makeBox(0.22, 0.12, 0.06, mats.grille, side * 0.64, 0.32, -2.25, 0, side * 0.14, 0));
    g.add(makeBox(0.34, 0.075, 0.18, mats.trim, side * 0.62, 0.665, -2.09, -0.26, side * 0.16, 0));
    for (const po of [-0.085, 0.0, 0.085]) {
      const p = new THREE.Mesh(new THREE.CircleGeometry(0.033, 12), mats.headlight);
      p.position.set(side * 0.62 + po, 0.675, -2.185);
      p.rotation.y = Math.PI + side * 0.14;
      g.add(p);
    }
    addGlowSprite(g, sharedGlowWhite, '#fff6e4', side * 0.62, 0.65, -2.28, 0.84, 0.42, 0.78);
  }

  // UNMISTAKABLE SUPRA MK4 WIDE DARK TAILLIGHT BAR + 4 GLOWING OVALS PER SIDE!
  g.add(makeBox(1.56, 0.17, 0.06, mats.trim, 0, 0.71, 2.255));
  for (const side of [-1, 1]) {
    const offsets = [0.34, 0.47, 0.60, 0.72];
    offsets.forEach((ox, idx) => {
      const isAmber = idx === 3;
      const isRev = idx === 0;
      const mat = isAmber ? mats.amber : isRev ? mats.reverse : mats.taillight;
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.04, 14), mat);
      lamp.rotation.x = Math.PI / 2;
      lamp.position.set(side * ox, 0.71, 2.28);
      lamp.scale.set(0.95, 1.0, 1.25);
      g.add(lamp);
    });
    addGlowSprite(g, sharedGlowRed, '#ff1c24', side * 0.54, 0.71, 2.34, 0.90, 0.40, 0.94);
  }

  // ICONIC TALL HOOPED ARCHED SUPRA MK4 REAR WING!
  const hoopCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.74, 0.86, 2.00),
    new THREE.Vector3(-0.68, 1.18, 2.08),
    new THREE.Vector3(-0.34, 1.25, 2.10),
    new THREE.Vector3( 0.00, 1.26, 2.10),
    new THREE.Vector3( 0.34, 1.25, 2.10),
    new THREE.Vector3( 0.68, 1.18, 2.08),
    new THREE.Vector3( 0.74, 0.86, 2.00),
  ]);
  const hoop = new THREE.Mesh(new THREE.TubeGeometry(hoopCurve, 28, 0.064, 10, false), mats.paint);
  hoop.scale.set(1, 0.84, 1.38);
  hoop.position.y = 0.14;
  hoop.position.z = -0.78;
  g.add(hoop);

  // Rear lower spats + massive angled 2JZ cannonball exhaust!
  g.add(makeBox(1.42, 0.12, 0.14, mats.carbon, 0, 0.25, 2.23));
  const canonGeo = new THREE.CylinderGeometry(0.086, 0.080, 0.28, 16);
  canonGeo.rotateX(Math.PI / 2);
  const canon = new THREE.Mesh(canonGeo, mats.titanium);
  canon.position.set(0.48, 0.27, 2.25);
  canon.rotation.y = -0.16;
  const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.04, 14).rotateX(Math.PI / 2), mats.grille);
  bore.position.set(0.458, 0.27, 2.385);
  bore.rotation.y = -0.16;
  g.add(canon, bore);

  addWheelWellArches(g, halfW - 0.12, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, 0.56, -2.26, sharedGlowWhite);
  const flames = addNitroFlames(g, [[0.46, 0.27, 2.40, 1.32]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.12, exhaustFlames: flames, spokeCount: 5 };
}

export function createPlayerCar(carId, options = {}) {
  ensureSharedAssets();
  const spec = CARS.find((c) => c.id === carId) || CARS[0];
  const paintHex = options.paintHex || PAINT_SWATCHES.find((p) => p.id === spec.defaultPaint)?.hex || '#ff5d00';
  const rimStyle = options.rimStyle || spec.defaultRim || 'alloy';
  const glowHex = options.glowHex !== undefined ? options.glowHex : null;

  const root = new THREE.Group();
  const bodyTilt = new THREE.Group();
  root.add(bodyTilt);

  const mats = makeMaterials(spec, paintHex, rimStyle);

  let built;
  if (spec.id === 'veloce_v12') built = buildVeloceV12(spec, mats);
  else if (spec.id === 'scuderia_f8') built = buildScuderiaF8(spec, mats);
  else if (spec.id === 'skyline_r34') built = buildSkylineR34(spec, mats);
  else built = buildSupraMK4(spec, mats);

  bodyTilt.add(built.mesh);

  const wheelMeshes = [];
  const frontSteerPivots = [];
  const rimMeshes = [];
  const wheelPos = [
    { x: -built.trackHalf, z: built.zF, right: false, front: true },
    { x:  built.trackHalf, z: built.zF, right: true,  front: true },
    { x: -built.trackHalf, z: built.zR, right: false, front: false },
    { x:  built.trackHalf, z: built.zR, right: true,  front: false },
  ];
  for (const wp of wheelPos) {
    const w = buildWheel(spec.wheelRadius, spec.wheelWidth, wp.right, mats, built.spokeCount, rimMeshes);
    w.steerPivot.position.set(wp.x, spec.wheelRadius, wp.z);
    bodyTilt.add(w.steerPivot);
    wheelMeshes.push(w.spinGroup);
    if (wp.front) frontSteerPivots.push(w.steerPivot);
  }

  const shadow = addContactShadow(root, spec.width, spec.length);
  const underglow = addUnderglow(root, spec.width, spec.length, glowHex);

  return {
    spec,
    root,
    bodyTilt,
    mats,
    rimMeshes,
    wheels: wheelMeshes,
    frontSteer: frontSteerPivots,
    exhaustFlames: built.exhaustFlames,
    shadow,
    underglow,
    setPaint(hex) {
      const sw = PAINT_SWATCHES.find((p) => p.hex.toLowerCase() === hex.toLowerCase());
      mats.paint.color.set(hex);
      mats.paint.metalness = sw ? sw.metalness : 0.72;
      mats.paint.roughness = sw ? sw.roughness : 0.22;
    },
    setRim(styleId) {
      const next = makeRimMaterial(styleId);
      mats.rim.color.copy(next.color);
      mats.rim.metalness = next.metalness;
      mats.rim.roughness = next.roughness;
      next.dispose();
    },
    setUnderglow(hex) {
      if (hex) {
        underglow.material.color.set(hex);
        underglow.material.opacity = 0.62;
        underglow.visible = true;
      } else {
        underglow.visible = false;
      }
    },
    setNitro(active, time) {
      for (const f of built.exhaustFlames) {
        f.group.visible = active;
        if (active) {
          const pulse = 0.85 + Math.sin(time * 52 + f.group.position.x * 10) * 0.28 + Math.random() * 0.14;
          f.outer.scale.set(1.0 + Math.random() * 0.15, 1.0 + Math.random() * 0.15, pulse * 1.15);
          f.inner.scale.set(1, 1, pulse * 0.95);
          f.glow.material.opacity = 0.75 + Math.random() * 0.25;
        }
      }
    },
    spinWheels(distDelta, steerAngle) {
      const rot = -distDelta / spec.wheelRadius;
      for (const wg of wheelMeshes) wg.rotation.x += rot;
      for (const sp of frontSteerPivots) sp.rotation.y = steerAngle;
    },
    setBraking(braking) {
      mats.taillight.color.set(braking ? '#ff5c5c' : '#ff1f2d');
    },
  };
}

export async function loadCustomGLBCar(file, baseSpec = CARS[0], glowHex = null) {
  ensureSharedAssets();
  const url = URL.createObjectURL(file);
  try {
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(url);
    const model = gltf.scene;

    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    box.getSize(size);
    const longest = Math.max(size.x, size.z, 0.001);
    const scale = 4.65 / longest;
    model.scale.setScalar(scale);

    if (size.x > size.z) {
      model.rotation.y = Math.PI / 2;
    }

    const box2 = new THREE.Box3().setFromObject(model);
    const center = new THREE.Vector3();
    box2.getCenter(center);
    model.position.x -= center.x;
    model.position.z -= center.z;
    model.position.y -= box2.min.y;

    const root = new THREE.Group();
    const bodyTilt = new THREE.Group();
    bodyTilt.add(model);
    root.add(bodyTilt);

    const shadow = addContactShadow(root, baseSpec.width, baseSpec.length);
    const underglow = addUnderglow(root, baseSpec.width, baseSpec.length, glowHex);
    const flames = addNitroFlames(bodyTilt, [[-0.36, 0.32, 2.28, 1.0], [0.36, 0.32, 2.28, 1.0]]);

    return {
      spec: { ...baseSpec, name: file.name.replace(/\.glb$|\.gltf$/i, '').slice(0, 18).toUpperCase() },
      root,
      bodyTilt,
      mats: { taillight: new THREE.MeshBasicMaterial({ color: '#ff1f2d' }) },
      rimMeshes: [],
      wheels: [],
      frontSteer: [],
      exhaustFlames: flames,
      shadow,
      underglow,
      isCustomGLB: true,
      setPaint() {},
      setRim() {},
      setUnderglow(hex) {
        if (hex) {
          underglow.material.color.set(hex);
          underglow.material.opacity = 0.62;
          underglow.visible = true;
        } else {
          underglow.visible = false;
        }
      },
      setNitro(active, time) {
        for (const f of flames) {
          f.group.visible = active;
          if (active) {
            const pulse = 0.85 + Math.sin(time * 50) * 0.25;
            f.outer.scale.set(1, 1, pulse * 1.15);
            f.inner.scale.set(1, 1, pulse);
          }
        }
      },
      spinWheels() {},
      setBraking() {},
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

// ---------------------------------------------------------------------------
// 6 Traffic Vehicle Archetypes (with crisp beveled silhouettes + blinking signals)
// ---------------------------------------------------------------------------
export function createTrafficVehicle(typeSpec, colorHex) {
  ensureSharedAssets();
  const root = new THREE.Group();
  const paint = new THREE.MeshStandardMaterial({
    color: colorHex,
    metalness: 0.45,
    roughness: 0.32,
    envMapIntensity: 1.05,
  });
  const glass = new THREE.MeshStandardMaterial({
    color: '#0c1524',
    metalness: 0.88,
    roughness: 0.12,
  });
  const dark = new THREE.MeshStandardMaterial({ color: '#181a20', roughness: 0.65 });
  const plateMat = new THREE.MeshBasicMaterial({ color: '#f0f4f8' });
  const tailMat = new THREE.MeshBasicMaterial({ color: '#ff1f2d' });
  const headMat = new THREE.MeshBasicMaterial({ color: '#fff8dc' });
  const sigLMat = new THREE.MeshBasicMaterial({ color: '#2b1e00' });
  const sigRMat = new THREE.MeshBasicMaterial({ color: '#2b1e00' });

  const w = typeSpec.width;
  const l = typeSpec.length;
  const h = typeSpec.height;
  const wheelR = typeSpec.id === 'bus' ? 0.46 : 0.33;

  const lowerH = typeSpec.id === 'bus' ? h * 0.86 : typeSpec.id === 'van' ? h * 0.70 : h * 0.42;
  const lowerY = wheelR * 0.72 + lowerH / 2;
  root.add(makeBox(w, lowerH, l, paint, 0, lowerY, 0));
  // Lower dark bumper trim
  root.add(makeBox(w + 0.02, 0.14, l + 0.02, dark, 0, wheelR * 0.78, 0));

  if (typeSpec.id === 'bus') {
    root.add(makeBox(w - 0.04, h * 0.34, l - 0.18, glass, 0, h * 0.72, -0.02));
    root.add(makeBox(w + 0.02, 0.22, l + 0.02, paint, 0, h * 0.94, 0));
  } else if (typeSpec.id === 'van') {
    root.add(makeBox(w - 0.08, h * 0.30, l * 0.38, glass, 0, lowerY + lowerH * 0.50, -l * 0.24));
    root.add(makeBox(w - 0.04, h * 0.34, l * 0.64, paint, 0, lowerY + lowerH * 0.50, l * 0.16));
  } else {
    const cabLen = typeSpec.id === 'coupe' ? l * 0.46 : typeSpec.id === 'suv' ? l * 0.62 : l * 0.54;
    const cabZ = typeSpec.id === 'hatch' || typeSpec.id === 'suv' ? l * 0.10 : l * 0.03;
    const cabH = typeSpec.id === 'coupe' ? h * 0.33 : h * 0.36;
    const cab = [
      { z: cabZ - cabLen * 0.56, wBot: w * 0.44, yBot: lowerY + lowerH * 0.45, wLow: w * 0.43, yLow: lowerY + lowerH * 0.46, wMid: w * 0.41, yMid: lowerY + lowerH * 0.47, wBelt: w * 0.39, yBelt: lowerY + lowerH * 0.48, wRoof: w * 0.35, yRoof: lowerY + lowerH * 0.49, yCrown: lowerY + lowerH * 0.49 },
      { z: cabZ - cabLen * 0.26, wBot: w * 0.45, yBot: lowerY + lowerH * 0.45, wLow: w * 0.43, yLow: lowerY + lowerH * 0.48 + cabH * 0.35, wMid: w * 0.41, yMid: lowerY + lowerH * 0.48 + cabH * 0.72, wBelt: w * 0.38, yBelt: lowerY + lowerH * 0.48 + cabH, wRoof: w * 0.34, yRoof: lowerY + lowerH * 0.48 + cabH, yCrown: lowerY + lowerH * 0.49 + cabH },
      { z: cabZ + cabLen * 0.26, wBot: w * 0.45, yBot: lowerY + lowerH * 0.45, wLow: w * 0.43, yLow: lowerY + lowerH * 0.48 + cabH * 0.35, wMid: w * 0.41, yMid: lowerY + lowerH * 0.48 + cabH * 0.72, wBelt: w * 0.38, yBelt: lowerY + lowerH * 0.48 + cabH, wRoof: w * 0.34, yRoof: lowerY + lowerH * 0.48 + cabH, yCrown: lowerY + lowerH * 0.49 + cabH },
      { z: cabZ + cabLen * 0.56, wBot: w * 0.44, yBot: lowerY + lowerH * 0.45, wLow: w * 0.43, yLow: lowerY + lowerH * 0.46, wMid: w * 0.41, yMid: lowerY + lowerH * 0.47, wBelt: w * 0.39, yBelt: lowerY + lowerH * 0.48, wRoof: w * 0.35, yRoof: lowerY + lowerH * 0.49, yCrown: lowerY + lowerH * 0.49 },
    ];
    root.add(buildLoftedBody(cab, glass));
    root.add(makeBox(w * 0.68, 0.05, cabLen * 0.56, paint, 0, lowerY + lowerH * 0.49 + cabH, cabZ));
  }

  const wGeo = new THREE.CylinderGeometry(wheelR, wheelR, 0.24, 10);
  wGeo.rotateZ(Math.PI / 2);
  const wzF = -l * 0.31;
  const wzR = l * 0.31;
  for (const [wx, wz] of [[-w * 0.46, wzF], [w * 0.46, wzF], [-w * 0.46, wzR], [w * 0.46, wzR]]) {
    const wh = new THREE.Mesh(wGeo, dark);
    wh.position.set(wx, wheelR, wz);
    root.add(wh);
  }

  const ty = typeSpec.id === 'bus' ? 0.96 : lowerY + 0.06;
  for (const side of [-1, 1]) {
    root.add(makeBox(w * 0.23, 0.13, 0.05, tailMat, side * w * 0.33, ty, l / 2 + 0.02));
    root.add(makeBox(w * 0.21, 0.11, 0.05, headMat, side * w * 0.33, ty, -l / 2 - 0.02));
    const sig = makeBox(0.13, 0.12, 0.06, side < 0 ? sigLMat : sigRMat, side * w * 0.45, ty, l / 2 + 0.025);
    root.add(sig);
  }
  // Crisp rear license plate accent
  root.add(makeBox(0.36, 0.15, 0.03, plateMat, 0, ty - 0.08, l / 2 + 0.02));

  addGlowSprite(root, sharedGlowRed, '#ff2030', -w * 0.33, ty, l / 2 + 0.08, 0.72, 0.42, 0.75);
  addGlowSprite(root, sharedGlowRed, '#ff2030',  w * 0.33, ty, l / 2 + 0.08, 0.72, 0.42, 0.75);
  addContactShadow(root, w, l);

  return {
    root,
    sigLMat,
    sigRMat,
    setSignal(dir, blinkOn) {
      sigLMat.color.set(dir < 0 && blinkOn ? '#ffaa00' : '#241a08');
      sigRMat.color.set(dir > 0 && blinkOn ? '#ffaa00' : '#241a08');
    },
  };
}
