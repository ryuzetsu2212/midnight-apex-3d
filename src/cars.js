// High-craft smooth-lofted clearcoat 3D vehicles:
// 8 Famous Iconic Cars (Lambo SVJ, Chiron W16, Ferrari F8, 911 GT3 RS, McLaren P1, GT-R R34, Supra MK4, RX-7 FD3S)
// + Smooth curved modern traffic (zero boxy slabs!) + .GLB custom importer.
// Canonical orientation: -Z = FORWARD, +Z = REAR, +Y = UP, +X = RIGHT. Tires rest cleanly at y = 0.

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
let sharedGlowPurple = null;
let sharedTireTex = null;
let sharedUnderglowTex = null;

function ensureSharedAssets() {
  if (sharedShadowTex) return;
  sharedShadowTex = createContactShadowTexture();
  sharedGlowWhite = createGlowTexture('#ffffff', 'rgba(215,240,255,0.68)');
  sharedGlowRed = createGlowTexture('#ff2436', 'rgba(255,16,38,0.60)');
  sharedGlowAmber = createGlowTexture('#ffb020', 'rgba(255,140,0,0.52)');
  sharedGlowBlue = createGlowTexture('#8cf5ff', 'rgba(0,188,255,0.70)');
  sharedGlowPurple = createGlowTexture('#ff92ff', 'rgba(220,25,255,0.75)');
  sharedTireTex = createWheelTireTexture();

  // Feathered elliptical underglow texture
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 512);
  ctx.save();
  ctx.translate(128, 256);
  ctx.scale(1.0, 2.0);
  const g = ctx.createRadialGradient(0, 0, 22, 0, 0, 118);
  g.addColorStop(0.0, 'rgba(255,255,255,0.92)');
  g.addColorStop(0.42, 'rgba(255,255,255,0.52)');
  g.addColorStop(0.75, 'rgba(255,255,255,0.14)');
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
    purple: sharedGlowPurple,
    shadow: sharedShadowTex,
  };
}

// Catmull-Rom 1D smooth spline helper for silky longitudinal hull interpolation
function catmull1D(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (
    (2 * p1) +
    (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3
  );
}

function subdivideStations(rawStations, subSteps = 3) {
  if (subSteps <= 1 || rawStations.length < 3) return rawStations;
  const keys = ['z', 'wBot', 'yBot', 'wLow', 'yLow', 'wMid', 'yMid', 'wBelt', 'yBelt', 'wTop', 'yTop', 'yCrown'];
  const norm = rawStations.map((s) => ({
    z: s.z,
    wBot: s.wBot,
    yBot: s.yBot,
    wLow: s.wLow ?? (s.wBot + (s.wMid - s.wBot) * 0.65),
    yLow: s.yLow ?? (s.yBot + (s.yMid - s.yBot) * 0.44),
    wMid: s.wMid,
    yMid: s.yMid,
    wBelt: s.wBelt,
    yBelt: s.yBelt,
    wTop: s.wTop ?? (s.wBelt * 0.80),
    yTop: s.yTop ?? (s.yBelt + 0.03),
    yCrown: s.yCrown ?? ((s.yTop ?? (s.yBelt + 0.03)) + 0.025),
  }));

  const out = [];
  const n = norm.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = norm[Math.max(0, i - 1)];
    const p1 = norm[i];
    const p2 = norm[i + 1];
    const p3 = norm[Math.min(n - 1, i + 2)];
    for (let s = 0; s < subSteps; s++) {
      const t = s / subSteps;
      const item = {};
      for (const k of keys) {
        item[k] = catmull1D(p0[k], p1[k], p2[k], p3[k], t);
      }
      out.push(item);
    }
  }
  out.push(norm[n - 1]);
  return out;
}

/**
 * High-resolution 20-vertex rounded cross-section loft with Catmull-Rom longitudinal smoothing!
 * Zero flat boxy slabs — smooth curved fenders, rounded corners, sleek hood crown, and outward normals.
 */
function buildSmoothLoft(rawStations, material, subSteps = 3, roundedEnd = true) {
  const stations = subdivideStations(rawStations, subSteps);

  // Add subtle rounded bumper tuck caps at nose (-Z) and tail (+Z) so ends curve smoothly instead of flat cuts!
  if (roundedEnd && stations.length >= 2) {
    const f = stations[0];
    const fMidY = (f.yBot + f.yCrown) * 0.5;
    stations.unshift({
      z: f.z - 0.065,
      wBot: f.wBot * 0.72, yBot: f.yBot + 0.04,
      wLow: f.wLow * 0.76, yLow: f.yLow + 0.02,
      wMid: f.wMid * 0.78, yMid: f.yMid,
      wBelt: f.wBelt * 0.74, yBelt: f.yBelt - 0.02,
      wTop: f.wTop * 0.68, yTop: f.yTop - 0.03,
      yCrown: Math.max(fMidY, f.yCrown - 0.04),
    });
    const r = stations[stations.length - 1];
    const rMidY = (r.yBot + r.yCrown) * 0.5;
    stations.push({
      z: r.z + 0.055,
      wBot: r.wBot * 0.78, yBot: r.yBot + 0.03,
      wLow: r.wLow * 0.82, yLow: r.yLow + 0.015,
      wMid: r.wMid * 0.84, yMid: r.yMid,
      wBelt: r.wBelt * 0.80, yBelt: r.yBelt - 0.015,
      wTop: r.wTop * 0.74, yTop: r.yTop - 0.02,
      yCrown: Math.max(rMidY, r.yCrown - 0.03),
    });
  }

  // Build 18-point smooth rounded symmetric ring per station (CCW around +Z)
  const getRing = (s) => {
    const pts = [
      [0, s.yBot],
      [s.wBot * 0.55, s.yBot],
      [s.wBot, s.yBot + 0.012],
      [s.wLow, s.yLow],
      [s.wMid, s.yMid],
      [(s.wMid + s.wBelt) * 0.515, (s.yMid + s.yBelt) * 0.52],
      [s.wBelt, s.yBelt],
      [s.wTop, s.yTop],
      [s.wTop * 0.48, (s.yTop + s.yCrown) * 0.505],
      [0, s.yCrown],
    ];
    // Mirror left half smoothly (excluding top & bottom center duplicates)
    const full = pts.slice();
    for (let k = pts.length - 2; k >= 1; k--) {
      full.push([-pts[k][0], pts[k][1]]);
    }
    return full; // 18 points
  };

  const ringCount = 18;
  const positions = [];
  const uvs = [];
  const indices = [];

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

  // Front cap (-Z outward normal)
  const s0 = stations[0];
  const fCenterIdx = positions.length / 3;
  positions.push(0, (s0.yBot + s0.yCrown) * 0.5, s0.z - 0.01);
  uvs.push(0.5, 0);
  for (let j = 0; j < ringCount; j++) {
    indices.push(fCenterIdx, (j + 1) % ringCount, j);
  }

  // Rear cap (+Z outward normal)
  const lastIdx = stations.length - 1;
  const sL = stations[lastIdx];
  const rowL = lastIdx * ringCount;
  const rCenterIdx = positions.length / 3;
  positions.push(0, (sL.yBot + sL.yCrown) * 0.5, sL.z + 0.01);
  uvs.push(0.5, 1);
  for (let j = 0; j < ringCount; j++) {
    indices.push(rCenterIdx, rowL + j, rowL + ((j + 1) % ringCount));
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

function addPillar(parent, p1, p2, thickness, mat) {
  const a = new THREE.Vector3(...p1);
  const b = new THREE.Vector3(...p2);
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 0.01) return;
  const geo = new THREE.CylinderGeometry(thickness * 0.55, thickness * 0.62, len, 8);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(mesh);
}

/**
 * Curved aerodynamic teardrop side mirror (NOT a boxy rectangle!)
 */
function addAeroMirror(parent, mats, x, y, z) {
  const side = x > 0 ? 1 : -1;
  addPillar(parent, [x - side * 0.14, y - 0.05, z - 0.02], [x - side * 0.02, y, z + 0.02], 0.036, mats.carbon);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 8), mats.paint);
  cap.scale.set(1.35, 0.56, 0.92);
  cap.position.set(x, y, z + 0.02);
  cap.rotation.y = -side * 0.22;
  parent.add(cap);
}

/**
 * Curved airfoil rear wing blade with smooth curved profile
 */
function addAirfoilWing(parent, width, chord, y, z, tilt, matBlade, matEndplate, pylons = [], endplateH = 0.17) {
  const blade = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, width, 10), matBlade);
  blade.rotation.z = Math.PI / 2;
  blade.scale.set(1.0, 1.0, chord / 0.048);
  blade.position.set(0, y, z);
  blade.rotation.x = tilt;
  parent.add(blade);

  for (const [px, baseY, baseZ] of pylons) {
    addPillar(parent, [px, baseY, baseZ], [px, y, z - chord * 0.1], 0.048, matBlade);
  }
  if (endplateH > 0) {
    const epGeo = new THREE.BoxGeometry(0.024, endplateH, chord * 1.25);
    for (const side of [-1, 1]) {
      const ep = new THREE.Mesh(epGeo, matEndplate);
      ep.position.set(side * (width * 0.505), y - 0.01, z + 0.01);
      ep.rotation.x = tilt * 0.7;
      parent.add(ep);
    }
  }
}

function makeRimMaterial(rimStyle) {
  switch (rimStyle) {
    case 'gold':
      return new THREE.MeshStandardMaterial({ color: '#d8aa45', metalness: 0.92, roughness: 0.20 });
    case 'black':
      return new THREE.MeshStandardMaterial({ color: '#272c36', metalness: 0.74, roughness: 0.26 });
    case 'white':
      return new THREE.MeshStandardMaterial({ color: '#eef2f7', metalness: 0.24, roughness: 0.24 });
    case 'chrome':
      return new THREE.MeshStandardMaterial({ color: '#e8f0f8', metalness: 0.98, roughness: 0.06 });
    default:
      return new THREE.MeshStandardMaterial({ color: '#cbd6e4', metalness: 0.92, roughness: 0.16 });
  }
}

function makeMaterials(carSpec, paintHex, rimStyle) {
  const swatch = PAINT_SWATCHES.find((p) => p.hex.toLowerCase() === (paintHex || '').toLowerCase());
  // Glossy Automotive Clearcoat Paint (MeshPhysicalMaterial on the 1 hero player car = breathtaking Asphalt 9 sheen!)
  const paint = new THREE.MeshPhysicalMaterial({
    color: paintHex || '#ff5500',
    metalness: swatch ? swatch.metalness : 0.72,
    roughness: swatch ? swatch.roughness : 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.75,
  });
  const secondaryPaint = new THREE.MeshPhysicalMaterial({
    color: '#141926',
    metalness: 0.80,
    roughness: 0.18,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.65,
  });
  const carbon = new THREE.MeshStandardMaterial({
    color: '#191d26',
    metalness: 0.48,
    roughness: 0.34,
  });
  const trim = new THREE.MeshStandardMaterial({
    color: '#0e1118',
    metalness: 0.35,
    roughness: 0.48,
  });
  const glass = new THREE.MeshPhysicalMaterial({
    color: '#081224',
    metalness: 0.92,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 2.1,
  });
  const grille = new THREE.MeshStandardMaterial({
    color: '#07090d',
    metalness: 0.35,
    roughness: 0.78,
  });
  const metal = new THREE.MeshStandardMaterial({
    color: '#d4deec',
    metalness: 0.96,
    roughness: 0.14,
  });
  const titanium = new THREE.MeshStandardMaterial({
    color: '#7395ff',
    metalness: 0.95,
    roughness: 0.14,
  });
  const headlight = new THREE.MeshBasicMaterial({ color: '#f6fcff' });
  const drl = new THREE.MeshBasicMaterial({ color: '#e6faff' });
  const taillight = new THREE.MeshBasicMaterial({ color: '#ff1b2d' });
  const amber = new THREE.MeshBasicMaterial({ color: '#ffab12' });
  const reverse = new THREE.MeshBasicMaterial({ color: '#eef5ff' });
  const rim = makeRimMaterial(rimStyle);
  const caliper = new THREE.MeshStandardMaterial({
    color: carSpec.caliperColor || '#ff5500',
    metalness: 0.62,
    roughness: 0.24,
  });
  const engineRed = new THREE.MeshStandardMaterial({
    color: '#dd1622',
    metalness: 0.52,
    roughness: 0.30,
  });
  const stripe = new THREE.MeshStandardMaterial({
    color: '#f2f5fa',
    metalness: 0.35,
    roughness: 0.22,
  });
  return {
    paint, secondaryPaint, carbon, trim, glass, grille, metal, titanium,
    headlight, drl, taillight, amber, reverse, rim, caliper, engineRed, stripe,
  };
}

