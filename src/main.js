// MIDNIGHT APEX 3D — App entrypoint, persistence, input manager, HUD & garage controller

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

const SAVE_KEY = 'midnight_apex_3d_v1';

function loadSave() {
  const defaults = {
    credits: 1200,
    bestScore: 0,
    bestDistKm: 0,
    selectedCar: 'veloce_v12',
    customs: {}, // { [carId]: { paintHex, rimStyle, glowId, upgrades: {engine,turbo,handling,brakes} } }
    settings: { ...DEFAULT_SETTINGS, showTouch: 'auto' },
  };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      ...parsed,
      settings: { ...defaults.settings, ...(parsed.settings || {}) },
      customs: parsed.customs || {},
    };
  } catch {
    return defaults;
  }
}

const save = loadSave();
function persist() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // ignore private-mode storage errors
  }
}

function getCarCustom(carId) {
  const spec = CARS.find((c) => c.id === carId) || CARS[0];
  if (!save.customs[carId]) {
    const paintHex = PAINT_SWATCHES.find((p) => p.id === spec.defaultPaint)?.hex || '#ff5d00';
    save.customs[carId] = {
      paintHex,
      rimStyle: spec.defaultRim || 'alloy',
      glowId: spec.defaultGlow || 'off',
      upgrades: { engine: 0, turbo: 0, handling: 0, brakes: 0 },
    };
  }
  return save.customs[carId];
}

// DOM refs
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

const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
let toastTimer = null;
let damageTimer = null;

function showToast(text, color = '#00f0ff', ms = 1150) {
  popupToast.textContent = text;
  popupToast.style.color = color;
  popupToast.style.borderColor = color;
  popupToast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    popupToast.hidden = true;
  }, ms);
}

// Audio & 3D Engine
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
  onNearMiss({ pts, combo }) {
    sound.playNearMiss(combo);
    showToast(`NEAR MISS +${pts}  ×${combo}`, combo >= 4 ? '#ff2ba6' : '#00f0ff', 1000);
  },
  onCrash(severity) {
    sound.playCrash(severity);
    damageFlash.style.opacity = String(Math.min(0.95, 0.35 + severity * 0.6));
    clearTimeout(damageTimer);
    damageTimer = setTimeout(() => { damageFlash.style.opacity = '0'; }, 180);
  },
  onFinish({ won, reason, time }) {
    const snap = engine.getHudSnapshot();
    const earned = Math.max(
      100,
      Math.floor(snap.score * 0.14 + snap.distanceKm * 120 + snap.nearMisses * 60 + (won ? 900 : 0))
    );
    save.credits += earned;
    const isNewBest = snap.score > save.bestScore;
    if (isNewBest) save.bestScore = snap.score;
    if (snap.distanceKm > save.bestDistKm) save.bestDistKm = snap.distanceKm;
    persist();

    if (won) sound.playVictory();

    $('result-badge').hidden = !isNewBest;
    if (snap.mode === 'duel') {
      $('result-title').textContent = won ? 'VICTORY!' : 'DEFEAT';
      $('result-sub').textContent = won
        ? `Rival beaten in ${time.toFixed(1)}s!`
        : reason === 'rival_won'
          ? 'Rival crossed the finish first'
          : 'Run ended early';
    } else {
      $('result-title').textContent = reason === 'crash' ? 'TOTALED' : 'RUN COMPLETE';
      $('result-sub').textContent = `${engine.playerCar.spec.name} · ${THEMES[engine.themeId].name}`;
    }
    $('res-score').textContent = snap.score.toLocaleString();
    $('res-dist').textContent = `${snap.distanceKm.toFixed(2)} km`;
    $('res-speed').textContent = `${snap.maxSpeedKmh} km/h`;
    $('res-near').textContent = String(snap.nearMisses);
    $('res-reward').textContent = `+${earned.toLocaleString()} CR`;
    resultModal.hidden = false;
    clearAllInputs();
  },
});

// Apply initial saved theme, quality, and car
engine.applyTheme(save.settings.theme);
engine.setQuality(save.settings.quality);

function loadSelectedCar() {
  const carId = save.selectedCar;
  const spec = CARS.find((c) => c.id === carId) || CARS[0];
  const cust = getCarCustom(spec.id);
  const glow = UNDERGLOW_COLORS.find((g) => g.id === cust.glowId)?.hex || null;
  engine.setPlayerCar(spec.id, {
    paintHex: cust.paintHex,
    rimStyle: cust.rimStyle,
    glowHex: glow,
    upgrades: cust.upgrades,
  });
  sound.setEngineType(spec.engineType);
  updateGarageInfoCard(spec, cust);
}

