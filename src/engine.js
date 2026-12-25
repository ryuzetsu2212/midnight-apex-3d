// Core 3D game engine: renderer, lights, physics, camera rig, traffic AI, rival AI, sparks & smoke

import * as THREE from 'three';
import {
  CARS,
  ROAD,
  THEMES,
  TRAFFIC_COLORS,
  TRAFFIC_TYPES,
} from './config.js';
import { createPlayerCar, createTrafficVehicle, getSharedGlowTextures } from './cars.js';
import { HighwayWorld, getCurvatureAt } from './track.js';
import { createEnvironmentMap } from './textures.js';

const DUEL_DISTANCE = 3500; // meters (3.5 km sprint!)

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

    // Renderer tuned specifically for Mali-G52 / Redmi 13C 60 FPS!
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = false; // Contact shadows + PMREM = zero acne & blazing speed
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.25, 650);

    // Three-point + hemisphere automotive lighting rig
    this.hemi = new THREE.HemisphereLight('#4f72d9', '#1a1228', 0.9);
    this.scene.add(this.hemi);

    this.ambient = new THREE.AmbientLight('#6d83c7', 0.95);
    this.scene.add(this.ambient);

    this.sun = new THREE.DirectionalLight('#9dbdff', 1.45);
    this.sun.position.set(30, 55, -80);
    this.scene.add(this.sun);

    this.rim = new THREE.DirectionalLight('#ff3ca6', 1.1);
    this.rim.position.set(-35, 18, 40);
    this.scene.add(this.rim);

    this.envMapCache = {};
    this.world = new HighwayWorld(this.scene);

    // Dynamic player, rival & traffic
    this.playerCar = null;
    this.customPlayerCar = null;
    this.rivalCar = null;
    this.trafficPool = [];
    this.activeTraffic = [];
    this.trafficGroup = new THREE.Group();
    this.scene.add(this.trafficGroup);

    // Lightweight particle pool (tire smoke + collision/scrape sparks!)
    this._initParticles();

    // State
    this.state = 'garage'; // 'garage' | 'countdown' | 'racing' | 'paused' | 'gameover' | 'victory'
    this.mode = 'rush';    // 'rush' | 'duel' | 'cruise'
    this.themeId = 'night';
    this.quality = 'auto';
    this.adaptiveDpr = 1.25;
    this.fpsSamples = [];
    this.camMode = 0; // 0: Chase Near, 1: Chase Far, 2: Hood, 3: Bumper

    // Garage orbit camera
    this.garageYaw = 0.68;
    this.garagePitch = 0.22;
    this.garageDist = 6.2;
    this.garageTargetYaw = 0.68;
    this.garageAutoSpin = true;

    // Input state
    this.input = { gas: 0, brake: 0, steer: 0, nitro: false, autoGas: false };

    // Race physics state
    this.time = 0;
    this.resetRunState();
    this.applyTheme('night');
    this.setQuality('auto');
    this.resize();
  }

  _initParticles() {
    const tex = getSharedGlowTextures().white;
    this.maxSparks = 38;
    this.sparks = [];
    this.sparkGroup = new THREE.Group();
    this.scene.add(this.sparkGroup);

    for (let i = 0; i < this.maxSparks; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: tex,
          color: '#ffcf5c',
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

    this.maxSmoke = 24;
    this.smoke = [];
    for (let i = 0; i < this.maxSmoke; i++) {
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

  _spawnSpark(x, y, z, vx, vy, vz, color = '#ffcf5c') {
    const p = this.sparks.find((s) => s.life <= 0);
    if (!p) return;
    p.life = 0.25 + Math.random() * 0.22;
    p.maxLife = p.life;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.sprite.position.set(x, y, z);
    p.sprite.material.color.set(color);
    p.sprite.scale.set(0.32, 0.32, 1);
    p.sprite.visible = true;
  }

  _spawnSmoke(x, y, z, vx, vy, vz) {
    const p = this.smoke.find((s) => s.life <= 0);
    if (!p) return;
    p.life = 0.38 + Math.random() * 0.26;
    p.maxLife = p.life;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.sprite.position.set(x, y, z);
    p.sprite.scale.set(0.55, 0.55, 1);
    p.sprite.visible = true;
  }

  _updateParticles(dt) {
    for (const s of this.sparks) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.life <= 0) {
        s.sprite.visible = false;
        continue;
      }
      s.vy -= 14 * dt;
      s.sprite.position.x += s.vx * dt;
      s.sprite.position.y += s.vy * dt;
      s.sprite.position.z += (s.vz + this.speedMs * 0.35) * dt;
      const t = s.life / s.maxLife;
      s.sprite.material.opacity = t;
      s.sprite.scale.setScalar(0.18 + t * 0.28);
    }
    for (const s of this.smoke) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.life <= 0) {
        s.sprite.visible = false;
        continue;
      }
      s.sprite.position.x += s.vx * dt;
      s.sprite.position.y += s.vy * dt;
      s.sprite.position.z += (s.vz + this.speedMs * 0.65) * dt;
      const t = s.life / s.maxLife;
      s.sprite.material.opacity = t * 0.38;
      s.sprite.scale.setScalar(0.55 + (1 - t) * 1.45);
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
    if (q === 'low') {
      this.renderer.setPixelRatio(1.0);
    } else if (q === 'med') {
      this.renderer.setPixelRatio(Math.min(native, 1.25));
    } else if (q === 'high') {
      this.renderer.setPixelRatio(Math.min(native, 1.75));
    } else {
      // Auto starts crisp at 1.25x and dynamically adjusts on low-FPS mobile GPUs
      this.adaptiveDpr = Math.min(native, 1.35);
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
    // Widen vertical FOV nicely on narrow portrait phones (Redmi 13C portrait!) so lanes stay visible!
    this.baseFov = aspect < 1.0 ? Math.min(82, 62 / Math.pow(aspect, 0.36)) : 60;
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
  }

  setPlayerCar(carId, customOpts = {}) {
    if (this.playerCar && !this.playerCar.isCustomGLB) {
      this.scene.remove(this.playerCar.root);
    } else if (this.playerCar && this.playerCar.isCustomGLB) {
      this.scene.remove(this.playerCar.root);
    }
    this.customPlayerCar = null;
    this.playerCar = createPlayerCar(carId, customOpts);
    this.playerCar.root.position.set(0, 0, 0);
    this.scene.add(this.playerCar.root);
    this.upgrades = customOpts.upgrades || { engine: 0, turbo: 0, handling: 0, brakes: 0 };
  }

  setCustomGLBCar(rig) {
    if (this.playerCar) this.scene.remove(this.playerCar.root);
    this.customPlayerCar = rig;
    this.playerCar = rig;
    this.playerCar.root.position.set(0, 0, 0);
    this.scene.add(this.playerCar.root);
  }

  _buildRivalCar(playerCarId) {
    if (this.rivalCar) {
      this.scene.remove(this.rivalCar.root);
      this.rivalCar = null;
    }
    if (this.mode !== 'duel') return;
    // Pick a distinct iconic rival car!
    const pool = CARS.filter((c) => c.id !== playerCarId);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    const colors = { veloce_v12: '#63d816', scuderia_f8: '#f5c200', skyline_r34: '#eceef3', supra_mk4: '#ff5d00' };
    this.rivalCar = createPlayerCar(chosen.id, {
      paintHex: colors[chosen.id] || '#ff2b8a',
      rimStyle: 'black',
      glowHex: '#ff2b8a',
    });
    this.rivalS = 26;
    this.rivalLaneX = ROAD.LANE_CENTERS[2];
    this.rivalTargetX = ROAD.LANE_CENTERS[2];
    this.rivalSpeedMs = 68;
    this.scene.add(this.rivalCar.root);
  }

  resetRunState() {
    this.playerS = 0;
    this.playerX = ROAD.LANE_CENTERS[1]; // start cleanly in lane 2
    this.playerVx = 0;
    this.speedMs = 0;
    this.gear = 1;
    this.rpmNorm = 0.14;
    this.nitro = 100;
    this.nitroActive = false;
    this.steerVisual = 0;
    this.bodyRoll = 0;
    this.bodyPitch = 0;
    this.camShake = 0;
    this.camX = this.playerX * 0.72;
    this.camFovCurrent = this.baseFov || 60;
    this.score = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.nearMisses = 0;
    this.maxSpeedKmh = 0;
    this.lives = 3;
    this.invulnTimer = 0;
    this.driftAmount = 0;
    this.raceTime = 0;
    this.countdownTimer = 0;
    this.lastBeepStep = 4;
    this.scrapeCooldown = 0;
    this.finishS = this.mode === 'duel' ? DUEL_DISTANCE : null;
    this.rivalS = 24;
    this.rivalLaneX = ROAD.LANE_CENTERS[2];
    this.rivalTargetX = ROAD.LANE_CENTERS[2];
    this.rivalSpeedMs = 65;

    // Clear active traffic cleanly back to pool
    for (const t of this.activeTraffic) {
      t.mesh.root.visible = false;
      this.trafficPool.push(t);
    }
    this.activeTraffic = [];
  }

  enterGarage() {
    this.state = 'garage';
    this.resetRunState();
    this.world.setGarageMode(true);
    this.trafficGroup.visible = false;
    if (this.rivalCar) this.rivalCar.root.visible = false;
    if (this.playerCar) {
      this.playerCar.root.position.set(0, 0, 0);
      this.playerCar.root.rotation.set(0, 0, 0);
      this.playerCar.bodyTilt.rotation.set(0, 0, 0);
      this.playerCar.root.visible = true;
      this.playerCar.setNitro(false, 0);
      this.playerCar.setBraking(false);
    }
    this.garageAutoSpin = true;
  }

  startRace(mode, upgrades = { engine: 0, turbo: 0, handling: 0, brakes: 0 }) {
    this.mode = mode || 'rush';
    this.upgrades = upgrades;
    this.resetRunState();

    const p = this.playerCar.spec.physics;
    this.nitro = p.nitroCapacity + upgrades.turbo * 16;
    this.nitroMax = this.nitro;

    this.world.setGarageMode(false);
    this.trafficGroup.visible = true;
    this._buildRivalCar(this.playerCar.spec.id);
    if (this.rivalCar) this.rivalCar.root.visible = true;

    // Seed initial highway traffic well ahead so view looks alive right on the grid!
    for (let s = 56; s < 310; s += 38) {
      this._spawnTrafficWave(s, this.mode === 'duel' ? 1 : 2);
    }

    this.state = 'countdown';
    this.countdownTimer = 3.0;
    this.lastBeepStep = 4;
    this.camX = this.playerX * 0.72;
    if (this.playerCar) {
      this.playerCar.root.visible = true;
      this.playerCar.root.position.set(this.playerX, 0, 0);
      this.playerCar.root.rotation.set(0, 0, 0);
    }
    this.world.update(this.playerS, this.finishS);
    this._syncTrafficVisuals(0);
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
      nitroDrain: base.nitroDrain * Math.max(0.75, 1 - u.turbo * 0.06),
      nitroRegen: base.nitroRegen + u.turbo * 1.1,
      driftFactor: base.driftFactor,
      gears: base.gears,
      redlineRpm: base.redlineRpm,
    };
  }

  _getOrCreateTraffic(typeSpec) {
    const idx = this.trafficPool.findIndex((t) => t.type.id === typeSpec.id);
    if (idx >= 0) {
      const reused = this.trafficPool.splice(idx, 1)[0];
      reused.mesh.root.visible = true;
      reused.mesh.setSignal(0, false);
      return reused;
    }
    const color = TRAFFIC_COLORS[Math.floor(Math.random() * TRAFFIC_COLORS.length)];
    const mesh = createTrafficVehicle(typeSpec, color);
    this.trafficGroup.add(mesh.root);
    return { type: typeSpec, mesh, s: 0, x: 0, lane: 0, targetLane: 0, speedMs: 30, nearMissed: false, signalTimer: 0, laneChangeTimer: 0, cooldown: 0 };
  }

  /**
   * Spawns traffic while GUARANTEEING at least one open lane at every horizon slice!
   */
  _spawnTrafficWave(targetS, maxCount = 2) {
    const lanes = [0, 1, 2, 3];
    // Shuffle
    for (let i = lanes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lanes[i], lanes[j]] = [lanes[j], lanes[i]];
    }
    const count = Math.min(3, Math.max(1, maxCount)); // never fill all 4 lanes!
    let spawned = 0;

    for (const lane of lanes) {
      if (spawned >= count) break;
      const laneX = ROAD.LANE_CENTERS[lane];
      // Verify clearance from existing cars in this lane
      const tooClose = this.activeTraffic.some(
        (t) => Math.abs(t.x - laneX) < 2.3 && Math.abs(t.s - targetS) < 26
      );
      if (tooClose) continue;

      const typeSpec = weightedTrafficType();
      // Bus only uses right two lanes for realism
      if (typeSpec.id === 'bus' && lane < 2) continue;

      const speedKmh = typeSpec.speedMin + Math.random() * (typeSpec.speedMax - typeSpec.speedMin);
      // Faster cars favor left lanes
      const laneBonus = (3 - lane) * 7;
      const item = this._getOrCreateTraffic(typeSpec);
      item.lane = lane;
      item.targetLane = lane;
      item.x = laneX;
      item.s = targetS + (Math.random() - 0.5) * 6;
      item.speedMs = (speedKmh + laneBonus) / 3.6;
      item.nearMissed = false;
      item.signalTimer = 0;
      item.laneChangeTimer = 0;
      item.cooldown = 3 + Math.random() * 5;
      this.activeTraffic.push(item);
      spawned++;
    }
  }

  _updateTraffic(dt) {
    // Dynamic density rises gently with distance & mode
    const desiredCount = this.mode === 'cruise' ? 9 : this.mode === 'duel' ? 8 : Math.min(18, 10 + Math.floor(this.playerS / 900));
    if (this.activeTraffic.length < desiredCount) {
      const furthest = this.activeTraffic.reduce((m, t) => Math.max(m, t.s), this.playerS + 140);
      const nextS = Math.max(this.playerS + 235, furthest + 28 + Math.random() * 20);
      if (nextS < this.playerS + 325) {
        this._spawnTrafficWave(nextS, this.mode === 'rush' && this.playerS > 1200 ? 2 : 1);
      }
    }

    const blinkOn = Math.floor(this.time * 4.5) % 2 === 0;

    for (let i = this.activeTraffic.length - 1; i >= 0; i--) {
      const t = this.activeTraffic[i];
      t.s += t.speedMs * dt;
      t.cooldown -= dt;

      // Occasional polite lane change with blinking turn signal!
      if (t.signalTimer <= 0 && t.lane === t.targetLane && t.cooldown <= 0 && t.type.id !== 'bus') {
        const dz = t.s - this.playerS;
        if (dz > 45 && dz < 190 && Math.random() < dt * 0.16) {
          const dir = Math.random() < 0.5 ? -1 : 1;
          const cand = t.lane + dir;
          if (cand >= 0 && cand < ROAD.LANES) {
            const cx = ROAD.LANE_CENTERS[cand];
            const blocked = this.activeTraffic.some(
              (o) => o !== t && Math.abs(o.x - cx) < 2.3 && Math.abs(o.s - t.s) < 24
            );
            // Also don't cut into all-4-lanes wall
            const nearbyCount = this.activeTraffic.filter(
              (o) => o !== t && Math.abs(o.s - t.s) < 16
            ).length;
            if (!blocked && nearbyCount < 2) {
              t.targetLane = cand;
              t.signalTimer = 1.05; // blink 1s before shifting!
            }
          }
        }
        t.cooldown = 4 + Math.random() * 4;
      }

      if (t.signalTimer > 0) {
        t.signalTimer -= dt;
        const dir = t.targetLane - t.lane;
        t.mesh.setSignal(dir, blinkOn);
      } else if (t.targetLane !== t.lane) {
        const destX = ROAD.LANE_CENTERS[t.targetLane];
        const dx = destX - t.x;
        const step = Math.sign(dx) * Math.min(Math.abs(dx), 2.5 * dt);
        t.x += step;
        t.mesh.setSignal(Math.sign(dx), blinkOn);
        if (Math.abs(destX - t.x) < 0.04) {
          t.x = destX;
          t.lane = t.targetLane;
          t.mesh.setSignal(0, false);
        }
      }

      // Recycle vehicles passed far behind camera
      if (t.s < this.playerS + ROAD.MIN_Z_BEHIND - 8) {
        t.mesh.root.visible = false;
        this.trafficPool.push(t);
        this.activeTraffic.splice(i, 1);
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
    if (!this.rivalCar || this.mode !== 'duel') return;

    // Rubber-banding AI so duels stay thrilling wheel-to-wheel!
    const gap = this.rivalS - this.playerS;
    const baseTarget = this.playerCar.spec.physics.maxSpeedKmh / 3.6 * 0.90;
    const rubber = Math.max(-12, Math.min(11, -gap * 0.085));
    const targetSpeed = Math.max(45, baseTarget + rubber);
    this.rivalSpeedMs += (targetSpeed - this.rivalSpeedMs) * Math.min(1, dt * 1.4);
    this.rivalS += this.rivalSpeedMs * dt;

    // Smart traffic avoidance for rival
    const danger = this.activeTraffic.find(
      (t) => Math.abs(t.x - this.rivalLaneX) < 2.2 && t.s > this.rivalS && t.s - this.rivalS < 42
    );
    if (danger) {
      // Pick clearest adjacent lane
      let bestX = this.rivalLaneX;
      let bestClear = -1;
      for (const lx of ROAD.LANE_CENTERS) {
        const nearest = this.activeTraffic
          .filter((t) => Math.abs(t.x - lx) < 2.1 && t.s > this.rivalS - 4)
          .reduce((m, t) => Math.min(m, t.s - this.rivalS), 999);
        if (nearest > bestClear) {
          bestClear = nearest;
          bestX = lx;
        }
      }
      this.rivalTargetX = bestX;
    }

    const dx = this.rivalTargetX - this.rivalLaneX;
    const step = Math.sign(dx) * Math.min(Math.abs(dx), 6.2 * dt);
    this.rivalLaneX += step;

    const dz = this.rivalS - this.playerS;
    const visible = dz >= ROAD.MIN_Z_BEHIND && dz <= ROAD.MAX_Z_AHEAD;
    this.rivalCar.root.visible = visible;
    if (visible) {
      const off = this.world.sampleOffset(dz);
      const cosY = Math.cos(off.yaw);
      const sinY = Math.sin(off.yaw);
      this.rivalCar.root.position.set(off.x + this.rivalLaneX * cosY, off.y, -dz + this.rivalLaneX * sinY);
      this.rivalCar.root.rotation.set(off.pitch * 0.6, -off.yaw - dx * 0.035, 0);
      this.rivalCar.spinWheels(this.rivalSpeedMs * dt, -dx * 0.08);
      this.rivalCar.setNitro(gap < -18, this.time);
    }
  }

  _checkCollisionsAndNearMisses(dt) {
    const pHalfW = this.playerCar.spec.width * 0.44;
    const pHalfL = this.playerCar.spec.length * 0.46;
    const maxRoadX = ROAD.ROAD_WIDTH / 2 - pHalfW + 0.02;

    // 1. Guardrail scrape (zero clipping out!)
    this.scrapeCooldown = Math.max(0, this.scrapeCooldown - dt);
    if (this.playerX < -maxRoadX) {
      this.playerX = -maxRoadX;
      if (this.playerVx < -1) {
        this.playerVx = Math.abs(this.playerVx) * 0.25;
        this.speedMs *= 0.96;
        this.camShake = Math.max(this.camShake, 0.22);
        if (this.scrapeCooldown <= 0) {
          this.cb.onCrash?.(0.35);
          this.scrapeCooldown = 0.25;
        }
      }
      if (Math.random() < 0.7) {
        this._spawnSpark(this.playerX - pHalfW, 0.45, 0.4, 2 + Math.random() * 4, 2 + Math.random() * 3, 2);
      }
    } else if (this.playerX > maxRoadX) {
      this.playerX = maxRoadX;
      if (this.playerVx > 1) {
        this.playerVx = -Math.abs(this.playerVx) * 0.25;
        this.speedMs *= 0.96;
        this.camShake = Math.max(this.camShake, 0.22);
        if (this.scrapeCooldown <= 0) {
          this.cb.onCrash?.(0.35);
          this.scrapeCooldown = 0.25;
        }
      }
      if (Math.random() < 0.7) {
        this._spawnSpark(this.playerX + pHalfW, 0.45, 0.4, -(2 + Math.random() * 4), 2 + Math.random() * 3, 2);
      }
    }

    // 2. Traffic collision & Near-Miss bonus detection
    for (const t of this.activeTraffic) {
      const tHalfW = t.type.width * 0.45;
      const tHalfL = t.type.length * 0.47;
      const dx = Math.abs(this.playerX - t.x);
      const dz = Math.abs(this.playerS - t.s);
      const overlapX = (pHalfW + tHalfW) - dx;
      const overlapZ = (pHalfL + tHalfL) - dz;

      if (overlapX > 0 && overlapZ > 0) {
        // Hard collision resolution — guaranteed separation so zero stuck cars!
        if (overlapX < overlapZ * 0.65) {
          // Side swipe bounce!
          const pushDir = this.playerX >= t.x ? 1 : -1;
          this.playerX += pushDir * (overlapX + 0.16);
          this.playerVx = pushDir * 6.5;
          this.speedMs *= 0.86;
          this.camShake = Math.max(this.camShake, 0.38);
          for (let k = 0; k < 10; k++) {
            this._spawnSpark(
              this.playerX - pushDir * pHalfW,
              0.55,
              (Math.random() - 0.5) * 1.6,
              pushDir * (2 + Math.random() * 5),
              2 + Math.random() * 4,
              (Math.random() - 0.5) * 3
            );
          }
          if (this.invulnTimer <= 0) {
            this.cb.onCrash?.(0.55);
            this.combo = 0;
            this.invulnTimer = 0.55;
          }
        } else {
          // Solid rear-end impact!
          this.playerS = t.s - (pHalfL + tHalfL) - 0.65;
          const prevSpeed = this.speedMs;
          this.speedMs = Math.min(this.speedMs * 0.42, t.speedMs * 0.82);
          this.camShake = Math.max(this.camShake, 0.65);
          for (let k = 0; k < 18; k++) {
            this._spawnSpark(
              this.playerX + (Math.random() - 0.5) * 1.4,
              0.6,
              -pHalfL,
              (Math.random() - 0.5) * 9,
              3 + Math.random() * 5,
              2 + Math.random() * 5,
              k % 3 === 0 ? '#ff6a22' : '#ffe27a'
            );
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
        // Thrilling Near Miss check when passing right alongside a car!
        if (dx < pHalfW + tHalfW + 1.05 && this.playerS - t.s < tHalfL + pHalfL + 5.0) {
          t.nearMissed = true;
          this.nearMisses += 1;
          this.combo = Math.min(12, this.combo + 1);
          this.comboTimer = 4.2;
          const pts = 200 * this.combo;
          this.score += pts;
          this.nitro = Math.min(this.nitroMax, this.nitro + 14);
          this.camShake = Math.max(this.camShake, 0.14);
          this.cb.onNearMiss?.({ pts, combo: this.combo });
        }
      }
    }
  }

  _updateGarageCamera(dt) {
    if (this.garageAutoSpin) {
      this.garageTargetYaw += dt * 0.34;
    }
    this.garageYaw += (this.garageTargetYaw - this.garageYaw) * Math.min(1, dt * 6.5);
    const aspect = this.camera.aspect || 1.6;
    const dist = aspect < 0.7 ? this.garageDist * 1.62 : aspect < 1.0 ? this.garageDist * 1.32 : this.garageDist;
    const cx = Math.sin(this.garageYaw) * Math.cos(this.garagePitch) * dist;
    const cy = Math.sin(this.garagePitch) * dist + 0.85;
    const cz = Math.cos(this.garageYaw) * Math.cos(this.garagePitch) * dist;
    this.camera.position.set(cx, cy, cz);
    this.camera.lookAt(0, 0.62, 0.08);
    this.camera.fov = aspect < 0.7 ? 56 : aspect < 1.0 ? 50 : 42;
    this.camera.updateProjectionMatrix();

    if (this.playerCar) {
      this.playerCar.root.rotation.y = 0;
      this.playerCar.root.position.y = Math.sin(this.time * 1.6) * 0.008;
    }
  }

  _updateRaceCamera(dt, speedKmh) {
    const k = getCurvatureAt(this.playerS);
    // Smooth dynamic FOV surge during high speed & nitro!
    const speedRatio = Math.min(1, speedKmh / 380);
    const targetFov = this.baseFov + speedRatio * 10 + (this.nitroActive ? 11 : 0);
    this.camFovCurrent += (targetFov - this.camFovCurrent) * Math.min(1, dt * 6.0);
    this.camera.fov = this.camFovCurrent;
    this.camera.updateProjectionMatrix();

    // Subtle micro shake decayed quickly
    this.camShake = Math.max(0, this.camShake - dt * 1.9);
    const sx = (Math.random() - 0.5) * this.camShake * 0.42;
    const sy = (Math.random() - 0.5) * this.camShake * 0.30;

    if (this.camMode === 2) {
      // Hood cam
      this.camera.position.set(this.playerX + sx * 0.4, 1.18 + sy * 0.4, -0.35);
      this.camera.lookAt(this.playerX + k * 240, 0.96, -34);
      this.camera.rotation.z = -this.bodyRoll * 0.25;
      if (this.playerCar) this.playerCar.root.visible = true;
    } else if (this.camMode === 3) {
      // Low bumper cam
      this.camera.position.set(this.playerX + sx * 0.4, 0.68 + sy * 0.4, -1.95);
      this.camera.lookAt(this.playerX + k * 260, 0.72, -38);
      this.camera.rotation.z = -this.bodyRoll * 0.22;
      if (this.playerCar) this.playerCar.root.visible = false;
    } else {
      // Heroic Chase Low (0) or Chase Wide (1) — framed slightly higher so bottom HUD never covers taillights/exhaust!
      if (this.playerCar) this.playerCar.root.visible = true;
      const dist = this.camMode === 0 ? 6.25 + (this.nitroActive ? 0.65 : 0) : 8.1 + (this.nitroActive ? 0.7 : 0);
      const height = this.camMode === 0 ? 2.42 : 3.45;
      const targetCamX = this.playerX * 0.88 - this.steerVisual * 0.42;
      this.camX += (targetCamX - this.camX) * Math.min(1, dt * 8.5);
      this.camera.position.set(this.camX + sx, height + sy, dist);
      this.camera.lookAt(this.playerX * 0.96 + k * 140, 0.55, -24);
      this.camera.rotation.z = -this.bodyRoll * 0.35;
    }
  }

  /**
   * Fixed/clamped frame step called from requestAnimationFrame in main.js.
   */
  tick(rawDt) {
    const dt = Math.min(rawDt, 0.05);
    this.time += dt;

    // Gentle auto DPR tuner so Redmi 13C stays silky smooth under heavy skyline views
    if (this.quality === 'auto' && this.state === 'racing') {
      this.fpsSamples.push(rawDt > 0 ? 1 / rawDt : 60);
      if (this.fpsSamples.length >= 45) {
        const avg = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
        this.fpsSamples.length = 0;
        if (avg < 36 && this.adaptiveDpr > 0.9) {
          this.adaptiveDpr = Math.max(0.85, this.adaptiveDpr - 0.15);
          this.renderer.setPixelRatio(this.adaptiveDpr);
        } else if (avg > 56 && this.adaptiveDpr < Math.min(window.devicePixelRatio || 1, 1.4)) {
          this.adaptiveDpr = Math.min(window.devicePixelRatio || 1, 1.4, this.adaptiveDpr + 0.1);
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
      // Revving on grid feel
      const throttle = Math.max(this.input.gas, this.input.autoGas ? 0.5 : 0);
      this.rpmNorm = 0.22 + throttle * 0.65 * Math.abs(Math.sin(this.time * 14));
      if (this.countdownTimer <= 0) {
        this.state = 'racing';
        this.cb.onCountdown?.(0); // GO!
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

    // --- ACTIVE RACING STEP ---
    this.raceTime += dt;
    const phys = this._getEffectivePhysics();

    const throttle = this.input.brake > 0.2 ? 0 : (this.input.autoGas ? 1 : this.input.gas);
    const braking = this.input.brake > 0.1;

    // Nitro logic
    this.nitroActive = Boolean(this.input.nitro && this.nitro > 1.5 && this.speedMs > 12 && !braking);
    if (this.nitroActive) {
      this.nitro = Math.max(0, this.nitro - phys.nitroDrain * dt);
    } else {
      this.nitro = Math.min(this.nitroMax, this.nitro + phys.nitroRegen * dt);
    }

    // Longitudinal acceleration / aerodynamic drag / braking
    const topMs = phys.maxSpeedMs * (this.nitroActive ? phys.nitroPower : 1.0);
    if (braking) {
      this.speedMs -= phys.brakeRate * this.input.brake * dt;
    } else if (throttle > 0.05) {
      const ratio = Math.min(1, this.speedMs / topMs);
      const pull = phys.accelRate * (1.0 - ratio * 0.72) * (this.nitroActive ? 1.55 : 1.0) * throttle;
      this.speedMs += pull * dt;
    } else {
      // Gentle engine brake + air drag
      this.speedMs -= (4.8 + this.speedMs * 0.11) * dt;
    }
    this.speedMs = Math.max(0, Math.min(topMs, this.speedMs));

    const speedKmh = this.speedMs * 3.6;
    this.maxSpeedKmh = Math.max(this.maxSpeedKmh, speedKmh);

    // Steering + slight centrifugal force on curved road!
    const steerIn = this.input.steer;
    const steerResp = 0.45 + 0.55 * Math.min(1, this.speedMs / 28);
    const curvePush = getCurvatureAt(this.playerS) * this.speedMs * this.speedMs * 0.22;
    const targetVx = steerIn * phys.steerSpeed * steerResp;
    const lateralBlend = 1 - Math.exp(-(braking ? 7.5 : 11.5) * phys.grip * dt);
    this.playerVx += (targetVx - this.playerVx) * lateralBlend;
    this.playerX += (this.playerVx - curvePush) * dt;
    this.playerS += this.speedMs * dt;

    // Score ticks faster at higher speed & nitro!
    this.score += (this.speedMs * (this.nitroActive ? 0.55 : 0.30)) * dt * (1 + Math.min(this.combo, 8) * 0.15);

    // Combo decay
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 0;
    }

    // Invulnerability blink timer
    if (this.invulnTimer > 0) {
      this.invulnTimer -= dt;
      this.playerCar.root.visible = Math.floor(this.invulnTimer * 18) % 2 === 0;
    } else {
      this.playerCar.root.visible = true;
    }

    // Visual body lean, pitch, wheel spin & steering
    this.steerVisual += (steerIn - this.steerVisual) * Math.min(1, dt * 11);
    const targetRoll = this.steerVisual * (0.042 + Math.min(0.03, speedKmh / 6500));
    const targetPitch = (braking ? -0.045 : this.nitroActive ? 0.036 : throttle * 0.015);
    this.bodyRoll += (targetRoll - this.bodyRoll) * Math.min(1, dt * 10);
    this.bodyPitch += (targetPitch - this.bodyPitch) * Math.min(1, dt * 9);

    this.playerCar.root.position.set(this.playerX, 0, 0);
    this.playerCar.root.rotation.y = -this.steerVisual * 0.13;
    this.playerCar.bodyTilt.rotation.set(this.bodyPitch, 0, this.bodyRoll);
    this.playerCar.spinWheels(this.speedMs * dt, -this.steerVisual * 0.34);
    this.playerCar.setNitro(this.nitroActive, this.time);
    this.playerCar.setBraking(braking);

    // Tire smoke when drifting hard or braking hard at high speed!
    this.driftAmount = Math.max(0, (Math.abs(this.steerVisual) - 0.55) * 1.45 * (speedKmh / 180) + (braking && speedKmh > 120 ? 0.6 : 0));
    if (this.driftAmount > 0.25 && Math.random() < this.driftAmount * 0.65) {
      for (const side of [-1, 1]) {
        this._spawnSmoke(this.playerX + side * 0.8, 0.18, 1.4, -this.playerVx * 0.25, 0.8 + Math.random() * 0.5, 2.0);
      }
    }

    // 6-speed gearbox & RPM readout
    const gArr = phys.gears;
    let gear = 1;
    for (let i = 1; i < gArr.length; i++) {
      if (speedKmh >= gArr[i] * 0.94 && i < 6) gear = i + 1;
    }
    this.gear = gear;
    const gLow = gArr[gear - 1] * 0.85;
    const gHigh = Math.max(gLow + 10, gArr[gear] * (this.nitroActive ? 1.15 : 1.02));
    this.rpmNorm = Math.max(0.14, Math.min(1.0, (speedKmh - gLow) / (gHigh - gLow)));

    // World, traffic, rival, collisions, particles & camera
    this._updateTraffic(dt);
    this._updateRival(dt);
    this._checkCollisionsAndNearMisses(dt);
    this.world.update(this.playerS, this.finishS);
    this._syncTrafficVisuals();
    this._updateParticles(dt);
    this._updateRaceCamera(dt, speedKmh);

    // Rival Duel finish check!
    if (this.mode === 'duel' && this.finishS !== null && this.playerS >= this.finishS) {
      const won = this.playerS >= this.rivalS;
      this.state = 'victory';
      this.cb.onFinish?.({ won, reason: 'finish', time: this.raceTime });
    } else if (this.mode === 'duel' && this.finishS !== null && this.rivalS >= this.finishS) {
      this.state = 'gameover';
      this.cb.onFinish?.({ won: false, reason: 'rival_won', time: this.raceTime });
    }

    this.renderer.render(this.scene, this.camera);
    return this.getHudSnapshot();
  }

  getHudSnapshot() {
    const speedKmh = this.speedMs * 3.6;
    return {
      state: this.state,
      mode: this.mode,
      speedKmh,
      gear: this.gear,
      rpmNorm: this.rpmNorm,
      nitro: this.nitro,
      nitroMax: this.nitroMax || 100,
      nitroActive: this.nitroActive,
      score: Math.floor(this.score),
      distanceKm: this.playerS / 1000,
      combo: this.combo,
      nearMisses: this.nearMisses,
      lives: this.lives,
      maxSpeedKmh: Math.floor(this.maxSpeedKmh),
      driftAmount: this.driftAmount,
      throttle: this.input.autoGas ? 1 : this.input.gas,
      countdownTimer: this.countdownTimer,
      duelGapM: this.mode === 'duel' ? this.playerS - this.rivalS : 0,
      duelProgress: this.mode === 'duel' ? Math.min(1, this.playerS / DUEL_DISTANCE) : 0,
      rivalProgress: this.mode === 'duel' ? Math.min(1, this.rivalS / DUEL_DISTANCE) : 0,
      raceTime: this.raceTime,
    };
  }
}
