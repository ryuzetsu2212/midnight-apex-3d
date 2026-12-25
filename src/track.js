// Parametric curved elevated Shuto Expressway + Tokyo Skyline + Garage Showroom
// Single canonical bending function keeps road, barriers, lamps, buildings, traffic & rival 100% locked together!

import * as THREE from 'three';
import { ROAD, THEMES } from './config.js';
import {
  createRoadTexture,
  createRoadRoughnessTexture,
  createBarrierTexture,
  createBuildingTexture,
  createHighwaySignTexture,
  createNeonBillboardTexture,
  createGarageFloorTexture,
  createGlowTexture,
} from './textures.js';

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

/**
 * Smooth continuous curvature & elevation functions of highway distance s (meters).
 * Returns instantaneous curvature (rad/m equivalent bend factor) and elevation y.
 */
export function getCurvatureAt(s) {
  return (
    Math.sin(s * 0.0042) * 0.00145 +
    Math.sin(s * 0.0019 + 1.1) * 0.00110 +
    Math.cos(s * 0.0073 + 2.4) * 0.00060
  );
}

export function getElevationAt(s) {
  return (
    Math.sin(s * 0.0031) * 4.2 +
    Math.sin(s * 0.0013 + 0.7) * 5.0
  );
}

export class HighwayWorld {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.garageGroup = new THREE.Group();
    this.scene.add(this.garageGroup);

    this.themeId = 'night';
    this.currentTheme = THEMES.night;

    // Pre-allocated curve sample buffer (dz from MIN_Z_BEHIND to MAX_Z_AHEAD)
    this.zMin = ROAD.MIN_Z_BEHIND;
    this.zMax = ROAD.MAX_Z_AHEAD;
    this.segs = ROAD.SEGMENTS;
    this.curveX = new Float32Array(this.segs + 1);
    this.curveY = new Float32Array(this.segs + 1);
    this.curveYaw = new Float32Array(this.segs + 1);
    this.curvePitch = new Float32Array(this.segs + 1);

    this._buildSkyDome();
    this._buildWater();
    this._buildRoadRibbon();
    this._buildBarriers();
    this._buildProps();
    this._buildGarageShowroom();

