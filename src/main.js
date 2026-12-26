// MIDNIGHT APEX 3D — App controller, Shockwave double-tap, realistic engine audio & 8-car garage

import {
  CARS,
  DEFAULT_SETTINGS,
  MODES,
  PAINT_SWATCHES,
  RIM_STYLES,
  THEMES,
  UNDERGLOW_COLORS,
  UPGRADE_COSTS,
} from './config.js';
import { GameEngine } from './engine.js';
import { SoundEngine } from './audio.js';
import { loadCustomGLBCar } from './cars.js';

const SAVE_KEY = 'midnight_apex_3d_v6';
const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

function loadSave() {
  const defaults = {
    credits: 2000,
    bestScore: 0,
    bestDistKm: 0,
    selectedCar: 'ferrari_laferrari',
    customs: {},
    settings: { ...DEFAULT_SETTINGS, autoGas: isTouchDevice, showTouch: 'auto' },
  };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    const merged = {
      ...defaults,
      ...parsed,
      settings: { ...defaults.settings, ...(parsed.settings || {}) },
      customs: parsed.customs || {},
    };
    if (!CARS.some((c) => c.id === merged.selectedCar)) merged.selectedCar = CARS[0].id;
    if (!MODES.some((m) => m.id === merged.settings.mode)) merged.settings.mode = 'openworld';
    return merged;
  } catch {
    return defaults;
  }
}

const save = loadSave();
function persist() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* ignore */ }
}

function getCarCustom(carId) {
  const spec = CARS.find((c) => c.id === carId) || CARS[0];
  if (!save.customs[carId]) {
    const paintHex = PAINT_SWATCHES.find((p) => p.id === spec.defaultPaint)?.hex || 'stock';
    save.customs[carId] = {
      paintHex,
      rimStyle: spec.defaultRim || 'stock',
      glowId: spec.defaultGlow || 'off',
      upgrades: { engine: 0, turbo: 0, handling: 0, brakes: 0 },
    };
  }
  return save.customs[carId];
}

const $ = (id) => document.getElementById(id);
const canvasWrap = $('canvas-wrap');
const garageUi = $('garage-ui');
const raceUi = $('race-ui');
const speedLines = $('speed-lines');
const damageFlash = $('damage-flash');
const nitroVignette = $('nitro-vignette');
const countdownBanner = $('countdown-banner');
const popupToast = $('popup-toast');
const settingsModal = $('settings-modal');
const pauseModal = $('pause-modal');
const resultModal = $('result-modal');
const touchControls = $('touch-controls');
const touchSteerButtons = $('touch-steer-buttons');
const touchSteerSlider = $('touch-steer-slider');
const sliderKnob = $('slider-knob');
const keyHint = $('key-hint');
const btnNitro = $('btn-nitro');
const carLoadingEl = $('car-loading');

let toastTimer = null;
let damageTimer = null;
let lastNitroTapMs = 0;
let activeCarLoadPromise = Promise.resolve();
let carLoadUiSeq = 0;

function showToast(text, color = '#00f0ff', ms = 1150) {
  popupToast.textContent = text;
  popupToast.style.color = color;
  popupToast.style.borderColor = color;
  popupToast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { popupToast.hidden = true; }, ms);
}

const sound = new SoundEngine();
sound.setMuted(Boolean(save.settings.muted));

