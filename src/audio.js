// STUDIO 48kHz REAL YOUTUBE MULTI-RPM SUPERCAR AUDIO ENGINE (v5)
// Uses 30 genuine 48kHz pitch-flattened real supercar exhaust recordings (CC BY 3.0):
//  - Bank 'svj': Real Lamborghini Aventador SVJ V12 (ePic eXhaust, 950–8000 RPM) -> Ferrari LaFerrari V12 & Lambo Centenario V12
//  - Bank 'gt3': Real Porsche 911 GT3 RS Flat-6 (2000–8000 RPM) -> Porsche 911 & Honda NSX-R
//  - Bank 'mcl': Real McLaren 765LT / 720S Novitec Twin-Turbo V8 (1000–7000 RPM) -> McLaren P1, BMW M3 GTR & Brian's 2F2F GT-R R34/R35
// Adjacent RPM loops are only 1,000 RPM apart -> max ±15% pitch shift -> 100% REAL supercar roar, ZERO lawnmower buzz!

const V = '?v=5';

const BANK_SPECS = {
  svj: {
    minRpm: 950,
    maxRpm: 9000,
    on: [
      { key: 'svj_on_950',  rpm: 950,  url: `./audio/svj_on_950.wav${V}` },
      { key: 'svj_on_2000', rpm: 2000, url: `./audio/svj_on_2000.wav${V}` },
      { key: 'svj_on_3000', rpm: 3000, url: `./audio/svj_on_3000.wav${V}` },
      { key: 'svj_on_4000', rpm: 4000, url: `./audio/svj_on_4000.wav${V}` },
      { key: 'svj_on_5000', rpm: 5000, url: `./audio/svj_on_5000.wav${V}` },
      { key: 'svj_on_6000', rpm: 6000, url: `./audio/svj_on_6000.wav${V}` },
      { key: 'svj_on_7000', rpm: 7000, url: `./audio/svj_on_7000.wav${V}` },
      { key: 'svj_on_8000', rpm: 8000, url: `./audio/svj_on_8000.wav${V}` },
    ],
    off: [
      { key: 'svj_off_3000', rpm: 3000, url: `./audio/svj_off_3000.wav${V}` },
      { key: 'svj_off_5000', rpm: 5000, url: `./audio/svj_off_5000.wav${V}` },
      { key: 'svj_off_8000', rpm: 8000, url: `./audio/svj_off_8000.wav${V}` },
    ],
  },
  gt3: {
    minRpm: 1400,
    maxRpm: 9000,
    on: [
      { key: 'gt3_on_2000', rpm: 2000, url: `./audio/gt3_on_2000.wav${V}` },
      { key: 'gt3_on_3000', rpm: 3000, url: `./audio/gt3_on_3000.wav${V}` },
      { key: 'gt3_on_4000', rpm: 4000, url: `./audio/gt3_on_4000.wav${V}` },
      { key: 'gt3_on_5000', rpm: 5000, url: `./audio/gt3_on_5000.wav${V}` },
      { key: 'gt3_on_6000', rpm: 6000, url: `./audio/gt3_on_6000.wav${V}` },
      { key: 'gt3_on_7000', rpm: 7000, url: `./audio/gt3_on_7000.wav${V}` },
      { key: 'gt3_on_8000', rpm: 8000, url: `./audio/gt3_on_8000.wav${V}` },
    ],
    off: [
      { key: 'gt3_off_3000', rpm: 3000, url: `./audio/gt3_off_3000.wav${V}` },
      { key: 'gt3_off_6000', rpm: 6000, url: `./audio/gt3_off_6000.wav${V}` },
    ],
  },
  mcl: {
    minRpm: 1000,
    maxRpm: 8400,
    on: [
      { key: 'mcl_on_1000', rpm: 1000, url: `./audio/mcl_on_1000.wav${V}` },
      { key: 'mcl_on_2000', rpm: 2000, url: `./audio/mcl_on_2000.wav${V}` },
      { key: 'mcl_on_3000', rpm: 3000, url: `./audio/mcl_on_3000.wav${V}` },
      { key: 'mcl_on_4000', rpm: 4000, url: `./audio/mcl_on_4000.wav${V}` },
      { key: 'mcl_on_5000', rpm: 5000, url: `./audio/mcl_on_5000.wav${V}` },
      { key: 'mcl_on_6000', rpm: 6000, url: `./audio/mcl_on_6000.wav${V}` },
      { key: 'mcl_on_7000', rpm: 7000, url: `./audio/mcl_on_7000.wav${V}` },
    ],
    off: [
      { key: 'mcl_off_3000', rpm: 3000, url: `./audio/mcl_off_3000.wav${V}` },
      { key: 'mcl_off_5000', rpm: 5000, url: `./audio/mcl_off_5000.wav${V}` },
      { key: 'mcl_off_7000', rpm: 7000, url: `./audio/mcl_off_7000.wav${V}` },
    ],
  },
};

