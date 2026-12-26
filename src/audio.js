// AUTHENTIC 4-BAND DYNO-RECORDED SUPERCAR AUDIO ENGINE (Commercial Multi-RPM Banks — ZERO Lawnmower Buzz!)
// Uses genuine 4-zone dyno recordings (Idle + Low + Med + High + Off-Throttle) per car family
// with tight ±25% pitch windows so real exhaust formants NEVER buzz or whine!
// Plus real recorded suspension Bump, Exhaust Backfire, Turbo Spool, BOV Flutter, Gear Shift & Asphalt Skid!

const SAMPLE_URLS = {
  // Bank S1 (Sport1 — Ferrari 458 / McLaren P1)
  s1_idle: './audio/s1_idle.wav',
  s1_low:  './audio/s1_low.wav',
  s1_med:  './audio/s1_med.wav',
  s1_high: './audio/s1_high.wav',
  s1_off:  './audio/s1_off.wav',

  // Bank S2 (Sport2 — Lamborghini Centenario V12 / Porsche 911 / Honda NSX-R)
  s2_idle: './audio/s2_idle.wav',
  s2_low:  './audio/s2_low.wav',
  s2_med:  './audio/s2_med.wav',
  s2_high: './audio/s2_high.wav',
  s2_off:  './audio/s2_off.wav',

  // Bank E36 (BMW M3 GTR / Nissan GT-R R34 & R35)
  e36_idle: './audio/e36_idle.wav',
  e36_low:  './audio/e36_low.wav',
  e36_med:  './audio/e36_med.wav',
  e36_high: './audio/e36_high.wav',
  e36_off:  './audio/e36_off.wav',

  // Real recorded automotive SFX
  real_bump:      './audio/real_bump.wav',
  real_backfire1: './audio/real_backfire1.wav',
  real_backfire2: './audio/real_backfire2.wav',
  real_turbo:     './audio/real_turbo.wav',
  real_bov:       './audio/real_bov.wav',
  real_shift:     './audio/real_shift.wav',
  real_skid:      './audio/real_skid.wav',
  road_roll:      './audio/road_roll.mp3',
  crash_big:      './audio/crash_big.mp3',
  crash_crunch:   './audio/crash_crunch.mp3',
  crash_thud:     './audio/crash_thud.mp3',

  // Real supercar exhaust showcase clips for Garage REV button
  lambo_rev:   './audio/lambo_v12_raw.mp3',
  ferrari_rev: './audio/ferrari_458_raw.mp3',
  gtr_rev:     './audio/gtr_raw.mp3',
};

const CAR_SOUND_PROFILES = {
  ferrari:   { bank: 's1',  pitchBias: 1.04, bassGain: 4.5, turbo: 0.12, backfire: 0.65 },
  v12:       { bank: 's2',  pitchBias: 1.06, bassGain: 5.5, turbo: 0.0,  backfire: 0.78 },
  jdm_turbo: { bank: 'e36', pitchBias: 0.98, bassGain: 6.2, turbo: 0.90, backfire: 0.85 },
  v8_race:   { bank: 'e36', pitchBias: 0.92, bassGain: 6.8, turbo: 0.15, backfire: 0.72 },
  flat6:     { bank: 's2',  pitchBias: 1.00, bassGain: 4.8, turbo: 0.10, backfire: 0.58 },
};