    this.applyTheme('night');
  }

  /**
   * Computes smooth relative bend offsets along the highway ahead of playerS.
   * Called ONCE per frame before updating road vertices & entity transforms.
   */
  updateCurveTable(playerS) {
    const segLen = (this.zMax - this.zMin) / this.segs;
    const baseY = getElevationAt(playerS);

    // Find index where dz == 0
    const zeroIdxF = (-this.zMin) / segLen;
    const zeroIdx = Math.max(0, Math.min(this.segs - 1, Math.floor(zeroIdxF)));

    // Integrate forward from player position (dz >= 0) so curveX(0)=0, slope(0)=0!
    this.curveX[zeroIdx] = 0;
    this.curveYaw[zeroIdx] = 0;
    let dx = 0;
    let ang = 0;
    for (let i = zeroIdx + 1; i <= this.segs; i++) {
      const dz = this.zMin + i * segLen;
      const k = getCurvatureAt(playerS + dz);
      ang += k * segLen;
      dx += Math.sin(ang) * segLen;
      this.curveX[i] = dx;
      this.curveYaw[i] = ang;
    }

    // Integrate backward behind camera (dz < 0)
    dx = 0;
    ang = 0;
    for (let i = zeroIdx - 1; i >= 0; i--) {
      const dz = this.zMin + i * segLen;
      const k = getCurvatureAt(playerS + dz);
      ang -= k * segLen;
      dx -= Math.sin(ang) * segLen;
      this.curveX[i] = dx;
      this.curveYaw[i] = ang;
    }

    // Smooth elevation relative to player's current elevation & local tangent slope
    const slope0 = (getElevationAt(playerS + 2) - getElevationAt(playerS - 2)) / 4;
    for (let i = 0; i <= this.segs; i++) {
      const dz = this.zMin + i * segLen;
      const rawY = getElevationAt(playerS + dz) - baseY;
      this.curveY[i] = rawY - slope0 * dz;
      const nextY = getElevationAt(playerS + dz + 2) - baseY - slope0 * (dz + 2);
      const prevY = getElevationAt(playerS + dz - 2) - baseY - slope0 * (dz - 2);
      this.curvePitch[i] = Math.atan2(nextY - prevY, 4);
    }

    this._lastPlayerS = playerS;
  }

  /**
   * Sample world-space bend offset at longitudinal distance dz ahead of the player.
   * Note: Three.js forward is -Z, so world z = -dz!
   */
  sampleOffset(dz) {
    const t = (dz - this.zMin) / (this.zMax - this.zMin);
    const clamped = Math.max(0, Math.min(1, t));
    const f = clamped * this.segs;
    const i0 = Math.min(this.segs - 1, Math.floor(f));
    const frac = f - i0;
    return {
      x: this.curveX[i0] + (this.curveX[i0 + 1] - this.curveX[i0]) * frac,
      y: this.curveY[i0] + (this.curveY[i0 + 1] - this.curveY[i0]) * frac,
      yaw: this.curveYaw[i0] + (this.curveYaw[i0 + 1] - this.curveYaw[i0]) * frac,
      pitch: this.curvePitch[i0] + (this.curvePitch[i0 + 1] - this.curvePitch[i0]) * frac,
    };
  }

  _buildSkyDome() {
    const geo = new THREE.SphereGeometry(480, 28, 18);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color('#040714') },
        uMid: { value: new THREE.Color('#0d1433') },
        uHorizon: { value: new THREE.Color('#2a1847') },
        uSunColor: { value: new THREE.Color('#dce8ff') },
        uSunGlow: { value: new THREE.Color('#5b8cff') },
        uSunDir: { value: new THREE.Vector3(0.08, 0.22, -1).normalize() },
        uStars: { value: 0.9 },
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uSunColor;
        uniform vec3 uSunGlow;
        uniform vec3 uSunDir;
        uniform float uStars;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        void main() {
          vec3 d = normalize(vWorldDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.26, h));
          col = mix(col, uTop, smoothstep(0.22, 0.85, h));

          // Subtle horizon band glow
          float band = exp(-abs(d.y) * 9.0);
          col += uSunGlow * band * 0.22;

          // Sun / Moon disc & halo
          float sd = max(dot(d, normalize(uSunDir)), 0.0);
          float halo = pow(sd, 12.0) * 0.45 + pow(sd, 64.0) * 0.65;
          float disc = smoothstep(0.9965, 0.9985, sd);
          col += uSunGlow * halo;
          col = mix(col, uSunColor, disc);

          // Crisp subtle stars near zenith at night
          if (uStars > 0.02 && d.y > 0.08) {
            vec2 sp = floor(d.xz / max(d.y, 0.12) * 95.0);
            float n = hash(sp);
            float tw = smoothstep(0.993, 0.999, n);
            col += vec3(0.85, 0.92, 1.0) * tw * uStars * smoothstep(0.08, 0.35, d.y);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.skyDome = new THREE.Mesh(geo, this.skyMat);
    this.scene.add(this.skyDome);
  }

  _buildWater() {
    const geo = new THREE.PlaneGeometry(980, 980);
    geo.rotateX(-Math.PI / 2);
    this.waterMat = new THREE.MeshStandardMaterial({
      color: '#070b1a',
      metalness: 0.82,
      roughness: 0.18,
      envMapIntensity: 0.8,
    });
    this.water = new THREE.Mesh(geo, this.waterMat);
    this.water.position.set(0, -16, -180);
    this.group.add(this.water);
  }

  _buildRoadRibbon() {
    this.roadTex = createRoadTexture();
    this.roadRoughTex = createRoadRoughnessTexture();
    this.roadMat = new THREE.MeshStandardMaterial({
      map: this.roadTex,
      roughnessMap: this.roadRoughTex,
      roughness: 0.36,
      metalness: 0.18,
      color: '#c8d2ec',
      envMapIntensity: 0.9,
    });

    const n = this.segs;
    const positions = new Float32Array((n + 1) * 2 * 3);
    const uvs = new Float32Array((n + 1) * 2 * 2);
    const indices = [];

    for (let i = 0; i <= n; i++) {
      const v = i / n;
      uvs[i * 4 + 0] = 0;
      uvs[i * 4 + 1] = v;
      uvs[i * 4 + 2] = 1;
      uvs[i * 4 + 3] = v;
      if (i < n) {
        const a = i * 2;
        const b = i * 2 + 1;
        const c = (i + 1) * 2;
        const d = (i + 1) * 2 + 1;
        indices.push(a, b, c, b, d, c);
      }
    }

    this.roadGeo = new THREE.BufferGeometry();
    this.roadGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.roadGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    const rNormals = new Float32Array((n + 1) * 2 * 3);
    for (let i = 0; i < (n + 1) * 2; i++) rNormals[i * 3 + 1] = 1;
    this.roadGeo.setAttribute('normal', new THREE.BufferAttribute(rNormals, 3));
    this.roadGeo.setIndex(indices);
    this.roadMesh = new THREE.Mesh(this.roadGeo, this.roadMat);
    this.roadMesh.frustumCulled = false;
    this.group.add(this.roadMesh);

    // Underside bridge deck fascia so elevated highway feels solid from side angles
    const deckPositions = new Float32Array((n + 1) * 4 * 3);
    const deckIndices = [];
    for (let i = 0; i < n; i++) {
      // Left outer edge (0->1) & right outer edge (2->3) vertical fascia dropping -1.3m
      const base = i * 4;
      const next = (i + 1) * 4;
      deckIndices.push(base + 0, next + 0, base + 1, base + 1, next + 0, next + 1);
      deckIndices.push(base + 2, base + 3, next + 2, base + 3, next + 3, next + 2);
    }
    this.deckGeo = new THREE.BufferGeometry();
    this.deckGeo.setAttribute('position', new THREE.BufferAttribute(deckPositions, 3));
    const dNormals = new Float32Array((n + 1) * 4 * 3);
    for (let i = 0; i <= n; i++) {
      dNormals[i * 12 + 0] = -1;
      dNormals[i * 12 + 3] = -1;
      dNormals[i * 12 + 6] = 1;
      dNormals[i * 12 + 9] = 1;
    }
    this.deckGeo.setAttribute('normal', new THREE.BufferAttribute(dNormals, 3));
    this.deckGeo.setIndex(deckIndices);
    const deckMat = new THREE.MeshStandardMaterial({ color: '#1b202b', roughness: 0.78, metalness: 0.25, side: THREE.DoubleSide });
    this.deckMesh = new THREE.Mesh(this.deckGeo, deckMat);
    this.deckMesh.frustumCulled = false;
    this.group.add(this.deckMesh);
  }

  _buildBarriers() {
    this.barrierTex = createBarrierTexture();
    this.barrierMat = new THREE.MeshStandardMaterial({
      map: this.barrierTex,
      roughness: 0.55,
      metalness: 0.25,
    });
    const capMat = new THREE.MeshBasicMaterial({ color: '#00d9ff' });

    const n = this.segs;
    const makeWallRibbon = (normalX) => {
      const pos = new Float32Array((n + 1) * 2 * 3);
      const norms = new Float32Array((n + 1) * 2 * 3);
      const uvs = new Float32Array((n + 1) * 2 * 2);
      const idx = [];
      for (let i = 0; i <= n; i++) {
        norms[i * 6 + 0] = normalX;
        norms[i * 6 + 3] = normalX;
        uvs[i * 4 + 0] = (i / n) * 28;
        uvs[i * 4 + 1] = 0;
        uvs[i * 4 + 2] = (i / n) * 28;
        uvs[i * 4 + 3] = 1;
        if (i < n) {
          const a = i * 2;
          const b = i * 2 + 1;
          const c = (i + 1) * 2;
          const d = (i + 1) * 2 + 1;
          idx.push(a, c, b, b, c, d);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(norms, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      g.setIndex(idx);
      const m = new THREE.Mesh(g, this.barrierMat);
      m.material.side = THREE.DoubleSide;
      m.frustumCulled = false;
      this.group.add(m);
      return g;
    };

    const makeRailStrip = (color) => {
      const pos = new Float32Array((n + 1) * 2 * 3);
      const idx = [];
      for (let i = 0; i < n; i++) {
        const a = i * 2;
        const b = i * 2 + 1;
        const c = (i + 1) * 2;
        const d = (i + 1) * 2 + 1;
        idx.push(a, b, c, b, d, c);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setIndex(idx);
      const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
      const m = new THREE.Mesh(g, mat);
      m.frustumCulled = false;
      this.group.add(m);
      return { geo: g, mat };
    };

    this.leftWallGeo = makeWallRibbon(1);
    this.rightWallGeo = makeWallRibbon(-1);
    this.leftLed = makeRailStrip('#00e5ff');
    this.rightLed = makeRailStrip('#ff2da3');
    void capMat;
  }

  _buildProps() {
    this.lampGlowTex = createGlowTexture('#fff5d6', 'rgba(255,205,120,0.45)');
    const rng = mulberry32(2026);

    // --- 1. Streetlight poles & warm halos (every 26m along both shoulders!) ---
    this.lamps = [];
    const poleMat = new THREE.MeshStandardMaterial({ color: '#3b4352', metalness: 0.72, roughness: 0.42 });
    this.lampHeadMat = new THREE.MeshBasicMaterial({ color: '#ffe5ad' });
    this.lampHaloMat = new THREE.SpriteMaterial({
      map: this.lampGlowTex,
      color: '#ffcf7a',
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const poleGeo = new THREE.BoxGeometry(0.18, 8.2, 0.18);
    const armGeo = new THREE.BoxGeometry(2.8, 0.16, 0.16);
    const headGeo = new THREE.BoxGeometry(1.1, 0.14, 0.36);
    const pierGeo = new THREE.BoxGeometry(1.9, 18, 1.9);
    const pierMat = new THREE.MeshStandardMaterial({ color: '#252b38', roughness: 0.85 });

    const lampSpacing = 26;
    const lampCount = Math.ceil((this.zMax - this.zMin) / lampSpacing) + 1;
    for (let i = 0; i < lampCount; i++) {
      const sOff = i * lampSpacing;
      const g = new THREE.Group();
      for (const side of [-1, 1]) {
        const px = side * 8.95;
        const pole = new THREE.Mesh(poleGeo, poleMat);
        pole.position.set(px, 4.1, 0);
        const arm = new THREE.Mesh(armGeo, poleMat);
        arm.position.set(px - side * 1.25, 8.15, 0);
        const head = new THREE.Mesh(headGeo, this.lampHeadMat);
        head.position.set(px - side * 2.15, 8.05, 0);
        const halo = new THREE.Sprite(this.lampHaloMat);
        halo.position.set(px - side * 2.15, 7.85, 0);
        halo.scale.set(3.8, 3.8, 1);
        g.add(pole, arm, head, halo);
      }
      // Highway concrete support pier beneath every second lamp pair
      if (i % 2 === 0) {
        for (const side of [-1, 1]) {
          const pier = new THREE.Mesh(pierGeo, pierMat);
          pier.position.set(side * 6.2, -10.2, 0);
          g.add(pier);
        }
      }
      this.group.add(g);
      this.lamps.push({ group: g, sOff, spacing: lampCount * lampSpacing });
    }

    // --- 2. Overhead Tokyo Express Gantry Signs & Steel Trusses ---
    this.gantries = [];
    const signConfigs = [
      ['SHUTO C1', 'BAYSHORE · WANGAN LOOP', '#00965e'],
      ['DAIKOKU PA', 'HANEDA · YOKOHAMA 4 KM', '#0070ba'],
      ['GINZA EXIT', 'SHINJUKU · SHIBUYA 2 KM', '#00965e'],
      ['RAINBOW BR', 'ODAIBA · HARBOR EXPRESS', '#0070ba'],
    ];
    const trussMat = new THREE.MeshStandardMaterial({ color: '#455064', metalness: 0.72, roughness: 0.45 });
    const gSpacing = 135;
    for (let i = 0; i < 3; i++) {
      const gg = new THREE.Group();
      const postGeo = new THREE.BoxGeometry(0.45, 9.6, 0.45);
      const lp = new THREE.Mesh(postGeo, trussMat);
      lp.position.set(-9.6, 4.8, 0);
      const rp = new THREE.Mesh(postGeo, trussMat);
      rp.position.set(9.6, 4.8, 0);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(19.8, 0.65, 0.55), trussMat);
      beam.position.set(0, 9.2, 0);
      const sc = signConfigs[i % signConfigs.length];
      const signTex = createHighwaySignTexture(sc[0], sc[1], sc[2]);
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(11.6, 2.9),
        new THREE.MeshBasicMaterial({ map: signTex })
      );
      sign.position.set(0, 9.1, 0.32);
      const signBack = new THREE.Mesh(new THREE.BoxGeometry(11.8, 3.05, 0.14), trussMat);
      signBack.position.set(0, 9.1, 0.22);
      gg.add(lp, rp, beam, signBack, sign);
      this.group.add(gg);
      this.gantries.push({ group: gg, sOff: 90 + i * gSpacing, spacing: 3 * gSpacing });
    }

    // --- 3. Iconic Illuminated Suspension Bridge Arch (every 260m!) ---
    this.arches = [];
    const archMat = new THREE.MeshStandardMaterial({ color: '#dce6f5', metalness: 0.55, roughness: 0.35, emissive: '#122244' });
    const cableMat = new THREE.MeshBasicMaterial({ color: '#6fd8ff' });
    for (let i = 0; i < 2; i++) {
      const ag = new THREE.Group();
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-12.5, -4, 0),
        new THREE.Vector3(-11.0, 22, 0),
        new THREE.Vector3(0, 32, 0),
        new THREE.Vector3(11.0, 22, 0),
        new THREE.Vector3(12.5, -4, 0),
      ]);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.65, 8, false), archMat);
      const glowStrip = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.18, 6, false), cableMat);
      glowStrip.position.y = 0.5;
      ag.add(tube, glowStrip);
      // Vertical suspender cables
      for (const cx of [-8.4, -5.6, -2.8, 0, 2.8, 5.6, 8.4]) {
        const t = (cx + 12.5) / 25;
        const p = curve.getPoint(t);
        const h = p.y - 0.5;
        if (h > 2) {
          const cab = new THREE.Mesh(new THREE.BoxGeometry(0.10, h, 0.10), archMat);
          cab.position.set(cx, h / 2, 0);
          ag.add(cab);
        }
      }
      this.group.add(ag);
      this.arches.push({ group: ag, sOff: 185 + i * 260, spacing: 520 });
    }

    // --- 4. Tokyo Skyline Towers + Neon Billboards (both flanks!) ---
    this.buildings = [];
    this.buildingMats = [];
    for (let v = 0; v < 4; v++) {
      const tex = createBuildingTexture(v, 0.62);
      this.buildingMats.push(
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.45,
          metalness: 0.35,
          emissive: '#ffffff',
          emissiveMap: tex,
          emissiveIntensity: 0.68,
        })
      );
    }
    const billboardMats = [];
    for (let v = 0; v < 4; v++) {
      billboardMats.push(new THREE.MeshBasicMaterial({ map: createNeonBillboardTexture(v) }));
    }

    const bRows = 22;
    const bSpacing = 19;
    const totalB = bRows * bSpacing;
    for (let i = 0; i < bRows; i++) {
      for (const side of [-1, 1]) {
        const bw = 12 + rng() * 14;
        const bd = 12 + rng() * 12;
        const bh = 28 + rng() * 68;
        const lateral = side * (22 + bw * 0.5 + rng() * 24);
        const matIdx = Math.floor(rng() * this.buildingMats.length);
        const bg = new THREE.Group();
        const tower = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), this.buildingMats[matIdx]);
        tower.position.y = bh / 2 - 18;
        bg.add(tower);

        // Occasional rooftop spire / blinking red aviation beacon
        if (rng() > 0.55) {
          const beacon = new THREE.Mesh(
            new THREE.SphereGeometry(0.45, 6, 6),
            new THREE.MeshBasicMaterial({ color: '#ff2842' })
          );
          beacon.position.y = bh - 16.5;
          bg.add(beacon);
        }

        // Occasional crisp neon highway billboard facing oncoming traffic
        if (rng() > 0.62 && Math.abs(lateral) < 42) {
          const bm = billboardMats[(i + (side > 0 ? 1 : 0)) % billboardMats.length];
          const board = new THREE.Mesh(new THREE.PlaneGeometry(11, 4.1), bm);
          board.position.set(side * -(bw * 0.52), 9 + rng() * 12, bd * 0.4);
          board.rotation.y = side > 0 ? -Math.PI * 0.16 : Math.PI * 0.16;
          bg.add(board);
        }

        this.group.add(bg);
        this.buildings.push({
          group: bg,
          lateral,
          sOff: i * bSpacing + rng() * 6,
          spacing: totalB,
        });
      }
    }

    // --- 5. Finish Line Arch (visible in Rival Duel mode!) ---
    this.finishGroup = new THREE.Group();
    const checkerCanvas = document.createElement('canvas');
    checkerCanvas.width = 512;
    checkerCanvas.height = 64;
    const cctx = checkerCanvas.getContext('2d');
    for (let x = 0; x < 16; x++) {
      for (let y = 0; y < 2; y++) {
        cctx.fillStyle = (x + y) % 2 === 0 ? '#ffffff' : '#111118';
        cctx.fillRect(x * 32, y * 32, 32, 32);
      }
    }
    const chTex = new THREE.CanvasTexture(checkerCanvas);
    const finBanner = new THREE.Mesh(
      new THREE.PlaneGeometry(16.2, 2.2),
      new THREE.MeshBasicMaterial({ map: chTex, side: THREE.DoubleSide })
    );
    finBanner.position.set(0, 7.6, 0);
    const pGeo = new THREE.BoxGeometry(0.65, 9.2, 0.65);
    const pMat = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    const fL = new THREE.Mesh(pGeo, pMat);
    fL.position.set(-8.6, 4.6, 0);
    const fR = new THREE.Mesh(pGeo, pMat);
    fR.position.set(8.6, 4.6, 0);
    const fLine = new THREE.Mesh(
      new THREE.PlaneGeometry(15.2, 2.0),
      new THREE.MeshBasicMaterial({ map: chTex })
    );
    fLine.rotation.x = -Math.PI / 2;
    fLine.position.y = 0.05;
    this.finishGroup.add(finBanner, fL, fR, fLine);
    this.finishGroup.visible = false;
    this.group.add(this.finishGroup);
  }

  _buildGarageShowroom() {
    // Sleek glossy circular turntable & overhead LED light rings!
    const floorTex = createGarageFloorTexture();
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.22,
      metalness: 0.65,
      envMapIntensity: 1.25,
    });
    const turntable = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.6, 0.22, 48), floorMat);
    turntable.position.y = -0.11;
    this.garageGroup.add(turntable);

    // Outer glowing neon ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(4.52, 0.045, 10, 64),
      new THREE.MeshBasicMaterial({ color: '#00f0ff' })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.015;
    this.garageGroup.add(ring);

    // Dark expansive matte showroom floor around turntable so car & neon ring POP!
    const outer = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 120),
      new THREE.MeshStandardMaterial({ color: '#05070e', roughness: 0.85, metalness: 0.12 })
    );
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = -0.22;
    this.garageGroup.add(outer);

    // Overhead glowing light strips (reflect beautifully on the cars!)
    const stripMat = new THREE.MeshBasicMaterial({ color: '#eef7ff' });
    const stripCyan = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    const stripPink = new THREE.MeshBasicMaterial({ color: '#ff2ba6' });
    for (let i = -2; i <= 2; i++) {
      const m = i === -2 ? stripCyan : i === 2 ? stripPink : stripMat;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 6.2), m);
      bar.position.set(i * 1.45, 4.6, 0);
      this.garageGroup.add(bar);
    }

    // Distant curved studio wall pillars
    const pillarGeo = new THREE.BoxGeometry(0.28, 11, 0.28);
    const pillarMat = new THREE.MeshStandardMaterial({ color: '#1b2234', roughness: 0.5, metalness: 0.5 });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const p = new THREE.Mesh(pillarGeo, pillarMat);
      p.position.set(Math.cos(a) * 14, 5.2, Math.sin(a) * 14);
      this.garageGroup.add(p);
      if (i % 2 === 0) {
        const neon = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 6.5, 0.08),
          i % 4 === 0 ? stripCyan : stripPink
        );
        neon.position.set(Math.cos(a) * 13.7, 3.6, Math.sin(a) * 13.7);
        this.garageGroup.add(neon);
      }
    }
    this.garageGroup.visible = false;
  }

  setGarageMode(active) {
    this.garageGroup.visible = active;
    this.group.visible = !active;
  }

  applyTheme(themeId) {
    const t = THEMES[themeId] || THEMES.night;
    this.themeId = t.id;
    this.currentTheme = t;

    this.scene.fog = new THREE.FogExp2(t.fogColor, t.fogDensity);
    this.skyMat.uniforms.uTop.value.set(t.skyTop);
    this.skyMat.uniforms.uMid.value.set(t.skyMid);
    this.skyMat.uniforms.uHorizon.value.set(t.skyHorizon);
    this.skyMat.uniforms.uSunColor.value.set(t.sunDiscColor);
    this.skyMat.uniforms.uSunGlow.value.set(t.sunDiscGlow);
    this.skyMat.uniforms.uSunDir.value.set(t.id === 'sunset' ? -0.14 : 0.08, t.sunDiscY, -1).normalize();
    this.skyMat.uniforms.uStars.value = t.starsOpacity;

    this.waterMat.color.set(t.waterColor);
    this.roadMat.color.set(t.roadTint);
    this.roadMat.roughness = t.asphaltRoughness;
    this.lampHeadMat.color.set(t.lampColor);
    this.lampHaloMat.color.set(t.lampGlow);
    this.lampHaloMat.opacity = t.id === 'night' ? 0.78 : t.id === 'sunset' ? 0.42 : 0.25;

    for (const bm of this.buildingMats) {
      bm.emissiveIntensity = t.id === 'night' ? 0.76 : t.id === 'sunset' ? 0.34 : 0.20;
    }
    this.leftLed.mat.color.set(t.id === 'sunset' ? '#ff9d3b' : '#00e5ff');
    this.rightLed.mat.color.set(t.id === 'sunset' ? '#ff3a75' : t.id === 'dawn' ? '#8cffdf' : '#ff2da3');
  }

  /**
   * Updates curved road vertices, guardrails, UV scroll, and all recycled props.
   */
  update(playerS, finishS = null) {
    this.updateCurveTable(playerS);

    const n = this.segs;
    const halfDeck = ROAD.DECK_WIDTH / 2; // 8.6
    const wallX = ROAD.ROAD_WIDTH / 2 + 0.55; // 7.75
    const wallH = 1.15;

    const rPos = this.roadGeo.attributes.position.array;
    const dPos = this.deckGeo.attributes.position.array;
    const lwPos = this.leftWallGeo.attributes.position.array;
    const rwPos = this.rightWallGeo.attributes.position.array;
    const lLedPos = this.leftLed.geo.attributes.position.array;
    const rLedPos = this.rightLed.geo.attributes.position.array;

    const segLen = (this.zMax - this.zMin) / n;

    for (let i = 0; i <= n; i++) {
      const dz = this.zMin + i * segLen;
      const wz = -dz;
      const cx = this.curveX[i];
      const cy = this.curveY[i];

      const vIdx = i * 6;
      // Road plane vertices
      rPos[vIdx + 0] = cx - halfDeck;
      rPos[vIdx + 1] = cy;
      rPos[vIdx + 2] = wz;
      rPos[vIdx + 3] = cx + halfDeck;
      rPos[vIdx + 4] = cy;
      rPos[vIdx + 5] = wz;

      // Deck fascia drop
      const dIdx = i * 12;
      dPos[dIdx + 0] = cx - halfDeck; dPos[dIdx + 1] = cy;       dPos[dIdx + 2] = wz;
      dPos[dIdx + 3] = cx - halfDeck; dPos[dIdx + 4] = cy - 1.4; dPos[dIdx + 5] = wz;
      dPos[dIdx + 6] = cx + halfDeck; dPos[dIdx + 7] = cy;       dPos[dIdx + 8] = wz;
      dPos[dIdx + 9] = cx + halfDeck; dPos[dIdx + 10] = cy - 1.4; dPos[dIdx + 11] = wz;

      // Left barrier wall
      lwPos[vIdx + 0] = cx - wallX; lwPos[vIdx + 1] = cy;         lwPos[vIdx + 2] = wz;
      lwPos[vIdx + 3] = cx - wallX; lwPos[vIdx + 4] = cy + wallH; lwPos[vIdx + 5] = wz;

      // Right barrier wall
      rwPos[vIdx + 0] = cx + wallX; rwPos[vIdx + 1] = cy;         rwPos[vIdx + 2] = wz;
      rwPos[vIdx + 3] = cx + wallX; rwPos[vIdx + 4] = cy + wallH; rwPos[vIdx + 5] = wz;

      // Continuous glowing LED guide rail strips along top of barriers!
      lLedPos[vIdx + 0] = cx - wallX + 0.04; lLedPos[vIdx + 1] = cy + wallH - 0.14; lLedPos[vIdx + 2] = wz;
      lLedPos[vIdx + 3] = cx - wallX + 0.04; lLedPos[vIdx + 4] = cy + wallH - 0.04; lLedPos[vIdx + 5] = wz;
      rLedPos[vIdx + 0] = cx + wallX - 0.04; rLedPos[vIdx + 1] = cy + wallH - 0.14; rLedPos[vIdx + 2] = wz;
      rLedPos[vIdx + 3] = cx + wallX - 0.04; rLedPos[vIdx + 4] = cy + wallH - 0.04; rLedPos[vIdx + 5] = wz;
    }

    this.roadGeo.attributes.position.needsUpdate = true;
    this.deckGeo.attributes.position.needsUpdate = true;
    this.leftWallGeo.attributes.position.needsUpdate = true;
    this.rightWallGeo.attributes.position.needsUpdate = true;
    this.leftLed.geo.attributes.position.needsUpdate = true;
    this.rightLed.geo.attributes.position.needsUpdate = true;

    // Seamless texture scrolling matched to real road meters (18m per tile)
    const span = this.zMax - this.zMin;
    const tileMeters = 18;
    const rep = span / tileMeters;
    const offset = (playerS / tileMeters) % 1;
    this.roadTex.repeat.set(1, rep);
    this.roadTex.offset.set(0, offset);
    this.roadRoughTex.repeat.set(1, rep);
    this.roadRoughTex.offset.set(0, offset);
    this.barrierTex.offset.x = (playerS / 12) % 1;

    // Recycle streetlamps + piers
    for (const l of this.lamps) {
      let dz = ((l.sOff - playerS) % l.spacing + l.spacing) % l.spacing;
      if (dz > l.spacing + this.zMin) dz -= l.spacing;
      const visible = dz >= this.zMin && dz <= this.zMax;
      l.group.visible = visible;
      if (visible) {
        const off = this.sampleOffset(dz);
        l.group.position.set(off.x, off.y, -dz);
        l.group.rotation.y = -off.yaw;
      }
    }

    // Recycle overhead gantries
    for (const gt of this.gantries) {
      let dz = ((gt.sOff - playerS) % gt.spacing + gt.spacing) % gt.spacing;
      if (dz > gt.spacing + this.zMin) dz -= gt.spacing;
      const visible = dz >= this.zMin && dz <= this.zMax;
      gt.group.visible = visible;
      if (visible) {
        const off = this.sampleOffset(dz);
        gt.group.position.set(off.x, off.y, -dz);
        gt.group.rotation.y = -off.yaw;
      }
    }

    // Recycle suspension bridge arches
    for (const ar of this.arches) {
      let dz = ((ar.sOff - playerS) % ar.spacing + ar.spacing) % ar.spacing;
      if (dz > ar.spacing + this.zMin) dz -= ar.spacing;
      const visible = dz >= this.zMin && dz <= this.zMax;
      ar.group.visible = visible;
      if (visible) {
        const off = this.sampleOffset(dz);
        ar.group.position.set(off.x, off.y, -dz);
        ar.group.rotation.y = -off.yaw;
      }
    }

    // Recycle Tokyo skyline buildings
    for (const b of this.buildings) {
      let dz = ((b.sOff - playerS) % b.spacing + b.spacing) % b.spacing;
      if (dz > b.spacing + this.zMin) dz -= b.spacing;
      const visible = dz >= this.zMin && dz <= this.zMax;
      b.group.visible = visible;
      if (visible) {
        const off = this.sampleOffset(dz);
        const cosY = Math.cos(off.yaw);
        const sinY = Math.sin(off.yaw);
        b.group.position.set(off.x + b.lateral * cosY, off.y, -dz + b.lateral * sinY);
        b.group.rotation.y = -off.yaw;
      }
    }

    // Duel finish line arch
    if (finishS !== null) {
      const dz = finishS - playerS;
      const visible = dz >= this.zMin && dz <= this.zMax;
      this.finishGroup.visible = visible;
      if (visible) {
        const off = this.sampleOffset(dz);
        this.finishGroup.position.set(off.x, off.y, -dz);
        this.finishGroup.rotation.y = -off.yaw;
      }
    } else {
      this.finishGroup.visible = false;
    }
  }
}