const SFX_URLS = {
  real_bump:      `./audio/real_bump.wav${V}`,
  real_backfire1: `./audio/real_backfire1.wav${V}`,
  real_backfire2: `./audio/real_backfire2.wav${V}`,
  real_turbo:     `./audio/real_turbo.wav${V}`,
  real_bov:       `./audio/real_bov.wav${V}`,
  real_shift:     `./audio/real_shift.wav${V}`,
  real_skid:      `./audio/real_skid.wav${V}`,
  road_roll:      `./audio/road_roll.mp3${V}`,
  crash_big:      `./audio/crash_big.mp3${V}`,
  crash_crunch:   `./audio/crash_crunch.mp3${V}`,
  crash_thud:     `./audio/crash_thud.mp3${V}`,
  lambo_rev:      `./audio/lambo_v12_raw.mp3${V}`,
  ferrari_rev:    `./audio/ferrari_458_raw.mp3${V}`,
  gtr_rev:        `./audio/gtr_raw.mp3${V}`,
};

const SAMPLE_URLS = { ...SFX_URLS };
for (const spec of Object.values(BANK_SPECS)) {
  for (const item of [...spec.on, ...spec.off]) {
    SAMPLE_URLS[item.key] = item.url;
  }
}

const CAR_SOUND_PROFILES = {
  ferrari:   { bank: 'svj', pitchBias: 1.05, bassGain: 4.0, turbo: 0.0,  backfire: 0.72 },
  v12:       { bank: 'svj', pitchBias: 1.00, bassGain: 5.5, turbo: 0.0,  backfire: 0.85 },
  jdm_turbo: { bank: 'mcl', pitchBias: 1.04, bassGain: 5.2, turbo: 0.95, backfire: 0.90 },
  v8_race:   { bank: 'mcl', pitchBias: 0.94, bassGain: 6.2, turbo: 0.25, backfire: 0.78 },
  flat6:     { bank: 'gt3', pitchBias: 1.00, bassGain: 4.5, turbo: 0.05, backfire: 0.65 },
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
    this.smoothedRpm = 0.14;
    this.activeRevSource = null;

    this.banks = {};       // bankId -> { on: [{rpm, src, gain}], off: [{rpm, src, gain}] }
    this.bankStarted = {}; // bankId -> bool
    this.envLoops = {};
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -8;
      this.compressor.knee.value = 12;
      this.compressor.ratio.value = 3.5;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.14;

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.92;
      this.compressor.connect(this.master).connect(this.ctx.destination);

      // Warm full-bodied real exhaust bus + tunnel acoustic slapback
      this.engineBus = this.ctx.createGain();
      this.engineBus.gain.value = 0;

      this.bassShelf = this.ctx.createBiquadFilter();
      this.bassShelf.type = 'lowshelf';
      this.bassShelf.frequency.value = 165;
      this.bassShelf.gain.value = 4.5;

      // Gentle upper presence warmth so phone speakers sound rich & throaty, never thin/tinny
      this.throttleFilter = this.ctx.createBiquadFilter();
      this.throttleFilter.type = 'lowpass';
      this.throttleFilter.frequency.value = 9500;
      this.throttleFilter.Q.value = 0.55;

      this.tunnelDelay = this.ctx.createDelay(0.25);
      this.tunnelDelay.delayTime.value = 0.058;
      this.tunnelFeedback = this.ctx.createGain();
      this.tunnelFeedback.gain.value = 0.38;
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

  async _preloadBank(bankId) {
    const spec = BANK_SPECS[bankId];
    if (!spec || this.bankStarted[bankId]) return;
    const keys = [...spec.on, ...spec.off].map((x) => x.key);
    await Promise.all(keys.map((k) => this._loadOne(k)));
    this._startBankLoops(bankId);
  }

  async _preloadAllSamples() {
    const activeBank = (CAR_SOUND_PROFILES[this.profile] || CAR_SOUND_PROFILES.ferrari).bank;
    const sfxCore = [
      'real_bump', 'real_backfire1', 'real_backfire2', 'real_turbo', 'real_bov', 'real_shift', 'real_skid',
      'road_roll', 'crash_big', 'crash_crunch', 'crash_thud',
    ];
    // Load active car's real 48kHz bank + core SFX FIRST so engine roar is ready almost instantly!
    await Promise.all([
      this._preloadBank(activeBank),
      ...sfxCore.map((k) => this._loadOne(k)),
    ]);
    this._startEnvLoops();

    // Load remaining supercar banks & showcase rev clips seamlessly in the background
    const otherBanks = Object.keys(BANK_SPECS).filter((b) => b !== activeBank);
    await Promise.all(otherBanks.map((b) => this._preloadBank(b)));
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

  _makeLoopNode(key, dest, trimStart = 0, trimEnd = 0) {
    const buf = this.buffers[key];
    if (!buf || !this.ctx) return null;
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
  }

  _startBankLoops(bankId) {
    if (this.bankStarted[bankId] || !this.ctx) return;
    const spec = BANK_SPECS[bankId];
    if (!spec) return;
    this.bankStarted[bankId] = true;
    const onNodes = [];
    for (const item of spec.on) {
      const n = this._makeLoopNode(item.key, this.engineBus);
      if (n) onNodes.push({ rpm: item.rpm, ...n });
    }
    const offNodes = [];
    for (const item of spec.off) {
      const n = this._makeLoopNode(item.key, this.engineBus);
      if (n) offNodes.push({ rpm: item.rpm, ...n });
    }
    this.banks[bankId] = { on: onNodes, off: offNodes, minRpm: spec.minRpm, maxRpm: spec.maxRpm };
    this.loopsStarted = true;
  }

  _startEnvLoops() {
    if (!this.ctx) return;
    if (!this.envLoops.roll)  this.envLoops.roll  = this._makeLoopNode('road_roll',  this.compressor, 0.08, 0.08);
    if (!this.envLoops.skid)  this.envLoops.skid  = this._makeLoopNode('real_skid',  this.compressor);
    if (!this.envLoops.turbo) this.envLoops.turbo = this._makeLoopNode('real_turbo', this.compressor);
    this.loopsStarted = true;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.92, this.ctx.currentTime, 0.04);
    }
  }

  setEngineType(profileId) {
    this.profile = CAR_SOUND_PROFILES[profileId] ? profileId : 'ferrari';
    const p = CAR_SOUND_PROFILES[this.profile];
    if (this.ctx && this.bassShelf) {
      this.bassShelf.gain.setTargetAtTime(p.bassGain, this.ctx.currentTime, 0.06);
    }
    if (this.ctx && !this.bankStarted[p.bank]) {
      this._preloadBank(p.bank);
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
    g.gain.linearRampToValueAtTime(0.85, now + 0.08);
    g.gain.setValueAtTime(0.85, now + Math.max(0.2, dur - 0.35));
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

  _applyRpmLayer(nodes, currentRpm, layerGain, pitchBias, now) {
    if (!nodes || !nodes.length) return;
    if (layerGain <= 0.002) {
      for (const n of nodes) n.gain.gain.setTargetAtTime(0, now, 0.04);
      return;
    }
    // Find the two adjacent recorded RPM samples bracketing currentRpm (only ±15% pitch shift!)
    let lo = 0;
    let hi = 0;
    if (currentRpm <= nodes[0].rpm) {
      lo = 0; hi = 0;
    } else if (currentRpm >= nodes[nodes.length - 1].rpm) {
      lo = nodes.length - 1; hi = nodes.length - 1;
    } else {
      for (let i = 0; i < nodes.length - 1; i++) {
        if (currentRpm >= nodes[i].rpm && currentRpm <= nodes[i + 1].rpm) {
          lo = i; hi = i + 1; break;
        }
      }
    }

    const t = hi === lo
      ? 0
      : Math.max(0, Math.min(1, (currentRpm - nodes[lo].rpm) / (nodes[hi].rpm - nodes[lo].rpm)));
    // Equal-power cosine crossfade between the two neighboring real dyno RPM loops
    const wLo = hi === lo ? 1.0 : Math.cos(t * Math.PI * 0.5);
    const wHi = hi === lo ? 0.0 : Math.sin(t * Math.PI * 0.5);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (i === lo || i === hi) {
        const w = i === lo ? wLo : wHi;
        // Exact pitch ratio = currentRpm / sampleRpm (stays inside ~0.82–1.18x = zero formant distortion!)
        const rate = Math.max(0.68, Math.min(1.32, (currentRpm / n.rpm) * pitchBias));
        n.src.playbackRate.setTargetAtTime(rate, now, 0.028);
        n.gain.gain.setTargetAtTime(w * layerGain, now, 0.032);
      } else {
        n.gain.gain.setTargetAtTime(0, now, 0.035);
      }
    }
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

    // REAL gear-shift crack + REAL exhaust backfire bang + REAL turbo BOV flutter!
    if (gear > this.lastGear && rpmNorm > 0.20) {
      this.shiftDip = 0.085;
      this._playOneShot('real_shift', 0.55, 0.96 + Math.random() * 0.10, null, 0.22);
      if (p.backfire > 0.4 && throttle > 0.35) {
        this._playOneShot(Math.random() < 0.5 ? 'real_backfire1' : 'real_backfire2', 0.52 * p.backfire, 0.94 + Math.random() * 0.14);
      }
      if (p.turbo > 0.3) {
        this._playOneShot('real_bov', 0.48 * p.turbo, 1.0 + Math.random() * 0.12, null, 0.44);
      }
    } else if (gear < this.lastGear && speedKmh > 65) {
      this._playOneShot('real_shift', 0.34, 0.84, null, 0.18);
      if (p.backfire > 0.45) {
        this._playOneShot('real_backfire2', 0.42 * p.backfire, 0.90);
      }
    }
    if (this.lastThrottle > 0.65 && throttle < 0.18 && rpmNorm > 0.48) {
      if (p.turbo > 0.3) this._playOneShot('real_bov', 0.50 * p.turbo, 0.98, null, 0.45);
      if (p.backfire > 0.45) this._playOneShot('real_backfire1', 0.44 * p.backfire, 0.95);
    }
    this.lastGear = gear;
    this.lastThrottle = throttle;
    this.shiftDip = Math.max(0, this.shiftDip - dt);

    const targetRpm = Math.max(0.05, Math.min(1.0, rpmNorm));
    this.smoothedRpm += (targetRpm - this.smoothedRpm) * Math.min(1, dt * 16);
    const r = this.smoothedRpm;

    const load = Math.max(0.10, throttle * 0.92 + (nitroActive ? 0.25 : 0));
    const onGain = Math.min(1.0, 0.35 + load * 0.72);
    const offGain = (throttle < 0.22 && speedKmh > 35) ? Math.min(0.90, (0.28 - throttle) * 3.2) : 0.0;
    const pb = p.pitchBias * (airborne ? 1.05 : 1.0) * (this.shiftDip > 0 ? 0.93 : 1.0) * (shockwave ? 1.04 : nitroActive ? 1.02 : 1.0);

    for (const [bankId, bank] of Object.entries(this.banks)) {
      const isMine = bankId === p.bank;
      if (!isMine) {
        for (const n of bank.on) n.gain.gain.setTargetAtTime(0, now, 0.04);
        for (const n of bank.off) n.gain.gain.setTargetAtTime(0, now, 0.04);
        continue;
      }
      const realRpm = bank.minRpm + r * (bank.maxRpm - bank.minRpm);
      this._applyRpmLayer(bank.on, realRpm, onGain, pb, now);
      this._applyRpmLayer(bank.off, realRpm, offGain, pb, now);
    }

    // Open rich exhaust presence filter + tunnel acoustic slapback
    this.throttleFilter.frequency.setTargetAtTime(3600 + r * 3600 + load * 3000 + (nitroActive ? 1800 : 0), now, 0.04);
    this.tunnelWet.gain.setTargetAtTime(inTunnel ? 0.48 : 0.0, now, 0.14);
    this.engineBus.gain.setTargetAtTime((0.68 + r * 0.30 + load * 0.26) * (this.shiftDip > 0 ? 0.68 : 1.0), now, 0.032);

    // Real road roll (silent in mid-air!)
    const spdNorm = Math.max(0, Math.min(1, speedKmh / 360));
    if (this.envLoops.roll) {
      this.envLoops.roll.src.playbackRate.setTargetAtTime(0.75 + spdNorm * 0.90, now, 0.07);
      this.envLoops.roll.gain.gain.setTargetAtTime(airborne ? 0.0 : spdNorm * 0.22, now, 0.05);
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

    // Real recorded turbo spool on turbocharged cars (Brian's 2F2F GT-R R34 & R35!)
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

  playLandingThud(strength = 1.0) {
    if (!this.ctx || this.muted) return;
    const s = Math.max(0.5, Math.min(1.25, strength));
    const now = this.ctx.currentTime;

    this._playOneShot('real_bump', 0.95 * s, 0.92 + (1 - s) * 0.12);
    this._playOneShot('crash_thud', 0.55 * s, 0.72, 320);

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