function buildWheel(radius, width, isRight, mats, spokeCount = 10, rimMatRef) {
  ensureSharedAssets();
  const steerPivot = new THREE.Group();
  const spinGroup = new THREE.Group();
  steerPivot.add(spinGroup);

  const side = isRight ? 1 : -1;
  const tireMat = new THREE.MeshStandardMaterial({
    color: '#16191f',
    map: sharedTireTex,
    roughness: 0.76,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });

  const treadGeo = new THREE.CylinderGeometry(radius, radius, width, 24, 1, true);
  treadGeo.rotateZ(Math.PI / 2);
  spinGroup.add(new THREE.Mesh(treadGeo, tireMat));

  const sidewallGeo = new THREE.RingGeometry(radius * 0.72, radius, 24);
  sidewallGeo.rotateY(Math.PI / 2);
  const outerWall = new THREE.Mesh(sidewallGeo, tireMat);
  outerWall.position.x = side * (width * 0.495);
  const innerWall = new THREE.Mesh(sidewallGeo, tireMat);
  innerWall.position.x = -side * (width * 0.495);
  spinGroup.add(outerWall, innerWall);

  const barrelGeo = new THREE.CylinderGeometry(radius * 0.71, radius * 0.71, width * 0.85, 20, 1, true);
  barrelGeo.rotateZ(Math.PI / 2);
  spinGroup.add(new THREE.Mesh(barrelGeo, new THREE.MeshBasicMaterial({ color: '#080a0f', side: THREE.DoubleSide })));

  const backDiscGeo = new THREE.CircleGeometry(radius * 0.71, 20);
  backDiscGeo.rotateY(side > 0 ? Math.PI / 2 : -Math.PI / 2);
  const backDisc = new THREE.Mesh(backDiscGeo, new THREE.MeshBasicMaterial({ color: '#0a0d13', side: THREE.DoubleSide }));
  backDisc.position.x = side * (width * 0.05);
  spinGroup.add(backDisc);

  const lipGeo = new THREE.TorusGeometry(radius * 0.71, 0.032, 8, 24);
  lipGeo.rotateY(Math.PI / 2);
  const lip = new THREE.Mesh(lipGeo, mats.rim);
  lip.position.x = side * (width * 0.48);
  spinGroup.add(lip);
  rimMatRef.push(lip);

  const rotorGeo = new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, 0.035, 20);
  rotorGeo.rotateZ(Math.PI / 2);
  const rotor = new THREE.Mesh(rotorGeo, mats.metal);
  rotor.position.x = side * (width * 0.25);
  spinGroup.add(rotor);

  const spokeLen = radius * 0.68;
  const spokeGeo = new THREE.BoxGeometry(0.032, spokeLen, spokeCount >= 8 ? 0.030 : 0.048);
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

  const hubGeo = new THREE.CylinderGeometry(radius * 0.17, radius * 0.19, 0.06, 12);
  hubGeo.rotateZ(Math.PI / 2);
  const hub = new THREE.Mesh(hubGeo, mats.rim);
  hub.position.x = side * (width * 0.46);
  spinGroup.add(hub);
  rimMatRef.push(hub);

  const nut = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.08, radius * 0.08, 0.08, 6).rotateZ(Math.PI / 2), mats.caliper);
  nut.position.x = side * (width * 0.47);
  spinGroup.add(nut);

  const caliper = makeBox(0.08, radius * 0.36, radius * 0.21, mats.caliper, side * (width * 0.32), radius * 0.14, -radius * 0.32);
  steerPivot.add(caliper);

  return { steerPivot, spinGroup };
}

