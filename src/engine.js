// Core 3D Asphalt-9-Grade Game Engine:
// Clearcoat rendering, curved road & tunnels, Jump Ramps + Airtime Physics, Nitro Pickups,
// Purple SHOCKWAVE (with traffic Knockdown!), Glowing Taillight Speed Trails, Rival Duel AI & Sparks!

import * as THREE from 'three';
import {
  CARS,
  ROAD,
  THEMES,
  TRAFFIC_COLORS,
  TRAFFIC_TYPES,
} from './config.js';
import { loadCarModel, createTrafficVehicle, getSharedGlowTextures } from './cars.js';
import { HighwayWorld, getCurvatureAt, isInsideTunnel } from './track.js';
import { OpenWorldCity } from './openworld.js';
import { createEnvironmentMap, createRampTexture } from './textures.js';

const DUEL_DISTANCE = 3500;

function weightedTrafficType() {
  const sum = TRAFFIC_TYPES.reduce((a, b) => a + b.weight, 0);
  let r = Math.random() * sum;
  for (const t of TRAFFIC_TYPES) {
    r -= t.weight;
    if (r <= 0) return t;
  }
  return TRAFFIC_TYPES[0];
}

export class GameEngine {
  constructor(container, callbacks = {}) {
    this.container = container;
    this.cb = callbacks;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.shadowMap.enabled = false;
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.25, 700);

    // Rich 3-point + hemisphere motorsport lighting
    this.hemi = new THREE.HemisphereLight('#5882f0', '#1b112c', 1.0);
    this.scene.add(this.hemi);

    this.ambient = new THREE.AmbientLight('#7b92db', 0.95);
    this.scene.add(this.ambient);

    this.sun = new THREE.DirectionalLight('#a8c8ff', 1.65);
    this.sun.position.set(30, 58, -80);
    this.scene.add(this.sun);

    this.rim = new THREE.DirectionalLight('#ff2ca8', 1.35);
    this.rim.position.set(-35, 18, 40);
    this.scene.add(this.rim);

    this.envMapCache = {};
    this.world = new HighwayWorld(this.scene);
    this.openWorld = new OpenWorldCity(this.scene);

    this.playerCar = null;
    this.customPlayerCar = null;
    this.rivals = []; // 5 AI supercar racers in GRAND PRIX mode!

    this.trafficPool = [];
    this.activeTraffic = [];
    this.knockedTraffic = []; // flying knockdown wrecks!
    this.trafficGroup = new THREE.Group();
    this.scene.add(this.trafficGroup);

    // Asphalt 9 Ramps & Nitro Bottles
    this.propsGroup = new THREE.Group();
    this.scene.add(this.propsGroup);
    this.ramps = [];
    this.bottles = [];
    this._initRampsAndBottles();

    // Shockwave 3D expanding energy ring + Taillight speed trails + Sparks/Smoke
    this._initVfx();

    this.state = 'garage';
    this.mode = 'openworld';
    this.themeId = 'night';
    this.quality = 'auto';
    this.adaptiveDpr = 1.45;
    this.fpsSamples = [];
    this.camMode = 0;

    this.garageYaw = 2.42;
    this.garagePitch = 0.21;
    this.garageDist = 5.95;
    this.garageTargetYaw = 2.42;
    this.garageAutoSpin = true;

