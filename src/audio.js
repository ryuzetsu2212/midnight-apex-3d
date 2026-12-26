// Realistic Automotive Combustion & Exhaust Audio Engine (Web Audio API, zero external files)
// Features: Firing-order PeriodicWaves, 3-band exhaust/intake formant resonators, warm WaveShaper drive,
// firing-modulated exhaust grit, turbo spool + BOV flutter, overrun burbles, wind rush, Shockwave boom!

const ENGINE_PROFILES = {
  v12: {
    // 6.5L NA V12 — smooth F1-like exotic scream peaking at 8800 RPM
    idleHz: 52, maxHz: 295, bankRatio: 1.5, subRatio: 0.5,
    harmonics: [0, 0.95, 0.72, 0.92, 0.45, 0.35, 0.58, 0.22, 0.18, 0.28, 0.12, 0.14],
    lowRes: 190, midRes: 980, highRes: 2850,
    drive: 2.2, turbo: 0.0, flutter: 0.0, crackle: 0.85,
  },
  w16: {
    // 8.0L Quad-Turbo W16 — titanic deep bass pressure + jet-like quad turbo spool
    idleHz: 38, maxHz: 195, bankRatio: 1.333, subRatio: 0.5,
    harmonics: [0, 1.0, 0.85, 0.55, 0.72, 0.30, 0.42, 0.18, 0.25, 0.12, 0.14, 0.08],
    lowRes: 135, midRes: 640, highRes: 1950,
    drive: 2.8, turbo: 0.55, flutter: 0.45, crackle: 0.55,
  },
  v8_flat: {
    // Flat-plane European Twin-Turbo V8 (Ferrari / McLaren) — razor bark + aggressive high wail
    idleHz: 46, maxHz: 255, bankRatio: 1.25, subRatio: 0.5,
    harmonics: [0, 0.90, 0.95, 0.48, 0.82, 0.34, 0.52, 0.24, 0.32, 0.14, 0.18, 0.10],
    lowRes: 175, midRes: 860, highRes: 2600,
    drive: 2.7, turbo: 0.32, flutter: 0.35, crackle: 0.90,
  },
  flat6: {
    // 4.0L NA Porsche GT3 RS Flat-6 — metallic ripping howl to 9000 RPM
    idleHz: 48, maxHz: 278, bankRatio: 1.5, subRatio: 0.5,
    harmonics: [0, 0.85, 0.62, 1.0, 0.42, 0.55, 0.72, 0.28, 0.22, 0.36, 0.16, 0.18],
    lowRes: 180, midRes: 1080, highRes: 3150,
    drive: 2.5, turbo: 0.0, flutter: 0.0, crackle: 0.75,
  },
  rb26: {
    // Nissan GT-R R34 RB26DETT — singing metallic inline-6 + crisp twin-turbo flutter
    idleHz: 44, maxHz: 245, bankRatio: 1.498, subRatio: 0.502,
    harmonics: [0, 0.92, 0.68, 0.88, 0.38, 0.44, 0.60, 0.24, 0.18, 0.28, 0.12, 0.12],
    lowRes: 165, midRes: 820, highRes: 2450,
    drive: 2.4, turbo: 0.72, flutter: 0.88, crackle: 0.78,
  },
  '2jz': {
    // Toyota Supra MK4 2JZ-GTE — deep baritone straight-6 + huge single-turbo whistle & stututu
    idleHz: 39, maxHz: 218, bankRatio: 1.5, subRatio: 0.5,
    harmonics: [0, 1.0, 0.74, 0.90, 0.36, 0.48, 0.54, 0.22, 0.16, 0.22, 0.10, 0.09],
    lowRes: 145, midRes: 720, highRes: 2150,
    drive: 2.9, turbo: 0.95, flutter: 1.0, crackle: 0.92,
  },
  rotary: {
    // Mazda RX-7 13B Twin-Rotor — distinct pulsing idle + piercing 9200 RPM metallic rotary whine!
    idleHz: 56, maxHz: 325, bankRatio: 2.0, subRatio: 0.5,
    harmonics: [0, 0.80, 0.98, 0.65, 0.85, 0.48, 0.68, 0.38, 0.45, 0.28, 0.24, 0.20],
    lowRes: 215, midRes: 1220, highRes: 3400,
    drive: 3.1, turbo: 0.60, flutter: 0.75, crackle: 1.0,
  },
};