function addWheelWellArches(parent, xPos, zF, zR, r, mat) {
  const wellMat = new THREE.MeshBasicMaterial({ color: '#040509', side: THREE.DoubleSide });
  const backingGeo = new THREE.CylinderGeometry(r * 1.12, r * 1.12, 0.34, 16);
  backingGeo.rotateZ(Math.PI / 2);
  const archGeo = new THREE.TorusGeometry(r * 1.10, 0.038, 8, 20, Math.PI * 1.06);
  archGeo.rotateY(Math.PI / 2);

  for (const z of [zF, zR]) {
    for (const side of [-1, 1]) {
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

function addHeadlightBeams(parent, halfW, zFront, tex) {
  const beamMat = new THREE.MeshBasicMaterial({
    map: tex,
    color: '#dcf2ff',
    transparent: true,
    opacity: 0.26,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const geo = new THREE.PlaneGeometry(1.9, 10.5);
  geo.rotateX(-Math.PI / 2);
  for (const side of [-1, 1]) {
    const b = new THREE.Mesh(geo, beamMat);
    b.position.set(side * halfW * 0.70, 0.035, zFront - 5.2);
    parent.add(b);
  }
}

function addNitroFlames(parent, exhaustPositions) {
  ensureSharedAssets();
  const flames = [];
  const outerGeo = new THREE.ConeGeometry(0.115, 1.55, 10, 1, true);
  outerGeo.rotateX(Math.PI / 2);
  const innerGeo = new THREE.ConeGeometry(0.062, 1.02, 8, 1, true);
  innerGeo.rotateX(Math.PI / 2);

  const outerMat = new THREE.MeshBasicMaterial({
    color: '#19baff',
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const innerMat = new THREE.MeshBasicMaterial({
    color: '#eefcff',
    transparent: true,
    opacity: 0.96,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  for (const [ex, ey, ez, sc = 1] of exhaustPositions) {
    const g = new THREE.Group();
    g.position.set(ex, ey, ez);
    const fo = new THREE.Mesh(outerGeo, outerMat);
    fo.position.z = 0.74 * sc;
    fo.scale.set(sc, sc, sc);
    const fi = new THREE.Mesh(innerGeo, innerMat);
    fi.position.z = 0.48 * sc;
    fi.scale.set(sc, sc, sc);
    const gl = addGlowSprite(g, sharedGlowBlue, '#39d2ff', 0, 0, 0.16, 0.85 * sc, 0.85 * sc, 0.92);
    g.add(fo, fi);
    g.visible = false;
    parent.add(g);
    flames.push({ group: g, outer: fo, inner: fi, glow: gl, outerMat, innerMat });
  }
  return flames;
}

function addUnderglow(parent, width, length, hex) {
  ensureSharedAssets();
  const mat = new THREE.MeshBasicMaterial({
    map: sharedUnderglowTex,
    color: hex || '#00f0ff',
    transparent: true,
    opacity: hex ? 0.65 : 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width * 2.0, length * 1.52), mat);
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
    opacity: 0.92,
    depthWrite: false,
  });
  const s = new THREE.Mesh(new THREE.PlaneGeometry(width * 1.24, length * 1.18), mat);
  s.rotation.x = -Math.PI / 2;
  s.position.y = 0.015;
  parent.add(s);
  return s;
}

// ===========================================================================
// 1. LAMBO SVJ — Razor-Low Italian V12 Wedge Hypercar
// ===========================================================================
function buildLamboSVJ(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 1.05
  const zF = -1.38;
  const zR = 1.36;

  const hull = [
    { z: -2.36, wBot: 0.72, yBot: 0.14, wMid: 0.90, yMid: 0.38, wBelt: 0.84, yBelt: 0.48, wTop: 0.64, yTop: 0.51, yCrown: 0.49 },
    { z: -1.92, wBot: 0.86, yBot: 0.14, wMid: 1.02, yMid: 0.48, wBelt: 0.95, yBelt: 0.64, wTop: 0.74, yTop: 0.66, yCrown: 0.62 },
    { z: -1.38, wBot: 0.84, yBot: 0.19, wMid: 1.06, yMid: 0.60, wBelt: 0.99, yBelt: 0.75, wTop: 0.78, yTop: 0.77, yCrown: 0.73 },
    { z: -0.76, wBot: 0.89, yBot: 0.14, wMid: 1.00, yMid: 0.56, wBelt: 0.95, yBelt: 0.77, wTop: 0.79, yTop: 0.79, yCrown: 0.77 },
    { z: -0.05, wBot: 0.89, yBot: 0.14, wMid: 1.00, yMid: 0.58, wBelt: 0.96, yBelt: 0.80, wTop: 0.81, yTop: 0.81, yCrown: 0.80 },
    { z:  0.64, wBot: 0.91, yBot: 0.14, wMid: 1.06, yMid: 0.64, wBelt: 1.02, yBelt: 0.85, wTop: 0.83, yTop: 0.86, yCrown: 0.85 },
    { z:  1.36, wBot: 0.86, yBot: 0.19, wMid: 1.08, yMid: 0.68, wBelt: 1.02, yBelt: 0.89, wTop: 0.80, yTop: 0.91, yCrown: 0.89 },
    { z:  2.08, wBot: 0.84, yBot: 0.18, wMid: 1.02, yMid: 0.62, wBelt: 0.96, yBelt: 0.86, wTop: 0.79, yTop: 0.88, yCrown: 0.86 },
    { z:  2.36, wBot: 0.78, yBot: 0.22, wMid: 0.96, yMid: 0.58, wBelt: 0.91, yBelt: 0.82, wTop: 0.74, yTop: 0.84, yCrown: 0.82 },
  ];
  g.add(buildSmoothLoft(hull, mats.paint, 3, true));

  // Sleek Fighter-Jet Glass Canopy
  const canopy = [
    { z: -0.98, wBot: 0.74, yBot: 0.74, wMid: 0.69, yMid: 0.77, wBelt: 0.64, yBelt: 0.79, wTop: 0.54, yTop: 0.80, yCrown: 0.81 },
    { z: -0.22, wBot: 0.81, yBot: 0.77, wMid: 0.72, yMid: 0.95, wBelt: 0.63, yBelt: 1.06, wTop: 0.53, yTop: 1.11, yCrown: 1.14 },
    { z:  0.46, wBot: 0.81, yBot: 0.81, wMid: 0.71, yMid: 0.98, wBelt: 0.62, yBelt: 1.06, wTop: 0.52, yTop: 1.10, yCrown: 1.13 },
    { z:  1.12, wBot: 0.72, yBot: 0.86, wMid: 0.64, yMid: 0.91, wBelt: 0.56, yBelt: 0.94, wTop: 0.45, yTop: 0.95, yCrown: 0.95 },
  ];
  g.add(buildSmoothLoft(canopy, mats.glass, 3, false));

  // Carbon double-bubble roof & pillars
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.54, 0.68, 12), mats.carbon);
  roof.rotation.x = Math.PI / 2;
  roof.scale.set(1.02, 1.0, 0.14);
  roof.position.set(0, 1.10, 0.12);
  g.add(roof);
  for (const side of [-1, 1]) {
    addPillar(g, [side * 0.74, 0.75, -0.92], [side * 0.53, 1.11, -0.22], 0.045, mats.carbon);
    addPillar(g, [side * 0.53, 1.10, 0.45],  [side * 0.73, 0.87, 1.08],  0.072, mats.paint);
    addAeroMirror(g, mats, side * 1.05, 0.81, -0.52);
    // Side skirts + SVJ boomerang side intake
    g.add(makeBox(0.16, 0.055, 1.92, mats.carbon, side * 0.97, 0.145, 0.02));
    g.add(makeBox(0.09, 0.30, 0.66, mats.grille, side * 1.01, 0.59, 0.60, 0, side * -0.06, 0));
  }

  // Louvered V12 rear engine deck
  g.add(makeBox(0.86, 0.04, 0.98, mats.trim, 0, 0.90, 1.32, 0.04, 0, 0));
  for (let i = 0; i < 4; i++) {
    g.add(makeBox(0.76, 0.022, 0.09, mats.carbon, 0, 0.942 - i * 0.011, 0.98 + i * 0.22, 0.18, 0, 0));
  }
  g.add(makeBox(0.16, 0.028, 0.68, mats.engineRed, -0.20, 0.915, 1.32, 0.04, 0, 0));
  g.add(makeBox(0.16, 0.028, 0.68, mats.engineRed,  0.20, 0.915, 1.32, 0.04, 0, 0));

  // SVJ Front splitter + twin nostril vents + flush Y-DRLs!
  g.add(makeBox(1.88, 0.04, 0.32, mats.carbon, 0, 0.135, -2.32));
  g.add(makeBox(0.56, 0.16, 0.07, mats.grille, -0.50, 0.28, -2.41, 0.04, 0.12, 0));
  g.add(makeBox(0.56, 0.16, 0.07, mats.grille,  0.50, 0.28, -2.41, 0.04, -0.12, 0));
  for (const side of [-1, 1]) {
    const hx = side * 0.68;
    const hz = -2.02;
    g.add(makeBox(0.28, 0.024, 0.34, mats.trim, hx, 0.605, hz, -0.30, side * 0.14, 0));
    g.add(makeBox(0.20, 0.020, 0.042, mats.drl, hx, 0.618, hz - 0.09, -0.30, side * 0.16, 0));
    g.add(makeBox(0.13, 0.020, 0.038, mats.drl, hx + side * 0.07, 0.630, hz + 0.02, -0.30, side * -0.40, 0));
    g.add(makeBox(0.13, 0.020, 0.038, mats.drl, hx + side * 0.06, 0.612, hz + 0.06, -0.30, side * 0.58, 0));
    addGlowSprite(g, sharedGlowWhite, '#eaf8ff', hx, 0.58, -2.34, 0.85, 0.42, 0.80);
  }

  // Rear vent fascia + iconic Y-LED taillights + triple hex exhausts + diffuser!
  g.add(makeBox(1.74, 0.24, 0.06, mats.grille, 0, 0.68, 2.38));
  for (const side of [-1, 1]) {
    const tx = side * 0.60;
    g.add(makeBox(0.26, 0.032, 0.04, mats.taillight, tx, 0.71, 2.415));
    g.add(makeBox(0.12, 0.028, 0.04, mats.taillight, tx + side * -0.11, 0.745, 2.415, 0, 0, side * 0.52));
    g.add(makeBox(0.12, 0.028, 0.04, mats.taillight, tx + side * -0.11, 0.675, 2.415, 0, 0, side * -0.52));
    addGlowSprite(g, sharedGlowRed, '#ff2030', tx, 0.71, 2.45, 0.90, 0.38, 0.90);
  }
  g.add(makeBox(1.52, 0.19, 0.14, mats.carbon, 0, 0.28, 2.36));
  for (const fx of [-0.60, -0.30, 0, 0.30, 0.60]) {
    g.add(makeBox(0.03, 0.18, 0.18, mats.trim, fx, 0.26, 2.38, 0.14, 0, 0));
  }
  const exGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.14, 6);
  exGeo.rotateX(Math.PI / 2);
  for (const ex of [-0.14, 0, 0.14]) {
    const tip = new THREE.Mesh(exGeo, mats.metal);
    tip.position.set(ex, 0.49, 2.40);
    g.add(tip);
  }

  // SVJ Aero Airfoil Wing
  addAirfoilWing(g, 1.92, 0.28, 1.08, 2.22, 0.09, mats.carbon, mats.paint, [[-0.46, 0.87, 2.08], [0, 0.88, 2.12], [0.46, 0.87, 2.08]], 0.18);

  addWheelWellArches(g, halfW - 0.14, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, -2.38, sharedGlowWhite);
  const flames = addNitroFlames(g, [[-0.14, 0.49, 2.46, 0.92], [0, 0.49, 2.47, 1.05], [0.14, 0.49, 2.46, 0.92]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.14, exhaustFlames: flames, spokeCount: 10, tailPos: [[-0.60, 0.71, 2.42], [0.60, 0.71, 2.42]] };
}

// ===========================================================================
// 2. CHIRON W16 — Iconic French Hypercar (Two-Tone + C-Line + Laser Tailbar)
// ===========================================================================
function buildChironW16(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 1.04
  const zF = -1.35;
  const zR = 1.36;

  // Front half in primary color, rear half in glossy stealth carbon (famous Chiron two-tone!)
  const frontHull = [
    { z: -2.28, wBot: 0.76, yBot: 0.16, wMid: 0.94, yMid: 0.44, wBelt: 0.88, yBelt: 0.62, wTop: 0.70, yTop: 0.65, yCrown: 0.66 },
    { z: -1.80, wBot: 0.86, yBot: 0.16, wMid: 1.02, yMid: 0.56, wBelt: 0.96, yBelt: 0.76, wTop: 0.76, yTop: 0.79, yCrown: 0.79 },
    { z: -1.28, wBot: 0.84, yBot: 0.22, wMid: 1.05, yMid: 0.64, wBelt: 0.99, yBelt: 0.82, wTop: 0.80, yTop: 0.84, yCrown: 0.84 },
    { z: -0.58, wBot: 0.88, yBot: 0.15, wMid: 0.99, yMid: 0.60, wBelt: 0.96, yBelt: 0.84, wTop: 0.80, yTop: 0.86, yCrown: 0.86 },
    { z:  0.18, wBot: 0.88, yBot: 0.15, wMid: 1.00, yMid: 0.62, wBelt: 0.97, yBelt: 0.86, wTop: 0.81, yTop: 0.87, yCrown: 0.87 },
  ];
  g.add(buildSmoothLoft(frontHull, mats.paint, 3, true));

  const rearHull = [
    { z:  0.08, wBot: 0.87, yBot: 0.15, wMid: 0.99, yMid: 0.62, wBelt: 0.96, yBelt: 0.86, wTop: 0.80, yTop: 0.87, yCrown: 0.87 },
    { z:  0.72, wBot: 0.90, yBot: 0.16, wMid: 1.05, yMid: 0.68, wBelt: 1.02, yBelt: 0.90, wTop: 0.82, yTop: 0.92, yCrown: 0.91 },
    { z:  1.36, wBot: 0.86, yBot: 0.22, wMid: 1.07, yMid: 0.72, wBelt: 1.02, yBelt: 0.94, wTop: 0.80, yTop: 0.95, yCrown: 0.94 },
    { z:  2.02, wBot: 0.84, yBot: 0.20, wMid: 1.01, yMid: 0.66, wBelt: 0.96, yBelt: 0.91, wTop: 0.79, yTop: 0.93, yCrown: 0.92 },
    { z:  2.28, wBot: 0.78, yBot: 0.24, wMid: 0.95, yMid: 0.62, wBelt: 0.90, yBelt: 0.88, wTop: 0.74, yTop: 0.90, yCrown: 0.89 },
  ];
  g.add(buildSmoothLoft(rearHull, mats.secondaryPaint, 3, true));

  // Sweeping teardrop hypercar canopy
  const canopy = [
    { z: -0.92, wBot: 0.74, yBot: 0.82, wMid: 0.69, yMid: 0.85, wBelt: 0.63, yBelt: 0.86, wTop: 0.54, yTop: 0.87, yCrown: 0.88 },
    { z: -0.14, wBot: 0.78, yBot: 0.84, wMid: 0.71, yMid: 1.02, wBelt: 0.62, yBelt: 1.14, wTop: 0.52, yTop: 1.19, yCrown: 1.22 },
    { z:  0.54, wBot: 0.78, yBot: 0.88, wMid: 0.70, yMid: 1.04, wBelt: 0.61, yBelt: 1.13, wTop: 0.51, yTop: 1.17, yCrown: 1.20 },
    { z:  1.26, wBot: 0.66, yBot: 0.92, wMid: 0.58, yMid: 0.96, wBelt: 0.50, yBelt: 0.98, wTop: 0.40, yTop: 0.99, yCrown: 0.99 },
  ];
  g.add(buildSmoothLoft(canopy, mats.glass, 3, false));

  // Iconic Aluminum Signature C-LINE wrapping the doors cleanly flush!
  for (const side of [-1, 1]) {
    const cCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.50, 1.17, -0.10),
      new THREE.Vector3(side * 0.54, 1.15, 0.48),
      new THREE.Vector3(side * 0.94, 0.85, 0.62),
      new THREE.Vector3(side * 1.02, 0.52, 0.34),
      new THREE.Vector3(side * 0.97, 0.22, 0.00),
      new THREE.Vector3(side * 0.95, 0.17, -0.78),
    ]);
    const cMesh = new THREE.Mesh(new THREE.TubeGeometry(cCurve, 26, 0.025, 8, false), mats.metal);
    g.add(cMesh);
    addAeroMirror(g, mats, side * 1.04, 0.88, -0.52);
  }
  // Center dorsal spine crest running along the roof!
  g.add(makeBox(0.036, 0.026, 1.62, mats.metal, 0, 1.202, 0.36, -0.06, 0, 0));

  // Iconic HORSESHOE FRONT GRILLE + 4-quad LED micro-headlights per side!
  const horseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.20, 0.22, -2.35),
    new THREE.Vector3(-0.26, 0.44, -2.35),
    new THREE.Vector3(-0.18, 0.56, -2.33),
    new THREE.Vector3( 0.00, 0.59, -2.32),
    new THREE.Vector3( 0.18, 0.56, -2.33),
    new THREE.Vector3( 0.26, 0.44, -2.35),
    new THREE.Vector3( 0.20, 0.22, -2.35),
  ]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(horseCurve, 20, 0.028, 8, false), mats.metal));
  g.add(makeBox(0.42, 0.32, 0.06, mats.grille, 0, 0.39, -2.33));
  g.add(makeBox(0.08, 0.06, 0.02, mats.engineRed, 0, 0.53, -2.365)); // Red oval EB badge!
  g.add(makeBox(1.78, 0.04, 0.26, mats.carbon, 0, 0.15, -2.24));

  for (const side of [-1, 1]) {
    g.add(makeBox(0.46, 0.16, 0.06, mats.grille, side * 0.58, 0.32, -2.32, 0, side * 0.14, 0));
    g.add(makeBox(0.40, 0.09, 0.07, mats.trim, side * 0.62, 0.615, -2.30, -0.10, side * 0.14, 0));
    for (let k = 0; k < 4; k++) {
      g.add(makeBox(0.058, 0.044, 0.032, mats.drl, side * (0.48 + k * 0.088), 0.62, -2.338, 0, side * 0.14, 0));
    }
    addGlowSprite(g, sharedGlowWhite, '#eef9ff', side * 0.62, 0.61, -2.38, 0.88, 0.42, 0.84);
  }

  // UNMISTAKABLE CHIRON FULL-WIDTH LASER LED REAR BAR + open honeycomb fascia + quad exhausts!
  g.add(makeBox(1.80, 0.36, 0.08, mats.grille, 0, 0.64, 2.30));
  g.add(makeBox(1.74, 0.042, 0.04, mats.taillight, 0, 0.77, 2.345));
  addGlowSprite(g, sharedGlowRed, '#ff182a', -0.58, 0.77, 2.38, 1.05, 0.34, 0.90);
  addGlowSprite(g, sharedGlowRed, '#ff182a',  0.00, 0.77, 2.38, 1.25, 0.30, 0.85);
  addGlowSprite(g, sharedGlowRed, '#ff182a',  0.58, 0.77, 2.38, 1.05, 0.34, 0.90);

  // Quad rear rectangular exhausts + active deployed aero spoiler
  for (const ex of [-0.42, -0.26, 0.26, 0.42]) {
    g.add(makeBox(0.11, 0.068, 0.14, mats.metal, ex, 0.34, 2.32));
  }
  addAirfoilWing(g, 1.62, 0.24, 1.03, 2.15, 0.14, mats.carbon, mats.carbon, [[-0.44, 0.91, 2.08], [0.44, 0.91, 2.08]], 0);

  addWheelWellArches(g, halfW - 0.14, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, -2.34, sharedGlowWhite);
  const flames = addNitroFlames(g, [[-0.34, 0.34, 2.40, 1.05], [0.34, 0.34, 2.40, 1.05]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.14, exhaustFlames: flames, spokeCount: 10, tailPos: [[-0.65, 0.77, 2.35], [0.65, 0.77, 2.35]] };
}