const engine = new GameEngine(canvasWrap, {
  onCountdown(step) {
    sound.unlock();
    if (step > 0) {
      countdownBanner.textContent = String(step);
      countdownBanner.hidden = false;
      sound.playBeep(false);
    } else {
      countdownBanner.textContent = 'GO!';
      countdownBanner.hidden = false;
      sound.playBeep(true);
      setTimeout(() => { countdownBanner.hidden = true; }, 650);
    }
  },
  onOvertake({ pos }) {
    sound.playPickup(pos === 1);
    showToast(pos === 1 ? '🏆 1ST PLACE!' : `⚡ OVERTAKE! POS ${pos}/6`, pos === 1 ? '#ffd033' : '#00f0ff', 1000);
  },
  onNearMiss({ pts, combo }) {
    sound.playNearMiss(combo);
    showToast(`NEAR MISS +${pts}  ×${combo}`, combo >= 4 ? '#ff2ba6' : '#00f0ff', 1000);
  },
  onShockwave() {
    sound.playShockwaveBoom();
    showToast('⚡ SHOCKWAVE! ⚡', '#f04bff', 1200);
  },
  onKnockdown({ count }) {
    sound.playCrash(0.65);
    showToast(`💥 KNOCKDOWN! +500 (×${count})`, '#ff5cf4', 1100);
  },
  onJump() {
    sound.playJumpLaunch();
    showToast('🚀 AIRTIME!', '#00f2ff', 900);
  },
  onLanding({ pts, airTime, impactStrength }) {
    sound.playLandingThud(impactStrength || 1.0);
    if (airTime >= 0.32) {
      showToast(`AIRTIME ${airTime.toFixed(1)}s  +${pts}`, '#38ef7d', 950);
    }
  },
  onPickup({ gold, add }) {
    sound.playPickup(gold);
    showToast(gold ? `GOLD NITRO +${add}%` : `NITRO +${add}%`, gold ? '#ffd033' : '#00f2ff', 750);
  },
  onCrash(severity) {
    sound.playCrash(severity);
    damageFlash.style.opacity = String(Math.min(0.95, 0.35 + severity * 0.6));
    clearTimeout(damageTimer);
    damageTimer = setTimeout(() => { damageFlash.style.opacity = '0'; }, 180);
  },
  onFinish({ won, reason, pos, time }) {
    const snap = engine.getHudSnapshot();
    const earned = Math.max(
      200,
      Math.floor(snap.score * 0.14 + snap.distanceKm * 130 + snap.nearMisses * 60 + snap.knockdowns * 120 + (won ? 1200 : pos <= 3 ? 600 : 0))
    );
    save.credits += earned;
    const isNewBest = snap.score > save.bestScore;
    if (isNewBest) save.bestScore = snap.score;
    if (snap.distanceKm > save.bestDistKm) save.bestDistKm = snap.distanceKm;
    persist();

    if (won || (snap.mode === 'race' && pos <= 3)) sound.playVictory();

    $('result-badge').hidden = !isNewBest;
    if (snap.mode === 'race') {
      const ord = ['1ST', '2ND', '3RD', '4TH', '5TH', '6TH'][(pos || 1) - 1] || `#${pos}`;
      $('result-title').textContent = won ? '🏆 1ST PLACE!' : `FINISHED ${ord}`;
      $('result-sub').textContent = `${engine.playerCar?.spec?.name || 'CAR'} · ${time.toFixed(1)}s · ${THEMES[engine.themeId].name}`;
    } else {
      $('result-title').textContent = reason === 'crash' ? 'TOTALED' : 'RUN COMPLETE';
      $('result-sub').textContent = `${engine.playerCar?.spec?.name || 'CAR'} · ${THEMES[engine.themeId].name}`;
    }
    $('res-score').textContent = snap.score.toLocaleString();
    $('res-dist').textContent = `${snap.distanceKm.toFixed(2)} km`;
    $('res-speed').textContent = `${snap.maxSpeedKmh} km/h`;
    $('res-near').textContent = `${snap.nearMisses} / ${snap.knockdowns} KD`;
    $('res-reward').textContent = `+${earned.toLocaleString()} CR`;
    resultModal.hidden = false;
    clearAllInputs();
  },
  onDriftBank({ points }) {
    const cr = Math.max(50, Math.round(points * 0.25));
    save.credits += cr;
    persist();
    sound.playPickup(true);
    showToast(`🔥 DRIFT +${points.toLocaleString()} (+${cr} CR)`, '#ff8c24', 1100);
  },
  onSpeedTrap({ name, kmh, pts }) {
    const cr = Math.max(100, Math.round(pts * 0.35));
    save.credits += cr;
    persist();
    sound.playPickup(true);
    showToast(`⚡ ${kmh} KM/H · ${name} (+${cr} CR)`, '#ffd43b', 1400);
  },
  onStreetRaceStart(race) {
    sound.playBeep(true);
    showToast(`🏁 ${race.name} — GO!`, '#00f0ff', 1400);
  },
  onStreetCheckpoint(idx, total) {
    sound.playPickup(false);
    showToast(`CHECKPOINT ${idx}/${total}`, '#38ef7d', 750);
  },
  onStreetRaceComplete({ race, timeSec }) {
    save.credits += race.reward;
    persist();
    sound.playVictory();
    showToast(`🏆 ${race.name} · ${timeSec.toFixed(1)}s (+${race.reward} CR)`, '#38ef7d', 2200);
  },
  onDistrict(name) {
    showToast(`📍 ${name}`, '#00f0ff', 1200);
  },
});

engine.applyTheme(save.settings.theme);
engine.setQuality(save.settings.quality);

async function loadSelectedCar() {
  const spec = CARS.find((c) => c.id === save.selectedCar) || CARS[0];
  const cust = getCarCustom(spec.id);
  const glow = UNDERGLOW_COLORS.find((g) => g.id === cust.glowId)?.hex || null;
  sound.setEngineType(spec.engineProfile);
  updateGarageInfoCard(spec, cust);

  const seq = ++carLoadUiSeq;
  if (carLoadingEl) carLoadingEl.hidden = false;
  const loadP = engine.setPlayerCar(spec.id, {
    paintHex: cust.paintHex,
    rimStyle: cust.rimStyle,
    glowHex: glow,
    upgrades: cust.upgrades,
  });
  activeCarLoadPromise = loadP;
  try {
    await loadP;
  } catch (err) {
    console.error('Failed to load car GLB:', err);
    showToast('Model load error — retry', '#ff3144', 2000);
  } finally {
    if (seq === carLoadUiSeq && carLoadingEl) carLoadingEl.hidden = true;
  }
}

function updateGarageInfoCard(spec, cust) {
  $('car-badge').textContent = spec.badge;
  $('car-title').textContent = spec.name;
  $('car-sub').textContent = spec.subtitle;

  const u = cust.upgrades;
  const sSpd = Math.min(100, spec.stats.speed + u.engine * 3);
  const sAcc = Math.min(100, spec.stats.accel + u.engine * 2 + u.turbo * 1);
  const sHnd = Math.min(100, spec.stats.handling + u.handling * 3);
  const sNos = Math.min(100, spec.stats.nitro + u.turbo * 4);

  $('stat-speed').style.width = `${sSpd}%`; $('stat-speed-val').textContent = sSpd;
  $('stat-accel').style.width = `${sAcc}%`; $('stat-accel-val').textContent = sAcc;
  $('stat-handling').style.width = `${sHnd}%`; $('stat-handling-val').textContent = sHnd;
  $('stat-nitro').style.width = `${sNos}%`; $('stat-nitro-val').textContent = sNos;
  $('garage-credits').textContent = `${save.credits.toLocaleString()} CR`;
}

