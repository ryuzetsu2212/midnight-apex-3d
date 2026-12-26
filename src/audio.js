// REAL RECORDED CAR ENGINE & EXHAUST AUDIO ENGINE (Sample-Based Web Audio API — ZERO lawnmower synth!)
// Uses genuine multi-band recorded engine loops (low, mid, high, top scream, overrun, V8 rumble)
// + REAL Lamborghini Aventador SVJ / Ferrari 458 / Nissan GT-R exhaust rev clips + real shift/skid/crash/road audio!

const SAMPLE_URLS = {
  eng_low:     './audio/eng_low.wav',
  eng_mid:     './audio/eng_mid.wav',
  eng_high:    './audio/eng_high.wav',
  eng_top:     './audio/eng_top.wav',
  eng_overrun: './audio/eng_overrun.wav',
  eng_v8:      './audio/eng_v8_loop.mp3',
  road_roll:   './audio/road_roll.mp3',
  tire_skid:   './audio/tire_skid.mp3',
  shift_1:     './audio/shift_1.mp3',
  crash_big:   './audio/crash_big.mp3',
  crash_crunch:'./audio/crash_crunch.mp3',
  crash_thud:  './audio/crash_thud.mp3',
  lambo_rev:   './audio/lambo_v12_raw.mp3',
  ferrari_rev: './audio/ferrari_458_raw.mp3',
  gtr_rev:     './audio/gtr_raw.mp3',
};