// ===========================================================================
// 3. FERRARI F8 PISTA — Voluptuous Italian V8 (Racing Stripe + Clear V8 Bay + Quad Round Tails)
// ===========================================================================
function buildFerrariPista(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 1.01
  const zF = -1.33;
  const zR = 1.33;

  const hull = [
    { z: -2.28, wBot: 0.72, yBot: 0.15, wMid: 0.90, yMid: 0.42, wBelt: 0.83, yBelt: 0.55, wTop: 0.64, yTop: 0.57, yCrown: 0.53 },
    { z: -1.80, wBot: 0.82, yBot: 0.15, wMid: 0.99, yMid: 0.54, wBelt: 0.92, yBelt: 0.72, wTop: 0.72, yTop: 0.73, yCrown: 0.67 },
    { z: -1.33, wBot: 0.80, yBot: 0.21, wMid: 1.03, yMid: 0.64, wBelt: 0.96, yBelt: 0.80, wTop: 0.76, yTop: 0.81, yCrown: 0.76 },
    { z: -0.68, wBot: 0.85, yBot: 0.14, wMid: 0.96, yMid: 0.58, wBelt: 0.93, yBelt: 0.80, wTop: 0.77, yTop: 0.82, yCrown: 0.80 },
    { z: -0.04, wBot: 0.86, yBot: 0.14, wMid: 0.97, yMid: 0.60, wBelt: 0.94, yBelt: 0.82, wTop: 0.78, yTop: 0.84, yCrown: 0.82 },
    { z:  0.60, wBot: 0.88, yBot: 0.15, wMid: 1.03, yMid: 0.66, wBelt: 0.99, yBelt: 0.87, wTop: 0.80, yTop: 0.88, yCrown: 0.87 },
    { z:  1.33, wBot: 0.84, yBot: 0.21, wMid: 1.05, yMid: 0.70, wBelt: 1.00, yBelt: 0.92, wTop: 0.78, yTop: 0.93, yCrown: 0.91 },
    { z:  1.98, wBot: 0.82, yBot: 0.20, wMid: 1.00, yMid: 0.64, wBelt: 0.94, yBelt: 0.89, wTop: 0.76, yTop: 0.92, yCrown: 0.89 },
    { z:  2.28, wBot: 0.76, yBot: 0.24, wMid: 0.93, yMid: 0.60, wBelt: 0.88, yBelt: 0.85, wTop: 0.72, yTop: 0.89, yCrown: 0.87 },
  ];
  g.add(buildSmoothLoft(hull, mats.paint, 3, true));

  // Teardrop Glossy Glass Canopy
  const canopy = [
    { z: -0.92, wBot: 0.72, yBot: 0.79, wMid: 0.66, yMid: 0.82, wBelt: 0.61, yBelt: 0.83, wTop: 0.52, yTop: 0.85, yCrown: 0.86 },
    { z: -0.18, wBot: 0.77, yBot: 0.81, wMid: 0.70, yMid: 1.00, wBelt: 0.62, yBelt: 1.11, wTop: 0.51, yTop: 1.17, yCrown: 1.20 },
    { z:  0.48, wBot: 0.77, yBot: 0.84, wMid: 0.69, yMid: 1.01, wBelt: 0.61, yBelt: 1.10, wTop: 0.50, yTop: 1.16, yCrown: 1.19 },
    { z:  0.98, wBot: 0.68, yBot: 0.89, wMid: 0.60, yMid: 0.95, wBelt: 0.53, yBelt: 0.99, wTop: 0.43, yTop: 1.00, yCrown: 1.00 },
  ];
  g.add(buildSmoothLoft(canopy, mats.glass, 3, false));

  // Sleek curved roof cap + Pista twin white racing stripes!
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.64, 12), mats.paint);
  roof.rotation.x = Math.PI / 2;
  roof.scale.set(1.02, 1.0, 0.14);
  roof.position.set(0, 1.17, 0.14);
  g.add(roof);
  // Racing stripes on hood & roof!
  for (const sx of [-0.11, 0.11]) {
    g.add(makeBox(0.065, 0.015, 0.92, mats.stripe, sx, 0.745, -1.42, -0.14, 0, 0));
    g.add(makeBox(0.065, 0.015, 0.66, mats.stripe, sx, 1.202, 0.14));
  }

  for (const side of [-1, 1]) {
    addPillar(g, [side * 0.72, 0.80, -0.88], [side * 0.51, 1.17, -0.18], 0.044, mats.paint);
    addPillar(g, [side * 0.50, 1.16, 0.48],  [side * 0.59, 0.92, 1.66],  0.105, mats.paint);
    addAeroMirror(g, mats, side * 1.01, 0.84, -0.50);
    g.add(makeBox(0.14, 0.055, 1.84, mats.carbon, side * 0.94, 0.15, 0.02));
    g.add(makeBox(0.09, 0.25, 0.56, mats.grille, side * 0.98, 0.62, 0.55, 0, side * -0.05, 0));
    g.add(makeBox(0.02, 0.085, 0.065, new THREE.MeshBasicMaterial({ color: '#ffd400' }), side * 1.00, 0.66, -0.78));
  }

  // Clear Glass Rear V8 Engine Window revealing twin Red V8 Valve Covers!
  const engGlass = new THREE.MeshStandardMaterial({ color: '#0e1d30', metalness: 0.5, roughness: 0.1, transparent: true, opacity: 0.26 });
  g.add(makeBox(0.76, 0.028, 0.94, mats.trim, 0, 0.925, 1.28, 0.04, 0, 0));
  g.add(makeBox(0.16, 0.036, 0.66, mats.engineRed, -0.18, 0.944, 1.28, 0.04, 0, 0));
  g.add(makeBox(0.16, 0.036, 0.66, mats.engineRed,  0.18, 0.944, 1.28, 0.04, 0, 0));
  g.add(makeBox(0.08, 0.032, 0.58, mats.metal, 0, 0.946, 1.28, 0.04, 0, 0));
  g.add(makeBox(0.74, 0.015, 0.92, engGlass, 0, 0.966, 1.28, 0.04, 0, 0));

  // S-duct hood channel + front splitter + swept L-blade LED headlights
  g.add(makeBox(0.42, 0.030, 0.36, mats.grille, 0, 0.675, -1.78, -0.24, 0, 0));
  g.add(makeBox(1.74, 0.04, 0.26, mats.carbon, 0, 0.145, -2.24));
  g.add(makeBox(1.46, 0.17, 0.07, mats.grille, 0, 0.30, -2.33));
  for (const side of [-1, 1]) {
    const hx = side * 0.68;
    g.add(makeBox(0.19, 0.026, 0.48, mats.trim, hx, 0.70, -1.80, -0.26, side * 0.14, 0));
    g.add(makeBox(0.09, 0.020, 0.40, mats.drl, hx + side * 0.02, 0.715, -1.82, -0.26, side * 0.14, 0));
    addGlowSprite(g, sharedGlowWhite, '#fffdf2', hx, 0.62, -2.20, 0.85, 0.42, 0.82);
  }

  // Integrated ducktail lip + ICONIC QUAD ROUND TAILLIGHTS + dual round cannons!
  g.add(makeBox(1.56, 0.07, 0.18, mats.paint, 0, 0.92, 2.24, -0.22, 0, 0));
  const ringGeo = new THREE.TorusGeometry(0.082, 0.025, 8, 18);
  const innerGeo = new THREE.CircleGeometry(0.056, 14);
  for (const side of [-1, 1]) {
    for (const off of [0.48, 0.70]) {
      const tx = side * off;
      const ring = new THREE.Mesh(ringGeo, mats.taillight);
      ring.position.set(tx, 0.74, 2.34);
      const disc = new THREE.Mesh(innerGeo, mats.trim);
      disc.position.set(tx, 0.74, 2.335);
      g.add(ring, disc);
    }
    addGlowSprite(g, sharedGlowRed, '#ff1825', side * 0.59, 0.74, 2.39, 0.90, 0.44, 0.92);
  }
  g.add(makeBox(1.50, 0.21, 0.14, mats.carbon, 0, 0.30, 2.31));
  const exGeo = new THREE.CylinderGeometry(0.062, 0.062, 0.14, 16);
  exGeo.rotateX(Math.PI / 2);
  for (const ex of [-0.42, 0.42]) {
    const pipe = new THREE.Mesh(exGeo, mats.metal);
    pipe.position.set(ex, 0.50, 2.34);
    g.add(pipe);
  }

  addWheelWellArches(g, halfW - 0.14, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, -2.30, sharedGlowWhite);
  const flames = addNitroFlames(g, [[-0.42, 0.50, 2.40, 1.02], [0.42, 0.50, 2.40, 1.02]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.14, exhaustFlames: flames, spokeCount: 5, tailPos: [[-0.59, 0.74, 2.35], [0.59, 0.74, 2.35]] };
}

