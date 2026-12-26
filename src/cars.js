// Real Studio 3D .GLB Supercar & JDM Loader (Draco + Meshopt) + Smooth Curved Traffic
// Canonical orientation: -Z = FORWARD, +Z = REAR, +Y = UP, +X = RIGHT. Tires rest cleanly at y = 0.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { CARS, PAINT_SWATCHES } from './config.js';
import {
  createContactShadowTexture,
  createGlowTexture,
} from './textures.js';

let sharedShadowTex = null;
let sharedGlowWhite = null;
let sharedGlowRed = null;
let sharedGlowAmber = null;
let sharedGlowBlue = null;
let sharedGlowPurple = null;
let sharedUnderglowTex = null;

let sharedLoader = null;
const gltfCache = new Map();     // modelUrl -> THREE.Group (original parsed scene)
const inflightLoads = new Map(); // modelUrl -> Promise<THREE.Group>

function ensureSharedAssets() {
  if (sharedShadowTex) return;
  sharedShadowTex = createContactShadowTexture();
  sharedGlowWhite = createGlowTexture('#ffffff', 'rgba(215,240,255,0.68)');
  sharedGlowRed = createGlowTexture('#ff2436', 'rgba(255,16,38,0.62)');
  sharedGlowAmber = createGlowTexture('#ffb020', 'rgba(255,140,0,0.52)');
  sharedGlowBlue = createGlowTexture('#8cf5ff', 'rgba(0,188,255,0.72)');
  sharedGlowPurple = createGlowTexture('#ff92ff', 'rgba(220,25,255,0.78)');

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

function getGLTFLoader() {
  if (sharedLoader) return sharedLoader;
  const draco = new DRACOLoader();
  draco.setDecoderPath('./draco/');
  const loader = new GLTFLoader();
  loader.setDRACOLoader(draco);
  loader.setMeshoptDecoder(MeshoptDecoder);
  sharedLoader = loader;
  return sharedLoader;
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
    opacity: 0.24,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const geo = new THREE.PlaneGeometry(1.85, 10.2);
  geo.rotateX(-Math.PI / 2);
  for (const side of [-1, 1]) {
    const b = new THREE.Mesh(geo, beamMat);
    b.position.set(side * halfW * 0.68, 0.035, zFront - 5.1);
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
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width * 1.46, length * 1.24), mat);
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
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width * 1.30, length * 1.16), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.015;
  parent.add(mesh);
  return mesh;
}

function matchesAny(nameLower, patterns, exclude = []) {
  if (!nameLower || !patterns || !patterns.length) return false;
  for (const ex of exclude) {
    if (nameLower.includes(ex)) return false;
  }
  for (const p of patterns) {
    const pl = p.toLowerCase();
    if (nameLower === pl || nameLower.includes(pl)) return true;
  }
  return false;
}

function getRimParams(styleId) {
  switch (styleId) {
    case 'gold':   return { color: '#d8aa45', metalness: 0.92, roughness: 0.20 };
    case 'black':  return { color: '#222630', metalness: 0.72, roughness: 0.26 };
    case 'white':  return { color: '#eef2f7', metalness: 0.24, roughness: 0.22 };
    case 'chrome': return { color: '#edf4fc', metalness: 0.98, roughness: 0.06 };
    default:       return null; // stock
  }
}

async function fetchCachedScene(modelUrl) {
  if (gltfCache.has(modelUrl)) return gltfCache.get(modelUrl);
  if (inflightLoads.has(modelUrl)) return inflightLoads.get(modelUrl);

  const p = getGLTFLoader()
    .loadAsync(modelUrl)
    .then((gltf) => {
      gltfCache.set(modelUrl, gltf.scene);
      inflightLoads.delete(modelUrl);
      return gltf.scene;
    })
    .catch((err) => {
      inflightLoads.delete(modelUrl);
      throw err;
    });

  inflightLoads.set(modelUrl, p);
  return p;
}

/**
 * Loads, normalizes, enhances, and equips a REAL studio 3D .GLB car!
 */