    this.input = { gas: 0, brake: 0, steer: 0, nitro: false, handbrake: false, autoGas: false };
    this.time = 0;
    this.resetRunState();
    this.applyTheme('night');
    this.setQuality('auto');
    this.resize();
  }

  _initRampsAndBottles() {
    const rampTex = createRampTexture();
    const rampMat = new THREE.MeshBasicMaterial({ map: rampTex, side: THREE.DoubleSide });
    const rampSideMat = new THREE.MeshStandardMaterial({ color: '#0c2340', metalness: 0.7, roughness: 0.3 });
    const edgeMat = new THREE.MeshBasicMaterial({ color: '#00f2ff' });

    // Create reusable sleek wedge jump ramps (width 3.2m, length 11.5m, height 2.0m)
    const makeRampMesh = () => {
      const g = new THREE.Group();
      const shape = new THREE.Shape();
      shape.moveTo(0, 0);
      shape.lineTo(11.5, 0);
      shape.lineTo(11.5, 2.05);
      shape.closePath();
      const sideGeo = new THREE.ExtrudeGeometry(shape, { depth: 3.1, bevelEnabled: false });
      // Rotate so ramp rises along -Z (forward direction!)
      sideGeo.rotateY(Math.PI / 2);
      sideGeo.translate(-1.55, 0, 5.75);
      const body = new THREE.Mesh(sideGeo, rampSideMat);

      // Sloped glowing chevron deck surface facing upward/back toward driver
      const slopeLen = Math.hypot(11.5, 2.05);
      const slopeAng = Math.atan2(2.05, 11.5);
      const deck = new THREE.Mesh(new THREE.PlaneGeometry(3.12, slopeLen), rampMat);
      deck.position.set(0, 1.04, 0);
      deck.rotation.x = -Math.PI / 2 + slopeAng;

      // Glowing top launch lip bar
      const lip = new THREE.Mesh(new THREE.BoxGeometry(3.18, 0.14, 0.14), edgeMat);
      lip.position.set(0, 2.05, -5.75);

      g.add(body, deck, lip);
      g.visible = false;
      this.propsGroup.add(g);
      return g;
    };

    for (let i = 0; i < 3; i++) {
      this.ramps.push({ mesh: makeRampMesh(), s: -999, x: 0, triggered: false });
    }

    // Create reusable rotating Asphalt 9 Nitro Bottles (Blue & Gold!)
    const glows = getSharedGlowTextures();
    const blueMat = new THREE.MeshStandardMaterial({ color: '#00d4ff', emissive: '#0099ff', emissiveIntensity: 0.9, metalness: 0.5, roughness: 0.2 });
    const goldMat = new THREE.MeshStandardMaterial({ color: '#ffd000', emissive: '#ff8800', emissiveIntensity: 0.95, metalness: 0.7, roughness: 0.15 });
    const capMat = new THREE.MeshStandardMaterial({ color: '#eef4ff', metalness: 0.9, roughness: 0.2 });
    const bodyGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.96, 12);
    const neckGeo = new THREE.CylinderGeometry(0.14, 0.24, 0.24, 10);

    for (let i = 0; i < 8; i++) {
      const gold = i % 3 === 0;
      const g = new THREE.Group();
      const cyl = new THREE.Mesh(bodyGeo, gold ? goldMat : blueMat);
      const neck = new THREE.Mesh(neckGeo, capMat);
      neck.position.y = 0.58;
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glows.white,
          color: gold ? '#ffcc33' : '#00eeff',
          transparent: true,
          opacity: 0.82,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.scale.set(2.3, 2.3, 1);
      g.add(cyl, neck, halo);
      g.visible = false;
      this.propsGroup.add(g);
      this.bottles.push({ mesh: g, gold, s: -999, x: 0, collected: true });
    }
  }

  _initVfx() {
    const tex = getSharedGlowTextures().white;

    // 1. Expanding 3D Purple Shockwave Ring around car!
    this.shockwaveMesh = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.16, 10, 32),
      new THREE.MeshBasicMaterial({
        color: '#e040ff',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.shockwaveMesh.visible = false;
    this.scene.add(this.shockwaveMesh);
    this.shockwaveRingT = 0;

    // 2. Glowing Taillight Speed Ribbons (2 sleek additive light streaks behind rear lights!)
    this.tailTrails = [];
    const trailGeo = new THREE.PlaneGeometry(0.22, 6.2);
    trailGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 2; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        color: '#ff1f3a',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const m = new THREE.Mesh(trailGeo, mat);
      m.visible = false;
      this.scene.add(m);
      this.tailTrails.push(m);
    }

    // 3. Sparks & Smoke Pools
    this.sparks = [];
    this.smoke = [];
    this.sparkGroup = new THREE.Group();
    this.scene.add(this.sparkGroup);

    for (let i = 0; i < 46; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: tex,
          color: '#ffd25a',
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sp.visible = false;
      this.sparkGroup.add(sp);
      this.sparks.push({ sprite: sp, life: 0, maxLife: 0.4, vx: 0, vy: 0, vz: 0 });
    }

    for (let i = 0; i < 24; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: tex,
          color: '#cfd8ea',
          transparent: true,
          opacity: 0,
          depthWrite: false,
        })
      );
      sp.visible = false;
      this.sparkGroup.add(sp);
      this.smoke.push({ sprite: sp, life: 0, maxLife: 0.55, vx: 0, vy: 0, vz: 0 });
    }
  }

  _spawnSpark(x, y, z, vx, vy, vz, color = '#ffd25a') {
    const p = this.sparks.find((s) => s.life <= 0);
    if (!p) return;
    p.life = 0.28 + Math.random() * 0.24;
    p.maxLife = p.life;
    p.vx = vx; p.vy = vy; p.vz = vz;
    p.sprite.position.set(x, y, z);
    p.sprite.material.color.set(color);
    p.sprite.scale.set(0.36, 0.36, 1);
    p.sprite.visible = true;
  }

  _spawnSmoke(x, y, z, vx, vy, vz) {
    const p = this.smoke.find((s) => s.life <= 0);
    if (!p) return;
    p.life = 0.38 + Math.random() * 0.26;
    p.maxLife = p.life;
    p.vx = vx; p.vy = vy; p.vz = vz;
    p.sprite.position.set(x, y, z);
    p.sprite.scale.set(0.58, 0.58, 1);
    p.sprite.visible = true;
  }

  _updateParticles(dt) {
    const isOW = this.mode === 'openworld';
    for (const s of this.sparks) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.life <= 0) { s.sprite.visible = false; continue; }
      s.vy -= 14 * dt;
      s.sprite.position.x += s.vx * dt;
      s.sprite.position.y += s.vy * dt;
      s.sprite.position.z += (isOW ? s.vz : (s.vz + this.speedMs * 0.35)) * dt;
      const t = s.life / s.maxLife;
      s.sprite.material.opacity = t;
      s.sprite.scale.setScalar(0.18 + t * 0.32);
    }
    for (const s of this.smoke) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.life <= 0) { s.sprite.visible = false; continue; }
      s.sprite.position.x += s.vx * dt;
      s.sprite.position.y += s.vy * dt;
      s.sprite.position.z += (isOW ? s.vz : (s.vz + this.speedMs * 0.65)) * dt;
      const t = s.life / s.maxLife;
      s.sprite.material.opacity = t * (isOW ? 0.48 : 0.36);
      s.sprite.scale.setScalar((isOW ? 0.72 : 0.55) + (1 - t) * (isOW ? 2.2 : 1.5));
    }
    // Expanding Shockwave energy pulse ring!
    if (this.shockwaveRingT > 0) {
      this.shockwaveRingT = Math.max(0, this.shockwaveRingT - dt * 1.9);
      const prog = 1 - this.shockwaveRingT;
      this.shockwaveMesh.visible = this.shockwaveRingT > 0;
      if (isOW) {
        this.shockwaveMesh.position.set(this.owX, this.playerY + 0.7, this.owZ);
        this.shockwaveMesh.rotation.y = this.owHeading;
      } else {
        this.shockwaveMesh.position.set(this.playerX, this.playerY + 0.7, 0.6);
        this.shockwaveMesh.rotation.y = 0;
      }
      this.shockwaveMesh.scale.setScalar(0.7 + prog * 4.2);
      this.shockwaveMesh.material.opacity = this.shockwaveRingT * 0.88;
    }
  }

  _ensureEnvMap(themeId) {
    if (!this.envMapCache[themeId]) {
      this.envMapCache[themeId] = createEnvironmentMap(this.renderer, THEMES[themeId] || THEMES.night);
    }
    this.scene.environment = this.envMapCache[themeId];
  }

  applyTheme(themeId) {
    this.themeId = THEMES[themeId] ? themeId : 'night';
    const t = THEMES[this.themeId];
    this._ensureEnvMap(this.themeId);
    this.world.applyTheme(this.themeId);
    this.openWorld?.applyTheme(this.themeId);

    this.hemi.color.set(t.hemiSky);
    this.hemi.groundColor.set(t.hemiGround);
    this.hemi.intensity = t.hemiIntensity;
    this.ambient.color.set(t.ambientColor);
    this.ambient.intensity = t.ambientIntensity;
    this.sun.color.set(t.sunColor);
    this.sun.intensity = t.sunIntensity;
    this.sun.position.set(...t.sunPos);
    this.rim.color.set(t.rimColor);
    this.rim.intensity = t.rimIntensity;
    this.rim.position.set(...t.rimPos);
    this.renderer.setClearColor(t.fogColor);
  }

  setQuality(q) {
    this.quality = q;
    const native = window.devicePixelRatio || 1;
    if (q === 'low') this.renderer.setPixelRatio(1.0);
    else if (q === 'med') this.renderer.setPixelRatio(Math.min(native, 1.4));
    else if (q === 'high') this.renderer.setPixelRatio(Math.min(native, 2.0));
    else {
      // Crisp HD by default on Redmi 13C & desktop (never drops below 1.15x!)
      this.adaptiveDpr = Math.min(native, 1.45);
      this.renderer.setPixelRatio(this.adaptiveDpr);
    }
    this.resize();
  }

  resize() {
    const w = Math.max(1, this.container.clientWidth || window.innerWidth);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = `${w}px`;
    this.renderer.domElement.style.height = `${h}px`;
    const aspect = w / h;
    this.camera.aspect = aspect;
    this.baseFov = aspect < 1.0 ? Math.min(82, 62 / Math.pow(aspect, 0.36)) : 62;
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
  }

  async setPlayerCar(carId, customOpts = {}) {
    this._carLoadSeq = (this._carLoadSeq || 0) + 1;
    const seq = this._carLoadSeq;
    this.upgrades = customOpts.upgrades || { engine: 0, turbo: 0, handling: 0, brakes: 0 };
    const rig = await loadCarModel(carId, customOpts);
    if (seq !== this._carLoadSeq) return null; // superseded by newer selection
    if (this.playerCar) this.scene.remove(this.playerCar.root);
    this.customPlayerCar = null;
    this.playerCar = rig;
    this.playerCar.root.position.set(this.state === 'garage' ? 0 : this.playerX, this.state === 'garage' ? 0 : this.playerY, 0);
    this.scene.add(this.playerCar.root);
    return rig;
  }

  setCustomGLBCar(rig) {
    this._carLoadSeq = (this._carLoadSeq || 0) + 1;
    if (this.playerCar) this.scene.remove(this.playerCar.root);
    this.customPlayerCar = rig;
    this.playerCar = rig;
    this.playerCar.root.position.set(0, 0, 0);
    this.scene.add(this.playerCar.root);
  }

  _clearRivals() {
    for (const r of this.rivals) {
      if (r.rig?.root) this.scene.remove(r.rig.root);
    }
    this.rivals = [];
  }

  async _buildRivalPack(playerCarId) {
    this._rivalLoadSeq = (this._rivalLoadSeq || 0) + 1;
    const seq = this._rivalLoadSeq;
    this._clearRivals();
    if (this.mode !== 'race') return;

    // 5 real lightweight studio GLB supercar rivals in vibrant racing liveries!
    const roster = [
      { id: 'lamborghini',       paint: '#ff5500', glow: '#ff8c00', skill: 0.94, lane: 2, s: 18 },
      { id: 'gtr_r34',           paint: 'stock',   glow: '#00c8ff', skill: 0.89, lane: 0, s: 36 },
      { id: 'porsche_911',       paint: '#5ce010', glow: '#5eff1a', skill: 0.91, lane: 3, s: 56 },
      { id: 'bmw_m3gtr',         paint: '#f7c600', glow: '#2b6cff', skill: 0.86, lane: 1, s: 78 },
      { id: 'ferrari_laferrari', paint: '#d9111c', glow: '#ff1c30', skill: 0.96, lane: 2, s: 102 },
    ];
    // Swap out duplicate of player's own car for McLaren P1 / Honda NSX so every grid car is distinct!
    const fallbackId = playerCarId === 'mclaren' ? 'honda_nsx' : 'mclaren';
    const slots = roster.map((entry) => ({
      ...entry,
      id: entry.id === playerCarId ? fallbackId : entry.id,
      x: ROAD.LANE_CENTERS[entry.lane],
      targetX: ROAD.LANE_CENTERS[entry.lane],
      speedMs: 42,
      stunTimer: 0,
      weaveTimer: 1.5 + Math.random() * 2.5,
      rig: null,
    }));
    this.rivals = slots;

    // Load rival models concurrently without blocking race start
    await Promise.all(
      slots.map(async (slot) => {
        try {
          const rig = await loadCarModel(slot.id, {
            paintHex: slot.paint,
            rimStyle: 'chrome',
            glowHex: slot.glow,
          });
          if (seq !== this._rivalLoadSeq || this.mode !== 'race' || this.state === 'garage') return;
          slot.rig = rig;
          rig.root.visible = true;
          this.scene.add(rig.root);
        } catch {
          /* ignore individual rival load failure */
        }
      })
    );
  }

  resetRunState() {
    this.playerS = 0;
    this.playerX = ROAD.LANE_CENTERS[1];
    this.playerY = 0;
    this.playerVy = 0;
    this.onRamp = false;
    this.airborne = false;
    this.airTime = 0;
    this.airYaw = 0;
    this.airRoll = 0;
    this.suspY = 0;
    this.suspVy = 0;
    this.suspPitch = 0;
    this.suspPitchV = 0;
    this.suspRoll = 0;
    this.suspRollV = 0;
    this.playerVx = 0;
    this.steerSmooth = 0;
    this.carYaw = 0;
    this.speedMs = 0;
    this.gear = 1;
    this.rpmNorm = 0.14;
    this.nitro = 100;
    this.nitroMax = 100;
    this.nitroLevel = 0; // 0 = off, 1 = blue, 2 = PURPLE SHOCKWAVE!
    this.shockwaveActive = false;
    this.steerVisual = 0;
    this.bodyRoll = 0;
    this.bodyPitch = 0;
    this.camShake = 0;
    this.camX = this.playerX * 0.90;
    this.camY = 2.40;
    this.camLookX = this.playerX * 0.96;
    this.camLookY = 0.58;
    this.camRoll = 0;
    this.camFovCurrent = this.baseFov || 62;
    this.smoothDt = 0.016;
    this.score = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.nearMisses = 0;
    this.knockdowns = 0;
    this.maxSpeedKmh = 0;
    this.lives = 3;
    this.invulnTimer = 0;
    this.driftAmount = 0;
    this.raceTime = 0;
    this.countdownTimer = 0;
    this.lastBeepStep = 4;
    this.scrapeCooldown = 0;
    this.finishS = this.mode === 'race' ? DUEL_DISTANCE : null;
    this.racePos = 6;
    this.lastAnnouncedPos = 6;
    this.nextRampS = 145;
    this.nextBottleS = 75;

    // Open World CarX Street 360° free-roam physics state
    this.owX = 0;
    this.owZ = 42;
    this.owHeading = 0; // 0 = facing North (-Z)
    this.owVx = 0;
    this.owVz = 0;
    this.owYawRate = 0;
    this.owCamHeading = 0;
    this.owCamPosX = 0;
    this.owCamPosY = 2.6;
    this.owCamPosZ = 48.5;
    this.owDriftAngle = 0;
    this.owDriftPoints = 0;
    this.owDriftTimer = 0;
    this.owReverse = false;
    this.owDist = 0;
    this.owLastDistrict = 'TOKYO DOWNTOWN';
    this.owActiveRamp = null;

    for (const t of this.activeTraffic) {
      t.mesh.root.visible = false;
      this.trafficPool.push(t);
    }
    this.activeTraffic = [];
    for (const k of this.knockedTraffic) {
      k.mesh.root.visible = false;
      k.mesh.root.rotation.set(0, 0, 0);
      this.trafficPool.push(k);
    }
    this.knockedTraffic = [];

    for (const r of this.ramps) { r.mesh.visible = false; r.s = -999; r.triggered = false; }
    for (const b of this.bottles) { b.mesh.visible = false; b.s = -999; b.collected = true; }
    for (const tr of this.tailTrails) tr.visible = false;
    this.shockwaveMesh.visible = false;
    this.shockwaveRingT = 0;
  }

  /**
   * Called on fresh nitro press/double-tap to unleash Asphalt 9 Purple SHOCKWAVE!
   */
  triggerShockwaveAttempt() {
    if (this.state !== 'racing') return false;
    if (this.shockwaveActive) return true;
    const spd = this.mode === 'openworld' ? Math.hypot(this.owVx, this.owVz) : this.speedMs;
    if (this.nitro >= this.nitroMax * 0.65 && spd > 10) {
      this.shockwaveActive = true;
      this.shockwaveRingT = 1.0;
      this.camShake = Math.max(this.camShake, 0.45);
      this.cb.onShockwave?.();
      return true;
    }
    return false;
  }

  teleportOpenWorld(spot = 'drift') {
    if (this.mode !== 'openworld') return;
    const spots = {
      downtown: { x: 0,    z: 42,   h: 0,              label: 'TOKYO DOWNTOWN' },
      drift:    { x: 280,  z: 280,  h: Math.PI * 0.25, label: 'HARBOR DRIFT PARK' },
      touge:    { x: -280, z: -200, h: 0,              label: 'MOUNT AKINA TOUGE' },
      stunt:    { x: -280, z: -200, h: 0,              label: 'MOUNT AKINA TOUGE' },
      ring:     { x: 420,  z: 120,  h: 0,              label: 'APEX RING EXPRESSWAY' },
    };
    const s = spots[spot] || spots.drift;
    const gy = this.openWorld.getGroundHeight(s.x, s.z);
    this.owX = s.x;
    this.owZ = s.z;
    this.owHeading = s.h;
    this.owCamHeading = s.h;
    this.owVx = 0;
    this.owVz = 0;
    this.owYawRate = 0;
    this.playerY = gy;
    this.playerVy = 0;
    this.airborne = false;
    this.owCamPosX = s.x + Math.sin(s.h) * 6.5;
    this.owCamPosZ = s.z + Math.cos(s.h) * 6.5;
    this.owCamPosY = gy + 2.6;
    this.owLastDistrict = s.label;
    this.cb.onDistrict?.(s.label);
  }

  enterGarage() {
    this.state = 'garage';
    this.resetRunState();
    this._clearRivals();
    this.openWorld?.setVisible(false);
    this.world.group.visible = true;
    this.world.skyDome.position.set(0, 0, 0);
    this.world.setGarageMode(true);
    this.trafficGroup.visible = false;
    this.propsGroup.visible = false;
    if (this.playerCar) {
      this.playerCar.root.position.set(0, 0, 0);
      this.playerCar.root.rotation.set(0, 0, 0);
      this.playerCar.bodyTilt.rotation.set(0, 0, 0);
      this.playerCar.root.visible = true;
      this.playerCar.setNitro(0, 0);
      this.playerCar.setBraking(false);
    }
    this.garageAutoSpin = true;
  }

  startRace(mode, upgrades = { engine: 0, turbo: 0, handling: 0, brakes: 0 }) {
    if (!this.playerCar) return false;
    this.mode = mode || 'openworld';
    this.upgrades = upgrades;
    this.resetRunState();

    const p = this.playerCar.spec.physics;
    this.nitro = p.nitroCapacity + upgrades.turbo * 16;
    this.nitroMax = this.nitro;

    if (this.mode === 'openworld') {
      // OPEN WORLD CITY (CarX Street Free Roam!)
      this._clearRivals();
      this.world.setGarageMode(false);
      this.world.group.visible = false;
      this.world.garageGroup.visible = false;
      this.world.skyDome.visible = true;
      this.trafficGroup.visible = false;
      this.propsGroup.visible = false;
      this.openWorld.setVisible(true);
      this.openWorld.applyTheme(this.themeId);
      this.openWorld.resetEvents();

      this.state = 'racing';
      this.countdownTimer = 0;
      if (this.playerCar) {
        this.playerCar.root.visible = true;
        this.playerCar.root.position.set(this.owX, 0, this.owZ);
        this.playerCar.root.rotation.set(0, this.owHeading, 0);
        this.playerCar.bodyTilt.rotation.set(0, 0, 0);
      }
      this.owCamPosX = this.owX;
      this.owCamPosY = 2.55;
      this.owCamPosZ = this.owZ + 6.4;
      this.world.skyDome.position.set(this.owX, 0, this.owZ);
      this.cb.onDistrict?.('TOKYO DOWNTOWN · FREE ROAM');
      return true;
    }

    this.openWorld.setVisible(false);
    this.world.group.visible = true;
    this.world.skyDome.position.set(0, 0, 0);
    this.world.setGarageMode(false);
    this.trafficGroup.visible = true;
    this.propsGroup.visible = true;
    this._buildRivalPack(this.playerCar.spec.id);

    // Clean, realistic highway traffic (zero cluttered traffic jams! Grand Prix = pure supercar pack!)
    if (this.mode === 'rush') {
      for (let s = 88; s < 330; s += 62) this._spawnTrafficWave(s, 1);
    } else if (this.mode === 'cruise') {
      for (let s = 110; s < 330; s += 85) this._spawnTrafficWave(s, 1);
    } else {
      // Grand Prix: starting grid is 100% pure supercars; only 1-2 distant cars far ahead!
      this._spawnTrafficWave(260, 1);
    }
    // Place first jump ramp and nitro bottles cleanly ahead!
    this._scheduleRampsAndBottles();

    this.state = 'countdown';
    this.countdownTimer = 3.0;
    this.lastBeepStep = 4;
    this.camX = this.playerX * 0.90;
    this.camLookX = this.playerX * 0.96;
    if (this.playerCar) {
      this.playerCar.root.visible = true;
      this.playerCar.root.position.set(this.playerX, 0, 0);
      this.playerCar.root.rotation.set(0, 0, 0);
    }
    this.world.update(this.playerS, this.finishS);
    this._syncTrafficVisuals();
    this._syncRampsAndBottles(0);
    return true;
  }

  cycleCamera() {
    this.camMode = (this.camMode + 1) % 4;
    return ['CHASE LOW', 'CHASE WIDE', 'HOOD CAM', 'BUMPER CAM'][this.camMode];
  }

  pause() {
    if (this.state === 'racing' || this.state === 'countdown') {
      this.prevState = this.state;
      this.state = 'paused';
    }
  }

  resume() {
    if (this.state === 'paused') {
      this.state = this.prevState || 'racing';
    }
  }

  _getEffectivePhysics() {
    const base = this.playerCar.spec.physics;
    const u = this.upgrades || { engine: 0, turbo: 0, handling: 0, brakes: 0 };
    return {
      maxSpeedMs: (base.maxSpeedKmh + u.engine * 14) / 3.6,
      accelRate: base.accelRate * (1 + u.engine * 0.08),
      brakeRate: base.brakeRate * (1 + u.brakes * 0.12),
      steerSpeed: base.steerSpeed * (1 + u.handling * 0.07),
      grip: Math.min(0.99, base.grip + u.handling * 0.015),
      nitroPower: base.nitroPower + u.turbo * 0.05,
      shockwavePower: (base.shockwavePower || 1.46) + u.turbo * 0.06,
      nitroDrain: base.nitroDrain * Math.max(0.75, 1 - u.turbo * 0.06),
      nitroRegen: base.nitroRegen + u.turbo * 1.1,
      gears: base.gears,
      redlineRpm: base.redlineRpm,
    };
  }

  _scheduleRampsAndBottles() {
    // Spawn ramps cleanly outside tunnels
    while (this.nextRampS < this.playerS + ROAD.MAX_Z_AHEAD - 10) {
      const slot = this.ramps.find((r) => r.s < this.playerS + ROAD.MIN_Z_BEHIND);
      if (!slot) break;
      if (!isInsideTunnel(this.nextRampS) && !isInsideTunnel(this.nextRampS + 25)) {
        const lane = Math.floor(Math.random() * ROAD.LANES);
        slot.s = this.nextRampS;
        slot.x = ROAD.LANE_CENTERS[lane];
        slot.triggered = false;
        slot.mesh.visible = true;
      }
      this.nextRampS += 155 + Math.random() * 85;
    }

    // Spawn floating glowing Nitro Bottles!
    while (this.nextBottleS < this.playerS + ROAD.MAX_Z_AHEAD - 10) {
      const slot = this.bottles.find((b) => b.collected || b.s < this.playerS + ROAD.MIN_Z_BEHIND);
      if (!slot) break;
      const lane = Math.floor(Math.random() * ROAD.LANES);
      slot.s = this.nextBottleS;
      slot.x = ROAD.LANE_CENTERS[lane];
      slot.collected = false;
      slot.mesh.visible = true;
      this.nextBottleS += 62 + Math.random() * 44;
    }
  }

  _syncRampsAndBottles(dt) {
    // Update Ramps + check smooth Ramp Ride & Ballistic Launch!
    let ridingRamp = false;
    for (const r of this.ramps) {
      const dz = r.s - this.playerS;
      const vis = dz >= ROAD.MIN_Z_BEHIND - 8 && dz <= ROAD.MAX_Z_AHEAD;
      r.mesh.visible = vis;
      if (vis) {
        const off = this.world.sampleOffset(dz);
        const cosY = Math.cos(off.yaw);
        const sinY = Math.sin(off.yaw);
        r.mesh.position.set(off.x + r.x * cosY, off.y, -dz + r.x * sinY);
        r.mesh.rotation.set(off.pitch * 0.5, -off.yaw, 0);
      }

      // Smoothly drive up ramp deck & launch off lip with realistic weight!
      if (this.state === 'racing' && !r.triggered && Math.abs(this.playerX - r.x) < 1.75) {
        const rel = this.playerS - (r.s - 5.75); // 0 at ramp start, 11.5 at ramp lip
        if (rel >= 0 && rel <= 13.5 && !this.airborne) {
          const rampY = Math.min(2.05, (rel / 11.5) * 2.05);
          if (this.playerY <= rampY + 0.55) {
            ridingRamp = true;
            this.playerY = rampY;
            this.suspY *= 0.65;
            if (rel >= 9.2) {
              r.triggered = true;
              ridingRamp = false;
              this.airborne = true;
              this.airTime = 0;
              // Capture realistic airborne banking tilt from steering + ramp-edge offset (never robotic/flat!)
              const rampOffset = this.playerX - r.x;
              let launchRoll = this.steerVisual * 0.28 + rampOffset * 0.14;
              if (Math.abs(launchRoll) < 0.14) {
                launchRoll = (rampOffset >= 0 ? 1 : -1) * (0.15 + Math.random() * 0.06);
              }
              this.airRoll = Math.max(-0.34, Math.min(0.34, launchRoll));
              this.airYaw = Math.max(-0.20, Math.min(0.20, this.carYaw + this.airRoll * 0.25));
              // Crisp, weighty jump arc (~0.55–0.75s hangtime, never floaty!)
              this.playerVy = Math.min(9.6, Math.max(4.4, 3.5 + this.speedMs * 0.064));
              this.nitro = Math.min(this.nitroMax, this.nitro + 18);
              this.cb.onJump?.();
            }
          }
        }
      }
    }

    // Critical fix: if car exits side/top of ramp early while elevated, gravity immediately pulls it down!
    this.onRamp = ridingRamp;
    if (this.state === 'racing' && !this.onRamp && !this.airborne && this.playerY > 0.02) {
      this.airborne = true;
      this.airTime = 0;
      this.airRoll = Math.max(-0.30, Math.min(0.30, this.steerVisual * 0.30 || 0.16));
      this.airYaw = this.carYaw;
      this.playerVy = Math.min(3.2, this.speedMs * 0.025);
    }

    // Update Floating Nitro Bottles + Magnetic Pickup Assist (effortless Asphalt-9 feel!)
    for (const b of this.bottles) {
      if (b.collected) { b.mesh.visible = false; continue; }
      const dz = b.s - this.playerS;
      const vis = dz >= ROAD.MIN_Z_BEHIND && dz <= ROAD.MAX_Z_AHEAD;
      b.mesh.visible = vis;

      // Smooth magnetic pull when passing near a bottle so grabbing Nitro feels snappy & rewarding!
      if (this.state === 'racing' && dz > -2 && dz < 14 && Math.abs(this.playerX - b.x) < 3.6 && this.playerY < 3.5) {
        b.x += (this.playerX - b.x) * Math.min(1, dt * 8.5);
      }

      if (vis) {
        const off = this.world.sampleOffset(dz);
        const cosY = Math.cos(off.yaw);
        const sinY = Math.sin(off.yaw);
        const bob = 0.95 + Math.sin(this.time * 4.2 + b.s * 0.1) * 0.22;
        b.mesh.position.set(off.x + b.x * cosY, off.y + bob, -dz + b.x * sinY);
        b.mesh.rotation.y += dt * 3.2;
      }

      if (this.state === 'racing' && Math.abs(this.playerS - b.s) < 4.6 && Math.abs(this.playerX - b.x) < 2.35 && this.playerY < 3.4) {
        b.collected = true;
        b.mesh.visible = false;
        const add = b.gold ? 50 : 25;
        this.nitro = Math.min(this.nitroMax, this.nitro + add);
        this.score += b.gold ? 400 : 150;
        for (let k = 0; k < 10; k++) {
          this._spawnSpark(
            this.playerX, 0.85, -1.0,
            (Math.random() - 0.5) * 7, 2 + Math.random() * 4, (Math.random() - 0.5) * 4,
            b.gold ? '#ffd230' : '#00f2ff'
          );
        }
        this.cb.onPickup?.({ gold: b.gold, add });
      }
    }
  }

  _getOrCreateTraffic(typeSpec) {
    const idx = this.trafficPool.findIndex((t) => t.type.id === typeSpec.id);
    if (idx >= 0) {
      const reused = this.trafficPool.splice(idx, 1)[0];
      reused.mesh.root.visible = true;
      reused.mesh.root.rotation.set(0, 0, 0);
      reused.mesh.setSignal(0, false);
      return reused;
    }
    const color = TRAFFIC_COLORS[Math.floor(Math.random() * TRAFFIC_COLORS.length)];
    const mesh = createTrafficVehicle(typeSpec, color);
    this.trafficGroup.add(mesh.root);
    return { type: typeSpec, mesh, s: 0, x: 0, lane: 0, targetLane: 0, speedMs: 30, nearMissed: false, signalTimer: 0, cooldown: 0 };
  }

  _spawnTrafficWave(targetS, maxCount = 2) {
    const lanes = [0, 1, 2, 3];
    for (let i = lanes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lanes[i], lanes[j]] = [lanes[j], lanes[i]];
    }
    const count = Math.min(3, Math.max(1, maxCount));
    let spawned = 0;

    for (const lane of lanes) {
      if (spawned >= count) break;
      const laneX = ROAD.LANE_CENTERS[lane];
      const tooClose = this.activeTraffic.some(
        (t) => Math.abs(t.x - laneX) < 2.3 && Math.abs(t.s - targetS) < 28
      );
      if (tooClose) continue;
      // Avoid spawning right on top of a jump ramp!
      const onRamp = this.ramps.some((r) => Math.abs(r.x - laneX) < 2.2 && Math.abs(r.s - targetS) < 18);
      if (onRamp) continue;

      const typeSpec = weightedTrafficType();
      if (typeSpec.id === 'bus' && lane < 2) continue;

      const speedKmh = typeSpec.speedMin + Math.random() * (typeSpec.speedMax - typeSpec.speedMin);
      const laneBonus = (3 - lane) * 7;
      const item = this._getOrCreateTraffic(typeSpec);
      item.lane = lane;
      item.targetLane = lane;
      item.x = laneX;
      item.s = targetS + (Math.random() - 0.5) * 6;
      item.speedMs = (speedKmh + laneBonus) / 3.6;
      item.nearMissed = false;
      item.signalTimer = 0;
      item.cooldown = 3 + Math.random() * 5;
      this.activeTraffic.push(item);
      spawned++;
    }
  }

  _updateTraffic(dt) {
    // Much cleaner, open racing highway (zero bumper-to-bumper traffic jams!)
    const desiredCount = this.mode === 'race'
      ? 2
      : this.mode === 'cruise'
        ? 4
        : Math.min(8, 5 + Math.floor(this.playerS / 1200));
    if (this.activeTraffic.length < desiredCount) {
      const furthest = this.activeTraffic.reduce((m, t) => Math.max(m, t.s), this.playerS + 180);
      const spacing = this.mode === 'race' ? 115 : 58;
      const nextS = Math.max(this.playerS + 255, furthest + spacing + Math.random() * 30);
      if (nextS < this.playerS + 350) {
        this._spawnTrafficWave(nextS, 1);
      }
    }

    const blinkOn = Math.floor(this.time * 4.5) % 2 === 0;

    for (let i = this.activeTraffic.length - 1; i >= 0; i--) {
      const t = this.activeTraffic[i];
      t.s += t.speedMs * dt;
      t.cooldown -= dt;

      if (t.signalTimer <= 0 && t.lane === t.targetLane && t.cooldown <= 0 && t.type.id !== 'bus') {
        const dz = t.s - this.playerS;
        if (dz > 55 && dz < 200 && Math.random() < dt * 0.12) {
          const dir = Math.random() < 0.5 ? -1 : 1;
          const cand = t.lane + dir;
          if (cand >= 0 && cand < ROAD.LANES) {
            const cx = ROAD.LANE_CENTERS[cand];
            const blocked = this.activeTraffic.some((o) => o !== t && Math.abs(o.x - cx) < 2.3 && Math.abs(o.s - t.s) < 28);
            if (!blocked) {
              t.targetLane = cand;
              t.signalTimer = 1.1;
            }
          }
        }
        t.cooldown = 5 + Math.random() * 5;
      }

      if (t.signalTimer > 0) {
        t.signalTimer -= dt;
        t.mesh.setSignal(t.targetLane - t.lane, blinkOn);
      } else if (t.targetLane !== t.lane) {
        const destX = ROAD.LANE_CENTERS[t.targetLane];
        const dx = destX - t.x;
        const step = Math.sign(dx) * Math.min(Math.abs(dx), 2.4 * dt);
        t.x += step;
        t.mesh.setSignal(Math.sign(dx), blinkOn);
        if (Math.abs(destX - t.x) < 0.04) {
          t.x = destX; t.lane = t.targetLane; t.mesh.setSignal(0, false);
        }
      }

      if (t.s < this.playerS + ROAD.MIN_Z_BEHIND - 8) {
        t.mesh.root.visible = false;
        this.trafficPool.push(t);
        this.activeTraffic.splice(i, 1);
      }
    }

    // Update flying Shockwave Knockdown wrecks!
    for (let i = this.knockedTraffic.length - 1; i >= 0; i--) {
      const k = this.knockedTraffic[i];
      k.life -= dt;
      k.vy -= 22 * dt;
      k.mesh.root.position.x += k.vx * dt;
      k.mesh.root.position.y += k.vy * dt;
      k.mesh.root.position.z += k.vz * dt;
      k.mesh.root.rotation.x += k.rx * dt;
      k.mesh.root.rotation.y += k.ry * dt;
      k.mesh.root.rotation.z += k.rz * dt;
      if (k.life <= 0) {
        k.mesh.root.visible = false;
        k.mesh.root.rotation.set(0, 0, 0);
        this.trafficPool.push(k);
        this.knockedTraffic.splice(i, 1);
      }
    }
  }

  _syncTrafficVisuals() {
    for (const t of this.activeTraffic) {
      const dz = t.s - this.playerS;
      const visible = dz >= ROAD.MIN_Z_BEHIND - 4 && dz <= ROAD.MAX_Z_AHEAD + 4;
      t.mesh.root.visible = visible;
      if (!visible) continue;
      const off = this.world.sampleOffset(dz);
      const cosY = Math.cos(off.yaw);
      const sinY = Math.sin(off.yaw);
      t.mesh.root.position.set(off.x + t.x * cosY, off.y, -dz + t.x * sinY);
      t.mesh.root.rotation.set(off.pitch * 0.6, -off.yaw, 0);
    }
  }

  _updateRival(dt) {
    if (this.mode !== 'race' || !this.rivals.length) return;
    const playerMaxMs = this.playerCar.spec.physics.maxSpeedKmh / 3.6;
    let aheadCount = 0;

    for (const r of this.rivals) {
      const gap = r.s - this.playerS;
      if (r.stunTimer > 0) {
        r.stunTimer -= dt;
        r.speedMs = Math.max(25, r.speedMs * (1 - dt * 1.8));
      } else {
        // Competitive Asphalt-9 pack racing AI with gentle rubber-banding so battles stay intense!
        const baseTarget = playerMaxMs * (0.76 + r.skill * 0.17);
        const rubber = Math.max(-14, Math.min(12, -gap * 0.065));
        const targetSpeed = Math.max(46, Math.min(playerMaxMs * 1.04, baseTarget + rubber));
        r.speedMs += (targetSpeed - r.speedMs) * Math.min(1, dt * 1.5);
      }
      r.s += r.speedMs * dt;
      if (r.s > this.playerS) aheadCount++;

      // Smooth obstacle avoidance & occasional racing lane changes
      r.weaveTimer -= dt;
      const danger = this.activeTraffic.find(
        (t) => Math.abs(t.x - r.x) < 2.2 && t.s > r.s && t.s - r.s < 46
      ) || this.rivals.find(
        (o) => o !== r && Math.abs(o.x - r.x) < 2.2 && o.s > r.s && o.s - r.s < 18
      );
      if (danger || r.weaveTimer <= 0) {
        let bestX = r.x;
        let bestScore = -1e9;
        for (const lx of ROAD.LANE_CENTERS) {
          const tNear = this.activeTraffic
            .filter((t) => Math.abs(t.x - lx) < 2.1 && t.s > r.s - 4)
            .reduce((m, t) => Math.min(m, t.s - r.s), 999);
          const rNear = this.rivals
            .filter((o) => o !== r && Math.abs(o.x - lx) < 2.1 && Math.abs(o.s - r.s) < 16)
            .length;
          const sc = tNear - rNear * 240 - Math.abs(lx - r.x) * 1.2 + Math.random() * 6;
          if (sc > bestScore) { bestScore = sc; bestX = lx; }
        }
        r.targetX = bestX;
        r.weaveTimer = 2.2 + Math.random() * 3.0;
      }

      const dx = r.targetX - r.x;
      r.x += Math.sign(dx) * Math.min(Math.abs(dx), 6.2 * dt);

      // Wheel-to-wheel rival contact (sparks & clean arcade side-bump — never stops you dead!)
      if (this.state === 'racing' && this.playerY < 1.0) {
        const pdx = Math.abs(this.playerX - r.x);
        const pdz = Math.abs(this.playerS - r.s);
        if (pdx < 1.80 && pdz < 4.35) {
          if (this.shockwaveActive) {
            r.stunTimer = 1.6;
            const dir = (r.x >= this.playerX ? 1 : -1) || 1;
            r.targetX = Math.max(-5.55, Math.min(5.55, r.x + dir * 3.7));
            this.knockdowns += 1;
            this.score += 500;
            this.nitro = Math.min(this.nitroMax, this.nitro + 12);
            this.camShake = Math.max(this.camShake, 0.35);
            for (let k = 0; k < 16; k++) {
              this._spawnSpark(r.x, 0.65, -2.0, (Math.random() - 0.5) * 12, 2 + Math.random() * 5, (Math.random() - 0.5) * 6, '#e640ff');
            }
            this.cb.onKnockdown?.({ count: this.knockdowns });
          } else {
            const push = (this.playerX >= r.x ? 1 : -1) || 1;
            this.playerX += push * 0.18;
            r.x -= push * 0.18;
            this.playerVx = push * 4.2;
            this.camShake = Math.max(this.camShake, 0.22);
            for (let k = 0; k < 6; k++) {
              this._spawnSpark((this.playerX + r.x) * 0.5, 0.55, 0, push * 4, 2 + Math.random() * 3, 2, '#ffd866');
            }
            if (this.invulnTimer <= 0) {
              this.cb.onCrash?.(0.38);
              this.invulnTimer = 0.45;
            }
          }
        }
      }

      if (r.rig) {
        const dz = r.s - this.playerS;
        const visible = dz >= ROAD.MIN_Z_BEHIND - 4 && dz <= ROAD.MAX_Z_AHEAD;
        r.rig.root.visible = visible;
        if (visible) {
          const off = this.world.sampleOffset(dz);
          const cosY = Math.cos(off.yaw);
          const sinY = Math.sin(off.yaw);
          r.rig.root.position.set(off.x + r.x * cosY, off.y, -dz + r.x * sinY);
          r.rig.root.rotation.set(off.pitch * 0.6, -off.yaw - dx * 0.04, 0);
          r.rig.spinWheels(r.speedMs * dt, -dx * 0.08);
          r.rig.setNitro(r.stunTimer > 0 ? 0 : gap < -24 ? 2 : gap < -6 ? 1 : 0, this.time);
        }
      }
    }

    this.racePos = aheadCount + 1;
    if (this.state === 'racing' && this.racePos < this.lastAnnouncedPos) {
      this.cb.onOvertake?.({ pos: this.racePos });
    }
    this.lastAnnouncedPos = this.racePos;
  }

  _checkCollisionsAndNearMisses(dt) {
    // Forgiving arcade hitbox so weaving between supercars feels thrilling, never frustrating!
    const pHalfW = this.playerCar.spec.width * 0.38;
    const pHalfL = this.playerCar.spec.length * 0.43;
    const maxRoadX = ROAD.ROAD_WIDTH / 2 - pHalfW + 0.02;

    // 1. Guardrail scrape
    this.scrapeCooldown = Math.max(0, this.scrapeCooldown - dt);
    if (this.playerX < -maxRoadX) {
      this.playerX = -maxRoadX;
      if (this.playerVx < -1) {
        this.playerVx = Math.abs(this.playerVx) * 0.25;
        this.speedMs *= 0.96;
        this.camShake = Math.max(this.camShake, 0.22);
        if (this.scrapeCooldown <= 0) { this.cb.onCrash?.(0.35); this.scrapeCooldown = 0.25; }
      }
      if (Math.random() < 0.75) this._spawnSpark(this.playerX - pHalfW, this.playerY + 0.45, 0.4, 2 + Math.random() * 4, 2 + Math.random() * 3, 2);
    } else if (this.playerX > maxRoadX) {
      this.playerX = maxRoadX;
      if (this.playerVx > 1) {
        this.playerVx = -Math.abs(this.playerVx) * 0.25;
        this.speedMs *= 0.96;
        this.camShake = Math.max(this.camShake, 0.22);
        if (this.scrapeCooldown <= 0) { this.cb.onCrash?.(0.35); this.scrapeCooldown = 0.25; }
      }
      if (Math.random() < 0.75) this._spawnSpark(this.playerX + pHalfW, this.playerY + 0.45, 0.4, -(2 + Math.random() * 4), 2 + Math.random() * 3, 2);
    }

    // 2. Traffic collision / SHOCKWAVE KNOCKDOWN / Near Miss!
    for (let i = this.activeTraffic.length - 1; i >= 0; i--) {
      const t = this.activeTraffic[i];
      const tHalfW = t.type.width * 0.45;
      const tHalfL = t.type.length * 0.47;
      const dx = Math.abs(this.playerX - t.x);
      const dz = Math.abs(this.playerS - t.s);
      const overlapX = (pHalfW + tHalfW) - dx;
      const overlapZ = (pHalfL + tHalfL) - dz;

      // Fly cleanly OVER traffic while airborne off a ramp!
      if (this.playerY > t.type.height * 0.85) continue;

      if (overlapX > 0 && overlapZ > 0) {
        // ASPHALT 9 SHOCKWAVE KNOCKDOWN! Smash traffic flying through the air!
        if (this.shockwaveActive) {
          this.activeTraffic.splice(i, 1);
          const dir = (t.x >= this.playerX ? 1 : -1) || 1;
          t.vx = dir * (14 + Math.random() * 8);
          t.vy = 9 + Math.random() * 6;
          t.vz = -18;
          t.rx = (Math.random() - 0.5) * 9;
          t.ry = dir * 7;
          t.rz = dir * 10;
          t.life = 1.1;
          this.knockedTraffic.push(t);
          this.knockdowns += 1;
          this.score += 500;
          this.nitro = Math.min(this.nitroMax, this.nitro + 12);
          this.camShake = Math.max(this.camShake, 0.42);
          for (let k = 0; k < 22; k++) {
            this._spawnSpark(
              t.x, 0.7, -2.0,
              (Math.random() - 0.5) * 14, 3 + Math.random() * 7, (Math.random() - 0.5) * 8,
              k % 2 === 0 ? '#e640ff' : '#ffe27a'
            );
          }
          this.cb.onKnockdown?.({ count: this.knockdowns });
          continue;
        }

        if (overlapX < overlapZ * 0.65) {
          const pushDir = this.playerX >= t.x ? 1 : -1;
          this.playerX += pushDir * (overlapX + 0.16);
          this.playerVx = pushDir * 6.5;
          this.speedMs *= 0.86;
          this.camShake = Math.max(this.camShake, 0.38);
          for (let k = 0; k < 10; k++) {
            this._spawnSpark(this.playerX - pushDir * pHalfW, 0.55, (Math.random() - 0.5) * 1.6, pushDir * (2 + Math.random() * 5), 2 + Math.random() * 4, (Math.random() - 0.5) * 3);
          }
          if (this.invulnTimer <= 0) {
            this.cb.onCrash?.(0.55);
            this.combo = 0;
            this.invulnTimer = 0.55;
          }
        } else {
          this.playerS = t.s - (pHalfL + tHalfL) - 0.65;
          const prevSpeed = this.speedMs;
          this.speedMs = Math.min(this.speedMs * 0.42, t.speedMs * 0.82);
          this.camShake = Math.max(this.camShake, 0.65);
          for (let k = 0; k < 18; k++) {
            this._spawnSpark(this.playerX + (Math.random() - 0.5) * 1.4, 0.6, -pHalfL, (Math.random() - 0.5) * 9, 3 + Math.random() * 5, 2 + Math.random() * 5, k % 3 === 0 ? '#ff6a22' : '#ffe27a');
          }
          if (this.invulnTimer <= 0) {
            const severe = prevSpeed - t.speedMs > 18;
            this.cb.onCrash?.(severe ? 1.0 : 0.72);
            this.combo = 0;
            this.comboTimer = 0;
            this.invulnTimer = 1.25;
            if (this.mode === 'rush' && severe) {
              this.lives -= 1;
              if (this.lives <= 0) {
                this.state = 'gameover';
                this.cb.onFinish?.({ won: false, reason: 'crash' });
              }
            }
          }
        }
        t.nearMissed = true;
      } else if (!t.nearMissed && this.speedMs > 28 && this.playerS > t.s + tHalfL * 0.6) {
        if (dx < pHalfW + tHalfW + 1.15 && this.playerS - t.s < tHalfL + pHalfL + 5.2) {
          t.nearMissed = true;
          this.nearMisses += 1;
          this.combo = Math.min(12, this.combo + 1);
          this.comboTimer = 4.2;
          const pts = 200 * this.combo;
          this.score += pts;
          this.nitro = Math.min(this.nitroMax, this.nitro + 15);
          this.camShake = Math.max(this.camShake, 0.14);
          this.cb.onNearMiss?.({ pts, combo: this.combo });
        }
      }
    }
  }

  _updateTaillightTrails(speedKmh) {
    if (!this.playerCar || this.state !== 'racing' || this.camMode >= 2) {
      for (const tr of this.tailTrails) tr.visible = false;
      return;
    }
    const alpha = Math.max(0, Math.min(0.82, (speedKmh - 165) / 210 + (this.nitroLevel === 2 ? 0.45 : this.nitroLevel === 1 ? 0.22 : 0)));
    const len = 0.65 + (speedKmh / 420) * 1.45 + (this.nitroLevel === 2 ? 0.75 : 0);
    const col = this.nitroLevel === 2 ? '#e240ff' : this.nitroLevel === 1 ? '#00d8ff' : '#ff1f3a';
    const positions = this.playerCar.tailPos || [[-0.6, 0.7, 2.3], [0.6, 0.7, 2.3]];

    for (let i = 0; i < 2; i++) {
      const tr = this.tailTrails[i];
      tr.visible = alpha > 0.04;
      if (!tr.visible) continue;
      const [tx, ty, tz] = positions[i];
      tr.position.set(this.playerX + tx, this.playerY + ty, tz + 3.1 * len);
      tr.scale.set(this.nitroLevel === 2 ? 1.55 : 1.0, 1, len);
      tr.material.color.set(col);
      tr.material.opacity = alpha;
    }
  }

  _updateGarageCamera(dt) {
    if (this.garageAutoSpin) this.garageTargetYaw += dt * 0.34;
    this.garageYaw += (this.garageTargetYaw - this.garageYaw) * Math.min(1, dt * 6.5);
    const aspect = this.camera.aspect || 1.6;
    const dist = aspect < 0.7 ? this.garageDist * 1.62 : aspect < 1.0 ? this.garageDist * 1.32 : this.garageDist;
    const cx = Math.sin(this.garageYaw) * Math.cos(this.garagePitch) * dist;
    const cy = Math.sin(this.garagePitch) * dist + 0.82;
    const cz = Math.cos(this.garageYaw) * Math.cos(this.garagePitch) * dist;
    this.camera.position.set(cx, cy, cz);
    this.camera.lookAt(0, 0.62, 0.06);
    this.camera.fov = aspect < 0.7 ? 56 : aspect < 1.0 ? 50 : 42;
    this.camera.updateProjectionMatrix();

    if (this.playerCar) {
      this.playerCar.root.rotation.y = 0;
      this.playerCar.root.position.y = Math.sin(this.time * 1.6) * 0.008;
    }
  }

  _updateRaceCamera(dt, speedKmh) {
    const k = getCurvatureAt(this.playerS);
    const speedRatio = Math.min(1, speedKmh / 420);
    const nitroFov = this.nitroLevel === 2 ? 16 : this.nitroLevel === 1 ? 10 : 0;
    const targetFov = this.baseFov + speedRatio * 10 + nitroFov + (this.airborne ? 3.5 : 0);
    this.camFovCurrent += (targetFov - this.camFovCurrent) * (1 - Math.exp(-5.5 * dt));
    this.camera.fov = this.camFovCurrent;
    this.camera.updateProjectionMatrix();

    this.camShake = Math.max(0, this.camShake - dt * 2.2);
    const sx = (Math.random() - 0.5) * this.camShake * 0.36;
    const sy = (Math.random() - 0.5) * this.camShake * 0.24;

    const visualY = this.playerY + this.suspY * 0.65;

    if (this.camMode === 2) {
      this.camera.position.set(this.playerX + sx * 0.35, visualY + 1.18 + sy * 0.35, -0.35);
      this.camera.lookAt(this.playerX + k * 240, visualY + 0.96, -34);
      this.camera.rotation.z = -this.bodyRoll * 0.22;
      if (this.playerCar) this.playerCar.root.visible = true;
    } else if (this.camMode === 3) {
      this.camera.position.set(this.playerX + sx * 0.35, visualY + 0.68 + sy * 0.35, -1.95);
      this.camera.lookAt(this.playerX + k * 260, visualY + 0.72, -38);
      this.camera.rotation.z = -this.bodyRoll * 0.18;
      if (this.playerCar) this.playerCar.root.visible = false;
    } else {
      if (this.playerCar) this.playerCar.root.visible = true;
      const nDist = this.nitroLevel === 2 ? 0.95 : this.nitroLevel === 1 ? 0.55 : 0;
      const dist = (this.camMode === 0 ? 6.15 : 8.05) + nDist;
      const targetCamY = (this.camMode === 0 ? 2.38 : 3.40) + Math.max(0, this.playerY) * 0.52 + this.suspY * 0.45;
      // Camera follows smoothly behind the car's trajectory (never jerks opposite to steering!)
      const targetCamX = this.playerX * 0.91 + this.playerVx * 0.045;
      const targetLookX = this.playerX * 0.96 + k * 145;
      const targetLookY = Math.max(0, this.playerY) * 0.48 + 0.58 + this.suspY * 0.3;

      const camPosBlend = 1 - Math.exp(-7.8 * dt);
      const camYBlend = 1 - Math.exp(-7.2 * dt);
      const lookBlend = 1 - Math.exp(-9.2 * dt);
      this.camX += (targetCamX - this.camX) * camPosBlend;
      this.camY += (targetCamY - this.camY) * camYBlend;
      this.camLookX += (targetLookX - this.camLookX) * lookBlend;
      this.camLookY += (targetLookY - this.camLookY) * lookBlend;
      this.camRoll += (-this.bodyRoll * 0.28 - this.camRoll) * (1 - Math.exp(-8.5 * dt));

      this.camera.position.set(this.camX + sx, this.camY + sy, dist);
      this.camera.lookAt(this.camLookX, this.camLookY, -24);
      this.camera.rotation.z = this.camRoll;
    }
  }

  tick(rawDt) {
    // Smooth minor frame-time spikes so motion looks silky on Android/mobile screens
    const clampedDt = Math.max(0.001, Math.min(rawDt, 0.045));
    this.smoothDt = this.smoothDt ? (this.smoothDt * 0.65 + clampedDt * 0.35) : clampedDt;
    const dt = this.smoothDt;
    this.time += dt;

    if (this.quality === 'auto' && this.state === 'racing') {
      this.fpsSamples.push(rawDt > 0 ? 1 / rawDt : 60);
      if (this.fpsSamples.length >= 45) {
        const avg = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
        this.fpsSamples.length = 0;
        if (avg < 32 && this.adaptiveDpr > 1.15) {
          this.adaptiveDpr = Math.max(1.15, this.adaptiveDpr - 0.12);
          this.renderer.setPixelRatio(this.adaptiveDpr);
        } else if (avg > 54 && this.adaptiveDpr < Math.min(window.devicePixelRatio || 1, 1.6)) {
          this.adaptiveDpr = Math.min(window.devicePixelRatio || 1, 1.6, this.adaptiveDpr + 0.1);
          this.renderer.setPixelRatio(this.adaptiveDpr);
        }
      }
    }

    if (this.state === 'garage') {
      this._updateGarageCamera(dt);
      this.renderer.render(this.scene, this.camera);
      return null;
    }

    if (this.state === 'countdown') {
      this.countdownTimer -= dt;
      const step = Math.ceil(this.countdownTimer);
      if (step < this.lastBeepStep && step >= 1) {
        this.lastBeepStep = step;
        this.cb.onCountdown?.(step);
      }
      const throttle = Math.max(this.input.gas, this.input.autoGas ? 0.5 : 0);
      this.rpmNorm = 0.22 + throttle * 0.65 * Math.abs(Math.sin(this.time * 14));
      // Keep the 5 rival supercars visible on the starting grid during 3-2-1 countdown!
      for (const r of this.rivals) {
        if (!r.rig) continue;
        const dz = r.s - this.playerS;
        const off = this.world.sampleOffset(dz);
        const cosY = Math.cos(off.yaw);
        const sinY = Math.sin(off.yaw);
        r.rig.root.visible = true;
        r.rig.root.position.set(off.x + r.x * cosY, off.y, -dz + r.x * sinY);
        r.rig.root.rotation.set(off.pitch * 0.6, -off.yaw, 0);
      }
      if (this.countdownTimer <= 0) {
        this.state = 'racing';
        this.cb.onCountdown?.(0);
      }
      this._updateRaceCamera(dt, 0);
      this.renderer.render(this.scene, this.camera);
      return this.getHudSnapshot();
    }

    if (this.state === 'paused' || this.state === 'gameover' || this.state === 'victory') {
      this._updateParticles(dt * 0.3);
      if (this.state === 'victory' || this.state === 'gameover') {
        this.speedMs = Math.max(0, this.speedMs - 14 * dt);
        this.playerS += this.speedMs * dt;
        this.world.update(this.playerS, this.finishS);
        this._syncTrafficVisuals();
      }
      this.renderer.render(this.scene, this.camera);
      return this.getHudSnapshot();
    }

    // --- ACTIVE RACING ---
    if (!this.playerCar) {
      this.renderer.render(this.scene, this.camera);
      return this.getHudSnapshot();
    }
    if (this.mode === 'openworld') {
      return this._tickOpenWorld(dt);
    }
    this.raceTime += dt;
    const phys = this._getEffectivePhysics();

    const throttle = this.input.brake > 0.2 ? 0 : (this.input.autoGas ? 1 : this.input.gas);
    const braking = this.input.brake > 0.1 && !this.airborne;

    // 2-Stage Asphalt 9 Nitro & Purple Shockwave!
    if (braking || this.nitro <= 1.2) {
      this.shockwaveActive = false;
    }
    if (this.shockwaveActive) {
      this.nitroLevel = 2;
      this.nitro = Math.max(0, this.nitro - phys.nitroDrain * 1.42 * dt);
      if (this.nitro <= 0.5) this.shockwaveActive = false;
    } else if (this.input.nitro && this.nitro > 1.5 && this.speedMs > 12 && !braking) {
      this.nitroLevel = 1;
      this.nitro = Math.max(0, this.nitro - phys.nitroDrain * dt);
    } else {
      this.nitroLevel = 0;
      this.nitro = Math.min(this.nitroMax, this.nitro + phys.nitroRegen * dt);
    }

    // Longitudinal acceleration (tires only accelerate/brake on road; in air momentum coasts cleanly!)
    const powerMult = this.nitroLevel === 2 ? phys.shockwavePower : this.nitroLevel === 1 ? phys.nitroPower : 1.0;
    const topMs = phys.maxSpeedMs * powerMult;
    if (this.airborne) {
      if (this.nitroLevel > 0) this.speedMs += phys.accelRate * 0.35 * dt;
      else this.speedMs -= (1.4 + this.speedMs * 0.025) * dt;
    } else if (braking) {
      this.speedMs -= phys.brakeRate * this.input.brake * dt;
    } else if (throttle > 0.05 || this.shockwaveActive) {
      const ratio = Math.min(1, this.speedMs / topMs);
      const boostPull = this.nitroLevel === 2 ? 2.15 : this.nitroLevel === 1 ? 1.58 : 1.0;
      const pull = phys.accelRate * (1.0 - ratio * 0.70) * boostPull * Math.max(throttle, this.shockwaveActive ? 1 : 0);
      this.speedMs += pull * dt;
    } else {
      this.speedMs -= (4.5 + this.speedMs * 0.10) * dt;
    }
    this.speedMs = Math.max(0, Math.min(topMs, this.speedMs));
    const speedKmh = this.speedMs * 3.6;
    this.maxSpeedKmh = Math.max(this.maxSpeedKmh, speedKmh);

    // Nimble, Zero-Lag Asphalt-9 Steering (light & effortless to dodge & grab Nitro!) + Ballistic Mid-Air Lock!
    const steerIn = this.input.steer;
    if (this.airborne) {
      // ZERO steering control in mid-air: car follows pure ballistic momentum from ramp launch!
      this.steerSmooth *= Math.exp(-5.5 * dt);
      this.playerVx *= Math.exp(-0.35 * dt);
      this.playerX += this.playerVx * dt;
    } else {
      // Instant snappy turn-in + instant crisp straight lock on release (never heavy or sluggish!)
      const isReleasing = Math.abs(steerIn) < 0.05;
      const steerRate = isReleasing ? 18.0 : 22.0;
      this.steerSmooth += (steerIn - this.steerSmooth) * (1 - Math.exp(-steerRate * dt));
      const curvedSteer = Math.sign(this.steerSmooth) * Math.pow(Math.abs(this.steerSmooth), 0.90);
      const speedSteerScale = 0.62 + 0.38 * Math.min(1, this.speedMs / 20);
      const targetVx = curvedSteer * (phys.steerSpeed * 1.22) * speedSteerScale;
      const lateralBlend = 1 - Math.exp(-(isReleasing ? 18.0 : 16.5) * phys.grip * dt);
      this.playerVx += (targetVx - this.playerVx) * lateralBlend;
      this.playerX += this.playerVx * dt;
    }
    this.playerS += this.speedMs * dt;

    // Weighty Realistic Airtime Gravity & Smooth Suspension Spring Landing!
    if (this.airborne) {
      this.airTime += dt;
      this.playerVy -= 35.0 * dt;
      this.playerY += this.playerVy * dt;
      if (this.playerY <= 0) {
        const impactVy = Math.abs(this.playerVy);
        const impactStrength = Math.max(0.45, Math.min(1.25, impactVy / 13.0));
        this.playerY = 0;
        this.playerVy = 0;
        this.airborne = false;

        this.suspVy = -Math.min(5.2, impactVy * 0.38);
        this.suspPitchV = -Math.min(2.3, impactVy * 0.16);
        this.suspRollV = -this.airRoll * 4.5;
        this.camShake = Math.max(this.camShake, 0.34 * impactStrength);

        const pts = Math.round(300 + this.airTime * 480);
        if (this.airTime >= 0.32) {
          this.score += pts;
          this.nitro = Math.min(this.nitroMax, this.nitro + 16);
        }
        for (let k = 0; k < 12; k++) {
          this._spawnSpark(
            this.playerX + (Math.random() - 0.5) * 1.6, 0.12, (Math.random() - 0.5) * 2.2,
            (Math.random() - 0.5) * 6, 1.5 + Math.random() * 2.5, 2.5,
            impactStrength > 0.85 ? '#ffd26a' : '#9ce8ff'
          );
        }
        this.cb.onLanding?.({ pts, airTime: this.airTime, impactStrength });
      }
    } else {
      const suspAcc = -68 * this.suspY - 11.8 * this.suspVy;
      this.suspVy += suspAcc * dt;
      this.suspY = Math.max(-0.26, Math.min(0.12, this.suspY + this.suspVy * dt));

      const pitchAcc = -56 * this.suspPitch - 10.4 * this.suspPitchV;
      this.suspPitchV += pitchAcc * dt;
      this.suspPitch = Math.max(-0.20, Math.min(0.14, this.suspPitch + this.suspPitchV * dt));

      const rollAcc = -64 * this.suspRoll - 11.5 * this.suspRollV;
      this.suspRollV += rollAcc * dt;
      this.suspRoll = Math.max(-0.18, Math.min(0.18, this.suspRoll + this.suspRollV * dt));
    }

    // Score & combo
    this.score += (this.speedMs * (this.nitroLevel === 2 ? 0.85 : this.nitroLevel === 1 ? 0.55 : 0.30)) * dt * (1 + Math.min(this.combo, 8) * 0.15);
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 0;
    }

    if (this.invulnTimer > 0) {
      this.invulnTimer -= dt;
      this.playerCar.root.visible = Math.floor(this.invulnTimer * 18) % 2 === 0;
    } else {
      this.playerCar.root.visible = true;
    }

    // Expressive Realistic Chassis Dynamics: Cornering Roll, Accel Squat, Brake Dive & Dramatic 3D Airborne Tilt!
    this.steerVisual += (this.steerSmooth - this.steerVisual) * (1 - Math.exp(-13 * dt));
    const targetYaw = this.airborne
      ? this.airYaw
      : Math.max(-0.20, Math.min(0.20, Math.atan2(-this.playerVx, Math.max(16, this.speedMs)) * 1.25));
    this.carYaw += (targetYaw - this.carYaw) * (1 - Math.exp(-(this.airborne ? 2.5 : 13.0) * dt));

    // Noticeable suspension lean on turns (~7-9 deg) & dynamic banking tilt in mid-air (±10-19 deg)!
    const targetRoll = this.airborne
      ? this.airRoll
      : this.steerVisual * (0.105 + Math.min(0.055, speedKmh / 4200));

    // Realistic ballistic nose pitch: climbs +19.5 deg on ramp -> +23 deg launch -> dives -20.5 deg falling toward asphalt!
    const targetPitch = this.airborne
      ? Math.max(-0.36, Math.min(0.40, this.playerVy * 0.044))
      : this.onRamp
        ? 0.34
        : (braking ? -0.095 : this.nitroLevel === 2 ? 0.075 : this.nitroLevel === 1 ? 0.052 : throttle * 0.028);

    this.bodyRoll += (targetRoll - this.bodyRoll) * (1 - Math.exp(-(this.airborne ? 6.5 : 11.5) * dt));
    this.bodyPitch += (targetPitch - this.bodyPitch) * (1 - Math.exp(-(this.airborne ? 9.5 : 10.5) * dt));

    const renderY = Math.max(0, this.playerY) + (this.airborne ? 0 : this.suspY);
    this.playerCar.root.position.set(this.playerX, renderY, 0);
    this.playerCar.root.rotation.y = this.carYaw;
    this.playerCar.bodyTilt.rotation.set(
      this.bodyPitch + (this.airborne ? 0 : this.suspPitch),
      0,
      this.bodyRoll + (this.airborne ? 0 : this.suspRoll)
    );

    this.playerCar.shadow.position.y = 0.015 - renderY;
    const shScale = Math.max(0.42, 1.0 - Math.max(0, this.playerY) * 0.14);
    this.playerCar.shadow.scale.set(shScale, shScale, 1);
    this.playerCar.underglow.position.y = 0.025 - renderY;

    this.playerCar.spinWheels(this.speedMs * dt, -this.steerVisual * 0.30);
    this.playerCar.setNitro(this.nitroLevel, this.time);
    this.playerCar.setBraking(braking);

    // Tire smoke
    this.driftAmount = this.airborne ? 0 : Math.max(0, (Math.abs(this.steerVisual) - 0.55) * 1.45 * (speedKmh / 180) + (braking && speedKmh > 120 ? 0.6 : 0));
    if (this.driftAmount > 0.25 && Math.random() < this.driftAmount * 0.65) {
      for (const side of [-1, 1]) {
        this._spawnSmoke(this.playerX + side * 0.82, 0.18, 1.4, -this.playerVx * 0.25, 0.8 + Math.random() * 0.5, 2.0);
      }
    }

    // 6-speed gearbox & RPM
    const gArr = phys.gears;
    let gear = 1;
    for (let i = 1; i < gArr.length; i++) {
      if (speedKmh >= gArr[i] * 0.94 && i < 6) gear = i + 1;
    }
    this.gear = gear;
    const gLow = gArr[gear - 1] * 0.85;
    const gHigh = Math.max(gLow + 10, gArr[gear] * (this.nitroLevel > 0 ? 1.18 : 1.02));
    this.rpmNorm = Math.max(0.14, Math.min(1.0, (speedKmh - gLow) / (gHigh - gLow)));

    this._scheduleRampsAndBottles();
    this._updateTraffic(dt);
    this._updateRival(dt);
    this._checkCollisionsAndNearMisses(dt);
    this.world.update(this.playerS, this.finishS);
    this._syncTrafficVisuals();
    this._syncRampsAndBottles(dt);
    this._updateTaillightTrails(speedKmh);
    this._updateParticles(dt);
    this._updateRaceCamera(dt, speedKmh);

    if (this.mode === 'race' && this.finishS !== null && this.playerS >= this.finishS) {
      const won = this.racePos === 1;
      this.state = won ? 'victory' : 'gameover';
      this.cb.onFinish?.({ won, reason: 'finish', pos: this.racePos, time: this.raceTime });
    }

    this.renderer.render(this.scene, this.camera);
    return this.getHudSnapshot();
  }

  /**
   * True 360° CarX Street Open World Free-Roam & Handbrake Drift Physics Engine!
   */
  _tickOpenWorld(dt) {
    this.raceTime += dt;
    const phys = this._getEffectivePhysics();

    // Forward (-Z at heading 0) & Right (+X at heading 0) basis vectors in XZ plane
    const fx = -Math.sin(this.owHeading);
    const fz = -Math.cos(this.owHeading);
    const rx =  Math.cos(this.owHeading);
    const rz = -Math.sin(this.owHeading);

    // Decompose world velocity into car-local Forward & Lateral components
    let fwdSpeed = this.owVx * fx + this.owVz * fz;
    let latSpeed = this.owVx * rx + this.owVz * rz;
    const totalSpeed = Math.hypot(this.owVx, this.owVz);

    const brakeIn = this.input.brake;
    const handbrake = Boolean(this.input.handbrake) && !this.airborne;
    // If holding Brake while nearly stopped -> smoothly engage Reverse!
    const reversing = brakeIn > 0.25 && fwdSpeed <= 1.2 && !this.airborne;
    const braking = brakeIn > 0.15 && fwdSpeed > 1.2 && !this.airborne;
    const throttle = (braking || reversing) ? 0 : (this.input.autoGas ? 1 : this.input.gas);
    this.owReverse = reversing;

    // 2-Stage Nitro & Purple SHOCKWAVE!
    if (braking || reversing || this.nitro <= 1.2) this.shockwaveActive = false;
    if (this.shockwaveActive) {
      this.nitroLevel = 2;
      this.nitro = Math.max(0, this.nitro - phys.nitroDrain * 1.40 * dt);
      if (this.nitro <= 0.5) this.shockwaveActive = false;
    } else if (this.input.nitro && this.nitro > 1.5 && totalSpeed > 5 && !braking && !reversing) {
      this.nitroLevel = 1;
      this.nitro = Math.max(0, this.nitro - phys.nitroDrain * dt);
    } else {
      this.nitroLevel = 0;
      this.nitro = Math.min(this.nitroMax, this.nitro + phys.nitroRegen * dt);
    }

    // Longitudinal acceleration, braking, reverse & aero drag
    const powerMult = this.nitroLevel === 2 ? phys.shockwavePower : this.nitroLevel === 1 ? phys.nitroPower : 1.0;
    const topMs = phys.maxSpeedMs * powerMult;
    if (this.airborne) {
      if (this.nitroLevel > 0) fwdSpeed += phys.accelRate * 0.35 * dt;
      else fwdSpeed -= Math.sign(fwdSpeed) * (1.2 + Math.abs(fwdSpeed) * 0.02) * dt;
    } else if (reversing) {
      fwdSpeed = Math.max(-15.5, fwdSpeed - 22.0 * dt);
    } else if (braking) {
      fwdSpeed = Math.max(0, fwdSpeed - phys.brakeRate * 1.15 * brakeIn * dt);
    } else if (throttle > 0.05 || this.shockwaveActive) {
      const ratio = Math.min(1, Math.max(0, fwdSpeed) / topMs);
      const boostPull = this.nitroLevel === 2 ? 2.15 : this.nitroLevel === 1 ? 1.58 : 1.0;
      // Gentle speed-cap drag while drifting so you hold sweeping controllable curves
      const driftDrag = handbrake ? 0.84 : 1.0;
      const pull = phys.accelRate * (1.0 - ratio * 0.68) * boostPull * driftDrag * Math.max(throttle, this.shockwaveActive ? 1 : 0);
      fwdSpeed += pull * dt;
    } else {
      // Natural coasting engine brake
      const coast = 5.2 + Math.abs(fwdSpeed) * 0.14;
      if (Math.abs(fwdSpeed) <= coast * dt) fwdSpeed = 0;
      else fwdSpeed -= Math.sign(fwdSpeed) * coast * dt;
    }
    fwdSpeed = Math.max(-16, Math.min(topMs, fwdSpeed));

    // Steering + CarX Street Handbrake Drift with Smart Mobile Counter-Steer Assist!
    const steerIn = this.input.steer;
    const isReleasing = Math.abs(steerIn) < 0.05;
    this.steerSmooth += (steerIn - this.steerSmooth) * (1 - Math.exp(-(isReleasing ? 16.0 : 18.0) * dt));

    if (!this.airborne) {
      const moveFactor = Math.min(1, Math.abs(fwdSpeed) / 7.5);
      const revSign = fwdSpeed < -0.4 ? -1 : 1;
      // Speed-sensitive crisp cornering: tight turns at city speeds, stable at 300+ km/h!
      const speedTurnAtten = 1.0 / (1.0 + Math.max(0, Math.abs(fwdSpeed) - 24) * 0.017);
      const baseTurnRate = (handbrake ? 2.75 : 2.15) * speedTurnAtten * moveFactor;
      const targetYawRate = -this.steerSmooth * baseTurnRate * revSign;

      // Smart Counter-Steer Assist: prevents frustrating 360 spinouts while holding deep CarX Street drifts!
      const slipAngle = totalSpeed > 4 ? Math.atan2(latSpeed, Math.max(2, Math.abs(fwdSpeed))) : 0;
      const counterAssist = handbrake ? (-slipAngle * 1.15) : (-slipAngle * 1.9);
      const clampedYawTarget = Math.max(-2.85, Math.min(2.85, targetYawRate + counterAssist * 0.45));
      this.owYawRate += (clampedYawTarget - this.owYawRate) * (1 - Math.exp(-11.5 * dt));
      this.owHeading += this.owYawRate * dt;

      // Lateral Tire Grip: high grip normally, smooth sliding tail-out when holding DRIFT!
      const latGrip = handbrake ? 1.45 : (Math.abs(slipAngle) > 0.32 ? 5.8 : 10.8);
      // Kick tail smoothly OUTWARD away from corner apex when initiating a CarX Street handbrake slide!
      if (handbrake && Math.abs(this.steerSmooth) > 0.15 && fwdSpeed > 8) {
        latSpeed -= this.steerSmooth * Math.min(20, fwdSpeed * 0.62) * dt * 2.8;
      }
      latSpeed *= Math.exp(-latGrip * dt);
      latSpeed = Math.max(-28, Math.min(28, latSpeed));
    }

    // Reconstruct world velocity along updated heading
    const nfx = -Math.sin(this.owHeading);
    const nfz = -Math.cos(this.owHeading);
    const nrx =  Math.cos(this.owHeading);
    const nrz = -Math.sin(this.owHeading);
    this.owVx = nfx * fwdSpeed + nrx * latSpeed;
    this.owVz = nfz * fwdSpeed + nrz * latSpeed;

    this.owX += this.owVx * dt;
    this.owZ += this.owVz * dt;
    const stepDist = Math.hypot(this.owVx * dt, this.owVz * dt);
    this.owDist += stepDist;
    this.playerS = this.owDist;

    // Solid AABB Building & Outer City Wall Collision Resolution (zero clipping!)
    this.scrapeCooldown = Math.max(0, this.scrapeCooldown - dt);
    const col = this.openWorld.resolveCollisions(this.owX, this.owZ, 1.58);
    if (col.hit) {
      this.owX = col.x;
      this.owZ = col.z;
      const vn = this.owVx * col.hitNx + this.owVz * col.hitNz;
      if (vn < 0) {
        // Reflect/damp impact along wall normal while letting car slide cleanly along the wall!
        this.owVx -= col.hitNx * vn * 1.28;
        this.owVz -= col.hitNz * vn * 1.28;
        this.owVx *= 0.86;
        this.owVz *= 0.86;
        const impactSpd = Math.abs(vn);
        if (impactSpd > 3.5) {
          this.camShake = Math.max(this.camShake, Math.min(0.42, impactSpd * 0.025));
          for (let k = 0; k < 8; k++) {
            this._spawnSpark(
              this.owX - col.hitNx * 0.9, this.playerY + 0.48, this.owZ - col.hitNz * 0.9,
              col.hitNx * (3 + Math.random() * 6) + (Math.random() - 0.5) * 4,
              2 + Math.random() * 4,
              col.hitNz * (3 + Math.random() * 6) + (Math.random() - 0.5) * 4,
              '#ffd866'
            );
          }
          if (this.scrapeCooldown <= 0) {
            this.cb.onCrash?.(Math.min(0.85, impactSpd / 28));
            this.scrapeCooldown = 0.28;
          }
        }
      }
    }

    // Free-roam City Traffic Collision / Shockwave Knockdown!
    for (const t of this.openWorld.traffic) {
      if (this.playerY > 1.5) continue;
      const dx = this.owX - t.x;
      const dz = this.owZ - t.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 2.85 && dist > 0.01) {
        const ux = dx / dist;
        const uz = dz / dist;
        if (this.shockwaveActive) {
          // Blast city traffic away and score Knockdown!
          t.x -= ux * 16;
          t.z -= uz * 16;
          this.knockdowns += 1;
          this.score += 500;
          this.nitro = Math.min(this.nitroMax, this.nitro + 14);
          this.camShake = Math.max(this.camShake, 0.38);
          for (let k = 0; k < 16; k++) {
            this._spawnSpark(
              this.owX - ux * 1.2, 0.65, this.owZ - uz * 1.2,
              (Math.random() - 0.5) * 14, 3 + Math.random() * 6, (Math.random() - 0.5) * 14,
              '#e640ff'
            );
          }
          this.cb.onKnockdown?.({ count: this.knockdowns });
        } else {
          const push = 2.85 - dist;
          this.owX += ux * push;
          this.owZ += uz * push;
          this.owVx = this.owVx * 0.62 + ux * 6.0;
          this.owVz = this.owVz * 0.62 + uz * 6.0;
          this.camShake = Math.max(this.camShake, 0.28);
          if (this.scrapeCooldown <= 0) {
            this.cb.onCrash?.(0.55);
            this.scrapeCooldown = 0.35;
          }
        }
      }
    }

    // 3D Terrain Elevation (Mount Akina Touge!) + Stunt Ramps + Ballistic Airtime & Suspension Landing!
    const groundY = this.openWorld.getGroundHeight(this.owX, this.owZ);
    const gNorm = groundY > 0.02 ? this.openWorld.getGroundNormal(this.owX, this.owZ) : { x: 0, y: 1, z: 0 };
    const slopePitch = -(gNorm.x * nfx + gNorm.z * nfz);
    const slopeRoll = (gNorm.x * nrx + gNorm.z * nrz);

    const rampHit = !this.airborne ? this.openWorld.sampleRamp(this.owX, this.owZ) : null;
    if (rampHit && fwdSpeed > 6 && this.playerY <= rampHit.y + 0.75) {
      this.onRamp = true;
      this.playerY = Math.max(groundY, rampHit.y);
      this.suspY *= 0.65;
      if (rampHit.rel >= rampHit.ramp.length - 2.2) {
        this.onRamp = false;
        this.airborne = true;
        this.airTime = 0;
        let launchRoll = this.steerVisual * 0.28 + rampHit.lx * 0.11;
        if (Math.abs(launchRoll) < 0.14) launchRoll = (rampHit.lx >= 0 ? 1 : -1) * 0.17;
        this.airRoll = Math.max(-0.34, Math.min(0.34, launchRoll));
        this.playerVy = Math.min(11.2, Math.max(5.0, 4.0 + fwdSpeed * 0.078));
        this.nitro = Math.min(this.nitroMax, this.nitro + 18);
        this.cb.onJump?.();
      }
    } else {
      if (this.onRamp && !this.airborne && this.playerY > groundY + 0.08) {
        this.airborne = true;
        this.airTime = 0;
        this.airRoll = Math.max(-0.30, Math.min(0.30, this.steerVisual * 0.28 || 0.15));
        this.playerVy = Math.min(3.5, Math.max(0, fwdSpeed * 0.03));
      }
      this.onRamp = false;
    }

    if (this.airborne) {
      this.airTime += dt;
      this.playerVy -= 35.0 * dt;
      this.playerY += this.playerVy * dt;
      if (this.playerY <= groundY) {
        const impactVy = Math.abs(this.playerVy);
        const impactStrength = Math.max(0.45, Math.min(1.25, impactVy / 13.0));
        this.playerY = groundY;
        this.playerVy = 0;
        this.airborne = false;
        this.suspVy = -Math.min(5.2, impactVy * 0.38);
        this.suspPitchV = -Math.min(2.3, impactVy * 0.16);
        this.suspRollV = -this.airRoll * 4.5;
        this.camShake = Math.max(this.camShake, 0.34 * impactStrength);
        const pts = Math.round(350 + this.airTime * 520);
        if (this.airTime >= 0.30) {
          this.score += pts;
          this.nitro = Math.min(this.nitroMax, this.nitro + 16);
        }
        for (let k = 0; k < 12; k++) {
          this._spawnSpark(
            this.owX + (Math.random() - 0.5) * 1.6, groundY + 0.14, this.owZ + (Math.random() - 0.5) * 1.6,
            (Math.random() - 0.5) * 8, 1.5 + Math.random() * 3.0, (Math.random() - 0.5) * 8,
            '#ffd26a'
          );
        }
        this.cb.onLanding?.({ pts, airTime: this.airTime, impactStrength });
      }
    } else {
      if (!this.onRamp) this.playerY = groundY;
      const suspAcc = -68 * this.suspY - 11.8 * this.suspVy;
      this.suspVy += suspAcc * dt;
      this.suspY = Math.max(-0.26, Math.min(0.12, this.suspY + this.suspVy * dt));
      const pitchAcc = -56 * this.suspPitch - 10.4 * this.suspPitchV;
      this.suspPitchV += pitchAcc * dt;
      this.suspPitch = Math.max(-0.20, Math.min(0.14, this.suspPitch + this.suspPitchV * dt));
      const rollAcc = -64 * this.suspRoll - 11.5 * this.suspRollV;
      this.suspRollV += rollAcc * dt;
      this.suspRoll = Math.max(-0.18, Math.min(0.18, this.suspRoll + this.suspRollV * dt));
    }

    // Drift Scoring, Tire Smoke, Persistent Dual Rubber Skidmarks & Nitro Recharge!
    const curSpd = Math.hypot(this.owVx, this.owVz);
    this.speedMs = curSpd;
    const speedKmh = curSpd * 3.6;
    this.maxSpeedKmh = Math.max(this.maxSpeedKmh, speedKmh);

    const slipDeg = curSpd > 6 ? Math.abs(Math.atan2(latSpeed, Math.max(2, Math.abs(fwdSpeed)))) * (180 / Math.PI) : 0;
    this.owDriftAngle = slipDeg;
    const isDrifting = !this.airborne && curSpd > 8.5 && (slipDeg > 11 || (handbrake && Math.abs(latSpeed) > 3.0));
    this.driftAmount = isDrifting ? Math.min(1.0, Math.max(0.35, slipDeg / 36)) : 0;

    if (isDrifting) {
      const rate = (180 + speedKmh * 3.2) * (1 + Math.min(2.5, slipDeg / 28));
      this.owDriftPoints += rate * dt;
      this.owDriftTimer = 1.25;
      this.nitro = Math.min(this.nitroMax, this.nitro + 14.5 * dt);
      const rearX = this.owX - nfx * 1.45;
      const rearZ = this.owZ - nfz * 1.45;
      const velYaw = Math.atan2(-this.owVx, -this.owVz);
      // Paint real dark rubber tire skidmarks behind BOTH rear wheels on the asphalt!
      this._skidAcc = (this._skidAcc || 0) + dt;
      if (this._skidAcc >= 0.022) {
        this._skidAcc = 0;
        for (const side of [-0.78, 0.78]) {
          this.openWorld.addSkidMark(rearX + nrx * side, groundY, rearZ + nrz * side, velYaw);
        }
      }
      if (Math.random() < 0.85) {
        for (const side of [-0.82, 0.82]) {
          this._spawnSmoke(
            rearX + nrx * side, groundY + 0.18, rearZ + nrz * side,
            (Math.random() - 0.5) * 2.0, 0.9 + Math.random() * 0.7, (Math.random() - 0.5) * 2.0
          );
        }
      }
    } else if (this.owDriftPoints > 0) {
      this.owDriftTimer -= dt;
      if (this.owDriftTimer <= 0) {
        const banked = Math.round(this.owDriftPoints);
        if (banked >= 150) {
          this.score += banked;
          this.cb.onDriftBank?.({ points: banked });
        }
        this.owDriftPoints = 0;
      }
    }

    // Expressive Chassis Body Tilt (including 3D Mountain Touge Hill Slope Pitch & Camber!)
    this.steerVisual += (this.steerSmooth - this.steerVisual) * (1 - Math.exp(-13 * dt));
    const targetRoll = this.airborne
      ? this.airRoll
      : Math.max(-0.24, Math.min(0.24, this.steerVisual * 0.11 + (latSpeed * 0.008) + slopeRoll * 0.85));
    const targetPitch = this.airborne
      ? Math.max(-0.36, Math.min(0.40, this.playerVy * 0.044))
      : this.onRamp
        ? 0.34
        : Math.max(-0.32, Math.min(0.32, slopePitch * 0.92 + (braking ? -0.095 : this.nitroLevel === 2 ? 0.075 : this.nitroLevel === 1 ? 0.052 : throttle * 0.028)));
    this.bodyRoll += (targetRoll - this.bodyRoll) * (1 - Math.exp(-(this.airborne ? 6.5 : 11.5) * dt));
    this.bodyPitch += (targetPitch - this.bodyPitch) * (1 - Math.exp(-(this.airborne ? 9.5 : 10.5) * dt));

    const renderY = Math.max(groundY, this.playerY) + (this.airborne ? 0 : this.suspY);
    const heightAboveGround = Math.max(0, renderY - groundY);
    this.playerCar.root.position.set(this.owX, renderY, this.owZ);
    this.playerCar.root.rotation.set(0, this.owHeading, 0);
    this.playerCar.bodyTilt.rotation.set(
      this.bodyPitch + (this.airborne ? 0 : this.suspPitch),
      0,
      this.bodyRoll + (this.airborne ? 0 : this.suspRoll)
    );
    this.playerCar.shadow.position.y = 0.015 - heightAboveGround;
    const shScale = Math.max(0.42, 1.0 - heightAboveGround * 0.14);
    this.playerCar.shadow.scale.set(shScale, shScale, 1);
    this.playerCar.underglow.position.y = 0.025 - heightAboveGround;
    this.playerCar.spinWheels(fwdSpeed * dt, -this.steerVisual * 0.36);
    this.playerCar.setNitro(this.nitroLevel, this.time);
    this.playerCar.setBraking(braking || handbrake);

    // 6-speed Gearbox + Reverse Gear & Realistic RPM!
    const gArr = phys.gears;
    if (reversing) {
      this.gear = 'R';
      this.rpmNorm = Math.min(0.85, 0.22 + (speedKmh / 55) * 0.62);
    } else {
      let gear = 1;
      for (let i = 1; i < gArr.length; i++) {
        if (speedKmh >= gArr[i] * 0.92 && i < 6) gear = i + 1;
      }
      this.gear = gear;
      const gLow = gArr[gear - 1] * 0.85;
      const gHigh = Math.max(gLow + 10, gArr[gear] * (this.nitroLevel > 0 ? 1.18 : 1.02));
      const baseRpm = Math.max(0.14, Math.min(1.0, (speedKmh - gLow) / (gHigh - gLow)));
      // Rev higher when spinning rear tires during a handbrake drift!
      this.rpmNorm = Math.min(0.98, baseRpm + (isDrifting && throttle > 0.2 ? 0.22 : 0));
    }

    // Update Open World City events (Traffic, Magnetic Nitro Bottles, Speed Traps, Checkpoint Street Races!)
    this.openWorld.update(dt, this.time, this.owX, this.owZ, speedKmh, {
      onBottle: (b) => {
        const add = b.gold ? 50 : 25;
        this.nitro = Math.min(this.nitroMax, this.nitro + add);
        this.score += b.gold ? 400 : 150;
        this.cb.onPickup?.({ gold: b.gold, add });
      },
      onSpeedTrap: (st, kmh) => {
        const pts = kmh * 4;
        this.score += pts;
        this.cb.onSpeedTrap?.({ name: st.name, kmh, pts });
      },
      onRaceStart: (race) => this.cb.onStreetRaceStart?.(race),
      onCheckpoint: (idx, total) => this.cb.onStreetCheckpoint?.(idx, total),
      onRaceComplete: (race, timeSec) => {
        this.score += race.reward;
        this.cb.onStreetRaceComplete?.({ race, timeSec });
      },
    });

    // District entry announcement
    const distName = this.openWorld.getDistrictName(this.owX, this.owZ);
    if (distName !== this.owLastDistrict) {
      this.owLastDistrict = distName;
      this.cb.onDistrict?.(distName);
    }

    this._updateParticles(dt);

    // Dynamic CarX Street 360° Drift-Orbit Chase Camera!
    this.world.skyDome.position.set(this.owX, 0, this.owZ);
    const speedRatio = Math.min(1, speedKmh / 380);
    const nitroFov = this.nitroLevel === 2 ? 15 : this.nitroLevel === 1 ? 9 : 0;
    const targetFov = this.baseFov + speedRatio * 10 + nitroFov + (this.airborne ? 3.5 : 0);
    this.camFovCurrent += (targetFov - this.camFovCurrent) * (1 - Math.exp(-5.5 * dt));
    this.camera.fov = this.camFovCurrent;
    this.camera.updateProjectionMatrix();

    this.camShake = Math.max(0, this.camShake - dt * 2.2);
    const sx = (Math.random() - 0.5) * this.camShake * 0.36;
    const sy = (Math.random() - 0.5) * this.camShake * 0.24;

    // Blend camera heading toward velocity vector during drifts so you see the car sliding sideways!
    let targetCamH = this.owHeading;
    if (curSpd > 8 && fwdSpeed > 2) {
      const velHeading = Math.atan2(-this.owVx, -this.owVz);
      let dH = velHeading - this.owHeading;
      while (dH > Math.PI) dH -= Math.PI * 2;
      while (dH < -Math.PI) dH += Math.PI * 2;
      targetCamH = this.owHeading + dH * (isDrifting ? 0.52 : 0.25);
    }
    let chDiff = targetCamH - this.owCamHeading;
    while (chDiff > Math.PI) chDiff -= Math.PI * 2;
    while (chDiff < -Math.PI) chDiff += Math.PI * 2;
    this.owCamHeading += chDiff * (1 - Math.exp(-6.2 * dt));

    const cfx = -Math.sin(this.owCamHeading);
    const cfz = -Math.cos(this.owCamHeading);
    const visualY = this.playerY + this.suspY * 0.65;

    if (this.camMode === 2) {
      this.camera.position.set(this.owX + nfx * 0.35 + sx * 0.3, visualY + 1.22 + sy * 0.3, this.owZ + nfz * 0.35);
      this.camera.lookAt(this.owX + nfx * 35, visualY + 0.95, this.owZ + nfz * 35);
      if (this.playerCar) this.playerCar.root.visible = true;
    } else if (this.camMode === 3) {
      this.camera.position.set(this.owX + nfx * 1.9 + sx * 0.3, visualY + 0.70 + sy * 0.3, this.owZ + nfz * 1.9);
      this.camera.lookAt(this.owX + nfx * 40, visualY + 0.70, this.owZ + nfz * 40);
      if (this.playerCar) this.playerCar.root.visible = false;
    } else {
      if (this.playerCar) this.playerCar.root.visible = true;
      const nDist = this.nitroLevel === 2 ? 0.95 : this.nitroLevel === 1 ? 0.55 : 0;
      const dist = (this.camMode === 0 ? 6.4 : 8.4) + nDist + (isDrifting ? 0.65 : 0);
      const tCamX = this.owX - cfx * dist;
      const tCamZ = this.owZ - cfz * dist;
      const tCamY = groundY + (this.camMode === 0 ? 2.48 : 3.55) + heightAboveGround * 0.52 + this.suspY * 0.45;
      const blend = 1 - Math.exp(-8.5 * dt);
      this.owCamPosX += (tCamX - this.owCamPosX) * blend;
      this.owCamPosY += (tCamY - this.owCamPosY) * blend;
      this.owCamPosZ += (tCamZ - this.owCamPosZ) * blend;
      this.camera.position.set(this.owCamPosX + sx, this.owCamPosY + sy, this.owCamPosZ);
      this.camera.lookAt(this.owX + cfx * 16, groundY + heightAboveGround * 0.5 + 0.78, this.owZ + cfz * 16);
    }

    this.renderer.render(this.scene, this.camera);
    return this.getHudSnapshot();
  }

  getHudSnapshot() {
    const speedKmh = this.speedMs * 3.6;
    const leaderS = this.rivals.length ? Math.max(...this.rivals.map((r) => r.s)) : 0;
    const isOW = this.mode === 'openworld';
    return {
      state: this.state,
      mode: this.mode,
      speedKmh,
      gear: this.gear,
      rpmNorm: this.rpmNorm,
      nitro: this.nitro,
      nitroMax: this.nitroMax || 100,
      nitroLevel: this.nitroLevel,
      shockwaveReady: !this.shockwaveActive && this.nitro >= (this.nitroMax || 100) * 0.65,
      score: Math.floor(this.score),
      distanceKm: (isOW ? this.owDist : this.playerS) / 1000,
      combo: this.combo,
      nearMisses: this.nearMisses,
      knockdowns: this.knockdowns,
      lives: this.lives,
      maxSpeedKmh: Math.floor(this.maxSpeedKmh),
      driftAmount: this.driftAmount,
      throttle: this.input.autoGas ? 1 : this.input.gas,
      inTunnel: isOW ? false : isInsideTunnel(this.playerS),
      airborne: this.airborne,
      countdownTimer: this.countdownTimer,
      racePos: this.racePos || 1,
      totalRacers: (this.rivals?.length || 0) + 1,
      duelGapM: this.mode === 'race' ? this.playerS - leaderS : 0,
      duelProgress: this.mode === 'race' ? Math.min(1, this.playerS / DUEL_DISTANCE) : 0,
      rivalProgress: this.mode === 'race' ? Math.min(1, leaderS / DUEL_DISTANCE) : 0,
      raceTime: this.raceTime,
      ow: isOW ? {
        x: this.owX,
        z: this.owZ,
        heading: this.owHeading,
        district: this.owLastDistrict,
        driftPoints: Math.round(this.owDriftPoints),
        driftAngle: Math.round(this.owDriftAngle),
        activeRace: this.openWorld.activeRace ? {
          name: this.openWorld.activeRace.race.name,
          cpIdx: this.openWorld.activeRace.cpIdx,
          total: this.openWorld.activeRace.race.checkpoints.length,
          timer: this.openWorld.activeRace.timer,
          target: this.openWorld.activeRace.race.checkpoints[this.openWorld.activeRace.cpIdx],
        } : null,
        races: this.openWorld.races,
        speedTraps: this.openWorld.speedTraps,
        traffic: this.openWorld.traffic,
      } : null,
    };
  }
}