// ===========================================================================
// 4. PORSCHE 911 GT3 RS — Iconic Teardrop Fastback + Oval Lights + Giant Swan-Neck Wing
// ===========================================================================
function buildPorscheGT3RS(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 0.99
  const zF = -1.26;
  const zR = 1.26;

  // Classic 911 low sloped trunk, tall rounded front fenders, wide muscular rear hips!
  const hull = [
    { z: -2.26, wBot: 0.74, yBot: 0.16, wMid: 0.90, yMid: 0.44, wBelt: 0.84, yBelt: 0.62, wTop: 0.66, yTop: 0.65, yCrown: 0.62 },
    { z: -1.78, wBot: 0.82, yBot: 0.16, wMid: 0.97, yMid: 0.56, wBelt: 0.91, yBelt: 0.76, wTop: 0.73, yTop: 0.78, yCrown: 0.73 },
    { z: -1.26, wBot: 0.80, yBot: 0.22, wMid: 1.00, yMid: 0.65, wBelt: 0.94, yBelt: 0.83, wTop: 0.76, yTop: 0.85, yCrown: 0.81 },
    { z: -0.60, wBot: 0.84, yBot: 0.15, wMid: 0.94, yMid: 0.60, wBelt: 0.90, yBelt: 0.84, wTop: 0.76, yTop: 0.86, yCrown: 0.85 },
    { z:  0.10, wBot: 0.84, yBot: 0.15, wMid: 0.96, yMid: 0.62, wBelt: 0.92, yBelt: 0.86, wTop: 0.78, yTop: 0.88, yCrown: 0.87 },
    { z:  0.72, wBot: 0.86, yBot: 0.16, wMid: 1.01, yMid: 0.67, wBelt: 0.97, yBelt: 0.89, wTop: 0.79, yTop: 0.91, yCrown: 0.90 },
    { z:  1.26, wBot: 0.82, yBot: 0.22, wMid: 1.03, yMid: 0.71, wBelt: 0.99, yBelt: 0.92, wTop: 0.78, yTop: 0.94, yCrown: 0.93 },
    { z:  1.92, wBot: 0.80, yBot: 0.20, wMid: 0.97, yMid: 0.64, wBelt: 0.92, yBelt: 0.88, wTop: 0.76, yTop: 0.90, yCrown: 0.89 },
    { z:  2.26, wBot: 0.74, yBot: 0.24, wMid: 0.89, yMid: 0.58, wBelt: 0.84, yBelt: 0.84, wTop: 0.70, yTop: 0.86, yCrown: 0.85 },
  ];
  g.add(buildSmoothLoft(hull, mats.paint, 3, true));

  // Unmistakable sweeping curved 911 TEARDROP FASTBACK canopy!
  const canopy = [
    { z: -0.78, wBot: 0.74, yBot: 0.84, wMid: 0.69, yMid: 0.86, wBelt: 0.64, yBelt: 0.87, wTop: 0.54, yTop: 0.88, yCrown: 0.89 },
    { z: -0.16, wBot: 0.77, yBot: 0.85, wMid: 0.71, yMid: 1.04, wBelt: 0.62, yBelt: 1.18, wTop: 0.51, yTop: 1.24, yCrown: 1.27 },
    { z:  0.52, wBot: 0.77, yBot: 0.88, wMid: 0.69, yMid: 1.05, wBelt: 0.60, yBelt: 1.17, wTop: 0.48, yTop: 1.22, yCrown: 1.25 },
    { z:  1.34, wBot: 0.72, yBot: 0.92, wMid: 0.64, yMid: 0.99, wBelt: 0.54, yBelt: 1.04, wTop: 0.43, yTop: 1.06, yCrown: 1.06 },
    { z:  1.96, wBot: 0.64, yBot: 0.89, wMid: 0.56, yMid: 0.91, wBelt: 0.48, yBelt: 0.92, wTop: 0.38, yTop: 0.92, yCrown: 0.92 },
  ];
  g.add(buildSmoothLoft(canopy, mats.glass, 3, false));

  // Carbon GT3 RS roof panel + sloping pillars + front fender louvers!
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.50, 0.76, 12), mats.carbon);
  roof.rotation.x = Math.PI / 2;
  roof.scale.set(1.02, 1.0, 0.15);
  roof.position.set(0, 1.23, 0.18);
  g.add(roof);

  for (const side of [-1, 1]) {
    addPillar(g, [side * 0.73, 0.85, -0.74], [side * 0.51, 1.24, -0.16], 0.044, mats.paint);
    addPillar(g, [side * 0.49, 1.22, 0.50],  [side * 0.68, 0.93, 1.62],  0.068, mats.paint);
    addAeroMirror(g, mats, side * 0.98, 0.88, -0.44);
    g.add(makeBox(0.14, 0.055, 1.78, mats.carbon, side * 0.93, 0.155, 0.0));
    // GT3 RS fender top louver vents!
    for (let k = 0; k < 4; k++) {
      g.add(makeBox(0.16, 0.02, 0.04, mats.grille, side * 0.78, 0.84, -1.40 + k * 0.09));
    }
  }

  // Iconic OVAL FROG-EYE PORSCHE HEADLIGHTS with 4-point LED DRLs!
  const ovalGeo = new THREE.SphereGeometry(0.15, 16, 10);
  for (const side of [-1, 1]) {
    const lens = new THREE.Mesh(ovalGeo, mats.headlight);
    lens.scale.set(0.88, 0.52, 1.38);
    lens.position.set(side * 0.68, 0.72, -1.94);
    lens.rotation.set(-0.34, side * 0.16, 0);
    g.add(lens);
    addGlowSprite(g, sharedGlowWhite, '#f5fbff', side * 0.68, 0.68, -2.14, 0.88, 0.48, 0.84);
  }
  // Aggressive GT3 RS carbon front splitter & radiator intake
  g.add(makeBox(1.78, 0.042, 0.28, mats.carbon, 0, 0.15, -2.24));
  g.add(makeBox(1.52, 0.18, 0.07, mats.grille, 0, 0.30, -2.30));

  // Iconic FULL-WIDTH PORSCHE LED REAR LIGHT BAR + twin center-exit exhausts!
  g.add(makeBox(1.66, 0.052, 0.045, mats.taillight, 0, 0.75, 2.315));
  addGlowSprite(g, sharedGlowRed, '#ff1828', -0.52, 0.75, 2.36, 0.95, 0.36, 0.92);
  addGlowSprite(g, sharedGlowRed, '#ff1828',  0.00, 0.75, 2.36, 1.15, 0.28, 0.82);
  addGlowSprite(g, sharedGlowRed, '#ff1828',  0.52, 0.75, 2.36, 0.95, 0.36, 0.92);
  g.add(makeBox(1.48, 0.18, 0.14, mats.carbon, 0, 0.28, 2.28));
  const exGeo = new THREE.CylinderGeometry(0.058, 0.058, 0.16, 16);
  exGeo.rotateX(Math.PI / 2);
  for (const ex of [-0.11, 0.11]) {
    const p = new THREE.Mesh(exGeo, mats.metal);
    p.position.set(ex, 0.31, 2.34);
    g.add(p);
  }

  // MASSIVE GT3 RS SWAN-NECK REAR WING taller than the roofline!
  addAirfoilWing(g, 1.94, 0.32, 1.29, 2.10, 0.08, mats.carbon, mats.paint, [[-0.42, 0.89, 1.92], [0.42, 0.89, 1.92]], 0.24);

  addWheelWellArches(g, halfW - 0.13, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, -2.30, sharedGlowWhite);
  const flames = addNitroFlames(g, [[-0.11, 0.31, 2.40, 1.0], [0.11, 0.31, 2.40, 1.0]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.13, exhaustFlames: flames, spokeCount: 10, tailPos: [[-0.62, 0.75, 2.32], [0.62, 0.75, 2.32]] };
}

// ===========================================================================
// 5. McLAREN P1 — Organic Sculpted Hybrid Hypercar (Boomerang DRLs + Blade Tails)
// ===========================================================================
function buildMcLarenP1(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 1.01
  const zF = -1.34;
  const zR = 1.33;

  // Fluid waisted teardrop McLaren hull (narrow waist, wide organic haunches!)
  const hull = [
    { z: -2.28, wBot: 0.70, yBot: 0.14, wMid: 0.88, yMid: 0.38, wBelt: 0.82, yBelt: 0.50, wTop: 0.62, yTop: 0.52, yCrown: 0.49 },
    { z: -1.80, wBot: 0.82, yBot: 0.14, wMid: 0.99, yMid: 0.52, wBelt: 0.92, yBelt: 0.68, wTop: 0.70, yTop: 0.70, yCrown: 0.64 },
    { z: -1.34, wBot: 0.80, yBot: 0.20, wMid: 1.03, yMid: 0.62, wBelt: 0.96, yBelt: 0.77, wTop: 0.74, yTop: 0.78, yCrown: 0.73 },
    { z: -0.66, wBot: 0.82, yBot: 0.14, wMid: 0.90, yMid: 0.54, wBelt: 0.88, yBelt: 0.78, wTop: 0.74, yTop: 0.80, yCrown: 0.79 },
    { z:  0.00, wBot: 0.82, yBot: 0.14, wMid: 0.92, yMid: 0.56, wBelt: 0.90, yBelt: 0.80, wTop: 0.75, yTop: 0.82, yCrown: 0.81 },
    { z:  0.66, wBot: 0.86, yBot: 0.15, wMid: 1.02, yMid: 0.64, wBelt: 0.99, yBelt: 0.85, wTop: 0.78, yTop: 0.87, yCrown: 0.85 },
    { z:  1.33, wBot: 0.84, yBot: 0.20, wMid: 1.05, yMid: 0.68, wBelt: 0.99, yBelt: 0.89, wTop: 0.76, yTop: 0.91, yCrown: 0.89 },
    { z:  1.98, wBot: 0.80, yBot: 0.18, wMid: 0.97, yMid: 0.62, wBelt: 0.91, yBelt: 0.86, wTop: 0.72, yTop: 0.88, yCrown: 0.86 },
    { z:  2.28, wBot: 0.72, yBot: 0.24, wMid: 0.88, yMid: 0.58, wBelt: 0.84, yBelt: 0.83, wTop: 0.66, yTop: 0.85, yCrown: 0.83 },
  ];
  g.add(buildSmoothLoft(hull, mats.paint, 3, true));

  // Fighter-bubble teardrop glass cockpit + roof snorkel scoop!
  const canopy = [
    { z: -0.94, wBot: 0.70, yBot: 0.76, wMid: 0.64, yMid: 0.79, wBelt: 0.58, yBelt: 0.80, wTop: 0.48, yTop: 0.82, yCrown: 0.83 },
    { z: -0.20, wBot: 0.74, yBot: 0.79, wMid: 0.68, yMid: 0.98, wBelt: 0.58, yBelt: 1.08, wTop: 0.46, yTop: 1.13, yCrown: 1.16 },
    { z:  0.46, wBot: 0.72, yBot: 0.82, wMid: 0.64, yMid: 0.99, wBelt: 0.54, yBelt: 1.07, wTop: 0.43, yTop: 1.12, yCrown: 1.14 },
    { z:  1.24, wBot: 0.58, yBot: 0.88, wMid: 0.50, yMid: 0.92, wBelt: 0.42, yBelt: 0.95, wTop: 0.34, yTop: 0.96, yCrown: 0.96 },
  ];
  g.add(buildSmoothLoft(canopy, mats.glass, 3, false));
  // Roof snorkel air intake!
  g.add(makeBox(0.22, 0.08, 0.54, mats.carbon, 0, 1.16, 0.32, 0.14, 0, 0));

  for (const side of [-1, 1]) {
    // Deep sculpted carbon door channels (trademark P1 side profile!)
    g.add(makeBox(0.14, 0.32, 1.18, mats.carbon, side * 0.89, 0.50, 0.08, 0, side * 0.08, 0));
    g.add(makeBox(0.14, 0.055, 1.88, mats.carbon, side * 0.93, 0.145, 0.0));
    addAeroMirror(g, mats, side * 0.99, 0.82, -0.52);

    // Iconic McLaren BOOMERANG LED Headlights!
    const bCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.52, 0.59, -2.14),
      new THREE.Vector3(side * 0.68, 0.62, -2.04),
      new THREE.Vector3(side * 0.80, 0.67, -1.84),
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(bCurve, 12, 0.024, 6, false), mats.drl));
    addGlowSprite(g, sharedGlowWhite, '#eef9ff', side * 0.66, 0.60, -2.16, 0.86, 0.42, 0.82);
  }
  g.add(makeBox(1.80, 0.042, 0.30, mats.carbon, 0, 0.14, -2.26));
  g.add(makeBox(1.48, 0.16, 0.07, mats.grille, 0, 0.28, -2.32));

  // UNMISTAKABLE McLAREN P1 OPEN MESH REAR + CURVING RED LED BLADE TAILLIGHTS + CENTER EXHAUST!
  g.add(makeBox(1.66, 0.36, 0.08, mats.grille, 0, 0.58, 2.30));
  for (const side of [-1, 1]) {
    const tCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.36, 0.78, 2.34),
      new THREE.Vector3(side * 0.64, 0.76, 2.34),
      new THREE.Vector3(side * 0.80, 0.64, 2.33),
      new THREE.Vector3(side * 0.74, 0.50, 2.32),
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(tCurve, 16, 0.024, 6, false), mats.taillight));
    addGlowSprite(g, sharedGlowRed, '#ff1a2a', side * 0.66, 0.68, 2.38, 0.90, 0.46, 0.90);
  }
  // Massive center hexagonal titanium exhaust!
  const cEx = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 6).rotateX(Math.PI / 2), mats.titanium);
  cEx.position.set(0, 0.64, 2.33);
  g.add(cEx);
  // Deployed active rear P1 carbon wing cleanly mounted on twin pylons!
  addAirfoilWing(g, 1.78, 0.29, 1.08, 2.18, 0.12, mats.carbon, mats.carbon, [[-0.36, 0.87, 2.08], [0.36, 0.87, 2.08]], 0.10);

  addWheelWellArches(g, halfW - 0.14, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, -2.32, sharedGlowWhite);
  const flames = addNitroFlames(g, [[0, 0.64, 2.42, 1.38]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.14, exhaustFlames: flames, spokeCount: 10, tailPos: [[-0.66, 0.68, 2.35], [0.66, 0.68, 2.35]] };
}