function renderGarageControls() {
  const strip = $('car-strip');
  strip.innerHTML = '';
  for (const car of CARS) {
    const cust = getCarCustom(car.id);
    const dotBg = cust.paintHex === 'stock'
      ? 'linear-gradient(135deg, #dce6f5, #6c7a96)'
      : cust.paintHex;
    const btn = document.createElement('button');
    btn.className = `car-card ${save.selectedCar === car.id ? 'active' : ''}`;
    btn.innerHTML = `
      <div class="cc-name"><span class="cc-dot" style="background:${dotBg}"></span>${car.name}</div>
      <div class="cc-meta">${car.badge} · ${car.physics.maxSpeedKmh} km/h</div>
    `;
    btn.addEventListener('click', () => {
      sound.unlock(); sound.playUiClick(); sound.stopRevClip();
      save.selectedCar = car.id;
      persist();
      loadSelectedCar();
      renderGarageControls();
    });
    strip.appendChild(btn);
  }

  const cust = getCarCustom(save.selectedCar);
  const paintWrap = $('paint-swatches');
  paintWrap.innerHTML = '';
  for (const sw of PAINT_SWATCHES) {
    const isStock = sw.hex === 'stock';
    const b = document.createElement('button');
    b.className = `swatch ${isStock ? 'stock' : ''} ${cust.paintHex.toLowerCase() === sw.hex.toLowerCase() ? 'active' : ''}`;
    if (!isStock) b.style.background = sw.hex;
    b.title = sw.name;
    b.addEventListener('click', () => {
      sound.unlock(); sound.playUiClick();
      cust.paintHex = sw.hex;
      persist();
      engine.playerCar?.setPaint(sw.hex);
      renderGarageControls();
    });
    paintWrap.appendChild(b);
  }

  const glowWrap = $('glow-swatches');
  glowWrap.innerHTML = '';
  for (const gl of UNDERGLOW_COLORS) {
    const b = document.createElement('button');
    b.className = `swatch ${gl.hex ? '' : 'off'} ${cust.glowId === gl.id ? 'active' : ''}`;
    if (gl.hex) b.style.background = gl.hex;
    b.title = gl.name;
    b.addEventListener('click', () => {
      sound.unlock(); sound.playUiClick();
      cust.glowId = gl.id;
      persist();
      engine.playerCar?.setUnderglow(gl.hex);
      renderGarageControls();
    });
    glowWrap.appendChild(b);
  }

  const rimWrap = $('rim-chips');
  rimWrap.innerHTML = '';
  for (const r of RIM_STYLES) {
    const b = document.createElement('button');
    b.className = `chip ${cust.rimStyle === r.id ? 'active' : ''}`;
    b.textContent = r.name;
    b.addEventListener('click', () => {
      sound.unlock(); sound.playUiClick();
      cust.rimStyle = r.id;
      persist();
      engine.playerCar?.setRim(r.id);
      renderGarageControls();
    });
    rimWrap.appendChild(b);
  }

  const tuneWrap = $('tune-grid');
  tuneWrap.innerHTML = '';
  for (const td of [
    { key: 'engine', label: 'ENGINE' },
    { key: 'turbo', label: 'TURBO / NOS' },
    { key: 'handling', label: 'HANDLING' },
    { key: 'brakes', label: 'BRAKES' },
  ]) {
    const lvl = cust.upgrades[td.key] || 0;
    const maxed = lvl >= 3;
    const cost = maxed ? 0 : UPGRADE_COSTS[lvl + 1];
    const card = document.createElement('div');
    card.className = 'tune-card';
    card.innerHTML = `
      <div class="tune-top"><span>${td.label}</span><span>LV ${lvl}/3</span></div>
      <div class="tune-pips">${[1, 2, 3].map((i) => `<i class="${i <= lvl ? 'on' : ''}"></i>`).join('')}</div>
      <button class="tune-btn" ${maxed || save.credits < cost ? 'disabled' : ''}>
        ${maxed ? 'MAXED' : `UPGRADE · ${cost} CR`}
      </button>
    `;
    card.querySelector('.tune-btn').addEventListener('click', () => {
      if (maxed || save.credits < cost) return;
      sound.unlock(); sound.playUiClick();
      save.credits -= cost;
      cust.upgrades[td.key] = lvl + 1;
      persist();
      updateGarageInfoCard(CARS.find((c) => c.id === save.selectedCar), cust);
      renderGarageControls();
    });
    tuneWrap.appendChild(card);
  }

  const modeWrap = $('mode-cards');
  modeWrap.innerHTML = '';
  for (const m of MODES) {
    const b = document.createElement('button');
    b.className = `mode-card ${save.settings.mode === m.id ? 'active' : ''}`;
    b.innerHTML = `<b>${m.name}</b><span>${m.desc}</span>`;
    b.addEventListener('click', () => {
      sound.unlock(); sound.playUiClick();
      save.settings.mode = m.id;
      persist();
      $('race-mode-label').textContent = m.name;
      renderGarageControls();
    });
    modeWrap.appendChild(b);
  }
  const activeMode = MODES.find((m) => m.id === save.settings.mode) || MODES[0];
  $('race-mode-label').textContent = activeMode.name;

  const themeWrap = $('theme-chips');
  themeWrap.innerHTML = '<span style="font-size:9px;font-weight:800;color:rgba(255,255,255,0.6);margin-right:4px">TRACK</span>';
  for (const key of Object.keys(THEMES)) {
    const t = THEMES[key];
    const b = document.createElement('button');
    b.className = `chip ${save.settings.theme === t.id ? 'active' : ''}`;
    b.textContent = t.name;
    b.addEventListener('click', () => {
      sound.unlock(); sound.playUiClick();
      save.settings.theme = t.id;
      persist();
      engine.applyTheme(t.id);
      updateThemeQuickIcon();
      renderGarageControls();
    });
    themeWrap.appendChild(b);
  }
}