export async function loadCarModel(carId, options = {}) {
  ensureSharedAssets();
  const spec = CARS.find((c) => c.id === carId) || CARS[0];
  const paintHex = options.paintHex || PAINT_SWATCHES.find((p) => p.id === spec.defaultPaint)?.hex || 'stock';
  const rimStyle = options.rimStyle || spec.defaultRim || 'stock';
  const glowHex = options.glowHex !== undefined ? options.glowHex : null;

  const templateScene = await fetchCachedScene(spec.modelUrl);
  const model = templateScene.clone(true);

  const paintMats = [];
  const rimMats = [];
  const clonedMatMap = new Map();
  const allMaterialNames = new Set();
  const toRemove = [];
  const defaultPaintExclude = [
    'carpaint_black', 'bodyblack', 'matte_black', 'trim', 'interior',
    'carbon', 'glass', 'window', 'tire', 'tyre', 'rubber', 'brake', 'caliper',
  ];

  // Strip baked floor/shadow/backdrop meshes inside third-party GLBs & clone materials per instance
  model.traverse((node) => {
    if (!node.isMesh) return;
    const nodeName = (node.name || '').toLowerCase();
    let shouldRemove = (
      nodeName.includes('shadow_plane') ||
      nodeName === 'floor' ||
      nodeName === 'carshadow' ||
      nodeName === 'backdrop'
    );

    const processMat = (origMat) => {
      if (!origMat) return origMat;
      if (clonedMatMap.has(origMat)) return clonedMatMap.get(origMat);

      const m = origMat.clone();
      clonedMatMap.set(origMat, m);
      const mName = (m.name || '').toLowerCase();
      allMaterialNames.add(m.name || '(unnamed)');

      // Mark baked studio backdrop/floor/shadow planes for full removal BEFORE Box3 sizing!
      if (
        mName === 'carshadow' ||
        mName === 'floor' ||
        mName === 'back' ||
        mName === 'backdrop' ||
        mName.includes('ground_shadow') ||
        mName.includes('studio_bg') ||
        (spec.id === 'lamborghini' && (nodeName === 'object_12' || mName === 'material.003'))
      ) {
        shouldRemove = true;
      }

      if ('envMapIntensity' in m) {
        m.envMapIntensity = Math.max(m.envMapIntensity || 1.0, 1.45);
      }

      // Convert KHR_materials_transmission to fast glossy tinted glass!
      // Prevents Three.js from running a costly second full-scene transmission render pass every frame (2x FPS on mobile!).
      if ('transmission' in m && m.transmission > 0) {
        m.transmission = 0;
        m.transparent = true;
        m.opacity = Math.min(m.opacity ?? 1, 0.44);
        m.roughness = Math.min(m.roughness ?? 0.1, 0.06);
        m.metalness = Math.max(m.metalness ?? 0.15, 0.22);
        m.envMapIntensity = Math.max(m.envMapIntensity || 1.4, 2.0);
        m.depthWrite = false;
      }

      // Enhance opaque studio windshield & headlight glass on Ferrari models into sleek tinted glass!
      if (mName === 'glass_gray' || mName === 'glasses' || mName === 'engine_glass') {
        m.color.set('#142034');
        m.transparent = true;
        m.opacity = mName === 'engine_glass' ? 0.36 : 0.44;
        m.metalness = 0.25;
        m.roughness = 0.05;
        m.envMapIntensity = 2.0;
        m.depthWrite = false;
      } else if (mName === 'projector_glass' || mName.includes('head_lights_glasses')) {
        m.color.set('#e8f4ff');
        m.transparent = true;
        m.opacity = 0.32;
        m.metalness = 0.15;
        m.roughness = 0.04;
        m.depthWrite = false;
      } else if (spec.id === 'ferrari_laferrari' && (mName.includes('tail_lights') || mName.includes('break_lights') || mName === 'red_light')) {
        if ('emissive' in m) {
          m.emissive = new THREE.Color('#ff1820');
          m.emissiveIntensity = 1.65;
        }
      } else if (spec.id === 'ferrari_laferrari' && (mName.includes('front_headlights') || mName === 'run_lights')) {
        if ('emissive' in m) {
          m.emissive = new THREE.Color('#e8f5ff');
          m.emissiveIntensity = 1.85;
        }
      }

      // Match body paint materials
      if (matchesAny(mName, spec.paintMatchers, spec.paintExcludes || defaultPaintExclude)) {
        if ('clearcoat' in m) {
          m.clearcoat = Math.max(m.clearcoat || 0, 0.95);
          m.clearcoatRoughness = Math.min(m.clearcoatRoughness ?? 0.1, 0.08);
        }
        const entry = {
          mat: m,
          origColor: m.color ? m.color.clone() : new THREE.Color('#ffffff'),
          origMetalness: m.metalness ?? 0.6,
          origRoughness: m.roughness ?? 0.2,
          liveryUniform: null,
        };
        // Iconic 2 Fast 2 Furious Brian O'Conner Skyline GT-R R34 Livery (House of Kolor Silver + Twin Royal Blue Stripes!)
        if (spec.livery === '2f2f_r34') {
          entry.origColor = new THREE.Color('#d2dae6');
          entry.origMetalness = 0.86;
          entry.origRoughness = 0.15;
          m.color.copy(entry.origColor);
          m.metalness = entry.origMetalness;
          m.roughness = entry.origRoughness;
          const uLiveryMix = { value: 1.0 };
          entry.liveryUniform = uLiveryMix;
          m.onBeforeCompile = (shader) => {
            shader.uniforms.uLiveryMix = uLiveryMix;
            shader.vertexShader = shader.vertexShader
              .replace(
                '#include <common>',
                '#include <common>\nattribute vec3 aCarPos;\nvarying vec3 vCarPos;\nvarying vec3 vCarNorm;'
              )
              .replace(
                '#include <begin_vertex>',
                '#include <begin_vertex>\nvCarPos = aCarPos;\nvCarNorm = normalize(normal);'
              );
            shader.fragmentShader = shader.fragmentShader
              .replace(
                '#include <common>',
                '#include <common>\nuniform float uLiveryMix;\nvarying vec3 vCarPos;\nvarying vec3 vCarNorm;'
              )
              .replace(
                '#include <color_fragment>',
                `#include <color_fragment>
                if (uLiveryMix > 0.01) {
                  float ax = abs(vCarPos.x);
                  float cy = vCarPos.y;
                  float cz = vCarPos.z; // -Z front, +Z rear
                  // 1. Twin Royal Blue racing stripes over hood, roof, trunk & nose
                  float topInner = smoothstep(0.042, 0.052, ax);
                  float topOuter = 1.0 - smoothstep(0.255, 0.268, ax);
                  float topMask = topInner * topOuter * smoothstep(0.32, 0.44, cy);
                  // 2. Iconic 2F2F Dual Horizontal Side Stripes along doors & fenders
                  float sideFace = smoothstep(0.60, 0.72, ax);
                  float sLow  = smoothstep(0.23, 0.25, cy) * (1.0 - smoothstep(0.37, 0.39, cy));
                  float sHigh = smoothstep(0.45, 0.47, cy) * (1.0 - smoothstep(0.56, 0.58, cy));
                  float bodySpan = smoothstep(-2.05, -1.90, cz) * (1.0 - smoothstep(1.98, 2.12, cz));
                  // 3. Signature stepped 2F2F rear-quarter graphic blocks (z > 0.95)
                  float rearZone = smoothstep(0.88, 0.98, cz) * (1.0 - smoothstep(1.95, 2.05, cz));
                  float stepBlock1 = smoothstep(0.36, 0.38, cy) * (1.0 - smoothstep(0.65, 0.67, cy)) * smoothstep(1.12, 1.18, cz) * (1.0 - smoothstep(1.42, 1.48, cz));
                  float stepBlock2 = smoothstep(0.42, 0.44, cy) * (1.0 - smoothstep(0.74, 0.76, cy)) * smoothstep(1.52, 1.58, cz) * (1.0 - smoothstep(1.86, 1.92, cz));
                  // 4. Lower front bumper blue chin stripe
                  float frontAccent = smoothstep(0.16, 0.20, cy) * (1.0 - smoothstep(0.31, 0.34, cy)) * (1.0 - smoothstep(-2.05, -1.90, cz));
                  float blueMask = clamp(topMask + sideFace * ((sLow + sHigh) * bodySpan + (stepBlock1 + stepBlock2) * rearZone) + frontAccent * 0.85, 0.0, 1.0);
                  vec3 silverBase = vec3(0.76, 0.80, 0.86);
                  vec3 royalBlue  = vec3(0.01, 0.14, 0.82);
                  vec3 f2fCol = mix(silverBase, royalBlue, blueMask);
                  diffuseColor.rgb = mix(diffuseColor.rgb, f2fCol, uLiveryMix);
                }`
              );
          };
          m.customProgramCacheKey = () => 'livery_2f2f_r34_v1';
        }
        paintMats.push(entry);
      }

      // Match rim materials
      if (matchesAny(mName, spec.rimMatchers, ['tire', 'tyre', 'rubber', 'glass', 'body', 'paint', 'brake', 'disc', 'caliper', 'exaust', 'exhaust', 'details'])) {
        rimMats.push({
          mat: m,
          origColor: m.color ? m.color.clone() : new THREE.Color('#cccccc'),
          origMetalness: m.metalness ?? 0.85,
          origRoughness: m.roughness ?? 0.22,
        });
      }

      return m;
    };

    if (Array.isArray(node.material)) {
      node.material = node.material.map(processMat);
    } else {
      node.material = processMat(node.material);
    }
    if (shouldRemove) toRemove.push(node);
  });

  // Physically detach backdrop/floor meshes so Box3.setFromObject measures ONLY the real car!
  for (const node of toRemove) {
    if (node.parent) node.parent.remove(node);
  }

  // Normalize orientation, scale, centering & wheel grounding at y = 0
  const normWrap = new THREE.Group();
  model.rotation.y = spec.rotY || 0;
  normWrap.add(model);
  normWrap.updateMatrixWorld(true);

  const rawBox = new THREE.Box3().setFromObject(normWrap);
  const rawSize = new THREE.Vector3();
  rawBox.getSize(rawSize);
  const longestHoriz = Math.max(rawSize.x, rawSize.z, 0.001);
  const scaleFactor = (spec.targetLength || 4.64) / longestHoriz;
  normWrap.scale.setScalar(scaleFactor);
  normWrap.updateMatrixWorld(true);

  const scaledBox = new THREE.Box3().setFromObject(normWrap);
  const center = new THREE.Vector3();
  const finalSize = new THREE.Vector3();
  scaledBox.getCenter(center);
  scaledBox.getSize(finalSize);
  normWrap.position.set(-center.x, -scaledBox.min.y, -center.z);
  normWrap.updateMatrixWorld(true);

  // Bake canonical car-space vertex coordinates (aCarPos) for infinite-resolution shader liveries (2F2F GT-R R34!)
  if (spec.livery) {
    const tmpV = new THREE.Vector3();
    model.traverse((node) => {
      if (!node.isMesh || !node.geometry?.attributes?.position) return;
      const geo = node.geometry.clone();
      node.geometry = geo;
      const pos = geo.attributes.position;
      const carPosArr = new Float32Array(pos.count * 3);
      for (let i = 0; i < pos.count; i++) {
        tmpV.fromBufferAttribute(pos, i).applyMatrix4(node.matrixWorld);
        carPosArr[i * 3 + 0] = tmpV.x;
        carPosArr[i * 3 + 1] = tmpV.y;
        carPosArr[i * 3 + 2] = tmpV.z;
      }
      geo.setAttribute('aCarPos', new THREE.BufferAttribute(carPosArr, 3));
    });
  }

  // Detect independently-pivoted wheels (only spin nodes whose geometry is centered on their own pivot!)
  const spinWheelsList = [];
  const seenWheelNodes = new Set();
  model.traverse((node) => {
    const nLower = (node.name || '').toLowerCase();
    if (!matchesAny(nLower, spec.wheelMatchers, ['steer', 'steering', 'caliper', 'arch', 'well', 'fender'])) return;
    // Don't double-spin child of an already-captured wheel node
    let p = node.parent;
    while (p) {
      if (seenWheelNodes.has(p)) return;
      p = p.parent;
    }
    const wb = new THREE.Box3().setFromObject(node);
    if (wb.isEmpty()) return;
    const wSize = new THREE.Vector3();
    const wCenter = new THREE.Vector3();
    wb.getSize(wSize);
    wb.getCenter(wCenter);
    // Must be wheel-sized (between 0.42m and 0.95m tall) and close to ground
    if (wSize.y < 0.42 || wSize.y > 0.95 || wb.min.y > 0.18) return;

    const nodeWorldPos = new THREE.Vector3();
    node.getWorldPosition(nodeWorldPos);
    // Only spin directly if the node pivot is near its own geometric center (avoids wild orbiting!)
    if (nodeWorldPos.distanceTo(wCenter) < 0.18) {
      seenWheelNodes.add(node);
      spinWheelsList.push({ node, radius: Math.max(0.28, wSize.y * 0.5) });
    }
  });

  const root = new THREE.Group();
  const bodyTilt = new THREE.Group();
  bodyTilt.add(normWrap);
  root.add(bodyTilt);

  const halfW = Math.max(0.85, Math.min(1.15, finalSize.x * 0.5));
  const halfL = Math.max(2.10, Math.min(2.55, finalSize.z * 0.5));

  const shadow = addContactShadow(root, finalSize.x || spec.width, finalSize.z || spec.length);
  const underglow = addUnderglow(root, finalSize.x || spec.width, finalSize.z || spec.length, glowHex);
  addHeadlightBeams(bodyTilt, halfW, -halfL, sharedGlowWhite);

  const exhaustPositions = spec.exhausts || [[-0.36, 0.34, halfL - 0.02, 1.0], [0.36, 0.34, halfL - 0.02, 1.0]];
  const flames = addNitroFlames(bodyTilt, exhaustPositions);

  // Subtle rear brake-glow sprites anchored to taillight positions (brighten cleanly under braking!)
  const tailPos = spec.tailPos || [[-0.62, 0.72, halfL], [0.62, 0.72, halfL]];
  const brakeSprites = tailPos.map(([tx, ty, tz]) =>
    addGlowSprite(bodyTilt, sharedGlowRed, '#ff1828', tx, ty, tz + 0.06, 0.75, 0.34, 0.38)
  );

  const rig = {
    spec,
    root,
    bodyTilt,
    paintMats,
    rimMats,
    allMaterialNames: Array.from(allMaterialNames),
    wheels: spinWheelsList,
    exhaustFlames: flames,
    tailPos,
    shadow,
    underglow,
    setPaint(hex) {
      const isStock = !hex || hex === 'stock';
      const sw = PAINT_SWATCHES.find((p) => p.hex.toLowerCase() === String(hex).toLowerCase());
      for (const entry of paintMats) {
        if (entry.liveryUniform) entry.liveryUniform.value = isStock ? 1.0 : 0.0;
        if (isStock) {
          entry.mat.color.copy(entry.origColor);
          if ('metalness' in entry.mat) entry.mat.metalness = entry.origMetalness;
          if ('roughness' in entry.mat) entry.mat.roughness = entry.origRoughness;
        } else {
          entry.mat.color.set(hex);
          if ('metalness' in entry.mat) entry.mat.metalness = sw ? sw.metalness : 0.72;
          if ('roughness' in entry.mat) entry.mat.roughness = sw ? sw.roughness : 0.16;
        }
      }
    },
    setRim(styleId) {
      const rp = getRimParams(styleId);
      for (const entry of rimMats) {
        if (!rp) {
          entry.mat.color.copy(entry.origColor);
          if ('metalness' in entry.mat) entry.mat.metalness = entry.origMetalness;
          if ('roughness' in entry.mat) entry.mat.roughness = entry.origRoughness;
        } else {
          entry.mat.color.set(rp.color);
          if ('metalness' in entry.mat) entry.mat.metalness = rp.metalness;
          if ('roughness' in entry.mat) entry.mat.roughness = rp.roughness;
        }
      }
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
      const active = level > 0;
      const shock = level === 2;
      for (const f of flames) {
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
    spinWheels(distDelta) {
      for (const w of spinWheelsList) {
        w.node.rotation.x -= distDelta / w.radius;
      }
    },
    setBraking(braking) {
      for (const sp of brakeSprites) {
        sp.material.opacity = braking ? 0.96 : 0.34;
        sp.scale.set(braking ? 1.15 : 0.75, braking ? 0.50 : 0.34, 1);
      }
    },
  };

  // Apply initial customization
  rig.setPaint(paintHex);
  rig.setRim(rimStyle);
  return rig;
}

// ===========================================================================
// Custom .GLB Importer (supports Draco + Meshopt + standard GLB)
// ===========================================================================
export async function loadCustomGLBCar(file, baseSpec = CARS[0], glowHex = null) {
  ensureSharedAssets();
  const url = URL.createObjectURL(file);
  try {
    const gltf = await getGLTFLoader().loadAsync(url);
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
      wheels: [],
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
// Sleek Curved Modern Traffic Vehicles (fast, smooth lofted hulls)
// ===========================================================================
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

function subdivideStations(rawStations, subSteps = 2) {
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
      for (const k of keys) item[k] = catmull1D(p0[k], p1[k], p2[k], p3[k], t);
      out.push(item);
    }
  }
  out.push(norm[n - 1]);
  return out;
}

function buildSmoothLoft(rawStations, material, subSteps = 2, roundedEnd = true) {
  const stations = subdivideStations(rawStations, subSteps);
  if (roundedEnd && stations.length >= 2) {
    const f = stations[0];
    const fMidY = (f.yBot + f.yCrown) * 0.5;
    stations.unshift({
      z: f.z - 0.06,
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
    const full = pts.slice();
    for (let k = pts.length - 2; k >= 1; k--) full.push([-pts[k][0], pts[k][1]]);
    return full;
  };

  const ringCount = 18;
  const positions = [];
  const uvs = [];
  const indices = [];
  const zMin = stations[0].z;
  const zSpan = Math.max(0.001, stations[stations.length - 1].z - zMin);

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
      indices.push(rowA + j, rowB + jNext, rowB + j);
      indices.push(rowA + j, rowA + jNext, rowB + jNext);
    }
  }

  const s0 = stations[0];
  const fCenterIdx = positions.length / 3;
  positions.push(0, (s0.yBot + s0.yCrown) * 0.5, s0.z - 0.01);
  uvs.push(0.5, 0);
  for (let j = 0; j < ringCount; j++) indices.push(fCenterIdx, (j + 1) % ringCount, j);

  const lastIdx = stations.length - 1;
  const sL = stations[lastIdx];
  const rowL = lastIdx * ringCount;
  const rCenterIdx = positions.length / 3;
  positions.push(0, (sL.yBot + sL.yCrown) * 0.5, sL.z + 0.01);
  uvs.push(0.5, 1);
  for (let j = 0; j < ringCount; j++) indices.push(rCenterIdx, rowL + j, rowL + ((j + 1) % ringCount));

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

function makeBox(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}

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

  const bodyStations = [
    { z: -hl * 0.96, wBot: hw * 0.82, yBot: 0.18, wMid: hw * 0.94, yMid: beltY * 0.66, wBelt: hw * 0.88, yBelt: beltY * 0.86, wTop: hw * 0.74, yTop: beltY * 0.90, yCrown: beltY * 0.91 },
    { z: -hl * 0.62, wBot: hw * 0.88, yBot: 0.19, wMid: hw * 1.00, yMid: beltY * 0.72, wBelt: hw * 0.96, yBelt: beltY * 0.98, wTop: hw * 0.82, yTop: beltY * 1.00, yCrown: beltY * 1.01 },
    { z:  0.0,       wBot: hw * 0.90, yBot: 0.17, wMid: hw * 0.98, yMid: beltY * 0.72, wBelt: hw * 0.96, yBelt: beltY * 1.00, wTop: hw * 0.84, yTop: beltY * 1.02, yCrown: beltY * 1.02 },
    { z:  hl * 0.62, wBot: hw * 0.88, yBot: 0.19, wMid: hw * 1.00, yMid: beltY * 0.74, wBelt: hw * 0.96, yBelt: beltY * 1.02, wTop: hw * 0.82, yTop: beltY * 1.04, yCrown: beltY * 1.04 },
    { z:  hl * 0.96, wBot: hw * 0.82, yBot: 0.21, wMid: hw * 0.94, yMid: beltY * 0.70, wBelt: hw * 0.88, yBelt: beltY * 0.96, wTop: hw * 0.76, yTop: beltY * 0.99, yCrown: beltY * 0.99 },
  ];
  root.add(buildSmoothLoft(bodyStations, paint, 2, true));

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

  const roofLen = Math.max(0.5, cabTopR - cabTopF);
  root.add(makeBox(hw * 1.24, 0.045, roofLen, paint, 0, h * 0.995, (cabTopF + cabTopR) * 0.5));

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