// ===========================================================================
// 6. GT-R R34 — Smooth-Beveled Muscular JDM Legend (NO boxy slab edges!)
// ===========================================================================
function buildSkylineR34(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 0.95
  const zF = -1.33;
  const zR = 1.34;

  // Muscular widebody R34 sculpted with smooth rounded shoulder bevels
  const hull = [
    { z: -2.26, wBot: 0.78, yBot: 0.16, wMid: 0.89, yMid: 0.50, wBelt: 0.85, yBelt: 0.70, wTop: 0.76, yTop: 0.74, yCrown: 0.75 },
    { z: -1.84, wBot: 0.83, yBot: 0.16, wMid: 0.93, yMid: 0.57, wBelt: 0.89, yBelt: 0.79, wTop: 0.79, yTop: 0.82, yCrown: 0.84 },
    { z: -1.33, wBot: 0.80, yBot: 0.23, wMid: 0.97, yMid: 0.65, wBelt: 0.92, yBelt: 0.84, wTop: 0.81, yTop: 0.87, yCrown: 0.88 },
    { z: -0.74, wBot: 0.84, yBot: 0.16, wMid: 0.92, yMid: 0.60, wBelt: 0.89, yBelt: 0.86, wTop: 0.80, yTop: 0.88, yCrown: 0.89 },
    { z: -0.18, wBot: 0.84, yBot: 0.16, wMid: 0.92, yMid: 0.60, wBelt: 0.89, yBelt: 0.87, wTop: 0.80, yTop: 0.89, yCrown: 0.89 },
    { z:  0.65, wBot: 0.84, yBot: 0.16, wMid: 0.93, yMid: 0.62, wBelt: 0.90, yBelt: 0.89, wTop: 0.81, yTop: 0.90, yCrown: 0.90 },
    { z:  1.34, wBot: 0.80, yBot: 0.23, wMid: 0.97, yMid: 0.67, wBelt: 0.92, yBelt: 0.91, wTop: 0.80, yTop: 0.93, yCrown: 0.93 },
    { z:  1.98, wBot: 0.82, yBot: 0.19, wMid: 0.92, yMid: 0.62, wBelt: 0.88, yBelt: 0.89, wTop: 0.78, yTop: 0.92, yCrown: 0.92 },
    { z:  2.26, wBot: 0.78, yBot: 0.20, wMid: 0.89, yMid: 0.59, wBelt: 0.84, yBelt: 0.86, wTop: 0.75, yTop: 0.89, yCrown: 0.89 },
  ];
  g.add(buildSmoothLoft(hull, mats.paint, 3, true));

  // Sleek rounded JDM coupe greenhouse
  const canopy = [
    { z: -0.78, wBot: 0.77, yBot: 0.87, wMid: 0.73, yMid: 0.90, wBelt: 0.68, yBelt: 0.91, wTop: 0.60, yTop: 0.92, yCrown: 0.92 },
    { z: -0.22, wBot: 0.78, yBot: 0.88, wMid: 0.73, yMid: 1.10, wBelt: 0.66, yBelt: 1.23, wTop: 0.58, yTop: 1.29, yCrown: 1.32 },
    { z:  0.64, wBot: 0.78, yBot: 0.89, wMid: 0.72, yMid: 1.10, wBelt: 0.65, yBelt: 1.23, wTop: 0.57, yTop: 1.28, yCrown: 1.31 },
    { z:  1.28, wBot: 0.74, yBot: 0.91, wMid: 0.69, yMid: 0.95, wBelt: 0.62, yBelt: 0.97, wTop: 0.54, yTop: 0.97, yCrown: 0.97 },
  ];
  g.add(buildSmoothLoft(canopy, mats.glass, 3, false));

  // Curved painted coupe roof + pillars
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.58, 0.88, 12), mats.paint);
  roof.rotation.x = Math.PI / 2;
  roof.scale.set(1.03, 1.0, 0.14);
  roof.position.set(0, 1.29, 0.21);
  g.add(roof);

  for (const side of [-1, 1]) {
    addPillar(g, [side * 0.76, 0.88, -0.76], [side * 0.58, 1.29, -0.22], 0.044, mats.paint);
    addPillar(g, [side * 0.77, 0.89, 0.20],  [side * 0.58, 1.29, 0.20],  0.038, mats.trim);
    addPillar(g, [side * 0.73, 0.92, 1.24],  [side * 0.57, 1.28, 0.64],  0.075, mats.paint);
    addAeroMirror(g, mats, side * 0.96, 0.90, -0.50);
    g.add(makeBox(0.14, 0.07, 1.92, mats.paint, side * 0.89, 0.17, 0.0));
  }

  // Hood NACA duct + FMIC intercooler mouth + red GT-R grille badge + Xenon headlights
  g.add(makeBox(0.24, 0.02, 0.32, mats.carbon, 0.18, 0.875, -1.52, -0.05, 0, 0));
  g.add(makeBox(1.74, 0.04, 0.22, mats.carbon, 0, 0.15, -2.29));
  g.add(makeBox(1.02, 0.22, 0.06, mats.grille, 0, 0.32, -2.32));
  g.add(makeBox(0.86, 0.18, 0.04, mats.metal, 0, 0.32, -2.335));
  for (let i = -2; i <= 2; i++) g.add(makeBox(0.86, 0.015, 0.045, mats.trim, 0, 0.32 + i * 0.036, -2.34));
  g.add(makeBox(0.76, 0.11, 0.06, mats.grille, 0, 0.62, -2.315));
  g.add(makeBox(0.12, 0.06, 0.025, mats.engineRed, 0.06, 0.62, -2.345));
  for (const side of [-1, 1]) {
    g.add(makeBox(0.40, 0.11, 0.06, mats.trim, side * 0.60, 0.62, -2.30, 0, side * 0.08, 0));
    g.add(makeBox(0.28, 0.08, 0.04, mats.headlight, side * 0.56, 0.62, -2.325, 0, side * 0.08, 0));
    g.add(makeBox(0.08, 0.08, 0.04, mats.amber, side * 0.76, 0.62, -2.31, 0, side * 0.14, 0));
    addGlowSprite(g, sharedGlowWhite, '#eef6ff', side * 0.58, 0.62, -2.37, 0.85, 0.46, 0.80);
  }

  // ICONIC GT-R R34 QUAD-RING TAILLIGHTS + GT wing + burnt-titanium cannon!
  const outerRing = new THREE.TorusGeometry(0.10, 0.027, 8, 22);
  const innerRing = new THREE.TorusGeometry(0.078, 0.023, 8, 20);
  for (const side of [-1, 1]) {
    const out = new THREE.Mesh(outerRing, mats.taillight);
    out.position.set(side * 0.61, 0.70, 2.32);
    const inn = new THREE.Mesh(innerRing, mats.taillight);
    inn.position.set(side * 0.37, 0.70, 2.32);
    const d1 = new THREE.Mesh(new THREE.CircleGeometry(0.055, 12), mats.amber);
    d1.position.set(side * 0.61, 0.70, 2.315);
    const d2 = new THREE.Mesh(new THREE.CircleGeometry(0.042, 12), mats.reverse);
    d2.position.set(side * 0.37, 0.70, 2.315);
    g.add(out, inn, d1, d2);
    addGlowSprite(g, sharedGlowRed, '#ff1c2c', side * 0.49, 0.70, 2.37, 0.94, 0.46, 0.95);
  }
  g.add(makeBox(0.14, 0.055, 0.025, mats.engineRed, 0, 0.71, 2.32));
  addAirfoilWing(g, 1.62, 0.25, 1.18, 2.04, 0.07, mats.carbon, mats.paint, [[-0.56, 0.91, 2.02], [0.56, 0.91, 2.02]], 0.20);
  g.add(makeBox(1.48, 0.14, 0.14, mats.carbon, 0, 0.26, 2.28));
  const canon = new THREE.Mesh(new THREE.CylinderGeometry(0.080, 0.075, 0.26, 16).rotateX(Math.PI / 2), mats.titanium);
  canon.position.set(0.50, 0.27, 2.30);
  canon.rotation.y = -0.14;
  g.add(canon);

  addWheelWellArches(g, halfW - 0.12, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, -2.32, sharedGlowWhite);
  const flames = addNitroFlames(g, [[0.48, 0.27, 2.43, 1.28]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.12, exhaustFlames: flames, spokeCount: 6, tailPos: [[-0.49, 0.70, 2.33], [0.49, 0.70, 2.33]] };
}

// ===========================================================================
// 7. SUPRA MK4 — Lush Curvy 2JZ Legend (Arched Hoop Wing + 4-Pod Tail Bar)
// ===========================================================================
function buildSupraMK4(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 0.96
  const zF = -1.29;
  const zR = 1.29;

  const hull = [
    { z: -2.24, wBot: 0.72, yBot: 0.16, wMid: 0.88, yMid: 0.45, wBelt: 0.82, yBelt: 0.61, wTop: 0.68, yTop: 0.64, yCrown: 0.66 },
    { z: -1.80, wBot: 0.80, yBot: 0.16, wMid: 0.94, yMid: 0.56, wBelt: 0.88, yBelt: 0.74, wTop: 0.74, yTop: 0.78, yCrown: 0.79 },
    { z: -1.29, wBot: 0.80, yBot: 0.23, wMid: 0.98, yMid: 0.64, wBelt: 0.93, yBelt: 0.81, wTop: 0.79, yTop: 0.84, yCrown: 0.85 },
    { z: -0.58, wBot: 0.84, yBot: 0.16, wMid: 0.93, yMid: 0.60, wBelt: 0.90, yBelt: 0.84, wTop: 0.79, yTop: 0.86, yCrown: 0.86 },
    { z:  0.04, wBot: 0.84, yBot: 0.16, wMid: 0.95, yMid: 0.62, wBelt: 0.92, yBelt: 0.86, wTop: 0.80, yTop: 0.88, yCrown: 0.88 },
    { z:  0.64, wBot: 0.85, yBot: 0.16, wMid: 0.98, yMid: 0.66, wBelt: 0.95, yBelt: 0.89, wTop: 0.80, yTop: 0.90, yCrown: 0.90 },
    { z:  1.29, wBot: 0.81, yBot: 0.23, wMid: 1.00, yMid: 0.70, wBelt: 0.96, yBelt: 0.91, wTop: 0.78, yTop: 0.93, yCrown: 0.92 },
    { z:  1.94, wBot: 0.80, yBot: 0.20, wMid: 0.94, yMid: 0.64, wBelt: 0.89, yBelt: 0.88, wTop: 0.75, yTop: 0.90, yCrown: 0.89 },
    { z:  2.24, wBot: 0.76, yBot: 0.22, wMid: 0.88, yMid: 0.59, wBelt: 0.82, yBelt: 0.84, wTop: 0.70, yTop: 0.86, yCrown: 0.85 },
  ];
  g.add(buildSmoothLoft(hull, mats.paint, 3, true));

  const canopy = [
    { z: -0.58, wBot: 0.74, yBot: 0.85, wMid: 0.69, yMid: 0.89, wBelt: 0.64, yBelt: 0.90, wTop: 0.55, yTop: 0.91, yCrown: 0.91 },
    { z:  0.04, wBot: 0.77, yBot: 0.87, wMid: 0.71, yMid: 1.08, wBelt: 0.62, yBelt: 1.19, wTop: 0.53, yTop: 1.24, yCrown: 1.27 },
    { z:  0.64, wBot: 0.77, yBot: 0.89, wMid: 0.69, yMid: 1.09, wBelt: 0.60, yBelt: 1.19, wTop: 0.51, yTop: 1.23, yCrown: 1.26 },
    { z:  1.42, wBot: 0.67, yBot: 0.92, wMid: 0.60, yMid: 0.95, wBelt: 0.53, yBelt: 0.96, wTop: 0.44, yTop: 0.97, yCrown: 0.97 },
  ];
  g.add(buildSmoothLoft(canopy, mats.glass, 3, false));

  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.52, 0.66, 12), mats.paint);
  roof.rotation.x = Math.PI / 2;
  roof.scale.set(1.03, 1.0, 0.14);
  roof.position.set(0, 1.24, 0.34);
  g.add(roof);

  for (const side of [-1, 1]) {
    addPillar(g, [side * 0.73, 0.86, -0.56], [side * 0.53, 1.24, 0.04], 0.044, mats.paint);
    addPillar(g, [side * 0.67, 0.92, 1.38],  [side * 0.52, 1.23, 0.64], 0.068, mats.paint);
    g.add(makeBox(0.06, 0.22, 0.38, mats.grille, side * 0.96, 0.54, 0.62, 0, side * -0.04, 0));
    g.add(makeBox(0.14, 0.06, 1.84, mats.carbon, side * 0.90, 0.16, 0.0));
    addAeroMirror(g, mats, side * 0.96, 0.88, -0.32);
  }

  // Smiling Supra mouth + intercooler + triple-projector headlights
  g.add(makeBox(1.64, 0.04, 0.22, mats.carbon, 0, 0.15, -2.26));
  const mouth = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.88, 16).rotateZ(Math.PI / 2), mats.grille);
  mouth.position.set(0, 0.32, -2.27);
  mouth.scale.set(1, 0.78, 0.45);
  g.add(mouth);
  g.add(makeBox(0.74, 0.15, 0.04, mats.metal, 0, 0.32, -2.30));

  for (const side of [-1, 1]) {
    g.add(makeBox(0.32, 0.07, 0.18, mats.trim, side * 0.62, 0.67, -2.08, -0.26, side * 0.16, 0));
    for (const po of [-0.085, 0.0, 0.085]) {
      const p = new THREE.Mesh(new THREE.CircleGeometry(0.032, 12), mats.headlight);
      p.position.set(side * 0.62 + po, 0.68, -2.175);
      p.rotation.y = Math.PI + side * 0.14;
      g.add(p);
    }
    addGlowSprite(g, sharedGlowWhite, '#fff6e4', side * 0.62, 0.65, -2.28, 0.84, 0.42, 0.80);
  }

  // Iconic dark 4-pod taillight bar + arched hoop wing + 2JZ titanium cannon!
  g.add(makeBox(1.54, 0.16, 0.06, mats.trim, 0, 0.71, 2.28));
  for (const side of [-1, 1]) {
    [0.34, 0.47, 0.60, 0.72].forEach((ox, idx) => {
      const mat = idx === 3 ? mats.amber : idx === 0 ? mats.reverse : mats.taillight;
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.04, 14).rotateX(Math.PI / 2), mat);
      lamp.position.set(side * ox, 0.71, 2.305);
      lamp.scale.set(0.95, 1.0, 1.25);
      g.add(lamp);
    });
    addGlowSprite(g, sharedGlowRed, '#ff1c24', side * 0.54, 0.71, 2.36, 0.90, 0.40, 0.94);
  }

  const hoopCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.74, 0.86, 1.98),
    new THREE.Vector3(-0.68, 1.18, 2.06),
    new THREE.Vector3(-0.34, 1.25, 2.08),
    new THREE.Vector3( 0.00, 1.26, 2.08),
    new THREE.Vector3( 0.34, 1.25, 2.08),
    new THREE.Vector3( 0.68, 1.18, 2.06),
    new THREE.Vector3( 0.74, 0.86, 1.98),
  ]);
  const hoop = new THREE.Mesh(new THREE.TubeGeometry(hoopCurve, 28, 0.062, 10, false), mats.paint);
  hoop.scale.set(1, 0.84, 1.38);
  hoop.position.y = 0.14;
  hoop.position.z = -0.78;
  g.add(hoop);

  g.add(makeBox(1.40, 0.12, 0.14, mats.carbon, 0, 0.25, 2.25));
  const canon = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.080, 0.28, 16).rotateX(Math.PI / 2), mats.titanium);
  canon.position.set(0.48, 0.27, 2.28);
  canon.rotation.y = -0.16;
  g.add(canon);

  addWheelWellArches(g, halfW - 0.12, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, -2.28, sharedGlowWhite);
  const flames = addNitroFlames(g, [[0.46, 0.27, 2.42, 1.35]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.12, exhaustFlames: flames, spokeCount: 5, tailPos: [[-0.54, 0.71, 2.31], [0.54, 0.71, 2.31]] };
}