function updateThemeQuickIcon() {
  const icons = { night: '🌃', sunset: '🌴', dawn: '🏔️' };
  $('btn-theme-quick').textContent = icons[save.settings.theme] || '🌃';
}

function updateMuteIcons() {
  const icon = save.settings.muted ? '🔇' : '🔊';
  $('btn-mute-garage').textContent = icon;
  $('btn-mute-race').textContent = icon;
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    sound.unlock(); sound.playUiClick();
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    $(`panel-${btn.dataset.tab}`).classList.add('active');
  });
});

$('glb-input').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  showToast('Loading 3D model...', '#ff2ba6', 2500);
  try {
    const baseSpec = CARS.find((c) => c.id === save.selectedCar) || CARS[0];
    const cust = getCarCustom(baseSpec.id);
    const glow = UNDERGLOW_COLORS.find((g) => g.id === cust.glowId)?.hex || null;
    const rig = await loadCustomGLBCar(file, baseSpec, glow);
    engine.setCustomGLBCar(rig);
    $('car-title').textContent = rig.spec.name;
    $('car-badge').textContent = 'CUSTOM .GLB';
    showToast('Custom car loaded!', '#38ef7d', 1800);
  } catch (err) {
    console.error(err);
    showToast('Failed to load .GLB file', '#ff3144', 2200);
  }
  e.target.value = '';
});

$('btn-theme-quick').addEventListener('click', () => {
  sound.unlock(); sound.playUiClick();
  const order = ['night', 'sunset', 'dawn'];
  const next = order[(order.indexOf(save.settings.theme) + 1) % order.length];
  save.settings.theme = next;
  persist();
  engine.applyTheme(next);
  updateThemeQuickIcon();
  renderGarageControls();
});

const toggleMute = () => {
  sound.unlock();
  save.settings.muted = !save.settings.muted;
  sound.setMuted(save.settings.muted);
  persist();
  updateMuteIcons();
};
$('btn-mute-garage').addEventListener('click', toggleMute);
$('btn-mute-race').addEventListener('click', toggleMute);