function triWeight(x, center, halfWidth) {
  const d = Math.abs(x - center) / halfWidth;
  if (d >= 1) return 0;
  // Equal-power raised cosine fade so crossfades between RPM zones are 100% seamless!
  return Math.cos(d * Math.PI * 0.5);
}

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
    this.smoothedRpm = 0.14;
    this.activeRevSource = null;

    this.banks = {}; // bankId -> { idle, low, med, high, off }
    this.envLoops = {};
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -9;
      this.compressor.knee.value = 14;
      this.compressor.ratio.value = 4.0;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.15;

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.82;
      this.compressor.connect(this.master).connect(this.ctx.destination);

      // Warm automotive exhaust bus + acoustic tunnel slapback
      this.engineBus = this.ctx.createGain();
      this.engineBus.gain.value = 0;

      this.bassShelf = this.ctx.createBiquadFilter();
      this.bassShelf.type = 'lowshelf';
      this.bassShelf.frequency.value = 155;
      this.bassShelf.gain.value = 5.2;

      this.throttleFilter = this.ctx.createBiquadFilter();
      this.throttleFilter.type = 'lowpass';
      this.throttleFilter.frequency.value = 6500;
      this.throttleFilter.Q.value = 0.6;

      this.tunnelDelay = this.ctx.createDelay(0.25);
      this.tunnelDelay.delayTime.value = 0.056;
      this.tunnelFeedback = this.ctx.createGain();
      this.tunnelFeedback.gain.value = 0.36;
      this.tunnelWet = this.ctx.createGain();
      this.tunnelWet.gain.value = 0;
      this.tunnelDelay.connect(this.tunnelFeedback).connect(this.tunnelDelay);

      this.engineBus.connect(this.bassShelf).connect(this.throttleFilter);
      this.throttleFilter.connect(this.compressor);
      this.throttleFilter.connect(this.tunnelDelay);
      this.tunnelDelay.connect(this.tunnelWet).connect(this.compressor);

      // Filtered noise buffer for nitro jet afterburner & airborne wind rush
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

      const wSrc = this.ctx.createBufferSource();
      wSrc.buffer = this.noiseBuf;
      wSrc.loop = true;
      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'bandpass';
      this.windFilter.frequency.value = 340;
      this.windFilter.Q.value = 0.6;
      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0;
      wSrc.connect(this.windFilter).connect(this.windGain).connect(this.compressor);
      wSrc.start();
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
    const coreKeys = [
      's1_idle', 's1_low', 's1_med', 's1_high', 's1_off',
      's2_idle', 's2_low', 's2_med', 's2_high', 's2_off',
      'e36_idle', 'e36_low', 'e36_med', 'e36_high', 'e36_off',
      'real_bump', 'real_backfire1', 'real_backfire2', 'real_turbo', 'real_bov', 'real_shift', 'real_skid',
      'road_roll', 'crash_big', 'crash_crunch', 'crash_thud',
    ];
    await Promise.all(coreKeys.map((k) => this._loadOne(k)));
    this._startLoops();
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

  _startLoops() {
    if (this.loopsStarted || !this.ctx) return;
    this.loopsStarted = true;

    const makeLoop = (key, dest, trimStart = 0, trimEnd = 0) => {
      const buf = this.buffers[key];
      if (!buf) return null;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      if (trimStart > 0 && buf.duration > trimStart + trimEnd + 0.15) {
        src.loopStart = trimStart;
        src.loopEnd = buf.duration - trimEnd;
      }
      const gain = this.ctx.createGain();
      gain.gain.value = 0;
      src.connect(gain).connect(dest);
      src.start(0, trimStart);
      return { src, gain };
    };

    for (const bankId of ['s1', 's2', 'e36']) {
      this.banks[bankId] = {
        idle: makeLoop(`${bankId}_idle`, this.engineBus),
        low:  makeLoop(`${bankId}_low`,  this.engineBus),
        med:  makeLoop(`${bankId}_med`,  this.engineBus),
        high: makeLoop(`${bankId}_high`, this.engineBus),
        off:  makeLoop(`${bankId}_off`,  this.engineBus),
      };
    }

    this.envLoops.roll  = makeLoop('road_roll',  this.compressor, 0.08, 0.08);
    this.envLoops.skid  = makeLoop('real_skid',  this.compressor);
    this.envLoops.turbo = makeLoop('real_turbo', this.compressor);
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.82, this.ctx.currentTime, 0.04);
    }
  }

  setEngineType(profileId) {
    this.profile = CAR_SOUND_PROFILES[profileId] ? profileId : 'ferrari';
    if (this.ctx && this.bassShelf) {
      const p = CAR_SOUND_PROFILES[this.profile];
      this.bassShelf.gain.setTargetAtTime(p.bassGain, this.ctx.currentTime, 0.06);
    }
  }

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
    g.gain.linearRampToValueAtTime(0.82, now + 0.08);
    g.gain.setValueAtTime(0.82, now + Math.max(0.2, dur - 0.35));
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

  _playOneShot(key, volume = 0.65, rate = 1.0, filterFreq = null, duration = null) {
    if (!this.ctx || this.muted) return;
    const buf = this.buffers[key];
    if (!buf) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(volume, now);
    if (duration && duration < buf.duration / rate) {
      g.gain.setValueAtTime(volume, now + Math.max(0.02, duration * 0.65));
      g.gain.exponentialRampToValueAtTime(0.001, now + duration);
    }
    if (filterFreq) {
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = filterFreq;
      src.connect(f).connect(g).connect(this.compressor);
    } else {
      src.connect(g).connect(this.compressor);
    }
    src.start(now);
    if (duration) src.stop(now + duration + 0.02);
  }

  update({ active, rpmNorm, throttle, gear, nitroLevel, driftAmount, speedKmh, inTunnel, airborne, dt }) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    if (!active) {
      this.engineBus.gain.setTargetAtTime(0, now, 0.12);
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
      this.windGain.gain.setTargetAtTime(0, now, 0.08);
      if (this.envLoops.roll) this.envLoops.roll.gain.gain.setTargetAtTime(0, now, 0.10);
      if (this.envLoops.skid) this.envLoops.skid.gain.gain.setTargetAtTime(0, now, 0.08);
      if (this.envLoops.turbo) this.envLoops.turbo.gain.gain.setTargetAtTime(0, now, 0.08);
      return;
    }

    const p = CAR_SOUND_PROFILES[this.profile] || CAR_SOUND_PROFILES.ferrari;
    const nitroActive = nitroLevel > 0;
    const shockwave = nitroLevel === 2;

    // REAL gear-shift clunk + REAL exhaust backfire bang + REAL turbo BOV flutter!
    if (gear > this.lastGear && rpmNorm > 0.20) {
      this.shiftDip = 0.085;
      this._playOneShot('real_shift', 0.50, 0.96 + Math.random() * 0.10, null, 0.22);
      if (p.backfire > 0.4 && throttle > 0.4) {
        this._playOneShot(Math.random() < 0.5 ? 'real_backfire1' : 'real_backfire2', 0.42 * p.backfire, 0.94 + Math.random() * 0.14);
      }
      if (p.turbo > 0.3) {
        this._playOneShot('real_bov', 0.40 * p.turbo, 1.0 + Math.random() * 0.12, null, 0.42);
      }
    } else if (gear < this.lastGear && speedKmh > 65) {
      this._playOneShot('real_shift', 0.30, 0.82, null, 0.18);
      if (p.backfire > 0.45) {
        this._playOneShot('real_backfire2', 0.34 * p.backfire, 0.90);
      }
    }
    if (this.lastThrottle > 0.65 && throttle < 0.18 && rpmNorm > 0.48) {
      if (p.turbo > 0.3) this._playOneShot('real_bov', 0.44 * p.turbo, 0.98, null, 0.45);
      if (p.backfire > 0.45) this._playOneShot('real_backfire1', 0.36 * p.backfire, 0.95);
    }
    this.lastGear = gear;
    this.lastThrottle = throttle;
    this.shiftDip = Math.max(0, this.shiftDip - dt);

    const targetRpm = Math.max(0.05, Math.min(1.0, rpmNorm));
    this.smoothedRpm += (targetRpm - this.smoothedRpm) * Math.min(1, dt * 15);
    const r = this.smoothedRpm;

    const load = Math.max(0.10, throttle * 0.90 + (nitroActive ? 0.25 : 0));
    const onAmt = Math.min(1.0, load * 1.15);
    const offAmt = (throttle < 0.20 && speedKmh > 40) ? Math.min(0.85, (0.25 - throttle) * 3.2) : 0.0;
    const pb = p.pitchBias * (airborne ? 1.07 : 1.0) * (this.shiftDip > 0 ? 0.92 : 1.0) * (shockwave ? 1.05 : nitroActive ? 1.02 : 1.0);

    // 4-zone equal-power crossfade inside ONE true car dyno bank (tight ±25% pitch per zone = ZERO buzz!)
    const wIdle = triWeight(r, 0.08, 0.28);
    const wLow  = triWeight(r, 0.34, 0.28);
    const wMed  = triWeight(r, 0.62, 0.28);
    const wHigh = Math.max(0, Math.min(1, (r - 0.62) / 0.30));

    for (const [bankId, b] of Object.entries(this.banks)) {
      const isMine = bankId === p.bank;
      if (b.idle) {
        if (isMine) b.idle.src.playbackRate.setTargetAtTime((0.86 + r * 0.80) * pb, now, 0.03);
        b.idle.gain.gain.setTargetAtTime(isMine ? wIdle * 0.95 : 0, now, 0.04);
      }
      if (b.low) {
        if (isMine) b.low.src.playbackRate.setTargetAtTime((0.76 + Math.max(0, r - 0.10) * 1.05) * pb, now, 0.03);
        b.low.gain.gain.setTargetAtTime(isMine ? wLow * onAmt * 1.0 : 0, now, 0.04);
      }
      if (b.med) {
        if (isMine) b.med.src.playbackRate.setTargetAtTime((0.76 + Math.max(0, r - 0.36) * 1.05) * pb, now, 0.03);
        b.med.gain.gain.setTargetAtTime(isMine ? wMed * onAmt * 1.05 : 0, now, 0.04);
      }
      if (b.high) {
        if (isMine) b.high.src.playbackRate.setTargetAtTime((0.78 + Math.max(0, r - 0.64) * 1.25) * pb, now, 0.03);
        b.high.gain.gain.setTargetAtTime(isMine ? wHigh * onAmt * 1.12 : 0, now, 0.04);
      }
      if (b.off) {
        if (isMine) b.off.src.playbackRate.setTargetAtTime((0.74 + r * 0.52) * pb, now, 0.035);
        b.off.gain.gain.setTargetAtTime(isMine ? offAmt * 0.85 : 0, now, 0.05);
      }
    }

    // Dynamic load filter & tunnel reverb
    this.throttleFilter.frequency.setTargetAtTime(1900 + r * 3200 + load * 3000 + (nitroActive ? 1500 : 0), now, 0.04);
    this.tunnelWet.gain.setTargetAtTime(inTunnel ? 0.44 : 0.0, now, 0.14);
    this.engineBus.gain.setTargetAtTime((0.46 + r * 0.28 + load * 0.28) * (this.shiftDip > 0 ? 0.65 : 1.0), now, 0.035);

    // Real road roll (silent in mid-air!)
    const spdNorm = Math.max(0, Math.min(1, speedKmh / 360));
    if (this.envLoops.roll) {
      this.envLoops.roll.src.playbackRate.setTargetAtTime(0.75 + spdNorm * 0.90, now, 0.07);
      this.envLoops.roll.gain.gain.setTargetAtTime(airborne ? 0.0 : spdNorm * 0.24, now, 0.05);
    }

    // Airborne wind rush
    if (airborne) {
      this.windFilter.frequency.setTargetAtTime(320 + spdNorm * 420, now, 0.06);
      this.windGain.gain.setTargetAtTime(0.16 + spdNorm * 0.18, now, 0.06);
    } else {
      this.windGain.gain.setTargetAtTime(0, now, 0.06);
    }

    // Real asphalt tire screech on hard turns/drift
    if (this.envLoops.skid) {
      const skidVol = airborne ? 0 : Math.max(0, Math.min(0.42, driftAmount * 0.42));
      this.envLoops.skid.src.playbackRate.setTargetAtTime(0.92 + driftAmount * 0.22, now, 0.05);
      this.envLoops.skid.gain.gain.setTargetAtTime(skidVol, now, 0.05);
    }

    // Real recorded turbo spool on turbocharged cars (GT-R R34/R35!)
    if (this.envLoops.turbo) {
      if (p.turbo > 0.1 && throttle > 0.25 && r > 0.22) {
        this.envLoops.turbo.src.playbackRate.setTargetAtTime(0.75 + r * 0.85 + (nitroActive ? 0.20 : 0), now, 0.05);
        this.envLoops.turbo.gain.gain.setTargetAtTime(0.24 * p.turbo * r * throttle, now, 0.05);
      } else {
        this.envLoops.turbo.gain.gain.setTargetAtTime(0, now, 0.08);
      }
    }

    // Nitro / Shockwave jet boost
    if (nitroActive) {
      this.nitroFilter.frequency.setTargetAtTime(shockwave ? 700 + r * 700 : 440 + r * 540, now, 0.05);
      this.nitroGain.gain.setTargetAtTime(shockwave ? 0.30 : 0.18, now, 0.04);
    } else {
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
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
    g.gain.setValueAtTime(0.55, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(g).connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.50);
  }

  playJumpLaunch() {
    this._playOneShot('real_shift', 0.38, 1.25, null, 0.18);
  }

  /**
   * Authentic recorded car landing impact using real_bump.wav (suspension slam) + sub weight + tire touchdown chirp!
   */
  playLandingThud(strength = 1.0) {
    if (!this.ctx || this.muted) return;
    const s = Math.max(0.5, Math.min(1.25, strength));
    const now = this.ctx.currentTime;

    // 1. Real 48kHz recorded car suspension bump!
    this._playOneShot('real_bump', 0.95 * s, 0.92 + (1 - s) * 0.12);
    this._playOneShot('crash_thud', 0.55 * s, 0.72, 320);

    // 2. Deep chassis weight sub punch + shock rebound
    const sub = this.ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(98, now);
    sub.frequency.exponentialRampToValueAtTime(32, now + 0.22);
    const subG = this.ctx.createGain();
    subG.gain.setValueAtTime(0.52 * s, now);
    subG.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    sub.connect(subG).connect(this.compressor);
    sub.start(now);
    sub.stop(now + 0.27);

    // 3. Real asphalt tire touchdown chirp as spinning wheels grip the road!
    this._playOneShot('real_skid', 0.38 * s, 1.10, 2600, 0.18);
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