// ===========================================================================
// 8. RX-7 FD3S — Ultra-Curvy 90s Rotary Legend (Wraparound Tail Strip + Dual Tips)
// ===========================================================================
function buildRX7FD(spec, mats) {
  const g = new THREE.Group();
  const halfW = spec.width / 2; // 0.94
  const zF = -1.25;
  const zR = 1.25;

  const hull = [
    { z: -2.18, wBot: 0.70, yBot: 0.15, wMid: 0.87, yMid: 0.42, wBelt: 0.80, yBelt: 0.56, wTop: 0.64, yTop: 0.58, yCrown: 0.59 },
    { z: -1.72, wBot: 0.80, yBot: 0.15, wMid: 0.93, yMid: 0.54, wBelt: 0.87, yBelt: 0.71, wTop: 0.72, yTop: 0.73, yCrown: 0.74 },
    { z: -1.25, wBot: 0.78, yBot: 0.22, wMid: 0.96, yMid: 0.62, wBelt: 0.90, yBelt: 0.78, wTop: 0.75, yTop: 0.80, yCrown: 0.80 },
    { z: -0.54, wBot: 0.82, yBot: 0.15, wMid: 0.90, yMid: 0.56, wBelt: 0.87, yBelt: 0.80, wTop: 0.75, yTop: 0.82, yCrown: 0.82 },
    { z:  0.08, wBot: 0.82, yBot: 0.15, wMid: 0.92, yMid: 0.58, wBelt: 0.89, yBelt: 0.82, wTop: 0.76, yTop: 0.84, yCrown: 0.84 },
    { z:  0.66, wBot: 0.84, yBot: 0.15, wMid: 0.96, yMid: 0.63, wBelt: 0.92, yBelt: 0.85, wTop: 0.76, yTop: 0.87, yCrown: 0.87 },
    { z:  1.25, wBot: 0.79, yBot: 0.22, wMid: 0.98, yMid: 0.67, wBelt: 0.94, yBelt: 0.88, wTop: 0.75, yTop: 0.89, yCrown: 0.89 },
    { z:  1.88, wBot: 0.78, yBot: 0.19, wMid: 0.92, yMid: 0.61, wBelt: 0.86, yBelt: 0.84, wTop: 0.72, yTop: 0.86, yCrown: 0.86 },
    { z:  2.18, wBot: 0.72, yBot: 0.22, wMid: 0.85, yMid: 0.56, wBelt: 0.80, yBelt: 0.80, wTop: 0.66, yTop: 0.82, yCrown: 0.81 },
  ];
  g.add(buildSmoothLoft(hull, mats.paint, 3, true));

  const canopy = [
    { z: -0.58, wBot: 0.72, yBot: 0.81, wMid: 0.67, yMid: 0.85, wBelt: 0.62, yBelt: 0.86, wTop: 0.53, yTop: 0.87, yCrown: 0.87 },
    { z:  0.04, wBot: 0.75, yBot: 0.83, wMid: 0.69, yMid: 1.04, wBelt: 0.60, yBelt: 1.15, wTop: 0.50, yTop: 1.20, yCrown: 1.23 },
    { z:  0.62, wBot: 0.74, yBot: 0.85, wMid: 0.67, yMid: 1.05, wBelt: 0.58, yBelt: 1.14, wTop: 0.48, yTop: 1.19, yCrown: 1.21 },
    { z:  1.42, wBot: 0.65, yBot: 0.89, wMid: 0.58, yMid: 0.92, wBelt: 0.50, yBelt: 0.93, wTop: 0.40, yTop: 0.94, yCrown: 0.94 },
  ];
  g.add(buildSmoothLoft(canopy, mats.glass, 3, false));

  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.49, 0.64, 12), mats.paint);
  roof.rotation.x = Math.PI / 2;
  roof.scale.set(1.03, 1.0, 0.14);
  roof.position.set(0, 1.20, 0.32);
  g.add(roof);

  for (const side of [-1, 1]) {
    addPillar(g, [side * 0.71, 0.82, -0.56], [side * 0.50, 1.20, 0.04], 0.042, mats.paint);
    addPillar(g, [side * 0.64, 0.89, 1.38],  [side * 0.49, 1.19, 0.62], 0.062, mats.paint);
    g.add(makeBox(0.05, 0.22, 0.30, mats.grille, side * 0.94, 0.50, -0.78)); // Front fender rotary gill!
    g.add(makeBox(0.14, 0.055, 1.78, mats.carbon, side * 0.88, 0.155, 0.0));
    addAeroMirror(g, mats, side * 0.94, 0.84, -0.32);
    // Sleek recessed flush RX-7 headlights + bumper fog lamps
    g.add(makeBox(0.30, 0.055, 0.22, mats.trim, side * 0.60, 0.64, -1.96, -0.24, side * 0.12, 0));
    g.add(makeBox(0.24, 0.036, 0.04, mats.headlight, side * 0.60, 0.645, -2.07, -0.24, side * 0.12, 0));
    g.add(makeBox(0.24, 0.05, 0.04, mats.amber, side * 0.58, 0.44, -2.23, 0, side * 0.14, 0));
    addGlowSprite(g, sharedGlowWhite, '#fff9ec', side * 0.60, 0.62, -2.18, 0.84, 0.42, 0.80);
  }
  g.add(makeBox(1.62, 0.04, 0.24, mats.carbon, 0, 0.145, -2.19));
  g.add(makeBox(0.88, 0.17, 0.06, mats.grille, 0, 0.29, -2.23));

  // ICONIC RX-7 FD SMOKED WRAPAROUND TAILLIGHT STRIP + twin circular lenses!
  g.add(makeBox(1.58, 0.16, 0.06, mats.trim, 0, 0.68, 2.22));
  g.add(makeBox(1.50, 0.036, 0.04, mats.taillight, 0, 0.68, 2.255));
  const rxRing = new THREE.TorusGeometry(0.058, 0.02, 8, 16);
  for (const side of [-1, 1]) {
    for (const ox of [0.44, 0.62]) {
      const r = new THREE.Mesh(rxRing, mats.taillight);
      r.position.set(side * ox, 0.68, 2.26);
      g.add(r);
    }
    addGlowSprite(g, sharedGlowRed, '#ff1c28', side * 0.54, 0.68, 2.31, 0.90, 0.38, 0.94);
  }

  // Low Spirit-R curved rear spoiler + twin angled rotary exhaust tips
  addAirfoilWing(g, 1.56, 0.22, 1.03, 2.02, 0.06, mats.paint, mats.paint, [[-0.58, 0.84, 2.00], [0.58, 0.84, 2.00]], 0.14);
  g.add(makeBox(1.36, 0.12, 0.14, mats.carbon, 0, 0.24, 2.19));
  const tipGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.22, 14).rotateX(Math.PI / 2);
  for (const ex of [0.36, 0.50]) {
    const t = new THREE.Mesh(tipGeo, mats.metal);
    t.position.set(ex, 0.26, 2.22);
    g.add(t);
  }

  addWheelWellArches(g, halfW - 0.12, zF, zR, spec.wheelRadius, mats.trim);
  addHeadlightBeams(g, halfW, -2.22, sharedGlowWhite);
  const flames = addNitroFlames(g, [[0.36, 0.26, 2.34, 0.95], [0.50, 0.26, 2.34, 0.95]]);
  return { mesh: g, zF, zR, trackHalf: halfW - 0.12, exhaustFlames: flames, spokeCount: 6, tailPos: [[-0.54, 0.68, 2.26], [0.54, 0.68, 2.26]] };
}