$('btn-fullscreen').addEventListener('click', () => {
  sound.unlock(); sound.playUiClick();
  const el = document.documentElement;
  if (!document.fullscreenElement) {
    el.requestFullscreen?.().catch(() => {});
    screen.orientation?.lock?.('landscape').catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
});

function syncSettingsUI() {
  document.querySelectorAll('#set-quality button').forEach((b) => {
    b.classList.toggle('active', b.dataset.val === save.settings.quality);
  });
  document.querySelectorAll('#set-control button').forEach((b) => {
    b.classList.toggle('active', b.dataset.val === save.settings.control);
  });
  const ag = $('set-autogas');
  ag.textContent = save.settings.autoGas ? 'ON' : 'OFF';
  ag.classList.toggle('on', save.settings.autoGas);

  const st = $('set-showtouch');
  st.textContent = save.settings.showTouch.toUpperCase();
  st.classList.toggle('on', save.settings.showTouch === 'on');

  const showTouch = save.settings.showTouch === 'on' || (save.settings.showTouch === 'auto' && isTouchDevice);
  touchControls.classList.toggle('visible', showTouch);
  keyHint.style.display = showTouch ? 'none' : 'block';
  touchSteerButtons.hidden = save.settings.control !== 'buttons';
  touchSteerSlider.hidden = save.settings.control !== 'slider';
  engine.input.autoGas = save.settings.autoGas;
}

$('btn-settings').addEventListener('click', () => { sound.unlock(); sound.playUiClick(); syncSettingsUI(); settingsModal.hidden = false; });
$('btn-close-settings').addEventListener('click', () => { sound.playUiClick(); settingsModal.hidden = true; });
document.querySelectorAll('#set-quality button').forEach((b) => {
  b.addEventListener('click', () => { save.settings.quality = b.dataset.val; engine.setQuality(b.dataset.val); persist(); syncSettingsUI(); });
});
document.querySelectorAll('#set-control button').forEach((b) => {
  b.addEventListener('click', () => {
    save.settings.control = b.dataset.val;
    if (b.dataset.val === 'tilt' && typeof DeviceOrientationEvent?.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission().catch(() => {});
    }
    persist(); syncSettingsUI();
  });
});
$('set-autogas').addEventListener('click', () => { save.settings.autoGas = !save.settings.autoGas; persist(); syncSettingsUI(); });
$('set-showtouch').addEventListener('click', () => {
  const order = ['auto', 'on', 'off'];
  save.settings.showTouch = order[(order.indexOf(save.settings.showTouch) + 1) % order.length];
  persist(); syncSettingsUI();
});

// Garage 360° orbit drag
let draggingGarage = false, lastDragX = 0, lastDragY = 0;
canvasWrap.addEventListener('pointerdown', (e) => {
  if (engine.state !== 'garage') return;
  draggingGarage = true;
  engine.garageAutoSpin = false;
  lastDragX = e.clientX; lastDragY = e.clientY;
  canvasWrap.setPointerCapture?.(e.pointerId);
});
canvasWrap.addEventListener('pointermove', (e) => {
  if (!draggingGarage || engine.state !== 'garage') return;
  const dx = e.clientX - lastDragX, dy = e.clientY - lastDragY;
  lastDragX = e.clientX; lastDragY = e.clientY;
  engine.garageTargetYaw -= dx * 0.009;
  engine.garagePitch = Math.max(0.08, Math.min(0.62, engine.garagePitch + dy * 0.004));
});
const endGarageDrag = () => { draggingGarage = false; };
canvasWrap.addEventListener('pointerup', endGarageDrag);
canvasWrap.addEventListener('pointercancel', endGarageDrag);

$('btn-rev-engine')?.addEventListener('click', () => {
  const spec = CARS.find((c) => c.id === save.selectedCar) || CARS[0];
  sound.unlock();
  sound.playRealRevClip(spec.revClip);
  const btn = $('btn-rev-engine');
  btn.classList.add('revving');
  setTimeout(() => btn.classList.remove('revving'), 700);
});

async function beginRace() {
  sound.unlock(); sound.playUiClick(); sound.stopRevClip();
  if (!engine.playerCar) {
    try { await activeCarLoadPromise; } catch { /* ignore */ }
  }
  if (!engine.playerCar) {
    showToast('Wait for 3D car to finish loading...', '#ffb800', 1400);
    return;
  }
  const cust = getCarCustom(save.selectedCar);
  garageUi.classList.remove('active');
  raceUi.classList.add('active');
  resultModal.hidden = true;
  pauseModal.hidden = true;
  countdownBanner.hidden = true;
  syncSettingsUI();
  clearAllInputs();
  engine.startRace(save.settings.mode, cust.upgrades);
  const isOW = save.settings.mode === 'openworld';
  $('duel-bar').hidden = save.settings.mode !== 'race';
  $('hud-lives').style.display = save.settings.mode === 'rush' ? 'flex' : 'none';
  $('ow-minimap-wrap').hidden = !isOW;
  $('ow-banner').hidden = !isOW;
  $('ow-drift-pill').hidden = true;
  $('btn-drift').hidden = !isOW;
  if ($('key-hint')) {
    $('key-hint').textContent = isOW
      ? 'WASD / Arrows · Shift DRIFT · Space NOS · T Warp · C Cam · P Pause'
      : 'WASD / Arrows · 2× Space SHOCKWAVE · C Cam · P Pause';
  }
}

function goGarage() {
  sound.unlock(); sound.playUiClick();
  clearAllInputs();
  pauseModal.hidden = true;
  resultModal.hidden = true;
  countdownBanner.hidden = true;
  $('ow-minimap-wrap').hidden = true;
  $('ow-banner').hidden = true;
  $('ow-drift-pill').hidden = true;
  $('btn-drift').hidden = true;
  raceUi.classList.remove('active');
  garageUi.classList.add('active');
  engine.enterGarage();
  speedLines.style.opacity = '0';
  nitroVignette.style.opacity = '0';
  renderGarageControls();
  updateGarageInfoCard(CARS.find((c) => c.id === save.selectedCar), getCarCustom(save.selectedCar));
}

$('btn-race').addEventListener('click', beginRace);
$('btn-replay').addEventListener('click', beginRace);
$('btn-restart-pause').addEventListener('click', beginRace);
$('btn-garage-pause').addEventListener('click', goGarage);
$('btn-garage-res').addEventListener('click', goGarage);
$('btn-cam').addEventListener('click', () => { sound.unlock(); sound.playUiClick(); showToast(engine.cycleCamera(), '#00f0ff', 900); });
$('btn-pause').addEventListener('click', () => {
  if (engine.state === 'racing' || engine.state === 'countdown') {
    engine.pause(); clearAllInputs(); pauseModal.hidden = false;
  }
});
$('btn-resume').addEventListener('click', () => { pauseModal.hidden = true; engine.resume(); });

const WARP_CYCLE = [
  { id: 'drift',    label: '📍 DRIFT PARK' },
  { id: 'touge',    label: '📍 TOUGE PASS' },
  { id: 'ring',     label: '📍 APEX RING' },
  { id: 'downtown', label: '📍 DOWNTOWN' },
];
let warpIdx = 0;
function triggerOpenWorldWarp() {
  if (engine.mode !== 'openworld' || engine.state !== 'racing') return;
  sound.unlock(); sound.playUiClick();
  const target = WARP_CYCLE[warpIdx % WARP_CYCLE.length];
  engine.teleportOpenWorld(target.id);
  warpIdx = (warpIdx + 1) % WARP_CYCLE.length;
  $('btn-ow-warp').textContent = WARP_CYCLE[warpIdx].label;
}
$('btn-ow-warp')?.addEventListener('click', triggerOpenWorldWarp);

// Input Manager + Asphalt 9 Shockwave Double-Tap + CarX Street Handbrake Drift!
const keys = new Set();
const touchHeld = { left: new Set(), right: new Set(), gas: new Set(), brake: new Set(), nitro: new Set(), handbrake: new Set() };
let sliderSteer = 0, tiltSteer = 0;

function clearAllInputs() {
  keys.clear();
  for (const k of Object.keys(touchHeld)) touchHeld[k].clear();
  sliderSteer = 0;
  document.querySelectorAll('.t-btn.pressed').forEach((el) => el.classList.remove('pressed'));
  sliderKnob.style.left = '50%';
  engine.input.gas = 0; engine.input.brake = 0; engine.input.steer = 0; engine.input.nitro = false; engine.input.handbrake = false;
}

function handleNitroTap() {
  const now = performance.now();
  // Double-tap within 380ms OR single-tap when Nitro bar is 98%+ FULL unleashes Purple SHOCKWAVE!
  if (now - lastNitroTapMs < 380 || engine.nitro >= (engine.nitroMax || 100) * 0.96) {
    engine.triggerShockwaveAttempt();
  }
  lastNitroTapMs = now;
}

function bindHoldButton(id, action) {
  const btn = $(id);
  if (!btn) return;
  const onDown = (e) => {
    e.preventDefault();
    sound.unlock();
    touchHeld[action].add(e.pointerId);
    btn.classList.add('pressed');
    btn.setPointerCapture?.(e.pointerId);
    if (action === 'nitro') handleNitroTap();
  };
  const onUp = (e) => {
    touchHeld[action].delete(e.pointerId);
    if (touchHeld[action].size === 0) btn.classList.remove('pressed');
  };
  btn.addEventListener('pointerdown', onDown);
  btn.addEventListener('pointerup', onUp);
  btn.addEventListener('pointercancel', onUp);
  btn.addEventListener('lostpointercapture', onUp);
}
bindHoldButton('btn-left', 'left');
bindHoldButton('btn-right', 'right');
bindHoldButton('btn-gas', 'gas');
bindHoldButton('btn-brake', 'brake');
bindHoldButton('btn-nitro', 'nitro');
bindHoldButton('btn-drift', 'handbrake');

let sliderPtr = null;
const sliderTrack = touchSteerSlider.querySelector('.slider-track');
const updateSlider = (clientX) => {
  const rect = sliderTrack.getBoundingClientRect();
  const norm = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
  sliderSteer = norm;
  sliderKnob.style.left = `${(norm * 0.5 + 0.5) * 100}%`;
};
sliderTrack.addEventListener('pointerdown', (e) => { e.preventDefault(); sound.unlock(); sliderPtr = e.pointerId; sliderTrack.setPointerCapture?.(e.pointerId); updateSlider(e.clientX); });
sliderTrack.addEventListener('pointermove', (e) => { if (e.pointerId === sliderPtr) updateSlider(e.clientX); });
const endSlider = (e) => { if (e.pointerId === sliderPtr) { sliderPtr = null; sliderSteer = 0; sliderKnob.style.left = '50%'; } };
sliderTrack.addEventListener('pointerup', endSlider);
sliderTrack.addEventListener('pointercancel', endSlider);

window.addEventListener('deviceorientation', (e) => {
  if (save.settings.control !== 'tilt' || engine.state !== 'racing') return;
  const isLandscape = window.innerWidth > window.innerHeight;
  const raw = isLandscape ? (e.beta || 0) : (e.gamma || 0);
  const sign = (window.screen?.orientation?.angle === 270) ? -1 : 1;
  tiltSteer = Math.max(-1, Math.min(1, (raw * sign) / 22));
});

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  keys.add(e.code);
  if (e.repeat) return;
  sound.unlock();
  const isOW = engine.mode === 'openworld';
  if (e.code === 'Space' || (!isOW && (e.code === 'ShiftLeft' || e.code === 'ShiftRight'))) {
    handleNitroTap();
  } else if (e.code === 'KeyT' && isOW && engine.state === 'racing') {
    triggerOpenWorldWarp();
  } else if (e.code === 'KeyC' && (engine.state === 'racing' || engine.state === 'countdown')) {
    showToast(engine.cycleCamera(), '#00f0ff', 900);
  } else if ((e.code === 'KeyP' || e.code === 'Escape') && (engine.state === 'racing' || engine.state === 'countdown')) {
    engine.pause(); clearAllInputs(); pauseModal.hidden = false;
  } else if ((e.code === 'KeyP' || e.code === 'Escape') && engine.state === 'paused') {
    pauseModal.hidden = true; engine.resume();
  } else if (e.code === 'KeyM') {
    toggleMute();
  } else if (e.code === 'KeyR' && (engine.state === 'racing' || engine.state === 'paused' || engine.state === 'gameover' || engine.state === 'victory')) {
    beginRace();
  }
});
window.addEventListener('keyup', (e) => keys.delete(e.code));