function makeWarmSaturationCurve(amount = 2.6) {
  const n = 2048;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    // Asymmetric soft tube/exhaust clipping adds authentic even + odd growl!
    const shifted = x + 0.08 * x * x;
    curve[i] = Math.tanh(shifted * amount);
  }
  return curve;
}

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.initialized = false;
    this.engineType = 'v12';
    this.waves = {};
    this.lastGear = 1;
    this.lastThrottle = 0;
    this.shiftDip = 0;
    this.burbleCooldown = 0;
    this.inTunnel = false;
  }

  unlock() {
    if (!this.initialized) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();

      // Master bus + gentle dynamics compressor so loud pops & shockwaves stay punchy, never clipping!
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -10;
      this.compressor.knee.value = 14;
      this.compressor.ratio.value = 5;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.14;

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.52;
      this.compressor.connect(this.master).connect(this.ctx.destination);

      // Build PeriodicWave tables for every car engine!
      for (const [key, prof] of Object.entries(ENGINE_PROFILES)) {
        const real = new Float32Array(prof.harmonics.length);
        const imag = new Float32Array(prof.harmonics);
        this.waves[key] = this.ctx.createPeriodicWave(real, imag, { disableNormalization: false });
      }

      // Shared white & pink-ish noise buffer
      const bufSize = this.ctx.sampleRate * 2;
      this.noiseBuffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufSize; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + w * 0.25) * 1.4));
      }

      // --- REALISTIC ENGINE SIGNAL CHAIN ---
      this.enginePreGain = this.ctx.createGain();
      this.enginePreGain.gain.value = 0.65;

      this.shaper = this.ctx.createWaveShaper();
      this.shaper.curve = makeWarmSaturationCurve(2.6);
      this.shaper.oversample = '2x';

      // 3-Band Parallel Automotive Formant Resonators (Tailpipe Bass + Intake Mid + Mechanical High)
      this.fLow = this.ctx.createBiquadFilter();
      this.fLow.type = 'peaking';
      this.fLow.frequency.value = 180;
      this.fLow.Q.value = 1.6;
      this.fLow.gain.value = 7.5;

      this.fMid = this.ctx.createBiquadFilter();
      this.fMid.type = 'bandpass';
      this.fMid.frequency.value = 820;
      this.fMid.Q.value = 1.1;

      this.fHigh = this.ctx.createBiquadFilter();
      this.fHigh.type = 'bandpass';
      this.fHigh.frequency.value = 2500;
      this.fHigh.Q.value = 1.4;

      this.gLow = this.ctx.createGain();  this.gLow.gain.value = 0.72;
      this.gMid = this.ctx.createGain();  this.gMid.gain.value = 0.45;
      this.gHigh = this.ctx.createGain(); this.gHigh.gain.value = 0.22;

      this.toneLowpass = this.ctx.createBiquadFilter();
      this.toneLowpass.type = 'lowpass';
      this.toneLowpass.frequency.value = 2800;
      this.toneLowpass.Q.value = 0.9;

      this.engineOut = this.ctx.createGain();
      this.engineOut.gain.value = 0;

      // Subtle tunnel slapback delay (adds cinematic reverberation inside tunnels!)
      this.tunnelDelay = this.ctx.createDelay(0.25);
      this.tunnelDelay.delayTime.value = 0.058;
      this.tunnelFeedback = this.ctx.createGain();
      this.tunnelFeedback.gain.value = 0.32;
      this.tunnelWet = this.ctx.createGain();
      this.tunnelWet.gain.value = 0.0;
      this.tunnelDelay.connect(this.tunnelFeedback).connect(this.tunnelDelay);

      this.enginePreGain.connect(this.shaper);
      this.shaper.connect(this.fLow).connect(this.gLow).connect(this.toneLowpass);
      this.shaper.connect(this.fMid).connect(this.gMid).connect(this.toneLowpass);
      this.shaper.connect(this.fHigh).connect(this.gHigh).connect(this.toneLowpass);

      this.toneLowpass.connect(this.engineOut);
      this.engineOut.connect(this.compressor);
      this.engineOut.connect(this.tunnelDelay);
      this.tunnelDelay.connect(this.tunnelWet).connect(this.compressor);

      // Oscillators: Firing primary + Cylinder-bank secondary + Sub-crank + Combustion grit!
      this.oscMain = this.ctx.createOscillator();
      this.oscBank = this.ctx.createOscillator();
      this.oscSub = this.ctx.createOscillator();
      this.oscSub.type = 'triangle';

      this.gMain = this.ctx.createGain(); this.gMain.gain.value = 0.48;
      this.gBank = this.ctx.createGain(); this.gBank.gain.value = 0.30;
      this.gSub  = this.ctx.createGain(); this.gSub.gain.value = 0.34;

      this.oscMain.connect(this.gMain).connect(this.enginePreGain);
      this.oscBank.connect(this.gBank).connect(this.enginePreGain);
      this.oscSub.connect(this.gSub).connect(this.enginePreGain);
      this.oscMain.start();
      this.oscBank.start();
      this.oscSub.start();

      // Exhaust combustion air grit (bandpassed noise layered into shaper for authentic mechanical texture!)
      const gritSrc = this.ctx.createBufferSource();
      gritSrc.buffer = this.noiseBuffer;
      gritSrc.loop = true;
      this.gritFilter = this.ctx.createBiquadFilter();
      this.gritFilter.type = 'bandpass';
      this.gritFilter.frequency.value = 420;
      this.gritFilter.Q.value = 1.2;
      this.gritGain = this.ctx.createGain();
      this.gritGain.gain.value = 0.08;
      gritSrc.connect(this.gritFilter).connect(this.gritGain).connect(this.enginePreGain);
      gritSrc.start();

      // Turbo compressor spool whistle (dual harmonic sine + filtered air rush)
      this.turboOsc = this.ctx.createOscillator();
      this.turboOsc.type = 'sine';
      this.turboOsc.frequency.value = 2100;
      this.turboGain = this.ctx.createGain();
      this.turboGain.gain.value = 0;
      this.turboOsc.connect(this.turboGain).connect(this.compressor);
      this.turboOsc.start();

      // Speed Wind & Tire Road Rush
      const windSrc = this.ctx.createBufferSource();
      windSrc.buffer = this.noiseBuffer;
      windSrc.loop = true;
      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'bandpass';
      this.windFilter.frequency.value = 340;
      this.windFilter.Q.value = 0.7;
      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0;
      windSrc.connect(this.windFilter).connect(this.windGain).connect(this.compressor);
      windSrc.start();

      // Nitro / Shockwave Jet Afterburner
      const nSrc = this.ctx.createBufferSource();
      nSrc.buffer = this.noiseBuffer;
      nSrc.loop = true;
      this.nitroFilter = this.ctx.createBiquadFilter();
      this.nitroFilter.type = 'bandpass';
      this.nitroFilter.frequency.value = 520;
      this.nitroFilter.Q.value = 0.85;
      this.nitroGain = this.ctx.createGain();
      this.nitroGain.gain.value = 0;
      nSrc.connect(this.nitroFilter).connect(this.nitroGain).connect(this.compressor);
      nSrc.start();

      // Tire Drift Screech
      const sSrc = this.ctx.createBufferSource();
      sSrc.buffer = this.noiseBuffer;
      sSrc.loop = true;
      this.screechFilter = this.ctx.createBiquadFilter();
      this.screechFilter.type = 'bandpass';
      this.screechFilter.frequency.value = 1850;
      this.screechFilter.Q.value = 7.2;
      this.screechGain = this.ctx.createGain();
      this.screechGain.gain.value = 0;
      sSrc.connect(this.screechFilter).connect(this.screechGain).connect(this.compressor);
      sSrc.start();

      this.initialized = true;
      this.setEngineType(this.engineType);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.52, this.ctx.currentTime, 0.04);
    }
  }

  setEngineType(type) {
    this.engineType = ENGINE_PROFILES[type] ? type : 'v12';
    if (!this.initialized) return;
    const p = ENGINE_PROFILES[this.engineType];
    const wave = this.waves[this.engineType];
    if (wave) {
      this.oscMain.setPeriodicWave(wave);
      this.oscBank.setPeriodicWave(wave);
    }
    this.shaper.curve = makeWarmSaturationCurve(p.drive);
    this.fLow.frequency.value = p.lowRes;
    this.fMid.frequency.value = p.midRes;
    this.fHigh.frequency.value = p.highRes;
  }

  update({ active, rpmNorm, throttle, gear, nitroLevel, driftAmount, speedKmh, inTunnel, airborne, dt }) {
    if (!this.initialized || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    if (!active) {
      this.engineOut.gain.setTargetAtTime(0, now, 0.12);
      this.turboGain.gain.setTargetAtTime(0, now, 0.08);
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
      this.screechGain.gain.setTargetAtTime(0, now, 0.08);
      this.windGain.gain.setTargetAtTime(0, now, 0.10);
      return;
    }

    const p = ENGINE_PROFILES[this.engineType] || ENGINE_PROFILES.v12;
    const nitroActive = nitroLevel > 0;
    const shockwave = nitroLevel === 2;

    // Upshift ignition cut + exhaust crackle + turbo BOV flutter!
    if (gear > this.lastGear && rpmNorm > 0.18) {
      this.shiftDip = 0.085;
      this.playExhaustPop(0.18 * p.crackle + 0.05);
      if (p.flutter > 0.1) this.playTurboFlutter(0.15 * p.flutter);
    } else if (gear < this.lastGear && speedKmh > 65) {
      // Crisp downshift rev-match bark!
      this.playExhaustPop(0.11 * p.crackle);
    }

    // Lift-off overrun crackles & BOV flutter
    if (this.lastThrottle > 0.65 && throttle < 0.2 && rpmNorm > 0.48) {
      if (p.flutter > 0.1) this.playTurboFlutter(0.13 * p.flutter);
      this.playOverrunBurbles(p.crackle);
    }
    this.lastGear = gear;
    this.lastThrottle = throttle;
    this.shiftDip = Math.max(0, this.shiftDip - dt);
    this.burbleCooldown = Math.max(0, this.burbleCooldown - dt);

    // Non-linear realistic RPM frequency curve + subtle idle lope (especially rotary brap!)
    const rpmPow = Math.pow(Math.max(0, Math.min(1, rpmNorm)), 1.08);
    const lope = rpmNorm < 0.22
      ? Math.sin(now * (this.engineType === 'rotary' ? 28 : 16)) * (this.engineType === 'rotary' ? 3.5 : 1.1)
      : 0;
    const airRevBoost = airborne ? 1.08 : 1.0;
    const shiftMult = this.shiftDip > 0 ? 0.84 : 1.0;

    const baseHz = (p.idleHz + rpmPow * (p.maxHz - p.idleHz) + lope) * airRevBoost * shiftMult;
    this.oscMain.frequency.setTargetAtTime(baseHz, now, 0.028);
    this.oscBank.frequency.setTargetAtTime(baseHz * p.bankRatio, now, 0.028);
    this.oscSub.frequency.setTargetAtTime(baseHz * p.subRatio, now, 0.032);

    // Throttle dynamically opens the intake & exhaust resonance!
    const load = Math.max(0.15, throttle * 0.85 + (nitroActive ? 0.35 : 0));
    this.fMid.frequency.setTargetAtTime(p.midRes * (0.75 + rpmNorm * 0.65), now, 0.04);
    this.fHigh.frequency.setTargetAtTime(p.highRes * (0.80 + rpmNorm * 0.45), now, 0.04);
    this.gMid.gain.setTargetAtTime(0.28 + load * 0.42, now, 0.04);
    this.gHigh.gain.setTargetAtTime(0.08 + Math.pow(rpmNorm, 1.8) * 0.45 * load, now, 0.04);
    this.toneLowpass.frequency.setTargetAtTime(
      1100 + rpmNorm * 3600 + load * 1200 + (nitroActive ? 1400 : 0),
      now,
      0.04
    );

    // Exhaust grit intensifies with load & RPM
    this.gritFilter.frequency.setTargetAtTime(220 + rpmNorm * 950, now, 0.04);
    this.gritGain.gain.setTargetAtTime(0.05 + load * 0.14 * (0.4 + rpmNorm * 0.7), now, 0.04);

    // Tunnel acoustics!
    this.tunnelWet.gain.setTargetAtTime(inTunnel ? 0.36 : 0.0, now, 0.14);

    const engVol = (0.14 + load * 0.18 + rpmNorm * 0.09) * (this.shiftDip > 0 ? 0.55 : 1.0);
    this.engineOut.gain.setTargetAtTime(engVol, now, 0.035);

    // Turbo spool whine
    if (p.turbo > 0 && throttle > 0.25 && rpmNorm > 0.24) {
      const spoolFreq = 1650 + rpmNorm * 3200 + (nitroActive ? 850 : 0);
      this.turboOsc.frequency.setTargetAtTime(spoolFreq, now, 0.05);
      this.turboGain.gain.setTargetAtTime(0.034 * p.turbo * rpmNorm * throttle, now, 0.05);
    } else {
      this.turboGain.gain.setTargetAtTime(0, now, 0.08);
    }

    // Wind & tire rush at high speed (huge Asphalt 9 speed sensation!)
    const spdNorm = Math.max(0, Math.min(1, (speedKmh - 80) / 340));
    this.windFilter.frequency.setTargetAtTime(260 + spdNorm * 1150, now, 0.08);
    this.windGain.gain.setTargetAtTime(spdNorm * spdNorm * 0.20, now, 0.08);

    // Nitro & Shockwave jet afterburner
    if (nitroActive) {
      this.nitroFilter.frequency.setTargetAtTime(shockwave ? 680 + rpmNorm * 720 : 420 + rpmNorm * 560, now, 0.05);
      this.nitroGain.gain.setTargetAtTime(shockwave ? 0.44 : 0.28, now, 0.04);
    } else {
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
    }

    // Tire screech (muted while airborne!)
    const sVol = airborne ? 0 : Math.max(0, Math.min(0.24, driftAmount * 0.24));
    this.screechFilter.frequency.setTargetAtTime(1500 + driftAmount * 620, now, 0.04);
    this.screechGain.gain.setTargetAtTime(sVol, now, 0.04);
  }

  playExhaustPop(volume = 0.16) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(320, now);
    f.frequency.exponentialRampToValueAtTime(95, now + 0.085);
    f.Q.value = 1.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(volume, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    src.connect(f).connect(g).connect(this.compressor);
    src.start(now);
    src.stop(now + 0.095);
  }

  playOverrunBurbles(intensity = 0.8) {
    if (!this.initialized || !this.ctx || this.muted || this.burbleCooldown > 0) return;
    this.burbleCooldown = 0.45;
    const count = 3 + Math.floor(Math.random() * 2);
    for (let i = 0; i < count; i++) {
      setTimeout(() => this.playExhaustPop((0.08 + Math.random() * 0.06) * intensity), i * (65 + Math.random() * 45));
    }
  }

  playTurboFlutter(volume = 0.14) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    for (let i = 0; i < 4; i++) {
      const t = now + i * 0.048;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const f = this.ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(2600 - i * 310, t);
      f.Q.value = 6.0;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(volume * Math.pow(0.74, i), t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.040);
      src.connect(f).connect(g).connect(this.compressor);
      src.start(t);
      src.stop(t + 0.044);
    }
  }

  playShockwaveBoom() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.45);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.55, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(g).connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.50);

    // Rising futuristic harmonic sweep
    const sw = this.ctx.createOscillator();
    sw.type = 'triangle';
    sw.frequency.setValueAtTime(260, now);
    sw.frequency.exponentialRampToValueAtTime(1180, now + 0.24);
    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(0.20, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    sw.connect(sg).connect(this.compressor);
    sw.start(now);
    sw.stop(now + 0.30);
  }

  playJumpLaunch() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(260, now);
    f.frequency.exponentialRampToValueAtTime(1400, now + 0.26);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.26, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    src.connect(f).connect(g).connect(this.compressor);
    src.start(now);
    src.stop(now + 0.30);
  }

  playLandingThud() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.16);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.36, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(g).connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  playPickup(gold = false) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const notes = gold ? [660, 880, 1320] : [587.33, 880];
    notes.forEach((n, i) => {
      const t = now + i * 0.055;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = n;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(g).connect(this.compressor);
      osc.start(t);
      osc.stop(t + 0.15);
    });
  }

  playNearMiss(combo = 1) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(1450, now);
    f.frequency.exponentialRampToValueAtTime(210, now + 0.24);
    f.Q.value = 1.5;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.32, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    src.connect(f).connect(g).connect(this.compressor);
    src.start(now);
    src.stop(now + 0.26);

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    const pitch = Math.min(1150, 480 + combo * 65);
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.48, now + 0.14);
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.15, now);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    osc.connect(cg).connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playCrash(severity = 1) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1650, now);
    f.frequency.exponentialRampToValueAtTime(150, now + 0.36);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.42 * Math.min(1, severity), now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    src.connect(f).connect(g).connect(this.compressor);
    src.start(now);
    src.stop(now + 0.4);

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.26);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.48 * Math.min(1, severity), now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(og).connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  playBeep(high = false) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = high ? 880 : 440;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + (high ? 0.38 : 0.16));
    osc.connect(g).connect(this.compressor);
    osc.start(now);
    osc.stop(now + (high ? 0.4 : 0.18));
  }

  playVictory() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      const t = now + i * 0.11;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = n;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(g).connect(this.compressor);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  playUiClick() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(720, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.045);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(g).connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.055);
  }
}