// ===========================================================================
// Main Player Car Factory
// ===========================================================================
export function createPlayerCar(carId, options = {}) {
  ensureSharedAssets();
  const spec = CARS.find((c) => c.id === carId) || CARS[0];
  const paintHex = options.paintHex || PAINT_SWATCHES.find((p) => p.id === spec.defaultPaint)?.hex || '#ff5500';
  const rimStyle = options.rimStyle || spec.defaultRim || 'alloy';
  const glowHex = options.glowHex !== undefined ? options.glowHex : null;

  const root = new THREE.Group();
  const bodyTilt = new THREE.Group();
  root.add(bodyTilt);

  const mats = makeMaterials(spec, paintHex, rimStyle);

  let built;
  switch (spec.id) {
    case 'aventador_svj':  built = buildLamboSVJ(spec, mats); break;
    case 'bugatti_chiron': built = buildChironW16(spec, mats); break;
    case 'ferrari_pista':  built = buildFerrariPista(spec, mats); break;
    case 'porsche_gt3rs':  built = buildPorscheGT3RS(spec, mats); break;
    case 'mclaren_p1':     built = buildMcLarenP1(spec, mats); break;
    case 'skyline_r34':    built = buildSkylineR34(spec, mats); break;
    case 'supra_mk4':      built = buildSupraMK4(spec, mats); break;
    case 'rx7_fd':         built = buildRX7FD(spec, mats); break;
    default:               built = buildLamboSVJ(spec, mats); break;
  }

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
    tailPos: built.tailPos || [[-0.6, 0.72, 2.3], [0.6, 0.72, 2.3]],
    shadow,
    underglow,
    setPaint(hex) {
      const sw = PAINT_SWATCHES.find((p) => p.hex.toLowerCase() === hex.toLowerCase());
      mats.paint.color.set(hex);
      mats.paint.metalness = sw ? sw.metalness : 0.72;
      mats.paint.roughness = sw ? sw.roughness : 0.16;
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
        underglow.material.opacity = 0.65;
        underglow.visible = true;
      } else {
        underglow.visible = false;
      }
    },
    setNitro(level, time) {
      // level: 0 = off, 1 = blue nitro, 2 = PURPLE SHOCKWAVE!
      const active = level > 0;
      const shock = level === 2;
      for (const f of built.exhaustFlames) {
        f.group.visible = active;
        if (active) {
          f.outerMat.color.set(shock ? '#d424ff' : '#19baff');
          f.innerMat.color.set(shock ? '#ffe8ff' : '#eefcff');
          f.glow.material.color.set(shock ? '#e84aff' : '#39d2ff');
          const pulse = 0.9 + Math.sin(time * 58 + f.group.position.x * 10) * 0.30 + Math.random() * 0.16;
          const mult = shock ? 1.55 : 1.05;
          f.outer.scale.set(mult * (0.95 + Math.random() * 0.15), mult * (0.95 + Math.random() * 0.15), pulse * mult * 1.25);
          f.inner.scale.set(mult * 0.9, mult * 0.9, pulse * mult);
          f.glow.material.opacity = 0.78 + Math.random() * 0.22;
        }
      }
    },
    spinWheels(distDelta, steerAngle) {
      const rot = -distDelta / spec.wheelRadius;
      for (const wg of wheelMeshes) wg.rotation.x += rot;
      for (const sp of frontSteerPivots) sp.rotation.y = steerAngle;
    },
    setBraking(braking) {
      mats.taillight.color.set(braking ? '#ff6a6a' : '#ff1b2d');
    },
  };
}

// ===========================================================================
// Custom .GLB Importer
// ===========================================================================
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
    model.scale.setScalar(4.65 / longest);
    if (size.x > size.z) model.rotation.y = Math.PI / 2;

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
    const flames = addNitroFlames(bodyTilt, [[-0.36, 0.34, 2.28, 1.0], [0.36, 0.34, 2.28, 1.0]]);

    return {
      spec: { ...baseSpec, name: file.name.replace(/\.glb$|\.gltf$/i, '').slice(0, 16).toUpperCase() },
      root,
      bodyTilt,
      mats: { taillight: new THREE.MeshBasicMaterial({ color: '#ff1b2d' }) },
      rimMeshes: [],
      wheels: [],
      frontSteer: [],
      exhaustFlames: flames,
      tailPos: [[-0.6, 0.72, 2.28], [0.6, 0.72, 2.28]],
      shadow,
      underglow,
      isCustomGLB: true,
      setPaint() {},
      setRim() {},
      setUnderglow(hex) {
        if (hex) {
          underglow.material.color.set(hex);
          underglow.material.opacity = 0.65;
          underglow.visible = true;
        } else {
          underglow.visible = false;
        }
      },
      setNitro(level, time) {
        const active = level > 0;
        const shock = level === 2;
        for (const f of flames) {
          f.group.visible = active;
          if (active) {
            f.outerMat.color.set(shock ? '#d424ff' : '#19baff');
            const pulse = 0.9 + Math.sin(time * 52) * 0.25;
            f.outer.scale.set(shock ? 1.5 : 1, shock ? 1.5 : 1, pulse * (shock ? 1.6 : 1.15));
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

// ===========================================================================
// Sleek Curved Modern Traffic Vehicles (ZERO boxy rectangular slabs!)
// ===========================================================================
export function createTrafficVehicle(typeSpec, colorHex) {
  ensureSharedAssets();
  const root = new THREE.Group();
  const paint = new THREE.MeshStandardMaterial({
    color: colorHex,
    metalness: 0.56,
    roughness: 0.26,
    envMapIntensity: 1.25,
  });
  const glass = new THREE.MeshStandardMaterial({
    color: '#0a1426',
    metalness: 0.90,
    roughness: 0.08,
    envMapIntensity: 1.6,
  });
  const dark = new THREE.MeshStandardMaterial({ color: '#14171e', roughness: 0.62 });
  const rimMat = new THREE.MeshStandardMaterial({ color: '#b4c0d0', metalness: 0.85, roughness: 0.24 });
  const plateMat = new THREE.MeshBasicMaterial({ color: '#eef3f8' });
  const tailMat = new THREE.MeshBasicMaterial({ color: '#ff1b2c' });
  const headMat = new THREE.MeshBasicMaterial({ color: '#fff8de' });
  const sigLMat = new THREE.MeshBasicMaterial({ color: '#2b1e00' });
  const sigRMat = new THREE.MeshBasicMaterial({ color: '#2b1e00' });

  const hw = typeSpec.width * 0.5;
  const hl = typeSpec.length * 0.5;
  const h = typeSpec.height;
  const wheelR = typeSpec.id === 'bus' ? 0.46 : 0.33;
  const beltY = typeSpec.id === 'bus' ? h * 0.58 : typeSpec.id === 'van' ? h * 0.54 : h * 0.56;

  // Smooth lofted curved lower body for EVERY traffic vehicle!
  const bodyStations = [
    { z: -hl * 0.96, wBot: hw * 0.82, yBot: 0.18, wMid: hw * 0.94, yMid: beltY * 0.66, wBelt: hw * 0.88, yBelt: beltY * 0.86, wTop: hw * 0.74, yTop: beltY * 0.90, yCrown: beltY * 0.91 },
    { z: -hl * 0.62, wBot: hw * 0.88, yBot: 0.19, wMid: hw * 1.00, yMid: beltY * 0.72, wBelt: hw * 0.96, yBelt: beltY * 0.98, wTop: hw * 0.82, yTop: beltY * 1.00, yCrown: beltY * 1.01 },
    { z:  0.0,       wBot: hw * 0.90, yBot: 0.17, wMid: hw * 0.98, yMid: beltY * 0.72, wBelt: hw * 0.96, yBelt: beltY * 1.00, wTop: hw * 0.84, yTop: beltY * 1.02, yCrown: beltY * 1.02 },
    { z:  hl * 0.62, wBot: hw * 0.88, yBot: 0.19, wMid: hw * 1.00, yMid: beltY * 0.74, wBelt: hw * 0.96, yBelt: beltY * 1.02, wTop: hw * 0.82, yTop: beltY * 1.04, yCrown: beltY * 1.04 },
    { z:  hl * 0.96, wBot: hw * 0.82, yBot: 0.21, wMid: hw * 0.94, yMid: beltY * 0.70, wBelt: hw * 0.88, yBelt: beltY * 0.96, wTop: hw * 0.76, yTop: beltY * 0.99, yCrown: beltY * 0.99 },
  ];
  root.add(buildSmoothLoft(bodyStations, paint, 2, true));

  // Smooth curved aerodynamic glass cabin!
  const cabFront = typeSpec.id === 'bus' ? -hl * 0.92 : typeSpec.id === 'van' ? -hl * 0.78 : -hl * 0.42;
  const cabRear  = typeSpec.id === 'bus' ?  hl * 0.92 : typeSpec.id === 'van' ?  hl * 0.86 : (typeSpec.id === 'suv' || typeSpec.id === 'hatch') ? hl * 0.78 : hl * 0.58;
  const cabTopF  = cabFront + (cabRear - cabFront) * (typeSpec.id === 'bus' ? 0.08 : 0.28);
  const cabTopR  = cabRear  - (cabRear - cabFront) * (typeSpec.id === 'bus' || typeSpec.id === 'van' || typeSpec.id === 'suv' ? 0.10 : 0.26);

  const cabStations = [
    { z: cabFront, wBot: hw * 0.84, yBot: beltY * 0.98, wMid: hw * 0.80, yMid: beltY * 1.02, wBelt: hw * 0.74, yBelt: beltY * 1.04, wTop: hw * 0.66, yTop: beltY * 1.05, yCrown: beltY * 1.05 },
    { z: cabTopF,  wBot: hw * 0.86, yBot: beltY * 0.99, wMid: hw * 0.80, yMid: (beltY + h) * 0.52, wBelt: hw * 0.72, yBelt: h * 0.96, wTop: hw * 0.64, yTop: h * 0.99, yCrown: h * 1.01 },
    { z: cabTopR,  wBot: hw * 0.86, yBot: beltY * 1.01, wMid: hw * 0.80, yMid: (beltY + h) * 0.52, wBelt: hw * 0.72, yBelt: h * 0.96, wTop: hw * 0.64, yTop: h * 0.99, yCrown: h * 1.01 },
    { z: cabRear,  wBot: hw * 0.82, yBot: beltY * 1.00, wMid: hw * 0.76, yMid: beltY * 1.04, wBelt: hw * 0.70, yBelt: beltY * 1.06, wTop: hw * 0.62, yTop: beltY * 1.07, yCrown: beltY * 1.07 },
  ];
  root.add(buildSmoothLoft(cabStations, glass, 2, false));

  // Sleek painted roof panel
  const roofLen = Math.max(0.5, cabTopR - cabTopF);
  root.add(makeBox(hw * 1.24, 0.045, roofLen, paint, 0, h * 0.995, (cabTopF + cabTopR) * 0.5));

  // Wheels with bright alloy hub centers
  const wGeo = new THREE.CylinderGeometry(wheelR, wheelR, 0.25, 12).rotateZ(Math.PI / 2);
  const rGeo = new THREE.CylinderGeometry(wheelR * 0.62, wheelR * 0.62, 0.27, 10).rotateZ(Math.PI / 2);
  const wzF = -hl * 0.62;
  const wzR =  hl * 0.62;
  for (const [wx, wz] of [[-hw * 0.92, wzF], [hw * 0.92, wzF], [-hw * 0.92, wzR], [hw * 0.92, wzR]]) {
    const wh = new THREE.Mesh(wGeo, dark);
    wh.position.set(wx, wheelR, wz);
    const hub = new THREE.Mesh(rGeo, rimMat);
    hub.position.set(wx, wheelR, wz);
    root.add(wh, hub);
  }

  // Modern LED tail light bar & headlights
  const ty = typeSpec.id === 'bus' ? 0.98 : beltY * 0.82;
  for (const side of [-1, 1]) {
    root.add(makeBox(hw * 0.52, 0.095, 0.05, tailMat, side * hw * 0.60, ty, hl + 0.02));
    root.add(makeBox(hw * 0.44, 0.085, 0.05, headMat, side * hw * 0.60, ty, -hl - 0.02));
    root.add(makeBox(0.13, 0.095, 0.06, side < 0 ? sigLMat : sigRMat, side * hw * 0.84, ty, hl + 0.025));
  }
  root.add(makeBox(0.36, 0.14, 0.03, plateMat, 0, ty - 0.12, hl + 0.02));

  addGlowSprite(root, sharedGlowRed, '#ff2030', -hw * 0.60, ty, hl + 0.08, 0.78, 0.42, 0.78);
  addGlowSprite(root, sharedGlowRed, '#ff2030',  hw * 0.60, ty, hl + 0.08, 0.78, 0.42, 0.78);
  addContactShadow(root, typeSpec.width, typeSpec.length);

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