function syncInputState() {
  const isOW = engine.mode === 'openworld';
  const kGas = keys.has('KeyW') || keys.has('ArrowUp');
  const kBrake = keys.has('KeyS') || keys.has('ArrowDown');
  const kLeft = keys.has('KeyA') || keys.has('ArrowLeft');
  const kRight = keys.has('KeyD') || keys.has('ArrowRight');
  const kShift = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const kNitro = keys.has('Space') || (!isOW && kShift);

  engine.input.gas = (kGas || touchHeld.gas.size > 0) ? 1 : 0;
  engine.input.brake = (kBrake || touchHeld.brake.size > 0) ? 1 : 0;
  engine.input.nitro = kNitro || touchHeld.nitro.size > 0;
  engine.input.handbrake = (isOW && kShift) || touchHeld.handbrake.size > 0;

  let steer = 0;
  if (kLeft || touchHeld.left.size > 0) steer -= 1;
  if (kRight || touchHeld.right.size > 0) steer += 1;
  if (steer === 0 && save.settings.control === 'slider') steer = sliderSteer;
  if (steer === 0 && save.settings.control === 'tilt') steer = tiltSteer;
  engine.input.steer = steer;
  engine.input.autoGas = save.settings.autoGas;
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearAllInputs();
    if (engine.state === 'racing' || engine.state === 'countdown') {
      engine.pause(); pauseModal.hidden = false;
    }
  }
});
window.addEventListener('blur', clearAllInputs);
window.addEventListener('resize', () => engine.resize());