function updateGarageInfoCard(spec, cust) {
  $('car-badge').textContent = spec.badge;
  $('car-title').textContent = engine.playerCar?.spec?.name || spec.name;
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

// ==================== GARAGE UI BUILDERS ====================
function renderGarageControls() {
  // Car selector strip
  const strip = $('car-strip');
  strip.innerHTML = '';
  for (const car of CARS) {
    const cust = getCarCustom(car.id);
    const btn = document.createElement('button');
    btn.className = `car-card ${save.selectedCar === car.id ? 'active' : ''}`;
    btn.innerHTML = `
      <div class="cc-name"><span class="cc-dot" style="background:${cust.paintHex}"></span>${car.name}</div>
      <div class="cc-meta">${car.badge} · ${car.physics.maxSpeedKmh} km/h</div>
    `;
    btn.addEventListener('click', () => {
      sound.unlock();
      sound.playUiClick();
      save.selectedCar = car.id;
      persist();
      loadSelectedCar();
      renderGarageControls();
    });
    strip.appendChild(btn);
  }

  // Paint swatches
  const cust = getCarCustom(save.selectedCar);
  const paintWrap = $('paint-swatches');
  paintWrap.innerHTML = '';
  for (const sw of PAINT_SWATCHES) {
    const b = document.createElement('button');
    b.className = `swatch ${cust.paintHex.toLowerCase() === sw.hex.toLowerCase() ? 'active' : ''}`;
    b.style.background = sw.hex;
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

  // Underglow swatches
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

  // Rim chips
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

  // Tune grid
  const tuneWrap = $('tune-grid');
  tuneWrap.innerHTML = '';
  const tuneDefs = [
    { key: 'engine', label: 'ENGINE' },
    { key: 'turbo', label: 'TURBO / NOS' },
    { key: 'handling', label: 'HANDLING' },
    { key: 'brakes', label: 'BRAKES' },
  ];
  for (const td of tuneDefs) {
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

  // Modes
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

  // Themes
  const themeWrap = $('theme-chips');
  themeWrap.innerHTML = '<span style="font-size:9px;font-weight:800;color:rgba(255,255,255,0.6);margin-right:4px">TIME</span>';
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
  const icons = { night: '🌙', sunset: '🌅', dawn: '🌄' };
  $('btn-theme-quick').textContent = icons[save.settings.theme] || '🌙';
}

function updateMuteIcons() {
  const icon = save.settings.muted ? '🔇' : '🔊';
  $('btn-mute-garage').textContent = icon;
  $('btn-mute-race').textContent = icon;
}

// Dock tabs
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    sound.unlock(); sound.playUiClick();
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    $(`panel-${btn.dataset.tab}`).classList.add('active');
  });
});

// Custom .GLB model uploader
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

// Quick header actions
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

// Settings modal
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

