// Asphalt-9-grade Curved Highway World:
// Wet neon-reflective asphalt, futuristic illuminated TUNNELS, glowing curve apex chevrons,
// iconic suspension bridge arches, Dubai palm trees, Alpine mountain peaks, skyscrapers, and showroom garage!

import * as THREE from 'three';
import { ROAD, THEMES } from './config.js';
import {
  createRoadTexture,
  createRoadEmissiveTexture,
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

export function getCurvatureAt(s) {
  return (
    Math.sin(s * 0.0044) * 0.00175 +
    Math.sin(s * 0.0018 + 1.1) * 0.00125 +
    Math.cos(s * 0.0076 + 2.4) * 0.00072
  );
}

export function getElevationAt(s) {
  return (
    Math.sin(s * 0.0033) * 4.8 +
    Math.sin(s * 0.0014 + 0.7) * 5.6
  );
}

// Tunnel zones repeat smoothly every 420m (each tunnel is 96m long!)
export const TUNNEL_PERIOD = 420;
export const TUNNEL_START = 220;
export const TUNNEL_LEN = 96;

export function isInsideTunnel(s) {
  const mod = ((s % TUNNEL_PERIOD) + TUNNEL_PERIOD) % TUNNEL_PERIOD;
  return mod >= TUNNEL_START && mod <= TUNNEL_START + TUNNEL_LEN;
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
    this._buildTunnels();
    this._buildProps();
    this._buildGarageShowroom();

    this.applyTheme('night');
  }

  updateCurveTable(playerS) {
    const segLen = (this.zMax - this.zMin) / this.segs;
    const baseY = getElevationAt(playerS);
    const zeroIdx = Math.max(0, Math.min(this.segs - 1, Math.floor((-this.zMin) / segLen)));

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

    const slope0 = (getElevationAt(playerS + 2) - getElevationAt(playerS - 2)) / 4;
    for (let i = 0; i <= this.segs; i++) {
      const dz = this.zMin + i * segLen;
      const rawY = getElevationAt(playerS + dz) - baseY;
      this.curveY[i] = rawY - slope0 * dz;
      const nextY = getElevationAt(playerS + dz + 2) - baseY - slope0 * (dz + 2);
      const prevY = getElevationAt(playerS + dz - 2) - baseY - slope0 * (dz - 2);
      this.curvePitch[i] = Math.atan2(nextY - prevY, 4);
    }
  }

  sampleOffset(dz) {
    const t = Math.max(0, Math.min(1, (dz - this.zMin) / (this.zMax - this.zMin)));
    const f = t * this.segs;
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
    const geo = new THREE.SphereGeometry(520, 28, 18);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color('#030616') },
        uMid: { value: new THREE.Color('#0d163c') },
        uHorizon: { value: new THREE.Color('#3c155e') },
        uSunColor: { value: new THREE.Color('#e4eeff') },
        uSunGlow: { value: new THREE.Color('#528dff') },
        uSunDir: { value: new THREE.Vector3(0.08, 0.21, -1).normalize() },
        uStars: { value: 0.95 },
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

        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

        void main() {
          vec3 d = normalize(vWorldDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.25, h));
          col = mix(col, uTop, smoothstep(0.20, 0.85, h));

          // Cinematic horizon haze glow
          float band = exp(-abs(d.y) * 7.5);
          col += uSunGlow * band * 0.28;

          float sd = max(dot(d, normalize(uSunDir)), 0.0);
          float halo = pow(sd, 10.0) * 0.48 + pow(sd, 58.0) * 0.72;
          float disc = smoothstep(0.9965, 0.9985, sd);
          col += uSunGlow * halo;
          col = mix(col, uSunColor, disc);

          if (uStars > 0.02 && d.y > 0.08) {
            vec2 sp = floor(d.xz / max(d.y, 0.12) * 95.0);
            float n = hash(sp);
            float tw = smoothstep(0.992, 0.999, n);
            col += vec3(0.88, 0.94, 1.0) * tw * uStars * smoothstep(0.08, 0.35, d.y);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.skyDome = new THREE.Mesh(geo, this.skyMat);
    this.scene.add(this.skyDome);
  }

  _buildWater() {
    const geo = new THREE.PlaneGeometry(1050, 1050);
    geo.rotateX(-Math.PI / 2);
    this.waterMat = new THREE.MeshStandardMaterial({
      color: '#060c1f',
      metalness: 0.86,
      roughness: 0.14,
      envMapIntensity: 1.0,
    });
    this.water = new THREE.Mesh(geo, this.waterMat);
    this.water.position.set(0, -16, -200);
    this.group.add(this.water);
  }

  _buildRoadRibbon() {
    this.roadTex = createRoadTexture();
    this.roadEmissiveTex = createRoadEmissiveTexture();
    this.roadRoughTex = createRoadRoughnessTexture();
    this.roadMat = new THREE.MeshStandardMaterial({
      map: this.roadTex,
      roughnessMap: this.roadRoughTex,
      emissive: '#ffffff',
      emissiveMap: this.roadEmissiveTex,
      emissiveIntensity: 0.92,
      roughness: 0.24,
      metalness: 0.28,
      color: '#cdd8f5',
      envMapIntensity: 1.25,
    });

    const n = this.segs;
    const positions = new Float32Array((n + 1) * 2 * 3);
    const rNormals = new Float32Array((n + 1) * 2 * 3);
    const uvs = new Float32Array((n + 1) * 2 * 2);
    const indices = [];

    for (let i = 0; i <= n; i++) {
      rNormals[i * 6 + 1] = 1;
      rNormals[i * 6 + 4] = 1;
      const v = i / n;
      uvs[i * 4 + 0] = 0; uvs[i * 4 + 1] = v;
      uvs[i * 4 + 2] = 1; uvs[i * 4 + 3] = v;
      if (i < n) {
        const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    this.roadGeo = new THREE.BufferGeometry();
    this.roadGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.roadGeo.setAttribute('normal', new THREE.BufferAttribute(rNormals, 3));
    this.roadGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    this.roadGeo.setIndex(indices);
    this.roadMesh = new THREE.Mesh(this.roadGeo, this.roadMat);
    this.roadMesh.frustumCulled = false;
    this.group.add(this.roadMesh);

    const deckPositions = new Float32Array((n + 1) * 4 * 3);
    const dNormals = new Float32Array((n + 1) * 4 * 3);
    const deckIndices = [];
    for (let i = 0; i <= n; i++) {
      dNormals[i * 12 + 0] = -1; dNormals[i * 12 + 3] = -1;
      dNormals[i * 12 + 6] =  1; dNormals[i * 12 + 9] =  1;
      if (i < n) {
        const base = i * 4, next = base + 4;
        deckIndices.push(base + 0, next + 0, base + 1, base + 1, next + 0, next + 1);
        deckIndices.push(base + 2, base + 3, next + 2, base + 3, next + 3, next + 2);
      }
    }
    this.deckGeo = new THREE.BufferGeometry();
    this.deckGeo.setAttribute('position', new THREE.BufferAttribute(deckPositions, 3));
    this.deckGeo.setAttribute('normal', new THREE.BufferAttribute(dNormals, 3));
    this.deckGeo.setIndex(deckIndices);
    this.deckMesh = new THREE.Mesh(
      this.deckGeo,
      new THREE.MeshStandardMaterial({ color: '#181d29', roughness: 0.78, metalness: 0.25, side: THREE.DoubleSide })
    );
    this.deckMesh.frustumCulled = false;
    this.group.add(this.deckMesh);
  }

  _buildBarriers() {
    this.barrierTex = createBarrierTexture();
    this.barrierMat = new THREE.MeshStandardMaterial({
      map: this.barrierTex,
      roughness: 0.48,
      metalness: 0.30,
      side: THREE.DoubleSide,
    });

    const n = this.segs;
    const makeWallRibbon = (normalX) => {
      const pos = new Float32Array((n + 1) * 2 * 3);
      const norms = new Float32Array((n + 1) * 2 * 3);
      const uvs = new Float32Array((n + 1) * 2 * 2);
      const idx = [];
      for (let i = 0; i <= n; i++) {
        norms[i * 6 + 0] = normalX;
        norms[i * 6 + 3] = normalX;
        uvs[i * 4 + 0] = (i / n) * 30; uvs[i * 4 + 1] = 0;
        uvs[i * 4 + 2] = (i / n) * 30; uvs[i * 4 + 3] = 1;
        if (i < n) {
          const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
          idx.push(a, c, b, b, c, d);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(norms, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      g.setIndex(idx);
      const m = new THREE.Mesh(g, this.barrierMat);
      m.frustumCulled = false;
      this.group.add(m);
      return g;
    };

    const makeRailStrip = (color) => {
      const pos = new Float32Array((n + 1) * 2 * 3);
      const idx = [];
      for (let i = 0; i < n; i++) {
        const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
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
    this.leftLed = makeRailStrip('#00f0ff');
    this.rightLed = makeRailStrip('#ff2ba6');
  }

  /**
   * Dramatic Asphalt 9 Futuristic Illuminated Highway Tunnels (arched ribs + blazing LED light bands!)
   */
  _buildTunnels() {
    this.tunnelRings = [];
    const shellMat = new THREE.MeshStandardMaterial({
      color: '#121829',
      roughness: 0.45,
      metalness: 0.60,
      side: THREE.DoubleSide,
    });
    this.tunnelLedMatA = new THREE.MeshBasicMaterial({ color: '#00f2ff' });
    this.tunnelLedMatB = new THREE.MeshBasicMaterial({ color: '#ff38a8' });

    const archShape = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-9.2, 0.0, 0),
      new THREE.Vector3(-9.0, 4.6, 0),
      new THREE.Vector3(-5.6, 8.2, 0),
      new THREE.Vector3( 0.0, 9.2, 0),
      new THREE.Vector3( 5.6, 8.2, 0),
      new THREE.Vector3( 9.0, 4.6, 0),
      new THREE.Vector3( 9.2, 0.0, 0),
    ]);
    const ribGeo = new THREE.TubeGeometry(archShape, 20, 0.52, 6, false);
    const ledGeo = new THREE.TubeGeometry(archShape, 20, 0.18, 6, false);
    // Half-cylinder arch spanning cleanly over TOP (+Y) from left (-X) to right (+X)!
    const roofGeo = new THREE.CylinderGeometry(9.4, 9.4, 12.6, 16, 1, true, 0, Math.PI);
    roofGeo.rotateZ(Math.PI / 2);
    roofGeo.rotateY(Math.PI / 2);

    const ringCount = 9;
    for (let i = 0; i < ringCount; i++) {
      const rg = new THREE.Group();
      const rib = new THREE.Mesh(ribGeo, shellMat);
      const led = new THREE.Mesh(ledGeo, i % 2 === 0 ? this.tunnelLedMatA : this.tunnelLedMatB);
      led.scale.set(0.95, 0.95, 1);
      led.position.y = 0.05;
      const canopy = new THREE.Mesh(roofGeo, shellMat);
      canopy.position.set(0, 0.1, 0);
      canopy.scale.set(1.0, 0.98, 1.0);
      rg.add(rib, led, canopy);
      this.group.add(rg);
      this.tunnelRings.push({ group: rg, localOffset: i * (TUNNEL_LEN / (ringCount - 1)) });
    }
  }

  _buildProps() {
    this.lampGlowTex = createGlowTexture('#fff5d6', 'rgba(255,205,120,0.48)');
    const rng = mulberry32(2026);

    // 1. Streetlight poles + warm halos + highway support piers
    this.lamps = [];
    const poleMat = new THREE.MeshStandardMaterial({ color: '#3b4558', metalness: 0.74, roughness: 0.38 });
    this.lampHeadMat = new THREE.MeshBasicMaterial({ color: '#ffe5ad' });
    this.lampHaloMat = new THREE.SpriteMaterial({
      map: this.lampGlowTex,
      color: '#ffcf7a',
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const poleGeo = new THREE.BoxGeometry(0.18, 8.4, 0.18);
    const armGeo = new THREE.BoxGeometry(2.9, 0.16, 0.16);
    const headGeo = new THREE.BoxGeometry(1.15, 0.14, 0.36);
    const pierGeo = new THREE.BoxGeometry(1.9, 18, 1.9);
    const pierMat = new THREE.MeshStandardMaterial({ color: '#222836', roughness: 0.85 });

    const lampSpacing = 28;
    const lampCount = Math.ceil((this.zMax - this.zMin) / lampSpacing) + 1;
    for (let i = 0; i < lampCount; i++) {
      const sOff = i * lampSpacing;
      const g = new THREE.Group();
      for (const side of [-1, 1]) {
        const px = side * 9.25;
        const pole = new THREE.Mesh(poleGeo, poleMat);
        pole.position.set(px, 4.2, 0);
        const arm = new THREE.Mesh(armGeo, poleMat);
        arm.position.set(px - side * 1.25, 8.35, 0);
        const head = new THREE.Mesh(headGeo, this.lampHeadMat);
        head.position.set(px - side * 2.15, 8.24, 0);
        const halo = new THREE.Sprite(this.lampHaloMat);
        halo.position.set(px - side * 2.15, 8.05, 0);
        halo.scale.set(4.1, 4.1, 1);
        g.add(pole, arm, head, halo);
      }
      if (i % 2 === 0) {
        for (const side of [-1, 1]) {
          const pier = new THREE.Mesh(pierGeo, pierMat);
          pier.position.set(side * 6.4, -10.2, 0);
          g.add(pier);
        }
      }
      this.group.add(g);
      this.lamps.push({ group: g, sOff, spacing: lampCount * lampSpacing });
    }

    // 2. Overhead Expressway Gantry Signs
    this.gantries = [];
    const signConfigs = [
      ['TOKYO BAY',   'RAINBOW BRIDGE · SHUTO C1', '#00965e'],
      ['APEX ARENA',  'SHOCKWAVE ZONE · 350+ KM/H', '#0068ba'],
      ['DAIKOKU PA',  'HARBOR TUNNEL · EXPRESS',   '#00965e'],
    ];
    const trussMat = new THREE.MeshStandardMaterial({ color: '#455269', metalness: 0.74, roughness: 0.42 });
    for (let i = 0; i < 3; i++) {
      const gg = new THREE.Group();
      const postGeo = new THREE.BoxGeometry(0.45, 9.8, 0.45);
      const lp = new THREE.Mesh(postGeo, trussMat); lp.position.set(-9.9, 4.9, 0);
      const rp = new THREE.Mesh(postGeo, trussMat); rp.position.set( 9.9, 4.9, 0);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(20.4, 0.65, 0.55), trussMat); beam.position.set(0, 9.4, 0);
      const sc = signConfigs[i % signConfigs.length];
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(11.8, 2.95),
        new THREE.MeshBasicMaterial({ map: createHighwaySignTexture(sc[0], sc[1], sc[2]) })
      );
      sign.position.set(0, 9.3, 0.32);
      const signBack = new THREE.Mesh(new THREE.BoxGeometry(12.0, 3.1, 0.14), trussMat);
      signBack.position.set(0, 9.3, 0.22);
      gg.add(lp, rp, beam, signBack, sign);
      this.group.add(gg);
      this.gantries.push({ group: gg, sOff: 85 + i * 145, spacing: 435 });
    }

    // 3. Dramatic Illuminated Suspension Bridge Arch
    this.arches = [];
    const archMat = new THREE.MeshStandardMaterial({ color: '#dce6f8', metalness: 0.58, roughness: 0.30, emissive: '#14264e' });
    this.archCableMat = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    for (let i = 0; i < 2; i++) {
      const ag = new THREE.Group();
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-12.8, -4, 0),
        new THREE.Vector3(-11.2, 23, 0),
        new THREE.Vector3(0, 34, 0),
        new THREE.Vector3(11.2, 23, 0),
        new THREE.Vector3(12.8, -4, 0),
      ]);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.68, 8, false), archMat);
      const glowStrip = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.20, 6, false), this.archCableMat);
      glowStrip.position.y = 0.55;
      ag.add(tube, glowStrip);
      for (const cx of [-8.4, -5.6, -2.8, 0, 2.8, 5.6, 8.4]) {
        const p = curve.getPoint((cx + 12.8) / 25.6);
        const h = p.y - 0.5;
        if (h > 2) {
          const cab = new THREE.Mesh(new THREE.BoxGeometry(0.10, h, 0.10), archMat);
          cab.position.set(cx, h / 2, 0);
          ag.add(cab);
        }
      }
      this.group.add(ag);
      this.arches.push({ group: ag, sOff: 140 + i * 320, spacing: 640 });
    }

    // 4. HD Architectural Reflective Glass Skyscrapers (tiered setbacks, octagonal towers & clean lighting!)
    this.buildings = [];
    this.buildingMats = [];
    for (let v = 0; v < 4; v++) {
      const { map, emissiveMap } = createBuildingTexture(v, 0.46);
      this.buildingMats.push(
        new THREE.MeshStandardMaterial({
          map,
          emissive: '#ffffff',
          emissiveMap,
          emissiveIntensity: 0.92,
          roughness: 0.16,
          metalness: 0.80,
          envMapIntensity: 1.55,
        })
      );
    }
    const roofDarkMat = new THREE.MeshStandardMaterial({ color: '#0d121d', metalness: 0.65, roughness: 0.35 });
    const crownGlowMat = new THREE.MeshBasicMaterial({ color: '#e8f5ff' });
    const crownWarmMat = new THREE.MeshBasicMaterial({ color: '#ffdca0' });
    const beaconMat = new THREE.MeshBasicMaterial({ color: '#ff2842' });
    const billboardMats = [0, 1, 2, 3].map((v) => new THREE.MeshBasicMaterial({ map: createNeonBillboardTexture(v) }));

    // Helper: create box geometry with architectural floor-proportional UVs (never stretched/blurry!)
    const makeTowerBox = (w, h, d, mat) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const uv = geo.attributes.uv;
      const pos = geo.attributes.position;
      const norm = geo.attributes.normal;
      for (let k = 0; k < uv.count; k++) {
        const ny = Math.abs(norm.getY(k));
        if (ny > 0.5) {
          uv.setXY(k, 0, 0); // dark top/bottom
        } else {
          const nx = Math.abs(norm.getX(k));
          const horiz = nx > 0.5 ? pos.getZ(k) : pos.getX(k);
          const vert = pos.getY(k);
          uv.setXY(k, (horiz + 20) / 26, (vert + h * 0.5) / 48);
        }
      }
      uv.needsUpdate = true;
      return new THREE.Mesh(geo, mat);
    };

    const bRows = 22;
    const bSpacing = 22;
    const totalB = bRows * bSpacing;
    for (let i = 0; i < bRows; i++) {
      for (const side of [-1, 1]) {
        const bw = 13 + rng() * 14;
        const bd = 13 + rng() * 13;
        const bh = 38 + rng() * 88;
        const lateral = side * (25 + bw * 0.5 + rng() * 24);
        const matIdx = Math.floor(rng() * this.buildingMats.length);
        const bMat = this.buildingMats[matIdx];
        const bg = new THREE.Group();

        const style = i % 4;
        if (style === 1) {
          // Modern octagonal glass landmark tower!
          const rad = Math.min(bw, bd) * 0.54;
          const cylGeo = new THREE.CylinderGeometry(rad * 0.88, rad, bh, 8);
          const uv = cylGeo.attributes.uv;
          for (let k = 0; k < uv.count; k++) {
            uv.setXY(k, uv.getX(k) * 2.2, uv.getY(k) * (bh / 46));
          }
          const cyl = new THREE.Mesh(cylGeo, bMat);
          cyl.position.y = bh / 2 - 18;
          const capRing = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.90, rad * 0.90, 0.7, 8), i % 2 === 0 ? crownGlowMat : crownWarmMat);
          capRing.position.y = bh - 18.2;
          bg.add(cyl, capRing);
        } else {
          // Tiered architectural glass skyscraper with realistic podium & upper setback!
          const tower = makeTowerBox(bw, bh, bd, bMat);
          tower.position.y = bh / 2 - 18;
          bg.add(tower);

          // Sleek dark architectural cornice + glowing roof trim
          const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.4, 0.55, bd + 0.4), i % 3 === 0 ? crownWarmMat : crownGlowMat);
          roofTrim.position.y = bh - 18.2;
          const roofCap = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.96, 1.4, bd * 0.96), roofDarkMat);
          roofCap.position.y = bh - 17.3;
          bg.add(roofTrim, roofCap);

          // Upper setback tier + slender communications spire on taller towers
          if (bh > 68) {
            const tierH = 16 + rng() * 14;
            const tier = makeTowerBox(bw * 0.64, tierH, bd * 0.64, this.buildingMats[(matIdx + 1) % 4]);
            tier.position.y = bh - 17 + tierH * 0.5;
            const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.34, 18, 6), poleMat);
            spire.position.y = bh - 17 + tierH + 9;
            const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.42, 6, 6), beaconMat);
            beacon.position.y = bh - 17 + tierH + 18;
            bg.add(tier, spire, beacon);
          }
        }

        // Tasteful high-res racing sponsor screen on select frontage towers
        if (rng() > 0.68 && Math.abs(lateral) < 42) {
          const bm = billboardMats[(i + (side > 0 ? 1 : 0)) % billboardMats.length];
          const frame = new THREE.Mesh(new THREE.BoxGeometry(11.9, 4.6, 0.35), roofDarkMat);
          const board = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 4.3), bm);
          board.position.z = 0.22;
          const bWrap = new THREE.Group();
          bWrap.add(frame, board);
          bWrap.position.set(side * -(bw * 0.52), 12 + rng() * 12, bd * 0.36);
          bWrap.rotation.y = side > 0 ? -Math.PI * 0.14 : Math.PI * 0.14;
          bg.add(bWrap);
        }

        this.group.add(bg);
        this.buildings.push({ group: bg, lateral, sOff: i * bSpacing + rng() * 5, spacing: totalB });
      }
    }

    // 5. Dubai Golden Coast Palm Trees (shown in Sunset theme!)
    this.palmsGroup = new THREE.Group();
    this.group.add(this.palmsGroup);
    this.palms = [];
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#4d3626', roughness: 0.85 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#1b5e36', roughness: 0.55, side: THREE.DoubleSide });
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.32, 9.5, 6);
    const frondGeo = new THREE.ConeGeometry(0.85, 4.2, 4);
    for (let i = 0; i < 16; i++) {
      for (const side of [-1, 1]) {
        const pg = new THREE.Group();
        const trunk = new THREE.Mesh(trunkGeo, trunkMat);
        trunk.position.y = 4.5;
        trunk.rotation.z = side * -0.10;
        pg.add(trunk);
        for (let f = 0; f < 6; f++) {
          const a = (f / 6) * Math.PI * 2;
          const frond = new THREE.Mesh(frondGeo, leafMat);
          frond.position.set(side * 0.45 + Math.cos(a) * 1.4, 8.8, Math.sin(a) * 1.4);
          frond.rotation.z = Math.cos(a) * 1.15;
          frond.rotation.x = Math.sin(a) * 1.15;
          pg.add(frond);
        }
        this.palmsGroup.add(pg);
        this.palms.push({ group: pg, lateral: side * 12.6, sOff: i * 24, spacing: 16 * 24 });
      }
    }

    // 6. Alpine Mountain Peaks (shown in Dawn theme!)
    this.mountainsGroup = new THREE.Group();
    this.group.add(this.mountainsGroup);
    this.mountains = [];
    const mtnMat = new THREE.MeshStandardMaterial({ color: '#243a54', roughness: 0.82, flatShading: true });
    const snowMat = new THREE.MeshStandardMaterial({ color: '#ddeef7', roughness: 0.5, flatShading: true });
    for (let i = 0; i < 10; i++) {
      for (const side of [-1, 1]) {
        const mg = new THREE.Group();
        const h = 75 + rng() * 85;
        const r = 42 + rng() * 34;
        const peak = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), mtnMat);
        peak.position.y = h / 2 - 22;
        const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.36, h * 0.36, 6), snowMat);
        cap.position.y = h - 22 - h * 0.17;
        mg.add(peak, cap);
        this.mountainsGroup.add(mg);
        this.mountains.push({ group: mg, lateral: side * (82 + rng() * 38), sOff: i * 44, spacing: 440 });
      }
    }

    // 7. Finish Line Arch (Rival Duel)
    this.finishGroup = new THREE.Group();
    const checkerCanvas = document.createElement('canvas');
    checkerCanvas.width = 512; checkerCanvas.height = 64;
    const cctx = checkerCanvas.getContext('2d');
    for (let x = 0; x < 16; x++) {
      for (let y = 0; y < 2; y++) {
        cctx.fillStyle = (x + y) % 2 === 0 ? '#ffffff' : '#111118';
        cctx.fillRect(x * 32, y * 32, 32, 32);
      }
    }
    const chTex = new THREE.CanvasTexture(checkerCanvas);
    const finBanner = new THREE.Mesh(new THREE.PlaneGeometry(16.6, 2.2), new THREE.MeshBasicMaterial({ map: chTex, side: THREE.DoubleSide }));
    finBanner.position.set(0, 7.6, 0);
    const pGeo = new THREE.BoxGeometry(0.65, 9.2, 0.65);
    const pMat = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    const fL = new THREE.Mesh(pGeo, pMat); fL.position.set(-8.9, 4.6, 0);
    const fR = new THREE.Mesh(pGeo, pMat); fR.position.set( 8.9, 4.6, 0);
    const fLine = new THREE.Mesh(new THREE.PlaneGeometry(15.6, 2.0), new THREE.MeshBasicMaterial({ map: chTex }));
    fLine.rotation.x = -Math.PI / 2;
    fLine.position.y = 0.05;
    this.finishGroup.add(finBanner, fL, fR, fLine);
    this.finishGroup.visible = false;
    this.group.add(this.finishGroup);
  }

  _buildGarageShowroom() {
    const floorTex = createGarageFloorTexture();
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.20,
      metalness: 0.68,
      envMapIntensity: 1.35,
    });
    const turntable = new THREE.Mesh(new THREE.CylinderGeometry(4.45, 4.65, 0.22, 48), floorMat);
    turntable.position.y = -0.11;
    this.garageGroup.add(turntable);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(4.56, 0.048, 10, 64),
      new THREE.MeshBasicMaterial({ color: '#00f0ff' })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.015;
    this.garageGroup.add(ring);

    const outer = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 120),
      new THREE.MeshStandardMaterial({ color: '#05070e', roughness: 0.88, metalness: 0.10 })
    );
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = -0.22;
    this.garageGroup.add(outer);

    // Overhead glowing studio lightbars that reflect across clearcoat cars!
    const stripMat = new THREE.MeshBasicMaterial({ color: '#f2f9ff' });
    const stripCyan = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    const stripPink = new THREE.MeshBasicMaterial({ color: '#ff2ba6' });
    for (let i = -2; i <= 2; i++) {
      const m = i === -2 ? stripCyan : i === 2 ? stripPink : stripMat;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 6.4), m);
      bar.position.set(i * 1.45, 4.8, 0);
      this.garageGroup.add(bar);
    }

    const pillarGeo = new THREE.BoxGeometry(0.28, 11, 0.28);
    const pillarMat = new THREE.MeshStandardMaterial({ color: '#181f30', roughness: 0.5, metalness: 0.5 });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const p = new THREE.Mesh(pillarGeo, pillarMat);
      p.position.set(Math.cos(a) * 14, 5.2, Math.sin(a) * 14);
      this.garageGroup.add(p);
      if (i % 2 === 0) {
        const neon = new THREE.Mesh(new THREE.BoxGeometry(0.08, 6.5, 0.08), i % 4 === 0 ? stripCyan : stripPink);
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
    this.roadMat.color.set(t.asphaltTint);
    this.roadMat.emissiveIntensity = t.wetIntensity;
    this.lampHeadMat.color.set(t.lampColor);
    this.lampHaloMat.color.set(t.lampGlow);
    this.lampHaloMat.opacity = t.id === 'night' ? 0.82 : t.id === 'sunset' ? 0.45 : 0.28;

    for (const bm of this.buildingMats) {
      bm.emissiveIntensity = t.id === 'night' ? 0.82 : t.id === 'sunset' ? 0.36 : 0.24;
    }
    this.leftLed.mat.color.set(t.neonA);
    this.rightLed.mat.color.set(t.neonB);
    this.tunnelLedMatA.color.set(t.neonA);
    this.tunnelLedMatB.color.set(t.neonB);
    this.archCableMat.color.set(t.neonA);

    this.palmsGroup.visible = Boolean(t.hasPalms);
    this.mountainsGroup.visible = Boolean(t.hasMountains);
  }

  update(playerS, finishS = null) {
    this.updateCurveTable(playerS);

    const n = this.segs;
    const halfDeck = ROAD.DECK_WIDTH / 2;
    const wallX = ROAD.ROAD_WIDTH / 2 + 0.55;
    const wallH = 1.18;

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
      rPos[vIdx + 0] = cx - halfDeck; rPos[vIdx + 1] = cy; rPos[vIdx + 2] = wz;
      rPos[vIdx + 3] = cx + halfDeck; rPos[vIdx + 4] = cy; rPos[vIdx + 5] = wz;

      const dIdx = i * 12;
      dPos[dIdx + 0] = cx - halfDeck; dPos[dIdx + 1] = cy;       dPos[dIdx + 2] = wz;
      dPos[dIdx + 3] = cx - halfDeck; dPos[dIdx + 4] = cy - 1.5; dPos[dIdx + 5] = wz;
      dPos[dIdx + 6] = cx + halfDeck; dPos[dIdx + 7] = cy;       dPos[dIdx + 8] = wz;
      dPos[dIdx + 9] = cx + halfDeck; dPos[dIdx + 10] = cy - 1.5; dPos[dIdx + 11] = wz;

      lwPos[vIdx + 0] = cx - wallX; lwPos[vIdx + 1] = cy;         lwPos[vIdx + 2] = wz;
      lwPos[vIdx + 3] = cx - wallX; lwPos[vIdx + 4] = cy + wallH; lwPos[vIdx + 5] = wz;

      rwPos[vIdx + 0] = cx + wallX; rwPos[vIdx + 1] = cy;         rwPos[vIdx + 2] = wz;
      rwPos[vIdx + 3] = cx + wallX; rwPos[vIdx + 4] = cy + wallH; rwPos[vIdx + 5] = wz;

      lLedPos[vIdx + 0] = cx - wallX + 0.04; lLedPos[vIdx + 1] = cy + wallH - 0.16; lLedPos[vIdx + 2] = wz;
      lLedPos[vIdx + 3] = cx - wallX + 0.04; lLedPos[vIdx + 4] = cy + wallH - 0.03; lLedPos[vIdx + 5] = wz;
      rLedPos[vIdx + 0] = cx + wallX - 0.04; rLedPos[vIdx + 1] = cy + wallH - 0.16; rLedPos[vIdx + 2] = wz;
      rLedPos[vIdx + 3] = cx + wallX - 0.04; rLedPos[vIdx + 4] = cy + wallH - 0.03; rLedPos[vIdx + 5] = wz;
    }

    this.roadGeo.attributes.position.needsUpdate = true;
    this.deckGeo.attributes.position.needsUpdate = true;
    this.leftWallGeo.attributes.position.needsUpdate = true;
    this.rightWallGeo.attributes.position.needsUpdate = true;
    this.leftLed.geo.attributes.position.needsUpdate = true;
    this.rightLed.geo.attributes.position.needsUpdate = true;

    // Seamless road + wet reflection UV scrolling
    const span = this.zMax - this.zMin;
    const tileMeters = 18;
    const rep = span / tileMeters;
    const offset = (playerS / tileMeters) % 1;
    this.roadTex.repeat.set(1, rep);
    this.roadTex.offset.set(0, offset);
    this.roadRoughTex.repeat.set(1, rep);
    this.roadRoughTex.offset.set(0, offset);
    this.roadEmissiveTex.repeat.set(1, rep * 0.65);
    this.roadEmissiveTex.offset.set(0, (playerS / (tileMeters / 0.65)) % 1);
    this.barrierTex.offset.x = (playerS / 12) % 1;

    // Futuristic Tunnel placement (nearest repeating tunnel instance!)
    const cycleIdx = Math.floor((playerS - TUNNEL_START + 80) / TUNNEL_PERIOD);
    const activeTunnelS = Math.max(0, cycleIdx) * TUNNEL_PERIOD + TUNNEL_START;
    const nextTunnelS = activeTunnelS + TUNNEL_PERIOD;
    const useS = (activeTunnelS + TUNNEL_LEN < playerS + this.zMin) ? nextTunnelS : activeTunnelS;

    for (const tr of this.tunnelRings) {
      const dz = (useS + tr.localOffset) - playerS;
      const visible = dz >= this.zMin - 8 && dz <= this.zMax;
      tr.group.visible = visible;
      if (visible) {
        const off = this.sampleOffset(dz);
        tr.group.position.set(off.x, off.y, -dz);
        tr.group.rotation.set(off.pitch * 0.5, -off.yaw, 0);
      }
    }

    // Recycle lamps, gantries, bridge arches, buildings, palms, mountains
    const placeArray = (arr, hasLateral = false, skipInsideTunnel = false) => {
      for (const item of arr) {
        let dz = ((item.sOff - playerS) % item.spacing + item.spacing) % item.spacing;
        if (dz > item.spacing + this.zMin) dz -= item.spacing;
        const absS = playerS + dz;
        const visible = dz >= this.zMin && dz <= this.zMax && (!skipInsideTunnel || !isInsideTunnel(absS));
        item.group.visible = visible;
        if (visible) {
          const off = this.sampleOffset(dz);
          if (hasLateral) {
            const cosY = Math.cos(off.yaw);
            const sinY = Math.sin(off.yaw);
            item.group.position.set(off.x + item.lateral * cosY, off.y, -dz + item.lateral * sinY);
          } else {
            item.group.position.set(off.x, off.y, -dz);
          }
          item.group.rotation.y = -off.yaw;
        }
      }
    };

    placeArray(this.lamps, false, true);
    placeArray(this.gantries, false, true);
    placeArray(this.arches, false, true);
    placeArray(this.buildings, true, false);
    if (this.palmsGroup.visible) placeArray(this.palms, true, true);
    if (this.mountainsGroup.visible) placeArray(this.mountains, true, false);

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