// HUD & Live Heading-Up GPS Radar Minimap Renderer
const rpmArc = $('rpm-arc');
const hudSpeed = $('hud-speed');
const hudGear = $('hud-gear');
const hudNitro = $('hud-nitro-fill');
const hudScore = $('hud-score');
const hudDist = $('hud-dist');
const comboPill = $('combo-pill');
const lifeEls = Array.from(document.querySelectorAll('#hud-lives .life'));
const minimapCanvas = $('minimap-canvas');
const minimapCtx = minimapCanvas?.getContext('2d');
const OW_ROADS = [-420, -280, -140, 0, 140, 280, 420];

function drawMinimap(ow) {
  if (!minimapCtx || !ow) return;
  const ctx = minimapCtx;
  const W = minimapCanvas.width;
  const H = minimapCanvas.height;
  const cx = W * 0.5;
  const cy = H * 0.5;
  const scale = 0.24; // 1m = 0.24px (~260m radar radius!)

  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, cx - 1, 0, Math.PI * 2);
  ctx.clip();

  // Dark radar background
  ctx.fillStyle = '#070d1d';
  ctx.fillRect(0, 0, W, H);

  // Heading-up rotation around player car!
  ctx.translate(cx, cy);
  ctx.rotate(ow.heading);
  ctx.translate(-ow.x * scale, -ow.z * scale);

  // Harbor Drift Park highlight pad (SE quadrant)
  ctx.fillStyle = 'rgba(255, 43, 166, 0.22)';
  ctx.fillRect(153 * scale, 153 * scale, 254 * scale, 254 * scale);

  // Mount Akina Touge mountain pass highlight (NW quadrant)
  ctx.fillStyle = 'rgba(42, 220, 115, 0.24)';
  ctx.fillRect(-407 * scale, -407 * scale, 254 * scale, 254 * scale);

  // Road grid lines
  ctx.strokeStyle = 'rgba(170, 200, 240, 0.42)';
  ctx.lineWidth = 4.8;
  for (const c of OW_ROADS) {
    ctx.beginPath(); ctx.moveTo(c * scale, -430 * scale); ctx.lineTo(c * scale, 430 * scale); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-430 * scale, c * scale); ctx.lineTo(430 * scale, c * scale); ctx.stroke();
  }
  // Outer Ring Expressway cyan highlight
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.65)';
  ctx.lineWidth = 2.0;
  ctx.strokeRect(-420 * scale, -420 * scale, 840 * scale, 840 * scale);

  // Traffic dots
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  for (const t of ow.traffic) {
    ctx.fillRect(t.x * scale - 1.5, t.z * scale - 1.5, 3, 3);
  }

  // Gold Speed Traps
  ctx.fillStyle = '#ffd43b';
  for (const st of ow.speedTraps) {
    ctx.beginPath(); ctx.arc(st.x * scale, st.z * scale, 3.2, 0, Math.PI * 2); ctx.fill();
  }

  // Cyan Street Race Beacons or Active Green Checkpoint!
  if (ow.activeRace && ow.activeRace.target) {
    const [tx, tz] = ow.activeRace.target;
    ctx.strokeStyle = '#38ef7d';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(ow.x * scale, ow.z * scale); ctx.lineTo(tx * scale, tz * scale); ctx.stroke();
    ctx.fillStyle = '#38ef7d';
    ctx.beginPath(); ctx.arc(tx * scale, tz * scale, 5.2, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#00f0ff';
    for (const r of ow.races) {
      ctx.beginPath(); ctx.arc(r.startX * scale, r.startZ * scale, 4.2, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();

  // Player directional arrow fixed at center pointing straight up!
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = '#00f0ff';
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.moveTo(0, -7);
  ctx.lineTo(5, 6);
  ctx.lineTo(0, 3);
  ctx.lineTo(-5, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function updateHud(snap) {
  if (!snap) return;
  hudSpeed.textContent = String(Math.round(snap.speedKmh));
  hudGear.textContent = String(snap.gear);
  hudScore.textContent = snap.score.toLocaleString();
  hudDist.textContent = `${snap.distanceKm.toFixed(2)} km`;

  const arcOffset = 282 * (1 - Math.max(0, Math.min(1, snap.rpmNorm)));
  rpmArc.setAttribute('stroke-dashoffset', arcOffset.toFixed(1));
  rpmArc.setAttribute('stroke', snap.nitroLevel === 2 ? '#e240ff' : snap.nitroLevel === 1 ? '#00f0ff' : snap.rpmNorm > 0.86 ? '#ff3144' : '#38ef7d');

  const nPct = (snap.nitro / Math.max(1, snap.nitroMax)) * 100;
  hudNitro.style.width = `${Math.max(0, Math.min(100, nPct))}%`;
  hudNitro.style.background = snap.nitroLevel === 2
    ? 'linear-gradient(90deg, #b829ff, #ff4df0)'
    : snap.shockwaveReady
      ? 'linear-gradient(90deg, #00e5ff, #e240ff)'
      : 'linear-gradient(90deg, #0088ff, #00f0ff)';

  btnNitro.classList.toggle('shock-ready', Boolean(snap.shockwaveReady));
  btnNitro.classList.toggle('shock-active', snap.nitroLevel === 2);
  btnNitro.textContent = snap.nitroLevel === 2 ? 'WAVE' : snap.shockwaveReady ? '2×NOS' : 'NOS';

  lifeEls.forEach((el, i) => el.classList.toggle('active', i < snap.lives));

  if (snap.combo > 1) {
    comboPill.hidden = false;
    comboPill.textContent = `×${snap.combo} COMBO`;
  } else {
    comboPill.hidden = true;
  }

  if (snap.mode === 'race') {
    const gapEl = $('duel-gap');
    gapEl.textContent = `POS ${snap.racePos}/${snap.totalRacers}`;
    gapEl.classList.toggle('behind', snap.racePos > 1);
    $('duel-time').textContent = `${snap.raceTime.toFixed(1)}s`;
    $('duel-player-fill').style.width = `${(snap.duelProgress * 100).toFixed(1)}%`;
    $('duel-player-dot').style.left = `${(snap.duelProgress * 100).toFixed(1)}%`;
    $('duel-rival-dot').style.left = `${(snap.rivalProgress * 100).toFixed(1)}%`;
  } else if (snap.mode === 'openworld' && snap.ow) {
    const ow = snap.ow;
    $('ow-district').textContent = ow.activeRace ? ow.activeRace.name : ow.district;
    const ri = $('ow-race-info');
    if (ow.activeRace) {
      ri.hidden = false;
      ri.textContent = `CP ${ow.activeRace.cpIdx + 1}/${ow.activeRace.total} · ${ow.activeRace.timer.toFixed(1)}s`;
    } else {
      ri.hidden = true;
    }
    const dp = $('ow-drift-pill');
    if (ow.driftPoints >= 60) {
      dp.hidden = false;
      dp.textContent = `🔥 DRIFT +${ow.driftPoints.toLocaleString()} · ${ow.driftAngle}°`;
    } else {
      dp.hidden = true;
    }
    drawMinimap(ow);
  }

  const slAlpha = snap.state === 'racing'
    ? Math.max(0, Math.min(0.92, (snap.speedKmh - 205) / 170 + (snap.nitroLevel === 2 ? 0.55 : snap.nitroLevel === 1 ? 0.30 : 0)))
    : 0;
  speedLines.style.opacity = slAlpha.toFixed(2);
  nitroVignette.classList.toggle('shockwave', snap.nitroLevel === 2);
  nitroVignette.style.opacity = snap.nitroLevel > 0 && snap.state === 'racing' ? (snap.nitroLevel === 2 ? '1' : '0.82') : '0';
}

let lastTs = performance.now();
function loop(ts) {
  const rawDt = Math.max(0, (ts - lastTs) / 1000);
  lastTs = ts;
  syncInputState();
  const snap = engine.tick(rawDt);
  updateHud(snap);
  sound.update({
    active: engine.state === 'racing' || engine.state === 'countdown',
    rpmNorm: snap?.rpmNorm || 0.14,
    throttle: snap?.throttle || 0,
    gear: snap?.gear || 1,
    nitroLevel: snap?.nitroLevel || 0,
    driftAmount: snap?.driftAmount || 0,
    speedKmh: snap?.speedKmh || 0,
    inTunnel: Boolean(snap?.inTunnel),
    airborne: Boolean(snap?.airborne),
    dt: Math.min(rawDt, 0.05),
  });
  requestAnimationFrame(loop);
}

loadSelectedCar();
renderGarageControls();
updateThemeQuickIcon();
updateMuteIcons();
syncSettingsUI();
engine.enterGarage();

window.__APEX__ = { engine, sound, save, CARS, beginRace, goGarage, loadSelectedCar, renderGarageControls };
requestAnimationFrame(loop);