$('btn-settings').addEventListener('click', () => {
  sound.unlock(); sound.playUiClick();
  syncSettingsUI();
  settingsModal.hidden = false;
});
$('btn-close-settings').addEventListener('click', () => {
  sound.playUiClick();
  settingsModal.hidden = true;
});
document.querySelectorAll('#set-quality button').forEach((b) => {
  b.addEventListener('click', () => {
    save.settings.quality = b.dataset.val;
    engine.setQuality(b.dataset.val);
    persist(); syncSettingsUI();
  });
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
$('set-autogas').addEventListener('click', () => {
  save.settings.autoGas = !save.settings.autoGas;
  persist(); syncSettingsUI();
});
$('set-showtouch').addEventListener('click', () => {
  const order = ['auto', 'on', 'off'];
  save.settings.showTouch = order[(order.indexOf(save.settings.showTouch) + 1) % order.length];
  persist(); syncSettingsUI();
});

// ==================== GARAGE ORBIT DRAG ====================
let draggingGarage = false;
let lastDragX = 0;
let lastDragY = 0;
canvasWrap.addEventListener('pointerdown', (e) => {
  if (engine.state !== 'garage') return;
  draggingGarage = true;
  engine.garageAutoSpin = false;
  lastDragX = e.clientX;
  lastDragY = e.clientY;
  canvasWrap.setPointerCapture?.(e.pointerId);
});
canvasWrap.addEventListener('pointermove', (e) => {
  if (!draggingGarage || engine.state !== 'garage') return;
  const dx = e.clientX - lastDragX;
  const dy = e.clientY - lastDragY;
  lastDragX = e.clientX;
  lastDragY = e.clientY;
  engine.garageTargetYaw -= dx * 0.009;
  engine.garagePitch = Math.max(0.08, Math.min(0.62, engine.garagePitch + dy * 0.004));
});
const endGarageDrag = () => { draggingGarage = false; };
canvasWrap.addEventListener('pointerup', endGarageDrag);
canvasWrap.addEventListener('pointercancel', endGarageDrag);

// ==================== RACE FLOW ====================
function beginRace() {
  sound.unlock(); sound.playUiClick();
  const cust = getCarCustom(save.selectedCar);
  garageUi.classList.remove('active');
  raceUi.classList.add('active');
  resultModal.hidden = true;
  pauseModal.hidden = true;
  countdownBanner.hidden = true;
  syncSettingsUI();
  clearAllInputs();
  engine.startRace(save.settings.mode, cust.upgrades);
  $('duel-bar').hidden = save.settings.mode !== 'duel';
  $('hud-lives').style.display = save.settings.mode === 'rush' ? 'flex' : 'none';
}

function goGarage() {
  sound.unlock(); sound.playUiClick();
  clearAllInputs();
  pauseModal.hidden = true;
  resultModal.hidden = true;
  countdownBanner.hidden = true;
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
$('btn-cam').addEventListener('click', () => {
  sound.unlock(); sound.playUiClick();
  showToast(engine.cycleCamera(), '#00f0ff', 900);
});
$('btn-pause').addEventListener('click', () => {
  if (engine.state === 'racing' || engine.state === 'countdown') {
    engine.pause();
    clearAllInputs();
    pauseModal.hidden = false;
  }
});
$('btn-resume').addEventListener('click', () => {
  pauseModal.hidden = true;
  engine.resume();
});

// ==================== INPUT MANAGER (Keyboard + Multi-touch Pointer + Slider + Tilt) ====================
const keys = new Set();
const touchHeld = { left: new Set(), right: new Set(), gas: new Set(), brake: new Set(), nitro: new Set() };
let sliderSteer = 0;
let tiltSteer = 0;

function clearAllInputs() {
  keys.clear();
  for (const k of Object.keys(touchHeld)) touchHeld[k].clear();
  sliderSteer = 0;
  document.querySelectorAll('.t-btn.pressed').forEach((el) => el.classList.remove('pressed'));
  sliderKnob.style.left = '50%';
  engine.input.gas = 0;
  engine.input.brake = 0;
  engine.input.steer = 0;
  engine.input.nitro = false;
}

function bindHoldButton(id, action) {
  const btn = $(id);
  const onDown = (e) => {
    e.preventDefault();
    sound.unlock();
    touchHeld[action].add(e.pointerId);
    btn.classList.add('pressed');
    btn.setPointerCapture?.(e.pointerId);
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

// Drag-steer slider
let sliderPtr = null;
const sliderTrack = touchSteerSlider.querySelector('.slider-track');
const updateSlider = (clientX) => {
  const rect = sliderTrack.getBoundingClientRect();
  const norm = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
  sliderSteer = norm;
  sliderKnob.style.left = `${(norm * 0.5 + 0.5) * 100}%`;
};
sliderTrack.addEventListener('pointerdown', (e) => {
  e.preventDefault(); sound.unlock();
  sliderPtr = e.pointerId;
  sliderTrack.setPointerCapture?.(e.pointerId);
  updateSlider(e.clientX);
});
sliderTrack.addEventListener('pointermove', (e) => {
  if (e.pointerId === sliderPtr) updateSlider(e.clientX);
});
const endSlider = (e) => {
  if (e.pointerId === sliderPtr) {
    sliderPtr = null;
    sliderSteer = 0;
    sliderKnob.style.left = '50%';
  }
};
sliderTrack.addEventListener('pointerup', endSlider);
sliderTrack.addEventListener('pointercancel', endSlider);

// Optional Gyro/Tilt steering (landscape friendly)
window.addEventListener('deviceorientation', (e) => {
  if (save.settings.control !== 'tilt' || engine.state !== 'racing') return;
  const isLandscape = window.innerWidth > window.innerHeight;
  const raw = isLandscape ? (e.beta || 0) : (e.gamma || 0);
  const sign = (window.screen?.orientation?.angle === 270) ? -1 : 1;
  tiltSteer = Math.max(-1, Math.min(1, (raw * sign) / 22));
});

// Keyboard controls
window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
    e.preventDefault();
  }
  keys.add(e.code);
  if (e.repeat) return;
  sound.unlock();
  if (e.code === 'KeyC' && (engine.state === 'racing' || engine.state === 'countdown')) {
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
  const kGas = keys.has('KeyW') || keys.has('ArrowUp');
  const kBrake = keys.has('KeyS') || keys.has('ArrowDown');
  const kLeft = keys.has('KeyA') || keys.has('ArrowLeft');
  const kRight = keys.has('KeyD') || keys.has('ArrowRight');
  const kNitro = keys.has('Space') || keys.has('ShiftLeft') || keys.has('ShiftRight');

  engine.input.gas = (kGas || touchHeld.gas.size > 0) ? 1 : 0;
  engine.input.brake = (kBrake || touchHeld.brake.size > 0) ? 1 : 0;
  engine.input.nitro = kNitro || touchHeld.nitro.size > 0;

  let steer = 0;
  if (kLeft || touchHeld.left.size > 0) steer -= 1;
  if (kRight || touchHeld.right.size > 0) steer += 1;
  if (steer === 0 && save.settings.control === 'slider') steer = sliderSteer;
  if (steer === 0 && save.settings.control === 'tilt') steer = tiltSteer;
  engine.input.steer = steer;
  engine.input.autoGas = save.settings.autoGas;
}

// Auto-pause on tab hide / phone notification so car never crashes while away!
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearAllInputs();
    if (engine.state === 'racing' || engine.state === 'countdown') {
      engine.pause();
      pauseModal.hidden = false;
    }
  }
});
window.addEventListener('blur', clearAllInputs);
window.addEventListener('resize', () => engine.resize());

// ==================== HUD UPDATER ====================
const rpmArc = $('rpm-arc');
const hudSpeed = $('hud-speed');
const hudGear = $('hud-gear');
const hudNitro = $('hud-nitro-fill');
const hudScore = $('hud-score');
const hudDist = $('hud-dist');
const comboPill = $('combo-pill');
const lifeEls = Array.from(document.querySelectorAll('#hud-lives .life'));

function updateHud(snap) {
  if (!snap) return;
  const spd = Math.round(snap.speedKmh);
  hudSpeed.textContent = String(spd);
  hudGear.textContent = String(snap.gear);
  hudScore.textContent = snap.score.toLocaleString();
  hudDist.textContent = `${snap.distanceKm.toFixed(2)} km`;

  // Arc SVG length ~282
  const arcOffset = 282 * (1 - Math.max(0, Math.min(1, snap.rpmNorm)));
  rpmArc.setAttribute('stroke-dashoffset', arcOffset.toFixed(1));
  rpmArc.setAttribute('stroke', snap.nitroActive ? '#00f0ff' : snap.rpmNorm > 0.86 ? '#ff3144' : '#38ef7d');

  const nPct = (snap.nitro / Math.max(1, snap.nitroMax)) * 100;
  hudNitro.style.width = `${Math.max(0, Math.min(100, nPct))}%`;

  // Lives
  lifeEls.forEach((el, i) => el.classList.toggle('active', i < snap.lives));

  // Combo
  if (snap.combo > 1) {
    comboPill.hidden = false;
    comboPill.textContent = `×${snap.combo} COMBO`;
  } else {
    comboPill.hidden = true;
  }

  // Duel bar
  if (snap.mode === 'duel') {
    const gap = Math.round(snap.duelGapM);
    const gapEl = $('duel-gap');
    gapEl.textContent = `${gap >= 0 ? '+' : ''}${gap}m`;
    gapEl.classList.toggle('behind', gap < 0);
    $('duel-time').textContent = `${snap.raceTime.toFixed(1)}s`;
    $('duel-player-fill').style.width = `${(snap.duelProgress * 100).toFixed(1)}%`;
    $('duel-player-dot').style.left = `${(snap.duelProgress * 100).toFixed(1)}%`;
    $('duel-rival-dot').style.left = `${(snap.rivalProgress * 100).toFixed(1)}%`;
  }

  // Speed lines & Nitro vignette
  const slAlpha = snap.state === 'racing' ? Math.max(0, Math.min(0.85, (snap.speedKmh - 205) / 170 + (snap.nitroActive ? 0.35 : 0))) : 0;
  speedLines.style.opacity = slAlpha.toFixed(2);
  nitroVignette.style.opacity = snap.nitroActive && snap.state === 'racing' ? '0.9' : '0';
}

// ==================== MAIN LOOP ====================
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
    nitroActive: Boolean(snap?.nitroActive),
    driftAmount: snap?.driftAmount || 0,
    dt: Math.min(rawDt, 0.05),
  });
  requestAnimationFrame(loop);
}

// Initialize & start
loadSelectedCar();
renderGarageControls();
updateThemeQuickIcon();
updateMuteIcons();
syncSettingsUI();
engine.enterGarage();

// Expose tiny read-only/debug hook for automated QA inspection
window.__APEX__ = { engine, save, beginRace, goGarage, loadSelectedCar, renderGarageControls };

requestAnimationFrame(loop);