// Pitch & mix curves tuned so each car sounds unmistakably real & distinct!
const CAR_SOUND_PROFILES = {
  v12:       { pitchBias: 1.12, v8Blend: 0.25, topBoost: 1.25, turbo: 0.0,  bassGain: 4.0 },
  ferrari:   { pitchBias: 1.04, v8Blend: 0.42, topBoost: 1.12, turbo: 0.15, bassGain: 4.5 },
  flat6:     { pitchBias: 1.00, v8Blend: 0.35, topBoost: 1.10, turbo: 0.10, bassGain: 3.5 },
  v8_race:   { pitchBias: 0.86, v8Blend: 0.82, topBoost: 0.85, turbo: 0.22, bassGain: 6.5 },
  jdm_turbo: { pitchBias: 0.92, v8Blend: 0.58, topBoost: 0.95, turbo: 0.75, bassGain: 5.5 },
};

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.compressor = null;
    this.buffers = {};
    this.loadingStarted = false;
    this.loopsStarted = false;
    this.muted = false;
    this.profile = 'ferrari';
    this.lastGear = 1;
    this.lastThrottle = 0;
    this.shiftDip = 0;
    this.activeRevSource = null;

    // Looping AudioBufferSourceNodes & Gains
    this.loops = {};
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -10;
      this.compressor.knee.value = 14;
      this.compressor.ratio.value = 4.5;
      this.compressor.attack.value = 0.005;
      this.compressor.release.value = 0.16;

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.72;
      this.compressor.connect(this.master).connect(this.ctx.destination);

      // Engine bus with warm low-end punch & tunnel slapback!
      this.engineBus = this.ctx.createGain();
      this.engineBus.gain.value = 0;

      this.bassShelf = this.ctx.createBiquadFilter();
      this.bassShelf.type = 'lowshelf';
      this.bassShelf.frequency.value = 180;
      this.bassShelf.gain.value = 5.0;

      this.throttleFilter = this.ctx.createBiquadFilter();
      this.throttleFilter.type = 'lowpass';
      this.throttleFilter.frequency.value = 4500;
      this.throttleFilter.Q.value = 0.7;

      // Tunnel echo
      this.tunnelDelay = this.ctx.createDelay(0.25);
      this.tunnelDelay.delayTime.value = 0.062;
      this.tunnelFeedback = this.ctx.createGain();
      this.tunnelFeedback.gain.value = 0.34;
      this.tunnelWet = this.ctx.createGain();
      this.tunnelWet.gain.value = 0;
      this.tunnelDelay.connect(this.tunnelFeedback).connect(this.tunnelDelay);

      this.engineBus.connect(this.bassShelf).connect(this.throttleFilter);
      this.throttleFilter.connect(this.compressor);
      this.throttleFilter.connect(this.tunnelDelay);
      this.tunnelDelay.connect(this.tunnelWet).connect(this.compressor);

      // Subtle filtered air buffer for turbo flutter & nitro jet roar (only accents, never engine body!)
      const bLen = this.ctx.sampleRate * 1.5;
      this.noiseBuf = this.ctx.createBuffer(1, bLen, this.ctx.sampleRate);
      const nd = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < bLen; i++) nd[i] = Math.random() * 2 - 1;

      const nSrc = this.ctx.createBufferSource();
      nSrc.buffer = this.noiseBuf;
      nSrc.loop = true;
      this.nitroFilter = this.ctx.createBiquadFilter();
      this.nitroFilter.type = 'bandpass';
      this.nitroFilter.frequency.value = 520;
      this.nitroFilter.Q.value = 0.85;
      this.nitroGain = this.ctx.createGain();
      this.nitroGain.gain.value = 0;
      nSrc.connect(this.nitroFilter).connect(this.nitroGain).connect(this.compressor);
      nSrc.start();

      // Subtle turbo spool whistle (only for turbo cars)
      this.turboOsc = this.ctx.createOscillator();
      this.turboOsc.type = 'sine';
      this.turboOsc.frequency.value = 2100;
      this.turboGain = this.ctx.createGain();
      this.turboGain.gain.value = 0;
      this.turboOsc.connect(this.turboGain).connect(this.compressor);
      this.turboOsc.start();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (!this.loadingStarted) {
      this.loadingStarted = true;
      this._preloadAllSamples();
    }
  }

  async _preloadAllSamples() {
    const coreKeys = ['eng_low', 'eng_mid', 'eng_high', 'eng_top', 'eng_overrun', 'eng_v8', 'road_roll', 'tire_skid', 'shift_1', 'crash_big', 'crash_crunch', 'crash_thud'];
    await Promise.all(coreKeys.map((k) => this._loadOne(k)));
    this._startEngineLoops();
    // Preload garage rev showcase clips asynchronously in background
    ['ferrari_rev', 'lambo_rev', 'gtr_rev'].forEach((k) => this._loadOne(k));
  }

  async _loadOne(key) {
    if (this.buffers[key] || !this.ctx) return this.buffers[key];
    const url = SAMPLE_URLS[key];
    if (!url) return null;
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const arr = await res.arrayBuffer();
      this.buffers[key] = await this.ctx.decodeAudioData(arr);
      return this.buffers[key];
    } catch {
      return null;
    }
  }

  _startEngineLoops() {
    if (this.loopsStarted || !this.ctx) return;
    this.loopsStarted = true;

    const makeLoop = (key, dest, trimStart = 0.04, trimEndPad = 0.04) => {
      const buf = this.buffers[key];
      if (!buf) return null;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      // Avoid tiny MP3 encoder silence padding at start/end for silky gapless loops!
      if (buf.duration > 0.35) {
        src.loopStart = trimStart;
        src.loopEnd = Math.max(trimStart + 0.15, buf.duration - trimEndPad);
      }
      const gain = this.ctx.createGain();
      gain.gain.value = 0;
      src.connect(gain).connect(dest);
      src.start(0, trimStart);
      return { src, gain };
    };

    // Real 5-band RPM engine loops + real V8 deep rumble loop
    this.loops.low     = makeLoop('eng_low',     this.engineBus, 0.01, 0.01);
    this.loops.mid     = makeLoop('eng_mid',     this.engineBus, 0.01, 0.01);
    this.loops.high    = makeLoop('eng_high',    this.engineBus, 0.01, 0.01);
    this.loops.top     = makeLoop('eng_top',     this.engineBus, 0.01, 0.01);
    this.loops.overrun = makeLoop('eng_overrun', this.engineBus, 0.01, 0.01);
    this.loops.v8      = makeLoop('eng_v8',      this.engineBus, 0.25, 0.25);

    // Real tire road roll & tire screech loops
    this.loops.roll    = makeLoop('road_roll',   this.compressor, 0.08, 0.08);
    this.loops.skid    = makeLoop('tire_skid',   this.compressor, 0.08, 0.08);
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.72, this.ctx.currentTime, 0.04);
    }
  }

  setEngineType(profileId) {
    this.profile = CAR_SOUND_PROFILES[profileId] ? profileId : 'ferrari';
    if (this.bassShelf && this.ctx) {
      const p = CAR_SOUND_PROFILES[this.profile];
      this.bassShelf.gain.setTargetAtTime(p.bassGain, this.ctx.currentTime, 0.06);
    }
  }

  /**
   * Plays an ACTUAL recorded Lamborghini V12 / Ferrari 458 / Nissan GT-R exhaust clip in the Garage!
   */
  async playRealRevClip(clipKey = 'ferrari_rev') {
    this.unlock();
    if (!this.ctx || this.muted) return;
    const buf = await this._loadOne(clipKey);
    if (!buf) return;
    if (this.activeRevSource) {
      try { this.activeRevSource.stop(); } catch { /* ignore */ }
      this.activeRevSource = null;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const g = this.ctx.createGain();
    const now = this.ctx.currentTime;
    const dur = Math.min(3.6, buf.duration);
    g.gain.setValueAtTime(0.01, now);
    g.gain.linearRampToValueAtTime(0.75, now + 0.08);
    g.gain.setValueAtTime(0.75, now + Math.max(0.2, dur - 0.35));
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(g).connect(this.compressor);
    src.start(now);
    src.stop(now + dur + 0.05);
    this.activeRevSource = src;
  }

  stopRevClip() {
    if (this.activeRevSource) {
      try { this.activeRevSource.stop(); } catch { /* ignore */ }
      this.activeRevSource = null;
    }
  }

  _playOneShot(key, volume = 0.65, rate = 1.0) {
    if (!this.ctx || this.muted) return;
    const buf = this.buffers[key];
    if (!buf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    const g = this.ctx.createGain();
    g.gain.value = volume;
    src.connect(g).connect(this.compressor);
    src.start();
  }

  update({ active, rpmNorm, throttle, gear, nitroLevel, driftAmount, speedKmh, inTunnel, airborne, dt }) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    if (!active) {
      this.engineBus.gain.setTargetAtTime(0, now, 0.12);
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
      this.turboGain.gain.setTargetAtTime(0, now, 0.08);
      if (this.loops.roll) this.loops.roll.gain.gain.setTargetAtTime(0, now, 0.10);
      if (this.loops.skid) this.loops.skid.gain.gain.setTargetAtTime(0, now, 0.08);
      return;
    }

    const p = CAR_SOUND_PROFILES[this.profile] || CAR_SOUND_PROFILES.ferrari;
    const nitroActive = nitroLevel > 0;
    const shockwave = nitroLevel === 2;

    // Real gear-shift sound + turbo BOV flutter!
    if (gear > this.lastGear && rpmNorm > 0.20) {
      this.shiftDip = 0.09;
      this._playOneShot('shift_1', 0.48, 0.95 + Math.random() * 0.14);
      if (p.turbo > 0.3) this.playTurboFlutter(0.18 * p.turbo);
    } else if (gear < this.lastGear && speedKmh > 65) {
      this._playOneShot('shift_1', 0.28, 0.80);
    }
    if (this.lastThrottle > 0.65 && throttle < 0.2 && rpmNorm > 0.45 && p.turbo > 0.3) {
      this.playTurboFlutter(0.15 * p.turbo);
    }
    this.lastGear = gear;
    this.lastThrottle = throttle;
    this.shiftDip = Math.max(0, this.shiftDip - dt);

    const r = Math.max(0, Math.min(1, rpmNorm));
    const load = Math.max(0.18, throttle * 0.85 + (nitroActive ? 0.30 : 0));
    const pb = p.pitchBias * (airborne ? 1.07 : 1.0) * (this.shiftDip > 0 ? 0.88 : 1.0);

    // Smooth 4-band real RPM crossfade! (Zero harsh synth — 100% real recorded engine layers!)
    const wLow  = Math.max(0, 1 - Math.abs(r - 0.15) / 0.34);
    const wMid  = Math.max(0, 1 - Math.abs(r - 0.44) / 0.34);
    const wHigh = Math.max(0, 1 - Math.abs(r - 0.72) / 0.32);
    const wTop  = Math.max(0, (r - 0.62) / 0.38) * p.topBoost;
    const wOver = (throttle < 0.18 && speedKmh > 60) ? Math.min(0.65, r * 0.8) : 0;

    if (this.loops.low) {
      this.loops.low.src.playbackRate.setTargetAtTime((0.68 + r * 0.78) * pb, now, 0.035);
      this.loops.low.gain.gain.setTargetAtTime(wLow * 0.75 * load, now, 0.04);
    }
    if (this.loops.mid) {
      this.loops.mid.src.playbackRate.setTargetAtTime((0.66 + r * 0.78) * pb, now, 0.035);
      this.loops.mid.gain.gain.setTargetAtTime(wMid * 0.80 * load, now, 0.04);
    }
    if (this.loops.high) {
      this.loops.high.src.playbackRate.setTargetAtTime((0.65 + r * 0.76) * pb, now, 0.035);
      this.loops.high.gain.gain.setTargetAtTime(wHigh * 0.85 * load, now, 0.04);
    }
    if (this.loops.top) {
      this.loops.top.src.playbackRate.setTargetAtTime((0.72 + r * 0.64) * pb, now, 0.035);
      this.loops.top.gain.gain.setTargetAtTime(wTop * 0.80 * load, now, 0.04);
    }
    if (this.loops.overrun) {
      this.loops.overrun.src.playbackRate.setTargetAtTime((0.72 + r * 0.65) * pb, now, 0.04);
      this.loops.overrun.gain.gain.setTargetAtTime(wOver * 0.72, now, 0.05);
    }
    if (this.loops.v8) {
      this.loops.v8.src.playbackRate.setTargetAtTime((0.62 + r * 1.18) * pb, now, 0.035);
      this.loops.v8.gain.gain.setTargetAtTime(p.v8Blend * (0.35 + load * 0.45), now, 0.04);
    }

    // Dynamic throttle lowpass + tunnel acoustic reverb!
    this.throttleFilter.frequency.setTargetAtTime(1600 + r * 4200 + load * 2600 + (nitroActive ? 2400 : 0), now, 0.04);
    this.tunnelWet.gain.setTargetAtTime(inTunnel ? 0.42 : 0.0, now, 0.14);
    this.engineBus.gain.setTargetAtTime((0.55 + load * 0.35) * (this.shiftDip > 0 ? 0.55 : 1.0), now, 0.04);

    // Real recorded asphalt tire roll & wind
    const spdNorm = Math.max(0, Math.min(1, speedKmh / 360));
    if (this.loops.roll) {
      this.loops.roll.src.playbackRate.setTargetAtTime(0.75 + spdNorm * 0.95, now, 0.08);
      this.loops.roll.gain.gain.setTargetAtTime(airborne ? 0.03 : spdNorm * 0.34, now, 0.08);
    }

    // Real recorded tire screech when drifting!
    if (this.loops.skid) {
      const skidVol = airborne ? 0 : Math.max(0, Math.min(0.45, driftAmount * 0.45));
      this.loops.skid.src.playbackRate.setTargetAtTime(0.92 + driftAmount * 0.25, now, 0.05);
      this.loops.skid.gain.gain.setTargetAtTime(skidVol, now, 0.05);
    }

    // Subtle turbo spool whine on turbo cars
    if (p.turbo > 0 && throttle > 0.25 && r > 0.25) {
      this.turboOsc.frequency.setTargetAtTime(1850 + r * 3100 + (nitroActive ? 750 : 0), now, 0.05);
      this.turboGain.gain.setTargetAtTime(0.025 * p.turbo * r * throttle, now, 0.05);
    } else {
      this.turboGain.gain.setTargetAtTime(0, now, 0.08);
    }

    // Nitro / Shockwave jet afterburner
    if (nitroActive) {
      this.nitroFilter.frequency.setTargetAtTime(shockwave ? 700 + r * 700 : 440 + r * 540, now, 0.05);
      this.nitroGain.gain.setTargetAtTime(shockwave ? 0.36 : 0.22, now, 0.04);
    } else {
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
    }
  }

  playTurboFlutter(volume = 0.14) {
    if (!this.ctx || this.muted || !this.noiseBuf) return;
    const now = this.ctx.currentTime;
    for (let i = 0; i < 4; i++) {
      const t = now + i * 0.048;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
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
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.46);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.58, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(g).connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.50);
  }

  playJumpLaunch() {
    this._playOneShot('shift_1', 0.45, 1.35);
  }

  playLandingThud() {
    this._playOneShot('crash_thud', 0.65, 0.85);
  }

  playPickup(gold = false) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    (gold ? [660, 880, 1320] : [587.33, 880]).forEach((n, i) => {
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
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    if (this.noiseBuf) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const f = this.ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(1400, now);
      f.frequency.exponentialRampToValueAtTime(220, now + 0.24);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.28, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      src.connect(f).connect(g).connect(this.compressor);
      src.start(now);
      src.stop(now + 0.26);
    }
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    const pitch = Math.min(1150, 480 + combo * 65);
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.48, now + 0.14);
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.14, now);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    osc.connect(cg).connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playCrash(severity = 1) {
    if (severity > 0.6) {
      this._playOneShot('crash_big', Math.min(0.85, 0.45 + severity * 0.4), 0.92 + Math.random() * 0.16);
      this._playOneShot('crash_crunch', 0.55, 1.0);
    } else {
      this._playOneShot('crash_thud', 0.55, 0.95);
      this._playOneShot('crash_crunch', 0.35, 1.15);
    }
  }

  playBeep(high = false) {
    if (!this.ctx || this.muted) return;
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
    if (!this.ctx || this.muted) return;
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
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(720, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.045);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.07, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(g).connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.055);
  }
}
