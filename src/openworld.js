// OPEN WORLD CITY (CarX Street Free-Roam Edition) — ~1.0 km x 1.0 km HD Metropolis!
// Ultra-low draw calls via InstancedMesh skyscrapers, 4 distinct districts (Downtown, Harbor Drift Park,
// Neon Stunt Plaza, Apex Ring Expressway), AABB building colliders, Checkpoint Street Races,
// Speed Traps, Stunt Jump Ramps, Magnetic Nitro Bottles & Free-Roam City Traffic!

import * as THREE from 'three';
import { THEMES, TRAFFIC_COLORS, TRAFFIC_TYPES } from './config.js';
import {
  createBuildingTexture,
  createNeonBillboardTexture,
  createRampTexture,
} from './textures.js';
import { createTrafficVehicle, getSharedGlowTextures } from './cars.js';

export const CITY = {
  BOUND: 448,
  ROADS: [-420, -280, -140, 0, 140, 280, 420],
  ROAD_W: 22,
  RING_W: 26,
  BLOCK_PITCH: 140,
};

function makeSeededRng(seed = 2026) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createCityAsphaltTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#181c28';
  ctx.fillRect(0, 0, 512, 512);
  // Subtle micro-aggregate grain
  const rng = makeSeededRng(9911);
  for (let i = 0; i < 6000; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const v = 18 + Math.floor(rng() * 28);
    ctx.fillStyle = `rgb(${v},${v + 3},${v + 10})`;
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 36);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAvenueRoadTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  // Dark wet reflective urban asphalt
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0.0, '#141824');
  grad.addColorStop(0.15, '#1d2334');
  grad.addColorStop(0.5, '#181d2c');
  grad.addColorStop(0.85, '#1d2334');
  grad.addColorStop(1.0, '#141824');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle wet tire tracks
  ctx.fillStyle = 'rgba(130, 175, 255, 0.06)';
  for (const x of [92, 172, 340, 420]) {
    ctx.fillRect(x - 16, 0, 32, 512);
  }
  // Outer bright edge curb lines
  ctx.fillStyle = 'rgba(220, 238, 255, 0.72)';
  ctx.fillRect(14, 0, 6, 512);
  ctx.fillRect(492, 0, 6, 512);

  // Center double amber divider
  ctx.fillStyle = '#ffbe30';
  ctx.fillRect(249, 0, 5, 512);
  ctx.fillRect(258, 0, 5, 512);

  // Dashed lane lines
  ctx.fillStyle = 'rgba(235, 245, 255, 0.78)';
  for (let y = 16; y < 512; y += 96) {
    ctx.fillRect(128, y, 5, 48);
    ctx.fillRect(380, y, 5, 48);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDriftParkTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1b202e';
  ctx.fillRect(0, 0, 1024, 1024);

  // Painted Harbor Drift Park concentric donut rings + figure-8 skid zones!
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.55)';
  ctx.lineWidth = 8;
  ctx.setLineDash([28, 18]);
  ctx.beginPath(); ctx.arc(320, 340, 165, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(704, 684, 165, 0, Math.PI * 2); ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 43, 166, 0.65)';
  ctx.lineWidth = 10;
  ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(320, 340, 64, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(704, 684, 64, 0, Math.PI * 2); ctx.stroke();

  // Outer painted drift arena boundary stripes
  ctx.strokeStyle = '#ffbe30';
  ctx.lineWidth = 14;
  ctx.strokeRect(24, 24, 976, 976);

  // Dark rubber drift marks already laid down on the tarmac!
  ctx.strokeStyle = 'rgba(8, 10, 16, 0.55)';
  ctx.lineWidth = 18;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(320 + i * 3, 340 - i * 2, 128 + i * 7, 0, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(704 - i * 3, 684 + i * 2, 128 + i * 7, 0.4, Math.PI * 2.2);
    ctx.stroke();
  }

  // Painted floor text
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.font = '900 58px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HARBOR DRIFT PARK', 512, 130);
  ctx.fillText('APEX CIRCUIT', 512, 930);

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class OpenWorldCity {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.visible = false;
    this.scene.add(this.group);

    this.colliders = [];   // solid AABB colliders { minX, maxX, minZ, maxZ, label }
    this.ramps = [];       // city stunt ramps { x, z, yaw, width, length, height, mesh, triggered }
    this.bottles = [];     // magnetic nitro bottles { x, z, gold, collected, respawnTimer, mesh }
    this.speedTraps = [];  // glowing speed traps { x, z, yaw, name, cooldown, mesh }
    this.races = [];       // street race definitions { id, name, reward, startX, startZ, checkpoints, beacon }
    this.traffic = [];     // free-roam city traffic vehicles
    this.knockedTraffic = [];

    this.activeRace = null; // { race, cpIdx, timer, bestTime }
    this.checkpointRing = null;
    this.checkpointBeam = null;

    this._buildGroundAndRoads();
    this._buildDistrictsAndSkyscrapers();
    this._buildGuardrailsAndLamps();
    this._buildRampsAndBottles();
    this._buildStreetEvents();
    this._buildTraffic();
  }

  setVisible(vis) {
    this.group.visible = vis;
  }

  _buildGroundAndRoads() {
    // 1. Base ocean/bay surrounding the island city
    const waterGeo = new THREE.PlaneGeometry(2400, 2400);
    waterGeo.rotateX(-Math.PI / 2);
    this.waterMat = new THREE.MeshStandardMaterial({
      color: '#060c1f',
      metalness: 0.86,
      roughness: 0.14,
      envMapIntensity: 1.0,
    });
    const water = new THREE.Mesh(waterGeo, this.waterMat);
    water.position.y = -2.8;
    this.group.add(water);

    // 2. City island concrete base slab (920m x 920m)
    const islandGeo = new THREE.BoxGeometry(920, 3.0, 920);
    const islandMat = new THREE.MeshStandardMaterial({
      map: createCityAsphaltTexture(),
      color: '#2a3040',
      roughness: 0.78,
      metalness: 0.15,
    });
    const island = new THREE.Mesh(islandGeo, islandMat);
    island.position.y = -1.52;
    this.group.add(island);

    // 3. Crisp 7x7 Road Network (North-South & East-West Boulevards + Outer Ring Expressway)
    const roadTexNS = createAvenueRoadTexture();
    roadTexNS.repeat.set(1, 32);
    const roadTexEW = createAvenueRoadTexture();
    roadTexEW.repeat.set(1, 32);

    this.roadMatNS = new THREE.MeshStandardMaterial({
      map: roadTexNS,
      color: '#cfdcf6',
      roughness: 0.28,
      metalness: 0.25,
      envMapIntensity: 1.15,
    });
    this.roadMatEW = new THREE.MeshStandardMaterial({
      map: roadTexEW,
      color: '#cfdcf6',
      roughness: 0.28,
      metalness: 0.25,
      envMapIntensity: 1.15,
    });

    const roadSpan = 868;
    for (const coord of CITY.ROADS) {
      const isOuter = Math.abs(coord) === 420;
      const w = isOuter ? CITY.RING_W : CITY.ROAD_W;
      // N-S avenue
      const nsGeo = new THREE.PlaneGeometry(w, roadSpan);
      nsGeo.rotateX(-Math.PI / 2);
      const ns = new THREE.Mesh(nsGeo, this.roadMatNS);
      ns.position.set(coord, 0.02, 0);
      this.group.add(ns);

      // E-W boulevard (skip middle road inside Harbor Drift Park & Stunt Plaza so those open arenas stay seamless!)
      if (coord === 280) {
        // Split around Harbor Drift Park (x in [140..420], z in [140..420])
        const ewLeft = new THREE.PlaneGeometry(574, w);
        ewLeft.rotateX(-Math.PI / 2);
        ewLeft.rotateY(Math.PI / 2);
        const mL = new THREE.Mesh(ewLeft, this.roadMatEW);
        mL.position.set(-147, 0.03, coord);
        this.group.add(mL);
      } else if (coord === -280) {
        // Split around Neon Stunt Plaza (x in [-420..-140], z in [-420..-140])
        const ewRight = new THREE.PlaneGeometry(574, w);
        ewRight.rotateX(-Math.PI / 2);
        ewRight.rotateY(Math.PI / 2);
        const mR = new THREE.Mesh(ewRight, this.roadMatEW);
        mR.position.set(147, 0.03, coord);
        this.group.add(mR);
      } else {
        const ewGeo = new THREE.PlaneGeometry(w, roadSpan);
        ewGeo.rotateX(-Math.PI / 2);
        ewGeo.rotateY(Math.PI / 2);
        const ew = new THREE.Mesh(ewGeo, this.roadMatEW);
        ew.position.set(0, 0.03, coord);
        this.group.add(ew);
      }
    }

    // Intersection asphalt patches (clean dark pads at road crossings so lane stripes don't overlap messily)
    const interMat = new THREE.MeshStandardMaterial({ color: '#1b2131', roughness: 0.30, metalness: 0.22 });
    const interGeo = new THREE.PlaneGeometry(CITY.ROAD_W + 1.5, CITY.ROAD_W + 1.5);
    interGeo.rotateX(-Math.PI / 2);
    const interList = [];
    for (const rx of CITY.ROADS) {
      for (const rz of CITY.ROADS) {
        if (rx === 280 && rz === 280) continue;
        if (rx === -280 && rz === -280) continue;
        interList.push([rx, rz]);
      }
    }
    const interInst = new THREE.InstancedMesh(interGeo, interMat, interList.length);
    const dummy = new THREE.Object3D();
    interList.forEach(([x, z], i) => {
      dummy.position.set(x, 0.045, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      interInst.setMatrixAt(i, dummy.matrix);
    });
    interInst.instanceMatrix.needsUpdate = true;
    this.group.add(interInst);

    // 4. HARBOR DRIFT PARK (Giant 254m x 254m open tarmac drift playground in SE quadrant!)
    const driftGeo = new THREE.PlaneGeometry(254, 254);
    driftGeo.rotateX(-Math.PI / 2);
    const driftMat = new THREE.MeshStandardMaterial({
      map: createDriftParkTexture(),
      roughness: 0.56,
      metalness: 0.12,
      envMapIntensity: 0.52,
    });
    const driftPad = new THREE.Mesh(driftGeo, driftMat);
    driftPad.position.set(280, 0.055, 280);
    this.group.add(driftPad);

    // 5. NEON STUNT PLAZA (Open 254m x 254m stunt arena in NW quadrant!)
    const plazaGeo = new THREE.PlaneGeometry(254, 254);
    plazaGeo.rotateX(-Math.PI / 2);
    const plazaMat = new THREE.MeshStandardMaterial({
      color: '#1e2436',
      roughness: 0.30,
      metalness: 0.24,
    });
    const plazaPad = new THREE.Mesh(plazaGeo, plazaMat);
    plazaPad.position.set(-280, 0.055, -280);
    this.group.add(plazaPad);
  }

  _buildDistrictsAndSkyscrapers() {
    const rng = makeSeededRng(7741);

    // 4 HD 1024x1024 architectural reflective glass skyscraper materials (only 4 draw calls for ENTIRE city!)
    this.buildingMats = [];
    for (let v = 0; v < 4; v++) {
      const { map, emissiveMap } = createBuildingTexture(v, 0.48);
      map.repeat.set(1.2, 2.0);
      emissiveMap.repeat.set(1.2, 2.0);
      this.buildingMats.push(
        new THREE.MeshStandardMaterial({
          map,
          emissive: '#ffffff',
          emissiveMap,
          emissiveIntensity: 0.92,
          roughness: 0.16,
          metalness: 0.80,
          envMapIntensity: 1.50,
        })
      );
    }

    const buckets = [[], [], [], []];
    const crownList = [];
    const sidewalkList = [];

    // Populate the 6x6 city blocks (36 blocks total)
    for (let bx = 0; bx < 6; bx++) {
      for (let bz = 0; bz < 6; bz++) {
        const cx = -350 + bx * 140;
        const cz = -350 + bz * 140;

        // Skip Harbor Drift Park (SE 2x2 blocks: bx >= 4 && bz >= 4)
        if (bx >= 4 && bz >= 4) continue;
        // Skip Neon Stunt Plaza (NW 2x2 blocks: bx <= 1 && bz <= 1)
        if (bx <= 1 && bz <= 1) continue;

        // Raised concrete sidewalk island for this city block (112m x 112m)
        sidewalkList.push({ x: cx, z: cz, w: 112, d: 112 });

        // Place 2–3 distinct HD architectural towers per block
        const isDowntown = bx >= 2 && bx <= 3 && bz >= 2 && bz <= 3;
        const subOffsets = isDowntown
          ? [[-26, -26, 44, 44], [26, -26, 42, 44], [-26, 26, 44, 42], [26, 26, 42, 42]]
          : [[-26, 0, 44, 86], [26, 0, 44, 86]];

        for (const [ox, oz, bw, bd] of subOffsets) {
          const tx = cx + ox;
          const tz = cz + oz;
          const bh = isDowntown ? (58 + rng() * 84) : (28 + rng() * 52);
          const vIdx = Math.floor(rng() * 4);
          buckets[vIdx].push({ x: tx, z: tz, w: bw, h: bh, d: bd });
          crownList.push({ x: tx, y: bh + 0.35, z: tz, w: bw + 0.5, d: bd + 0.5 });

          // Solid AABB collider so car scrapes/sparks cleanly and NEVER clips into skyscrapers!
          this.colliders.push({
            minX: tx - bw * 0.5,
            maxX: tx + bw * 0.5,
            minZ: tz - bd * 0.5,
            maxZ: tz + bd * 0.5,
          });
        }
      }
    }

    // Add colorful Harbor shipping containers along Harbor Drift Park perimeter for authentic dock vibes!
    const containerMat = new THREE.MeshStandardMaterial({ color: '#c43e2b', roughness: 0.55, metalness: 0.45 });
    const contGeo = new THREE.BoxGeometry(1, 1, 1);
    const containers = [
      { x: 392, z: 220, w: 12, h: 7, d: 34 },
      { x: 392, z: 340, w: 12, h: 7, d: 34 },
      { x: 220, z: 392, w: 34, h: 7, d: 12 },
      { x: 340, z: 392, w: 34, h: 7, d: 12 },
    ];
    const contInst = new THREE.InstancedMesh(contGeo, containerMat, containers.length);
    const dummy = new THREE.Object3D();
    containers.forEach((c, i) => {
      dummy.position.set(c.x, c.h * 0.5, c.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(c.w, c.h, c.d);
      dummy.updateMatrix();
      contInst.setMatrixAt(i, dummy.matrix);
      this.colliders.push({ minX: c.x - c.w / 2, maxX: c.x + c.w / 2, minZ: c.z - c.d / 2, maxZ: c.z + c.d / 2 });
    });
    contInst.instanceMatrix.needsUpdate = true;
    this.group.add(contInst);

    // Instanced sidewalks (1 draw call!)
    const swMat = new THREE.MeshStandardMaterial({ color: '#2b3244', roughness: 0.82, metalness: 0.12 });
    const swGeo = new THREE.BoxGeometry(1, 0.24, 1);
    const swInst = new THREE.InstancedMesh(swGeo, swMat, sidewalkList.length);
    sidewalkList.forEach((s, i) => {
      dummy.position.set(s.x, 0.12, s.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(s.w, 1, s.d);
      dummy.updateMatrix();
      swInst.setMatrixAt(i, dummy.matrix);
    });
    swInst.instanceMatrix.needsUpdate = true;
    this.group.add(swInst);

    // Instanced HD Glass Skyscrapers (ONLY 4 draw calls for 80+ skyscrapers!)
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    for (let v = 0; v < 4; v++) {
      const list = buckets[v];
      if (!list.length) continue;
      const inst = new THREE.InstancedMesh(boxGeo, this.buildingMats[v], list.length);
      list.forEach((b, i) => {
        dummy.position.set(b.x, b.h * 0.5, b.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(b.w, b.h, b.d);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      this.group.add(inst);
    }

    // Instanced glowing architectural roof trim crowns (1 draw call!)
    this.crownMat = new THREE.MeshBasicMaterial({ color: '#c8ecff' });
    const crownGeo = new THREE.BoxGeometry(1, 0.65, 1);
    const crownInst = new THREE.InstancedMesh(crownGeo, this.crownMat, crownList.length);
    crownList.forEach((c, i) => {
      dummy.position.set(c.x, c.y, c.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(c.w, 1, c.d);
      dummy.updateMatrix();
      crownInst.setMatrixAt(i, dummy.matrix);
    });
    crownInst.instanceMatrix.needsUpdate = true;
    this.group.add(crownInst);

    // High-res glowing neon billboards around Downtown central intersection (0, 0)
    const billConfigs = [
      { x: -16, y: 15, z: -16, ry:  Math.PI * 0.25, v: 0 },
      { x:  16, y: 15, z: -16, ry: -Math.PI * 0.25, v: 1 },
      { x: -16, y: 15, z:  16, ry:  Math.PI * 0.75, v: 2 },
      { x:  16, y: 15, z:  16, ry: -Math.PI * 0.75, v: 3 },
    ];
    for (const bc of billConfigs) {
      const bm = new THREE.MeshBasicMaterial({ map: createNeonBillboardTexture(bc.v) });
      const board = new THREE.Mesh(new THREE.PlaneGeometry(14, 5.2), bm);
      board.position.set(bc.x, bc.y, bc.z);
      board.rotation.y = bc.ry;
      this.group.add(board);
    }
  }

  _buildGuardrailsAndLamps() {
    // Glowing neon outer perimeter barriers around the entire 900m island city!
    const wallMat = new THREE.MeshStandardMaterial({ color: '#1b2234', metalness: 0.72, roughness: 0.32 });
    this.neonRailMatA = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    this.neonRailMatB = new THREE.MeshBasicMaterial({ color: '#ff2ba6' });

    const B = CITY.BOUND;
    const sides = [
      { x: 0, z: -B, w: B * 2, d: 1.4, mat: this.neonRailMatA },
      { x: 0, z:  B, w: B * 2, d: 1.4, mat: this.neonRailMatA },
      { x: -B, z: 0, w: 1.4, d: B * 2, mat: this.neonRailMatB },
      { x:  B, z: 0, w: 1.4, d: B * 2, mat: this.neonRailMatB },
    ];
    for (const s of sides) {
      const base = new THREE.Mesh(new THREE.BoxGeometry(s.w, 1.35, s.d), wallMat);
      base.position.set(s.x, 0.68, s.z);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(s.w + 0.1, 0.24, s.d + 0.1), s.mat);
      strip.position.set(s.x, 1.42, s.z);
      this.group.add(base, strip);
    }

    // Instanced streetlamps along major avenues (2 draw calls total!)
    const poleMat = new THREE.MeshStandardMaterial({ color: '#394358', metalness: 0.78, roughness: 0.34 });
    this.lampMat = new THREE.MeshBasicMaterial({ color: '#ffeaad' });
    const poles = [];
    for (const rx of [-280, 0, 280]) {
      for (let z = -380; z <= 380; z += 70) {
        if (rx === 280 && z >= 150) continue;
        if (rx === -280 && z <= -150) continue;
        if (CITY.ROADS.some((r) => Math.abs(z - r) < 16)) continue;
        poles.push([rx - 12.2, z]);
        poles.push([rx + 12.2, z]);
      }
    }
    const poleGeo = new THREE.BoxGeometry(0.24, 9.0, 0.24);
    const headGeo = new THREE.BoxGeometry(1.4, 0.22, 0.5);
    const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, poles.length);
    const headInst = new THREE.InstancedMesh(headGeo, this.lampMat, poles.length);
    const dummy = new THREE.Object3D();
    poles.forEach(([px, pz], i) => {
      dummy.position.set(px, 4.5, pz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      poleInst.setMatrixAt(i, dummy.matrix);
      dummy.position.set(px, 9.0, pz);
      dummy.updateMatrix();
      headInst.setMatrixAt(i, dummy.matrix);
    });
    poleInst.instanceMatrix.needsUpdate = true;
    headInst.instanceMatrix.needsUpdate = true;
    this.group.add(poleInst, headInst);
  }

  _buildRampsAndBottles() {
    const rampTex = createRampTexture();
    const rampMat = new THREE.MeshBasicMaterial({ map: rampTex, side: THREE.DoubleSide });
    const rampSideMat = new THREE.MeshStandardMaterial({ color: '#0c2340', metalness: 0.7, roughness: 0.3 });
    const edgeMat = new THREE.MeshBasicMaterial({ color: '#00f2ff' });

    const rampSpecs = [
      { x: 0,    z: -70,  yaw: 0 },           // Downtown central avenue stunt ramp!
      { x: 280,  z: 245,  yaw: 0 },           // Harbor Drift Park jump ramp 1
      { x: 245,  z: 320,  yaw: Math.PI / 2 }, // Harbor Drift Park jump ramp 2
      { x: -280, z: -260, yaw: 0 },           // Neon Stunt Plaza mega ramp 1
      { x: -320, z: -280, yaw: -Math.PI / 2 },// Neon Stunt Plaza mega ramp 2
      { x: 420,  z: -80,  yaw: 0 },           // Apex Ring East jump ramp
    ];

    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(12.5, 0);
    shape.lineTo(12.5, 2.35);
    shape.closePath();
    const sideGeo = new THREE.ExtrudeGeometry(shape, { depth: 4.2, bevelEnabled: false });
    sideGeo.rotateY(Math.PI / 2);
    sideGeo.translate(-2.1, 0, 6.25);

    const slopeLen = Math.hypot(12.5, 2.35);
    const slopeAng = Math.atan2(2.35, 12.5);
    const deckGeo = new THREE.PlaneGeometry(4.24, slopeLen);
    const lipGeo = new THREE.BoxGeometry(4.3, 0.16, 0.16);

    for (const rs of rampSpecs) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(sideGeo, rampSideMat);
      const deck = new THREE.Mesh(deckGeo, rampMat);
      deck.position.set(0, 1.18, 0);
      deck.rotation.x = -Math.PI / 2 + slopeAng;
      const lip = new THREE.Mesh(lipGeo, edgeMat);
      lip.position.set(0, 2.36, -6.25);
      g.add(body, deck, lip);
      g.position.set(rs.x, 0, rs.z);
      g.rotation.y = rs.yaw;
      this.group.add(g);
      this.ramps.push({
        x: rs.x,
        z: rs.z,
        yaw: rs.yaw,
        width: 4.4,
        length: 12.5,
        height: 2.35,
        mesh: g,
        triggered: false,
      });
    }

    // 18 Floating Respawning Nitro Bottles around streets, Drift Park & Ring Expressway!
    const glows = getSharedGlowTextures();
    const blueMat = new THREE.MeshStandardMaterial({ color: '#00d4ff', emissive: '#0099ff', emissiveIntensity: 0.9, metalness: 0.5, roughness: 0.2 });
    const goldMat = new THREE.MeshStandardMaterial({ color: '#ffd000', emissive: '#ff8800', emissiveIntensity: 0.95, metalness: 0.7, roughness: 0.15 });
    const bodyGeo = new THREE.CylinderGeometry(0.32, 0.32, 1.05, 10);
    const bottleSpots = [
      [0, -35, false], [0, -180, true], [0, 180, false], [140, 0, false], [-140, 0, true],
      [280, 200, true], [330, 280, false], [230, 330, true], [320, 350, false],
      [-280, -200, true], [-330, -280, false], [-220, -320, false],
      [420, 0, true], [-420, 0, true], [0, -420, true], [0, 420, true],
      [280, -140, false], [-280, 140, false],
    ];
    for (const [bx, bz, gold] of bottleSpots) {
      const g = new THREE.Group();
      const cyl = new THREE.Mesh(bodyGeo, gold ? goldMat : blueMat);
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
      halo.scale.set(2.6, 2.6, 1);
      g.add(cyl, halo);
      g.position.set(bx, 1.05, bz);
      this.group.add(g);
      this.bottles.push({ x: bx, z: bz, baseX: bx, baseZ: bz, gold, collected: false, respawnTimer: 0, mesh: g });
    }
  }

  _buildStreetEvents() {
    // 1. Interactive Checkpoint Street Race Beacons (drive into cyan pillar to start!)
    const raceDefs = [
      {
        id: 'downtown_sprint',
        name: 'DOWNTOWN MIDNIGHT SPRINT',
        reward: 1800,
        startX: 0,
        startZ: -115,
        checkpoints: [
          [0, -280], [140, -280], [140, 0], [140, 140], [0, 140], [-140, 140], [-140, -140], [0, -140],
        ],
      },
      {
        id: 'harbor_drift_run',
        name: 'HARBOR DRIFT CIRCUIT',
        reward: 2200,
        startX: 165,
        startZ: 165,
        checkpoints: [
          [280, 195], [355, 280], [280, 365], [195, 280], [140, 140], [280, 140], [280, 280],
        ],
      },
      {
        id: 'apex_ring_run',
        name: 'APEX RING EXPRESSWAY',
        reward: 2800,
        startX: 420,
        startZ: 40,
        checkpoints: [
          [420, -220], [420, -420], [0, -420], [-420, -420], [-420, 0], [-420, 420], [0, 420], [420, 420], [420, 140],
        ],
      },
    ];

    const pillarGeo = new THREE.CylinderGeometry(4.2, 4.2, 48, 18, 1, true);
    const ringGeo = new THREE.TorusGeometry(4.8, 0.22, 8, 28);
    ringGeo.rotateX(Math.PI / 2);

    for (const def of raceDefs) {
      const g = new THREE.Group();
      const pillar = new THREE.Mesh(
        pillarGeo,
        new THREE.MeshBasicMaterial({
          color: '#00f0ff',
          transparent: true,
          opacity: 0.24,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      pillar.position.y = 24;
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: '#00f0ff' }));
      ring.position.y = 0.28;
      g.add(pillar, ring);
      g.position.set(def.startX, 0, def.startZ);
      this.group.add(g);
      this.races.push({ ...def, beacon: g });
    }

    // Active Checkpoint Glowing Ring + Tall Light Pillar (reused across checkpoints)
    this.checkpointGroup = new THREE.Group();
    const cpPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(5.6, 5.6, 65, 20, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#38ef7d',
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    cpPillar.position.y = 32.5;
    const cpRing = new THREE.Mesh(
      new THREE.TorusGeometry(6.2, 0.32, 10, 32),
      new THREE.MeshBasicMaterial({ color: '#38ef7d' })
    );
    cpRing.rotation.x = Math.PI / 2;
    cpRing.position.y = 0.4;
    this.checkpointGroup.add(cpPillar, cpRing);
    this.checkpointGroup.visible = false;
    this.group.add(this.checkpointGroup);

    // 2. Glowing Gold Speed Traps on high-speed straightaways!
    const trapDefs = [
      { x: 0,    z: -420, yaw: Math.PI / 2, name: 'NORTH RING TRAP' },
      { x: 420,  z: -210, yaw: 0,           name: 'EAST BAY TRAP' },
      { x: -420, z: 210,  yaw: 0,           name: 'WEST HARBOR TRAP' },
    ];
    const postGeo = new THREE.BoxGeometry(0.55, 8.2, 0.55);
    const barGeo = new THREE.BoxGeometry(24, 0.65, 0.65);
    const trapMat = new THREE.MeshBasicMaterial({ color: '#ffbe30' });
    for (const td of trapDefs) {
      const g = new THREE.Group();
      const lp = new THREE.Mesh(postGeo, trapMat); lp.position.set(-11.8, 4.1, 0);
      const rp = new THREE.Mesh(postGeo, trapMat); rp.position.set( 11.8, 4.1, 0);
      const top = new THREE.Mesh(barGeo, trapMat); top.position.set(0, 8.1, 0);
      g.add(lp, rp, top);
      g.position.set(td.x, 0, td.z);
      g.rotation.y = td.yaw;
      this.group.add(g);
      this.speedTraps.push({ ...td, cooldown: 0, mesh: g });
    }
  }

  _buildTraffic() {
    // 10 clean free-roam AI traffic cars cruising along avenues
    const routes = [
      { axis: 'z', coord: -140, dir:  1, laneOff:  4.5, pos: -260 },
      { axis: 'z', coord: -140, dir: -1, laneOff: -4.5, pos:  180 },
      { axis: 'z', coord:    0, dir: -1, laneOff: -4.5, pos: -220 },
      { axis: 'z', coord:  140, dir:  1, laneOff:  4.5, pos: -100 },
      { axis: 'z', coord:  420, dir: -1, laneOff: -5.5, pos:  200 },
      { axis: 'z', coord: -420, dir:  1, laneOff:  5.5, pos: -200 },
      { axis: 'x', coord:    0, dir:  1, laneOff: -4.5, pos: -180 },
      { axis: 'x', coord: -140, dir: -1, laneOff:  4.5, pos:  240 },
      { axis: 'x', coord:  140, dir:  1, laneOff: -4.5, pos: -280 },
      { axis: 'x', coord: -420, dir:  1, laneOff: -5.5, pos:   80 },
    ];
    routes.forEach((rt, idx) => {
      const spec = TRAFFIC_TYPES[idx % 4]; // sedans, coupes, hatchbacks, SUVs
      const color = TRAFFIC_COLORS[(idx * 3) % TRAFFIC_COLORS.length];
      const rig = createTrafficVehicle(spec, color);
      this.group.add(rig.root);
      const x = rt.axis === 'z' ? rt.coord + rt.laneOff : rt.pos;
      const z = rt.axis === 'z' ? rt.pos : rt.coord + rt.laneOff;
      const yaw = rt.axis === 'z'
        ? (rt.dir < 0 ? 0 : Math.PI)
        : (rt.dir > 0 ? -Math.PI / 2 : Math.PI / 2);
      rig.root.position.set(x, 0, z);
      rig.root.rotation.set(0, yaw, 0);
      this.traffic.push({
        type: spec,
        rig,
        axis: rt.axis,
        coord: rt.coord,
        dir: rt.dir,
        laneOff: rt.laneOff,
        x,
        z,
        yaw,
        speedMs: 14 + (idx % 4) * 3.5,
      });
    });
  }

  applyTheme(themeId) {
    const t = THEMES[themeId] || THEMES.night;
    this.waterMat.color.set(t.waterColor);
    this.roadMatNS.color.set(t.asphaltTint);
    this.roadMatEW.color.set(t.asphaltTint);
    this.neonRailMatA.color.set(t.neonA);
    this.neonRailMatB.color.set(t.neonB);
    this.lampMat.color.set(t.lampColor);
    this.crownMat.color.set(t.id === 'sunset' ? '#ffe0b5' : '#d6f2ff');
    const emInt = t.id === 'night' ? 0.94 : t.id === 'sunset' ? 0.45 : 0.30;
    for (const m of this.buildingMats) m.emissiveIntensity = emInt;
  }

  resetEvents() {
    this.activeRace = null;
    this.checkpointGroup.visible = false;
    for (const r of this.races) r.beacon.visible = true;
    for (const b of this.bottles) {
      b.collected = false;
      b.respawnTimer = 0;
      b.x = b.baseX;
      b.z = b.baseZ;
      b.mesh.position.set(b.x, 1.05, b.z);
      b.mesh.visible = true;
    }
    for (const t of this.speedTraps) t.cooldown = 0;
  }

  update(dt, time, playerX, playerZ, speedKmh, callbacks) {
    // 1. Update free-roam traffic cars
    for (const t of this.traffic) {
      if (t.axis === 'z') {
        t.z += t.dir * t.speedMs * dt;
        if (t.z > 425) t.z = -425;
        if (t.z < -425) t.z = 425;
      } else {
        t.x += t.dir * t.speedMs * dt;
        if (t.x > 425) t.x = -425;
        if (t.x < -425) t.x = 425;
      }
      t.rig.root.position.set(t.x, 0, t.z);
    }

    // 2. Animate & respawn Nitro Bottles + Magnetic Pull!
    for (const b of this.bottles) {
      if (b.collected) {
        b.respawnTimer -= dt;
        if (b.respawnTimer <= 0) {
          b.collected = false;
          b.x = b.baseX;
          b.z = b.baseZ;
          b.mesh.visible = true;
        }
        continue;
      }
      const dx = playerX - b.x;
      const dz = playerZ - b.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < 81) { // within 9m -> smooth magnetic pull toward car!
        b.x += dx * Math.min(1, dt * 6.5);
        b.z += dz * Math.min(1, dt * 6.5);
      }
      b.mesh.position.set(b.x, 1.05 + Math.sin(time * 4.2 + b.baseX) * 0.22, b.z);
      b.mesh.rotation.y += dt * 3.2;

      if (d2 < 9.5) {
        b.collected = true;
        b.respawnTimer = 18;
        b.mesh.visible = false;
        callbacks.onBottle?.(b);
      }
    }

    // 3. Speed Traps
    for (const st of this.speedTraps) {
      if (st.cooldown > 0) st.cooldown -= dt;
      const dist = Math.hypot(playerX - st.x, playerZ - st.z);
      if (st.cooldown <= 0 && dist < 12.5 && speedKmh > 120) {
        st.cooldown = 12;
        callbacks.onSpeedTrap?.(st, Math.round(speedKmh));
      }
    }

    // 4. Street Race Start Beacons & Active Checkpoint Progression
    if (!this.activeRace) {
      for (const r of this.races) {
        r.beacon.visible = true;
        r.beacon.rotation.y = time * 1.4;
        if (Math.hypot(playerX - r.startX, playerZ - r.startZ) < 6.5) {
          this.activeRace = { race: r, cpIdx: 0, timer: 0 };
          for (const o of this.races) o.beacon.visible = false;
          const [cx, cz] = r.checkpoints[0];
          this.checkpointGroup.position.set(cx, 0, cz);
          this.checkpointGroup.visible = true;
          callbacks.onRaceStart?.(r);
          break;
        }
      }
    } else {
      this.activeRace.timer += dt;
      this.checkpointGroup.rotation.y = time * 2.2;
      const [cx, cz] = this.activeRace.race.checkpoints[this.activeRace.cpIdx];
      if (Math.hypot(playerX - cx, playerZ - cz) < 9.5) {
        this.activeRace.cpIdx++;
        if (this.activeRace.cpIdx >= this.activeRace.race.checkpoints.length) {
          const finished = this.activeRace;
          this.activeRace = null;
          this.checkpointGroup.visible = false;
          for (const o of this.races) o.beacon.visible = true;
          callbacks.onRaceComplete?.(finished.race, finished.timer);
        } else {
          const [nx, nz] = this.activeRace.race.checkpoints[this.activeRace.cpIdx];
          this.checkpointGroup.position.set(nx, 0, nz);
          callbacks.onCheckpoint?.(this.activeRace.cpIdx, this.activeRace.race.checkpoints.length);
        }
      }
    }
  }

  /**
   * Resolves smooth circle-vs-AABB collision against all city buildings & outer perimeter barriers.
   */
  resolveCollisions(x, z, radius = 1.55) {
    let nx = x;
    let nz = z;
    let hit = false;
    let hitNx = 0;
    let hitNz = 0;

    // Outer city island walls
    const lim = CITY.BOUND - radius - 0.8;
    if (nx < -lim) { nx = -lim; hit = true; hitNx = 1; }
    if (nx >  lim) { nx =  lim; hit = true; hitNx = -1; }
    if (nz < -lim) { nz = -lim; hit = true; hitNz = 1; }
    if (nz >  lim) { nz =  lim; hit = true; hitNz = -1; }

    for (const c of this.colliders) {
      const closestX = Math.max(c.minX, Math.min(nx, c.maxX));
      const closestZ = Math.max(c.minZ, Math.min(nz, c.maxZ));
      const dx = nx - closestX;
      const dz = nz - closestZ;
      const d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        hit = true;
        if (d2 > 1e-6) {
          const d = Math.sqrt(d2);
          const push = radius - d;
          const ux = dx / d;
          const uz = dz / d;
          nx += ux * push;
          nz += uz * push;
          hitNx = ux;
          hitNz = uz;
        } else {
          // Inside box edge fallback: push out along nearest face
          const dL = Math.abs(nx - c.minX);
          const dR = Math.abs(c.maxX - nx);
          const dT = Math.abs(nz - c.minZ);
          const dB = Math.abs(c.maxZ - nz);
          const m = Math.min(dL, dR, dT, dB);
          if (m === dL) { nx = c.minX - radius; hitNx = -1; }
          else if (m === dR) { nx = c.maxX + radius; hitNx = 1; }
          else if (m === dT) { nz = c.minZ - radius; hitNz = -1; }
          else { nz = c.maxZ + radius; hitNz = 1; }
        }
      }
    }
    return { x: nx, z: nz, hit, hitNx, hitNz };
  }

  /**
   * Evaluates whether the car is riding any city stunt ramp in local ramp coordinates.
   */
  sampleRamp(x, z) {
    for (const r of this.ramps) {
      const dx = x - r.x;
      const dz = z - r.z;
      const cosY = Math.cos(-r.yaw);
      const sinY = Math.sin(-r.yaw);
      const lx = dx * cosY - dz * sinY;
      const lz = dx * sinY + dz * cosY; // +length/2 = ramp entry, -length/2 = launch lip!
      if (Math.abs(lx) < r.width * 0.52) {
        const rel = (r.length * 0.5) - lz; // 0 at entry -> r.length at lip
        if (rel >= 0 && rel <= r.length + 1.8) {
          return { ramp: r, rel, lx, y: Math.min(r.height, (rel / r.length) * r.height) };
        }
      }
    }
    return null;
  }

  getDistrictName(x, z) {
    if (x > 130 && z > 130) return 'HARBOR DRIFT PARK';
    if (x < -130 && z < -130) return 'NEON STUNT PLAZA';
    if (Math.abs(x) > 370 || Math.abs(z) > 370) return 'APEX RING EXPRESSWAY';
    if (Math.abs(x) < 165 && Math.abs(z) < 165) return 'TOKYO DOWNTOWN';
    return 'SHUTO BAY DISTRICT';
  }
}
