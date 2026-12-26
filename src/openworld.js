// OPEN WORLD CITY v7 (CarX Street Ultra Graphics & Expanded Map Edition)
// ~1.0 km x 1.0 km HD Tokyo Metropolis with:
//  - 1024x1024 PBR Wet Urban Asphalt (organic rain puddles roughnessMap!) + Shibuya Zebra Crosswalk Intersections
//  - Street-Level Glowing Tokyo Neon Storefront Podiums + Tiered HD Glass Skyscrapers + Roadside Trees + Curved Lamps
//  - REAL 3D Elevation District: MOUNT AKINA TOUGE PASS (+14m hillside overlook, pine forest, hairpin road & summit ramp!)
//  - Iconic Tokyo Rainbow Suspension Bridge Arch + Japanese Expressway Gantry Signs
//  - Upgraded Harbor Drift Park (high-contrast drift rings, 3-color container stacks, floodlight towers & dock cranes)
//  - Real Persistent Instanced Drift Tire Skidmarks Pool (320 rubber tracks on asphalt!)
//  - 4 Checkpoint Street Races, 3 Speed Traps, 6 Stunt Ramps, 18 Magnetic Nitro Bottles & Free-Roam Traffic

import * as THREE from 'three';
import { THEMES, TRAFFIC_COLORS, TRAFFIC_TYPES } from './config.js';
import {
  createBuildingTexture,
  createCityAvenuePBR,
  createHighwaySignTexture,
  createIntersectionCrosswalkTexture,
  createNeonBillboardTexture,
  createRampTexture,
  createStorefrontPodiumTexture,
  createTougeRoadTexture,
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

function createCityBaseTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#151924';
  ctx.fillRect(0, 0, 512, 512);
  const rng = makeSeededRng(9911);
  for (let i = 0; i < 8000; i++) {
    const v = 15 + Math.floor(rng() * 24);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 8})`;
    ctx.fillRect(rng() * 512, rng() * 512, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 36);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDriftParkTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');
  const rng = makeSeededRng(4411);

  // Deep realistic charcoal racing tarmac
  ctx.fillStyle = '#141822';
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 28000; i++) {
    const v = 14 + Math.floor(rng() * 28);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 6},0.32)`;
    ctx.fillRect(rng() * 1024, rng() * 1024, 2, 2);
  }

  // Realistic dark rubber tire marks from previous drift sessions
  ctx.strokeStyle = 'rgba(5, 6, 10, 0.72)';
  ctx.lineWidth = 18;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath(); ctx.arc(310 + i * 3, 330 - i * 2, 118 + i * 8, 0, Math.PI * 1.85); ctx.stroke();
    ctx.beginPath(); ctx.arc(710 - i * 3, 690 + i * 2, 118 + i * 8, 0.4, Math.PI * 2.2); ctx.stroke();
  }

  // Bright painted motorsport drift clipping zones & figure-8 rings!
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.85)';
  ctx.lineWidth = 10;
  ctx.setLineDash([34, 18]);
  ctx.beginPath(); ctx.arc(310, 330, 175, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(710, 690, 175, 0, Math.PI * 2); ctx.stroke();

  // Inner red/white FIA apex curbs around donut centers!
  ctx.setLineDash([]);
  for (const [cx, cy] of [[310, 330], [710, 690]]) {
    for (let a = 0; a < 16; a++) {
      ctx.strokeStyle = a % 2 === 0 ? '#e82438' : '#f2f6ff';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(cx, cy, 62, (a / 16) * Math.PI * 2, ((a + 1) / 16) * Math.PI * 2);
      ctx.stroke();
    }
  }

  // Painted outer hazard boundary stripes (amber + white)
  ctx.strokeStyle = '#ffbe30';
  ctx.lineWidth = 16;
  ctx.strokeRect(22, 22, 980, 980);
  ctx.strokeStyle = 'rgba(255, 43, 166, 0.78)';
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 42, 940, 940);

  // Crisp tarmac lettering
  ctx.fillStyle = 'rgba(235, 245, 255, 0.42)';
  ctx.font = '900 54px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HARBOR DRIFT PARK', 512, 120);
  ctx.fillStyle = 'rgba(0, 240, 255, 0.45)';
  ctx.fillText('APEX DRIFT ARENA', 512, 938);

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

    this.colliders = [];
    this.ramps = [];
    this.bottles = [];
    this.speedTraps = [];
    this.races = [];
    this.traffic = [];
    this.activeRace = null;

    // Persistent drift tire skidmarks ring buffer!
    this.skidMax = 320;
    this.skidIdx = 0;
    this.skidDummy = new THREE.Object3D();

    this._buildGroundAndRoads();
    this._buildMountAkinaTouge();
    this._buildDistrictsAndSkyscrapers();
    this._buildLandmarksAndBridges();
    this._buildStreetFurniture();
    this._buildRampsAndBottles();
    this._buildStreetEvents();
    this._buildSkidMarks();
    this._buildTraffic();
  }

  setVisible(vis) {
    this.group.visible = vis;
  }

  /**
   * Smooth C1-continuous 3D Terrain Heightmap!
   * Flat 0m across Downtown, Harbor Drift Park & Ring Expressway;
   * Smoothly climbs up to +14.0m across the NW Mount Akina Touge Hillside Pass!
   */
  getGroundHeight(x, z) {
    // Mount Akina Hillside Plateau centered at (-280, -280), radius ~126m
    if (x > -145 || z > -145 || x < -415 || z < -415) return 0;
    const ux = (x + 280) / 126; // -1 .. +1
    const uz = (z + 280) / 126;
    if (Math.abs(ux) >= 1 || Math.abs(uz) >= 1) return 0;
    const fx = 0.5 * (1 + Math.cos(Math.PI * ux));
    const fz = 0.5 * (1 + Math.cos(Math.PI * uz));
    // Smooth terraced mountain summit with natural rolling crest
    return 14.0 * Math.pow(fx * fz, 0.85);
  }

  /**
   * Surface normal for realistic uphill/downhill pitch & camber roll on the Mount Akina Touge!
   */
  getGroundNormal(x, z) {
    const eps = 1.5;
    const hL = this.getGroundHeight(x - eps, z);
    const hR = this.getGroundHeight(x + eps, z);
    const hD = this.getGroundHeight(x, z - eps);
    const hU = this.getGroundHeight(x, z + eps);
    const nx = hL - hR;
    const ny = 2 * eps;
    const nz = hD - hU;
    const len = Math.hypot(nx, ny, nz) || 1;
    return { x: nx / len, y: ny / len, z: nz / len };
  }

  _buildGroundAndRoads() {
    // 1. Dark reflective Tokyo Bay ocean around island city
    const waterGeo = new THREE.PlaneGeometry(2600, 2600);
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

    // 2. City island concrete base slab
    const islandGeo = new THREE.BoxGeometry(920, 3.0, 920);
    const islandMat = new THREE.MeshStandardMaterial({
      map: createCityBaseTexture(),
      color: '#262c3c',
      roughness: 0.82,
      metalness: 0.12,
    });
    const island = new THREE.Mesh(islandGeo, islandMat);
    island.position.y = -1.52;
    this.group.add(island);

    // 3. 1024x1024 PBR Wet Urban Asphalt with Rain Puddles RoughnessMap!
    const pbrNS = createCityAvenuePBR();
    pbrNS.map.repeat.set(1, 30);
    pbrNS.roughnessMap.repeat.set(1, 30);
    pbrNS.emissiveMap.repeat.set(1, 30);

    const pbrEW = createCityAvenuePBR();
    pbrEW.map.repeat.set(1, 30);
    pbrEW.roughnessMap.repeat.set(1, 30);
    pbrEW.emissiveMap.repeat.set(1, 30);

    this.roadMatNS = new THREE.MeshStandardMaterial({
      map: pbrNS.map,
      roughnessMap: pbrNS.roughnessMap,
      emissive: '#ffffff',
      emissiveMap: pbrNS.emissiveMap,
      emissiveIntensity: 0.72,
      color: '#d4def4',
      roughness: 0.92, // modulated by roughnessMap (dry ~0.68, rain puddles ~0.08 mirror!)
      metalness: 0.24,
      envMapIntensity: 1.35,
    });
    this.roadMatEW = new THREE.MeshStandardMaterial({
      map: pbrEW.map,
      roughnessMap: pbrEW.roughnessMap,
      emissive: '#ffffff',
      emissiveMap: pbrEW.emissiveMap,
      emissiveIntensity: 0.72,
      color: '#d4def4',
      roughness: 0.92,
      metalness: 0.24,
      envMapIntensity: 1.35,
    });

    const roadSpan = 868;
    for (const coord of CITY.ROADS) {
      const isOuter = Math.abs(coord) === 420;
      const w = isOuter ? CITY.RING_W : CITY.ROAD_W;

      // N-S avenue (split around Harbor Drift Park & Mount Akina Touge!)
      if (coord === 280) {
        const nsN = new THREE.PlaneGeometry(w, 574);
        nsN.rotateX(-Math.PI / 2);
        const mN = new THREE.Mesh(nsN, this.roadMatNS);
        mN.position.set(coord, 0.02, -147);
        this.group.add(mN);
      } else if (coord === -280) {
        const nsS = new THREE.PlaneGeometry(w, 574);
        nsS.rotateX(-Math.PI / 2);
        const mS = new THREE.Mesh(nsS, this.roadMatNS);
        mS.position.set(coord, 0.02, 147);
        this.group.add(mS);
      } else {
        const nsGeo = new THREE.PlaneGeometry(w, roadSpan);
        nsGeo.rotateX(-Math.PI / 2);
        const ns = new THREE.Mesh(nsGeo, this.roadMatNS);
        ns.position.set(coord, 0.02, 0);
        this.group.add(ns);
      }

      // E-W boulevard
      if (coord === 280) {
        const ewLeft = new THREE.PlaneGeometry(574, w);
        ewLeft.rotateX(-Math.PI / 2);
        ewLeft.rotateY(Math.PI / 2);
        const mL = new THREE.Mesh(ewLeft, this.roadMatEW);
        mL.position.set(-147, 0.03, coord);
        this.group.add(mL);
      } else if (coord === -280) {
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

    // 4. 1024x1024 Tokyo Shibuya Zebra Crosswalk Intersections (1 draw call via InstancedMesh!)
    const interTex = createIntersectionCrosswalkTexture();
    this.interMat = new THREE.MeshStandardMaterial({
      map: interTex,
      color: '#cfdcf2',
      roughness: 0.56,
      metalness: 0.16,
      envMapIntensity: 0.85,
    });
    const interGeo = new THREE.PlaneGeometry(CITY.ROAD_W + 2.0, CITY.ROAD_W + 2.0);
    interGeo.rotateX(-Math.PI / 2);
    const interList = [];
    for (const rx of CITY.ROADS) {
      for (const rz of CITY.ROADS) {
        if (rx === 280 && rz === 280) continue;
        if (rx === -280 && rz === -280) continue;
        interList.push([rx, rz]);
      }
    }
    const interInst = new THREE.InstancedMesh(interGeo, this.interMat, interList.length);
    const dummy = new THREE.Object3D();
    interList.forEach(([x, z], i) => {
      dummy.position.set(x, 0.052, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      interInst.setMatrixAt(i, dummy.matrix);
    });
    interInst.instanceMatrix.needsUpdate = true;
    this.group.add(interInst);

    // 5. HARBOR DRIFT PARK (High-contrast 254m x 254m FIA drift playground in SE!)
    const driftGeo = new THREE.PlaneGeometry(254, 254);
    driftGeo.rotateX(-Math.PI / 2);
    const driftMat = new THREE.MeshStandardMaterial({
      map: createDriftParkTexture(),
      roughness: 0.62,
      metalness: 0.10,
      envMapIntensity: 0.45,
    });
    const driftPad = new THREE.Mesh(driftGeo, driftMat);
    driftPad.position.set(280, 0.058, 280);
    this.group.add(driftPad);
  }

  /**
   * NEW v7 ELEVATED DISTRICT: MOUNT AKINA TOUGE HILLSIDE PASS (+14m 3D contoured hill + crisp 1024px Touge road + pine forest!)
   */
  _buildMountAkinaTouge() {
    const segs = 44;
    const size = 256;
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i) - 280;
      const wz = pos.getZ(i) - 280;
      pos.setY(i, this.getGroundHeight(wx, wz));
    }
    geo.computeVertexNormals();

    // 1024x1024 high-contrast Mount Akina hillside + paved Touge roads + FIA hairpin curbs!
    const tc = document.createElement('canvas');
    tc.width = 1024; tc.height = 1024;
    const ctx = tc.getContext('2d');
    const texRng = makeSeededRng(7099);

    // Deep dark mountain pine forest & rocky volcanic earth
    ctx.fillStyle = '#0d1b14';
    ctx.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 24000; i++) {
      const g = 18 + Math.floor(texRng() * 26);
      ctx.fillStyle = `rgba(${Math.floor(g * 0.5)},${g},${Math.floor(g * 0.65)},0.45)`;
      ctx.fillRect(texRng() * 1024, texRng() * 1024, 3, 3);
    }

    // Circular Touge Hairpin Drift Loop (radius 74m -> 296px) + Cross Pass Roads + Summit Plaza!
    const roadDark = '#151924';
    ctx.strokeStyle = roadDark;
    ctx.lineWidth = 86;
    ctx.beginPath(); ctx.arc(512, 512, 296, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = roadDark;
    ctx.fillRect(512 - 44, 0, 88, 1024);
    ctx.fillRect(0, 512 - 44, 1024, 88);
    ctx.beginPath(); ctx.arc(512, 512, 118, 0, Math.PI * 2); ctx.fill();

    // Crisp white edge lines & dashed yellow Touge centerlines on cross roads
    ctx.fillStyle = 'rgba(236, 244, 255, 0.85)';
    ctx.fillRect(512 - 40, 0, 5, 1024);
    ctx.fillRect(512 + 35, 0, 5, 1024);
    ctx.fillRect(0, 512 - 40, 1024, 5);
    ctx.fillRect(0, 512 + 35, 1024, 5);

    ctx.fillStyle = '#ffbe30';
    for (let p = 18; p < 1024; p += 46) {
      if (Math.abs(p - 512) > 120) {
        ctx.fillRect(510, p, 4, 24);
        ctx.fillRect(p, 510, 24, 4);
      }
    }

    // Circular Touge Ring white edges + dashed amber centerline + red/white FIA apex curbs!
    ctx.strokeStyle = 'rgba(236, 244, 255, 0.85)';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(512, 512, 256, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(512, 512, 336, 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = '#ffbe30';
    ctx.lineWidth = 6;
    ctx.setLineDash([28, 22]);
    ctx.beginPath(); ctx.arc(512, 512, 296, 0, Math.PI * 2); ctx.stroke();

    ctx.setLineDash([]);
    for (let a = 0; a < 32; a++) {
      ctx.strokeStyle = a % 2 === 0 ? '#e82438' : '#f2f6ff';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(512, 512, 114, (a / 32) * Math.PI * 2, ((a + 1) / 32) * Math.PI * 2);
      ctx.stroke();
    }

    const hillTex = new THREE.CanvasTexture(tc);
    hillTex.colorSpace = THREE.SRGBColorSpace;
    hillTex.anisotropy = 8;

    const hillMat = new THREE.MeshStandardMaterial({
      map: hillTex,
      roughness: 0.86,
      metalness: 0.08,
      envMapIntensity: 0.24,
    });
    const hill = new THREE.Mesh(geo, hillMat);
    hill.position.set(-280, 0.04, -280);
    this.group.add(hill);

    // Crisp elevated Touge Hairpin Road Markings (glowing cyan/amber guide posts along the ring & summit!)
    const postGeo = new THREE.BoxGeometry(0.32, 1.25, 0.32);
    const postMat = new THREE.MeshBasicMaterial({ color: '#ffbe30' });
    const postCoords = [];
    for (let a = 0; a < 28; a++) {
      const ang = (a / 28) * Math.PI * 2;
      const px = -280 + Math.cos(ang) * 86;
      const pz = -280 + Math.sin(ang) * 86;
      if (Math.abs(px + 280) < 15 || Math.abs(pz + 280) < 15) continue;
      postCoords.push([px, this.getGroundHeight(px, pz) + 0.65, pz]);
    }
    const postInst = new THREE.InstancedMesh(postGeo, postMat, postCoords.length);
    const dummy = new THREE.Object3D();
    postCoords.forEach(([x, y, z], i) => {
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      postInst.setMatrixAt(i, dummy.matrix);
    });
    postInst.instanceMatrix.needsUpdate = true;
    this.group.add(postInst);

    // Japanese Mountain Pine Trees on the hillside slopes (2 draw calls total!)
    const rng = makeSeededRng(8812);
    const pineSpots = [];
    for (let i = 0; i < 65; i++) {
      const lx = (rng() - 0.5) * 230;
      const lz = (rng() - 0.5) * 230;
      const distC = Math.hypot(lx, lz);
      // Keep roads, summit plaza & circular touge ring clear of trees!
      if (Math.abs(lx) < 17 || Math.abs(lz) < 17 || (distC > 56 && distC < 90) || distC < 34) continue;
      const wx = lx - 280;
      const wz = lz - 280;
      const wy = this.getGroundHeight(wx, wz);
      if (wy > 0.6) pineSpots.push([wx, wy, wz, 0.8 + rng() * 0.6]);
    }
    const pTrunk = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.28, 0.42, 3.2, 6),
      new THREE.MeshStandardMaterial({ color: '#3b2b20', roughness: 0.9 }),
      pineSpots.length
    );
    const pCrown = new THREE.InstancedMesh(
      new THREE.ConeGeometry(2.6, 8.8, 7),
      new THREE.MeshStandardMaterial({ color: '#143824', roughness: 0.78 }),
      pineSpots.length
    );
    pineSpots.forEach(([x, y, z, sc], i) => {
      dummy.position.set(x, y + 1.5 * sc, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      pTrunk.setMatrixAt(i, dummy.matrix);
      dummy.position.set(x, y + 5.8 * sc, z);
      dummy.updateMatrix();
      pCrown.setMatrixAt(i, dummy.matrix);
    });
    pTrunk.instanceMatrix.needsUpdate = true;
    pCrown.instanceMatrix.needsUpdate = true;
    this.group.add(pTrunk, pCrown);

    // Scenic glowing Summit Archway at (-280, +14m, -280) overlooking Tokyo skyline!
    const archMat = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    const arch = new THREE.Mesh(new THREE.TorusGeometry(10.5, 0.32, 8, 28, Math.PI), archMat);
    arch.position.set(-280, this.getGroundHeight(-280, -280) + 0.5, -280);
    this.group.add(arch);
  }

  _buildDistrictsAndSkyscrapers() {
    const rng = makeSeededRng(7741);

    // 4 HD 1024x1024 architectural reflective glass skyscraper materials (only 4 draw calls!)
    this.buildingMats = [];
    for (let v = 0; v < 4; v++) {
      const { map, emissiveMap } = createBuildingTexture(v, 0.50);
      map.repeat.set(1.2, 2.2);
      emissiveMap.repeat.set(1.2, 2.2);
      this.buildingMats.push(
        new THREE.MeshStandardMaterial({
          map,
          emissive: '#ffffff',
          emissiveMap,
          emissiveIntensity: 0.94,
          roughness: 0.16,
          metalness: 0.80,
          envMapIntensity: 1.55,
        })
      );
    }

    // Street-level Tokyo Neon Storefront Podium Material (1 draw call for entire Downtown!)
    const storeTex = createStorefrontPodiumTexture();
    storeTex.map.repeat.set(1.0, 1.0);
    storeTex.emissiveMap.repeat.set(1.0, 1.0);
    this.storeMat = new THREE.MeshStandardMaterial({
      map: storeTex.map,
      emissive: '#ffffff',
      emissiveMap: storeTex.emissiveMap,
      emissiveIntensity: 0.92,
      roughness: 0.24,
      metalness: 0.45,
      envMapIntensity: 1.15,
    });

    const buckets = [[], [], [], []];
    const podiumList = [];
    const setbackList = [];
    const crownList = [];
    const spireList = [];
    const beaconList = [];
    const sidewalkList = [];

    for (let bx = 0; bx < 6; bx++) {
      for (let bz = 0; bz < 6; bz++) {
        const cx = -350 + bx * 140;
        const cz = -350 + bz * 140;

        // Skip Harbor Drift Park (SE 2x2) & Mount Akina Touge (NW 2x2)
        if (bx >= 4 && bz >= 4) continue;
        if (bx <= 1 && bz <= 1) continue;

        sidewalkList.push({ x: cx, z: cz, w: 112, d: 112 });

        const isDowntown = bx >= 2 && bx <= 3 && bz >= 2 && bz <= 3;
        const subOffsets = isDowntown
          ? [[-26, -26, 42, 42], [26, -26, 42, 42], [-26, 26, 42, 42], [26, 26, 42, 42]]
          : [[-26, 0, 42, 84], [26, 0, 42, 84]];

        for (const [ox, oz, bw, bd] of subOffsets) {
          const tx = cx + ox;
          const tz = cz + oz;
          const bh = isDowntown ? (62 + rng() * 88) : (32 + rng() * 54);
          const vIdx = Math.floor(rng() * 4);
          const podH = 9.5;

          // Street-level Tokyo Neon Storefront Podium (bottom 9.5m!)
          podiumList.push({ x: tx, z: tz, w: bw + 1.4, h: podH, d: bd + 1.4 });
          // Main HD reflective glass tower sitting cleanly atop podium
          buckets[vIdx].push({ x: tx, y: podH + (bh - podH) * 0.5, z: tz, w: bw, h: bh - podH, d: bd });
          crownList.push({ x: tx, y: bh + 0.35, z: tz, w: bw + 0.5, d: bd + 0.5 });

          // Architectural upper penthouse setback + communications spire + red warning beacon on tall towers!
          if (bh > 78) {
            const setH = 14 + rng() * 14;
            setbackList.push({ x: tx, y: bh + setH * 0.5, z: tz, w: bw * 0.62, h: setH, d: bd * 0.62 });
            spireList.push({ x: tx, y: bh + setH + 9, z: tz });
            beaconList.push({ x: tx, y: bh + setH + 18.2, z: tz });
          }

          this.colliders.push({
            minX: tx - (bw + 1.4) * 0.5,
            maxX: tx + (bw + 1.4) * 0.5,
            minZ: tz - (bd + 1.4) * 0.5,
            maxZ: tz + (bd + 1.4) * 0.5,
          });
        }
      }
    }

    const dummy = new THREE.Object3D();
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);

    // Instanced sidewalks
    const swMat = new THREE.MeshStandardMaterial({ color: '#262d3f', roughness: 0.80, metalness: 0.14 });
    const swInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.28, 1), swMat, sidewalkList.length);
    sidewalkList.forEach((s, i) => {
      dummy.position.set(s.x, 0.14, s.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(s.w, 1, s.d); dummy.updateMatrix();
      swInst.setMatrixAt(i, dummy.matrix);
    });
    swInst.instanceMatrix.needsUpdate = true;
    this.group.add(swInst);

    // Instanced Street-Level Neon Storefront Podiums (1 draw call!)
    const podInst = new THREE.InstancedMesh(boxGeo, this.storeMat, podiumList.length);
    podiumList.forEach((p, i) => {
      dummy.position.set(p.x, p.h * 0.5, p.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(p.w, p.h, p.d); dummy.updateMatrix();
      podInst.setMatrixAt(i, dummy.matrix);
    });
    podInst.instanceMatrix.needsUpdate = true;
    this.group.add(podInst);

    // Instanced HD Glass Skyscrapers (4 draw calls!)
    for (let v = 0; v < 4; v++) {
      const list = buckets[v];
      if (!list.length) continue;
      const inst = new THREE.InstancedMesh(boxGeo, this.buildingMats[v], list.length);
      list.forEach((b, i) => {
        dummy.position.set(b.x, b.y, b.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(b.w, b.h, b.d); dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      this.group.add(inst);
    }

    // Instanced Upper Penthouse Setbacks, Crowns, Spires & Red Aviation Beacons
    if (setbackList.length) {
      const setInst = new THREE.InstancedMesh(boxGeo, this.buildingMats[0], setbackList.length);
      setbackList.forEach((b, i) => {
        dummy.position.set(b.x, b.y, b.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(b.w, b.h, b.d); dummy.updateMatrix();
        setInst.setMatrixAt(i, dummy.matrix);
      });
      setInst.instanceMatrix.needsUpdate = true;
      this.group.add(setInst);
    }

    this.crownMat = new THREE.MeshBasicMaterial({ color: '#cceeff' });
    const crownInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.72, 1), this.crownMat, crownList.length);
    crownList.forEach((c, i) => {
      dummy.position.set(c.x, c.y, c.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(c.w, 1, c.d); dummy.updateMatrix();
      crownInst.setMatrixAt(i, dummy.matrix);
    });
    crownInst.instanceMatrix.needsUpdate = true;
    this.group.add(crownInst);

    if (spireList.length) {
      const spireMat = new THREE.MeshStandardMaterial({ color: '#9ab0cc', metalness: 0.8, roughness: 0.25 });
      const spireInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.14, 0.42, 18, 6), spireMat, spireList.length);
      const beaconInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.62, 6, 6), new THREE.MeshBasicMaterial({ color: '#ff2842' }), beaconList.length);
      spireList.forEach((s, i) => {
        dummy.position.set(s.x, s.y, s.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
        spireInst.setMatrixAt(i, dummy.matrix);
      });
      beaconList.forEach((b, i) => {
        dummy.position.set(b.x, b.y, b.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
        beaconInst.setMatrixAt(i, dummy.matrix);
      });
      spireInst.instanceMatrix.needsUpdate = true;
      beaconInst.instanceMatrix.needsUpdate = true;
      this.group.add(spireInst, beaconInst);
    }

    // 3-Color Harbor Shipping Container Stacks around Harbor Drift Park!
    const contSpecs = [
      { col: '#c9382b', items: [[396, 3.5, 210, 12, 7, 32], [396, 10.5, 210, 12, 7, 28], [210, 3.5, 396, 32, 7, 12]] },
      { col: '#1f64b8', items: [[396, 3.5, 345, 12, 7, 32], [345, 3.5, 396, 32, 7, 12], [345, 10.5, 396, 26, 7, 12]] },
      { col: '#d89b1e', items: [[396, 10.5, 345, 12, 7, 24], [210, 10.5, 396, 24, 7, 12]] },
    ];
    for (const grp of contSpecs) {
      const inst = new THREE.InstancedMesh(
        boxGeo,
        new THREE.MeshStandardMaterial({ color: grp.col, roughness: 0.55, metalness: 0.35 }),
        grp.items.length
      );
      grp.items.forEach(([x, y, z, w, h, d], i) => {
        dummy.position.set(x, y, z); dummy.rotation.set(0, 0, 0); dummy.scale.set(w, h, d); dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
        if (y < 6) this.colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
      });
      inst.instanceMatrix.needsUpdate = true;
      this.group.add(inst);
    }
  }

  /**
   * Iconic City Landmarks: Tokyo Rainbow Suspension Bridge Arch, Japanese Expressway Gantries,
   * Harbor Drift Park Stadium Floodlight Towers & Shibuya Neon Billboards!
   */
  _buildLandmarksAndBridges() {
    // 1. Tokyo Rainbow Suspension Bridge Portals over East Ring Expressway (x = 420)
    const steelMat = new THREE.MeshStandardMaterial({ color: '#d8e4f6', metalness: 0.65, roughness: 0.28, emissive: '#142442' });
    this.bridgeGlowMat = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    for (const bz of [-160, 80]) {
      const bg = new THREE.Group();
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-16.5, 0, 0),
        new THREE.Vector3(-15.0, 28, 0),
        new THREE.Vector3(0, 44, 0),
        new THREE.Vector3(15.0, 28, 0),
        new THREE.Vector3(16.5, 0, 0),
      ]);
      const arch = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.95, 8, false), steelMat);
      const neon = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.28, 6, false), this.bridgeGlowMat);
      neon.position.y = 0.75;
      bg.add(arch, neon);
      bg.position.set(420, 0, bz);
      this.group.add(bg);
    }

    // 2. Overhead Japanese Green Expressway Gantry Signs!
    const trussMat = new THREE.MeshStandardMaterial({ color: '#455269', metalness: 0.74, roughness: 0.42 });
    const gantries = [
      { x: 0,    z: -42,  ry: 0,           title: 'SHUTO DOWNTOWN', sub: 'TOUGE PASS ◀ · DRIFT PARK ▶', col: '#00965e' },
      { x: 140,  z: 105,  ry: 0,           title: 'HARBOR DRIFT',   sub: 'OPEN ARENA · FREE DRIFT',     col: '#0068ba' },
      { x: -140, z: -105, ry: 0,           title: 'MOUNT AKINA',    sub: 'TOUGE PASS · 14M SUMMIT ▲',   col: '#00965e' },
      { x: 420,  z: -40,  ry: 0,           title: 'APEX RING C1',   sub: 'SPEED TRAP · 350+ KM/H',      col: '#0068ba' },
    ];
    for (const gd of gantries) {
      const gg = new THREE.Group();
      const postGeo = new THREE.BoxGeometry(0.55, 11.2, 0.55);
      const lp = new THREE.Mesh(postGeo, trussMat); lp.position.set(-12.4, 5.6, 0);
      const rp = new THREE.Mesh(postGeo, trussMat); rp.position.set( 12.4, 5.6, 0);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(25.4, 0.7, 0.6), trussMat); beam.position.set(0, 10.8, 0);
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(13.2, 3.2),
        new THREE.MeshBasicMaterial({ map: createHighwaySignTexture(gd.title, gd.sub, gd.col), side: THREE.DoubleSide })
      );
      sign.position.set(0, 10.6, 0.35);
      gg.add(lp, rp, beam, sign);
      gg.position.set(gd.x, 0, gd.z);
      gg.rotation.y = gd.ry;
      this.group.add(gg);
    }

    // 3. Harbor Drift Park 4 Stadium Floodlight Towers!
    const glows = getSharedGlowTextures();
    const poleMat = new THREE.MeshStandardMaterial({ color: '#39455c', metalness: 0.78, roughness: 0.34 });
    const floodCorners = [[165, 165], [395, 165], [165, 395], [395, 395]];
    for (const [fx, fz] of floodCorners) {
      const fg = new THREE.Group();
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.65, 28, 8), poleMat);
      mast.position.y = 14;
      const bank = new THREE.Mesh(new THREE.BoxGeometry(6.5, 2.2, 0.8), new THREE.MeshBasicMaterial({ color: '#eef7ff' }));
      bank.position.y = 28.2;
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glows.white, color: '#bfe6ff', transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      halo.position.y = 28.2;
      halo.scale.set(16, 16, 1);
      fg.add(mast, bank, halo);
      fg.position.set(fx, 0, fz);
      fg.lookAt(280, 0, 280);
      this.group.add(fg);
    }

    // 4. Shibuya Central Intersection Neon Billboards (facing cleanly into intersection, never mirrored!)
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

  /**
   * Street-level Realism: Glowing Outer Neon Guardrails, Curved Streetlamps with Warm Halos & Urban Roadside Trees!
   */
  _buildStreetFurniture() {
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

    // Instanced Streetlamps + Overhead Arms + Warm Light Heads along all main boulevards!
    const poleMat = new THREE.MeshStandardMaterial({ color: '#3b465c', metalness: 0.78, roughness: 0.34 });
    this.lampMat = new THREE.MeshBasicMaterial({ color: '#ffe6a3' });
    const poles = [];
    for (const rx of [-280, -140, 0, 140, 280]) {
      for (let z = -370; z <= 370; z += 70) {
        if (rx === 280 && z >= 145) continue;
        if (rx === -280 && z <= -145) continue;
        if (CITY.ROADS.some((r) => Math.abs(z - r) < 18)) continue;
        poles.push([rx - 12.2, z,  1]);
        poles.push([rx + 12.2, z, -1]);
      }
    }
    const poleInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.24, 9.4, 0.24), poleMat, poles.length);
    const armInst  = new THREE.InstancedMesh(new THREE.BoxGeometry(3.2, 0.18, 0.18), poleMat, poles.length);
    const headInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.4, 0.20, 0.52), this.lampMat, poles.length);
    const dummy = new THREE.Object3D();
    poles.forEach(([px, pz, side], i) => {
      dummy.position.set(px, 4.7, pz); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      poleInst.setMatrixAt(i, dummy.matrix);
      dummy.position.set(px + side * 1.4, 9.3, pz); dummy.updateMatrix();
      armInst.setMatrixAt(i, dummy.matrix);
      dummy.position.set(px + side * 2.5, 9.18, pz); dummy.updateMatrix();
      headInst.setMatrixAt(i, dummy.matrix);
    });
    poleInst.instanceMatrix.needsUpdate = true;
    armInst.instanceMatrix.needsUpdate = true;
    headInst.instanceMatrix.needsUpdate = true;
    this.group.add(poleInst, armInst, headInst);

    // Instanced Urban Roadside Trees along Downtown sidewalks (makes street level feel alive!)
    const trees = [];
    for (const rx of [-140, 0, 140]) {
      for (let z = -315; z <= 315; z += 70) {
        if (CITY.ROADS.some((r) => Math.abs(z - r) < 22)) continue;
        trees.push([rx - 13.8, z]);
        trees.push([rx + 13.8, z]);
      }
    }
    const tTrunk = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.18, 0.28, 3.2, 6),
      new THREE.MeshStandardMaterial({ color: '#453226', roughness: 0.9 }),
      trees.length
    );
    const tLeaf = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(2.1, 1),
      new THREE.MeshStandardMaterial({ color: '#1b5a3a', roughness: 0.72 }),
      trees.length
    );
    trees.forEach(([tx, tz], i) => {
      dummy.position.set(tx, 1.6, tz); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      tTrunk.setMatrixAt(i, dummy.matrix);
      dummy.position.set(tx, 4.4, tz); dummy.scale.set(1.05, 1.15, 1.05); dummy.updateMatrix();
      tLeaf.setMatrixAt(i, dummy.matrix);
    });
    tTrunk.instanceMatrix.needsUpdate = true;
    tLeaf.instanceMatrix.needsUpdate = true;
    this.group.add(tTrunk, tLeaf);
  }

  _buildRampsAndBottles() {
    const rampTex = createRampTexture();
    const rampMat = new THREE.MeshBasicMaterial({ map: rampTex, side: THREE.DoubleSide });
    const rampSideMat = new THREE.MeshStandardMaterial({ color: '#0c2340', metalness: 0.7, roughness: 0.3 });
    const edgeMat = new THREE.MeshBasicMaterial({ color: '#00f2ff' });

    const rampSpecs = [
      { x: 0,    z: -70,  yaw: 0 },
      { x: 280,  z: 245,  yaw: 0 },
      { x: 245,  z: 320,  yaw: Math.PI / 2 },
      { x: -280, z: -260, yaw: 0 }, // Mount Akina Summit Mega Jump Ramp!
      { x: 420,  z: -80,  yaw: 0 },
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
      const baseY = this.getGroundHeight(rs.x, rs.z);
      const g = new THREE.Group();
      const body = new THREE.Mesh(sideGeo, rampSideMat);
      const deck = new THREE.Mesh(deckGeo, rampMat);
      deck.position.set(0, 1.18, 0);
      deck.rotation.x = -Math.PI / 2 + slopeAng;
      const lip = new THREE.Mesh(lipGeo, edgeMat);
      lip.position.set(0, 2.36, -6.25);
      g.add(body, deck, lip);
      g.position.set(rs.x, baseY, rs.z);
      g.rotation.y = rs.yaw;
      this.group.add(g);
      this.ramps.push({
        x: rs.x,
        z: rs.z,
        baseY,
        yaw: rs.yaw,
        width: 4.4,
        length: 12.5,
        height: 2.35,
        mesh: g,
        triggered: false,
      });
    }

    // 18 Floating Respawning Nitro Bottles around Downtown, Touge Summit, Drift Park & Ring!
    const glows = getSharedGlowTextures();
    const blueMat = new THREE.MeshStandardMaterial({ color: '#00d4ff', emissive: '#0099ff', emissiveIntensity: 0.9, metalness: 0.5, roughness: 0.2 });
    const goldMat = new THREE.MeshStandardMaterial({ color: '#ffd000', emissive: '#ff8800', emissiveIntensity: 0.95, metalness: 0.7, roughness: 0.15 });
    const bodyGeo = new THREE.CylinderGeometry(0.32, 0.32, 1.05, 10);
    const bottleSpots = [
      [0, -35, false], [0, -180, true], [0, 180, false], [140, 0, false], [-140, 0, true],
      [280, 200, true], [330, 280, false], [230, 330, true], [320, 350, false],
      [-280, -280, true], [-280, -205, false], [-210, -280, true],
      [420, 0, true], [-420, 0, true], [0, -420, true], [0, 420, true],
      [280, -140, false], [-280, 140, false],
    ];
    for (const [bx, bz, gold] of bottleSpots) {
      const by = this.getGroundHeight(bx, bz);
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
      g.position.set(bx, by + 1.05, bz);
      this.group.add(g);
      this.bottles.push({ x: bx, z: bz, baseX: bx, baseZ: bz, baseY: by, gold, collected: false, respawnTimer: 0, mesh: g });
    }
  }

  _buildStreetEvents() {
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
        id: 'akina_touge_run',
        name: 'MOUNT AKINA TOUGE RUN',
        reward: 2600,
        startX: -140,
        startZ: -165,
        checkpoints: [
          [-210, -280], [-280, -280], [-350, -280], [-280, -355], [-210, -280], [-280, -140], [-140, -140],
        ],
      },
      {
        id: 'apex_ring_run',
        name: 'APEX RING EXPRESSWAY',
        reward: 3000,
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
      const sy = this.getGroundHeight(def.startX, def.startZ);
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
      g.position.set(def.startX, sy, def.startZ);
      this.group.add(g);
      this.races.push({ ...def, beacon: g });
    }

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

    const trapDefs = [
      { x: 0,    z: -420, yaw: Math.PI / 2, name: 'NORTH RING TRAP' },
      { x: 420,  z: -210, yaw: 0,           name: 'RAINBOW BRIDGE TRAP' },
      { x: -420, z: 210,  yaw: 0,           name: 'WEST BAY TRAP' },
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

  /**
   * Real Persistent Drift Tire Skidmarks Pool (1 draw call via InstancedMesh!)
   */
  _buildSkidMarks() {
    this.skidMax = 420;
    const geo = new THREE.PlaneGeometry(0.40, 2.25);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: '#06070a',
      transparent: true,
      opacity: 0.54,
      depthWrite: false,
    });
    this.skidInst = new THREE.InstancedMesh(geo, mat, this.skidMax);
    this.skidInst.frustumCulled = false;
    // Hide all unused marks beneath ground initially
    this.skidDummy.position.set(0, -50, 0);
    this.skidDummy.scale.set(0.01, 0.01, 0.01);
    this.skidDummy.updateMatrix();
    for (let i = 0; i < this.skidMax; i++) {
      this.skidInst.setMatrixAt(i, this.skidDummy.matrix);
    }
    this.skidInst.instanceMatrix.needsUpdate = true;
    this.group.add(this.skidInst);
  }

  addSkidMark(x, y, z, heading) {
    if (!this.skidInst) return;
    this.skidDummy.position.set(x, y + 0.075, z);
    this.skidDummy.rotation.set(0, heading, 0);
    this.skidDummy.scale.set(1, 1, 1);
    this.skidDummy.updateMatrix();
    this.skidInst.setMatrixAt(this.skidIdx, this.skidDummy.matrix);
    this.skidIdx = (this.skidIdx + 1) % this.skidMax;
    this.skidInst.instanceMatrix.needsUpdate = true;
  }

  _buildTraffic() {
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
      const spec = TRAFFIC_TYPES[idx % 4];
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
    this.interMat.color.set(t.asphaltTint);
    this.neonRailMatA.color.set(t.neonA);
    this.neonRailMatB.color.set(t.neonB);
    this.bridgeGlowMat.color.set(t.neonA);
    this.lampMat.color.set(t.lampColor);
    this.crownMat.color.set(t.id === 'sunset' ? '#ffe0b5' : '#d6f2ff');
    const emInt = t.id === 'night' ? 0.94 : t.id === 'sunset' ? 0.45 : 0.30;
    for (const m of this.buildingMats) m.emissiveIntensity = emInt;
    this.storeMat.emissiveIntensity = t.id === 'night' ? 0.94 : 0.42;
    this.roadMatNS.emissiveIntensity = t.id === 'night' ? 0.72 : 0.25;
    this.roadMatEW.emissiveIntensity = t.id === 'night' ? 0.72 : 0.25;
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
      b.mesh.position.set(b.x, b.baseY + 1.05, b.z);
      b.mesh.visible = true;
    }
    for (const t of this.speedTraps) t.cooldown = 0;
    if (this.skidInst) {
      this.skidDummy.position.set(0, -50, 0);
      this.skidDummy.scale.set(0.01, 0.01, 0.01);
      this.skidDummy.updateMatrix();
      for (let i = 0; i < this.skidMax; i++) this.skidInst.setMatrixAt(i, this.skidDummy.matrix);
      this.skidInst.instanceMatrix.needsUpdate = true;
      this.skidIdx = 0;
    }
  }

  update(dt, time, playerX, playerZ, speedKmh, callbacks) {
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
      t.rig.root.position.set(t.x, this.getGroundHeight(t.x, t.z), t.z);
    }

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
      if (d2 < 81) {
        b.x += dx * Math.min(1, dt * 6.5);
        b.z += dz * Math.min(1, dt * 6.5);
      }
      const gy = this.getGroundHeight(b.x, b.z);
      b.mesh.position.set(b.x, gy + 1.05 + Math.sin(time * 4.2 + b.baseX) * 0.22, b.z);
      b.mesh.rotation.y += dt * 3.2;

      if (d2 < 9.5) {
        b.collected = true;
        b.respawnTimer = 18;
        b.mesh.visible = false;
        callbacks.onBottle?.(b);
      }
    }

    for (const st of this.speedTraps) {
      if (st.cooldown > 0) st.cooldown -= dt;
      const dist = Math.hypot(playerX - st.x, playerZ - st.z);
      if (st.cooldown <= 0 && dist < 12.5 && speedKmh > 120) {
        st.cooldown = 12;
        callbacks.onSpeedTrap?.(st, Math.round(speedKmh));
      }
    }

    if (!this.activeRace) {
      for (const r of this.races) {
        r.beacon.visible = true;
        r.beacon.rotation.y = time * 1.4;
        if (Math.hypot(playerX - r.startX, playerZ - r.startZ) < 6.5) {
          this.activeRace = { race: r, cpIdx: 0, timer: 0 };
          for (const o of this.races) o.beacon.visible = false;
          const [cx, cz] = r.checkpoints[0];
          this.checkpointGroup.position.set(cx, this.getGroundHeight(cx, cz), cz);
          this.checkpointGroup.visible = true;
          callbacks.onRaceStart?.(r);
          break;
        }
      }
    } else {
      this.activeRace.timer += dt;
      this.checkpointGroup.rotation.y = time * 2.2;
      const [cx, cz] = this.activeRace.race.checkpoints[this.activeRace.cpIdx];
      if (Math.hypot(playerX - cx, playerZ - cz) < 10.5) {
        this.activeRace.cpIdx++;
        if (this.activeRace.cpIdx >= this.activeRace.race.checkpoints.length) {
          const finished = this.activeRace;
          this.activeRace = null;
          this.checkpointGroup.visible = false;
          for (const o of this.races) o.beacon.visible = true;
          callbacks.onRaceComplete?.(finished.race, finished.timer);
        } else {
          const [nx, nz] = this.activeRace.race.checkpoints[this.activeRace.cpIdx];
          this.checkpointGroup.position.set(nx, this.getGroundHeight(nx, nz), nz);
          callbacks.onCheckpoint?.(this.activeRace.cpIdx, this.activeRace.race.checkpoints.length);
        }
      }
    }
  }

  resolveCollisions(x, z, radius = 1.55) {
    let nx = x;
    let nz = z;
    let hit = false;
    let hitNx = 0;
    let hitNz = 0;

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

  sampleRamp(x, z) {
    for (const r of this.ramps) {
      const dx = x - r.x;
      const dz = z - r.z;
      const cosY = Math.cos(-r.yaw);
      const sinY = Math.sin(-r.yaw);
      const lx = dx * cosY - dz * sinY;
      const lz = dx * sinY + dz * cosY;
      if (Math.abs(lx) < r.width * 0.52) {
        const rel = (r.length * 0.5) - lz;
        if (rel >= 0 && rel <= r.length + 1.8) {
          return { ramp: r, rel, lx, y: r.baseY + Math.min(r.height, (rel / r.length) * r.height) };
        }
      }
    }
    return null;
  }

  getDistrictName(x, z) {
    if (x > 130 && z > 130) return 'HARBOR DRIFT PARK';
    if (x < -130 && z < -130) return 'MOUNT AKINA TOUGE';
    if (Math.abs(x) > 370 || Math.abs(z) > 370) return 'APEX RING EXPRESSWAY';
    if (Math.abs(x) < 165 && Math.abs(z) < 165) return 'TOKYO DOWNTOWN';
    return 'SHUTO BAY DISTRICT';
  }
}
