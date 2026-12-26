// REAL RECORDED CAR ENGINE & SUSPENSION AUDIO ENGINE (Web Audio API)
// Uses ONE genuine microphone-recorded engine loop per car family (zero clashing synth soup!)
// + real Ferrari 458 / Lamborghini V12 / GT-R exhaust rev showcase clips
// + multi-layered car landing impact (heavy suspension thump + rebound + tire touchdown chirp!)

const SAMPLE_URLS = {
  real_ferrari: './audio/real_ferrari_loop.wav',
  real_v12:     './audio/real_v12_loop.wav',
  real_gtr:     './audio/real_gtr_loop.wav',
  real_m3:      './audio/real_m3_loop.wav',
  real_v8:      './audio/real_v8_loop.wav',
  road_roll:    './audio/road_roll.mp3',
  tire_skid:    './audio/tire_skid.mp3',
  shift_1:      './audio/shift_1.mp3',
  crash_big:    './audio/crash_big.mp3',
  crash_crunch: './audio/crash_crunch.mp3',
  crash_thud:   './audio/crash_thud.mp3',
  lambo_rev:    './audio/lambo_v12_raw.mp3',
  ferrari_rev:  './audio/ferrari_458_raw.mp3',
  gtr_rev:      './audio/gtr_raw.mp3',
};

// Each car profile maps to ONE true microphone-recorded car loop with calibrated idle-to-redline playbackRate!
const CAR_SOUND_PROFILES = {
  ferrari:   { loopKey: 'real_ferrari', minRate: 0.56, maxRate: 2.28, bassGain: 4.5, midPeakHz: 950,  midGain: 3.0, turbo: 0.08, crackle: 0.55 },
  v12:       { loopKey: 'real_v12',     minRate: 0.62, maxRate: 2.38, bassGain: 5.5, midPeakHz: 820,  midGain: 3.5, turbo: 0.0,  crackle: 0.65 },
  jdm_turbo: { loopKey: 'real_gtr',     minRate: 0.44, maxRate: 1.76, bassGain: 6.0, midPeakHz: 680,  midGain: 2.5, turbo: 0.85, crackle: 0.72 },
  v8_race:   { loopKey: 'real_m3',      minRate: 0.52, maxRate: 2.12, bassGain: 6.5, midPeakHz: 740,  midGain: 3.2, turbo: 0.15, crackle: 0.60 },
  flat6:     { loopKey: 'real_v8',      minRate: 0.64, maxRate: 2.32, bassGain: 4.2, midPeakHz: 1050, midGain: 3.2, turbo: 0.12, crackle: 0.50 },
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
    this.smoothedRpm = 0.15;
    this.activeRevSource = null;

    // Dedicated engine loop nodes (only the active car's true engine loop plays at gain > 0!)
    this.engineLoops = {};
    this.envLoops = {};
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -10;
      this.compressor.knee.value = 14;
      this.compressor.ratio.value = 4.2;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.15;

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.78;
      this.compressor.connect(this.master).connect(this.ctx.destination);

      // Engine acoustic chain: engineBus -> warm bass shelf -> exhaust body peaking EQ -> load lowpass -> compressor + tunnel reverb
      this.engineBus = this.ctx.createGain();
      this.engineBus.gain.value = 0;

      this.bassShelf = this.ctx.createBiquadFilter();
      this.bassShelf.type = 'lowshelf';
      this.bassShelf.frequency.value = 165;
      this.bassShelf.gain.value = 5.0;

      this.exhaustPeak = this.ctx.createBiquadFilter();
      this.exhaustPeak.type = 'peaking';
      this.exhaustPeak.frequency.value = 880;
      this.exhaustPeak.Q.value = 1.1;
      this.exhaustPeak.gain.value = 3.0;

      this.throttleFilter = this.ctx.createBiquadFilter();
      this.throttleFilter.type = 'lowpass';
      this.throttleFilter.frequency.value = 4800;
      this.throttleFilter.Q.value = 0.65;

      // Tunnel acoustic slapback echo
      this.tunnelDelay = this.ctx.createDelay(0.25);
      this.tunnelDelay.delayTime.value = 0.058;
      this.tunnelFeedback = this.ctx.createGain();
      this.tunnelFeedback.gain.value = 0.36;
      this.tunnelWet = this.ctx.createGain();
      this.tunnelWet.gain.value = 0;
      this.tunnelDelay.connect(this.tunnelFeedback).connect(this.tunnelDelay);

      this.engineBus
        .connect(this.bassShelf)
        .connect(this.exhaustPeak)
        .connect(this.throttleFilter);
      this.throttleFilter.connect(this.compressor);
      this.throttleFilter.connect(this.tunnelDelay);
      this.tunnelDelay.connect(this.tunnelWet).connect(this.compressor);

      // Filtered noise buffer for wind rush, nitro jet, exhaust pops, and turbo flutter
      const bLen = this.ctx.sampleRate * 1.5;
      this.noiseBuf = this.ctx.createBuffer(1, bLen, this.ctx.sampleRate);
      const nd = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < bLen; i++) nd[i] = Math.random() * 2 - 1;

      // Nitro jet / air rush bus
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

      // Airborne wind whoosh bus (subtle rush of air when flying off jump ramps!)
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

      // Subtle turbo spool whine (only for turbo cars like GT-R R34/R35)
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
    const coreKeys = [
      'real_ferrari', 'real_v12', 'real_gtr', 'real_m3', 'real_v8',
      'road_roll', 'tire_skid', 'shift_1', 'crash_big', 'crash_crunch', 'crash_thud',
    ];
    await Promise.all(coreKeys.map((k) => this._loadOne(k)));
    this._startLoops();
    // Preload garage rev showcase clips asynchronously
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

    const makeLoop = (key, dest, trimStart = 0.0, trimEndPad = 0.0) => {
      const buf = this.buffers[key];
      if (!buf) return null;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      if (trimStart > 0 && buf.duration > trimStart + trimEndPad + 0.15) {
        src.loopStart = trimStart;
        src.loopEnd = buf.duration - trimEndPad;
      }
      const gain = this.ctx.createGain();
      gain.gain.value = 0;
      src.connect(gain).connect(dest);
      src.start(0, trimStart);
      return { src, gain };
    };

    // Real seamless microphone-recorded engine loops (WAVs have zero encoder padding -> loop 0..end seamlessly!)
    for (const k of ['real_ferrari', 'real_v12', 'real_gtr', 'real_m3', 'real_v8']) {
      this.engineLoops[k] = makeLoop(k, this.engineBus, 0, 0);
    }

    // Real tire road roll & tire skid loops (MP3s trimmed slightly for seamless edges)
    this.envLoops.roll = makeLoop('road_roll', this.compressor, 0.08, 0.08);
    this.envLoops.skid = makeLoop('tire_skid', this.compressor, 0.08, 0.08);
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.78, this.ctx.currentTime, 0.04);
    }
  }

  setEngineType(profileId) {
    this.profile = CAR_SOUND_PROFILES[profileId] ? profileId : 'ferrari';
    if (this.ctx && this.bassShelf && this.exhaustPeak) {
      const p = CAR_SOUND_PROFILES[this.profile];
      const now = this.ctx.currentTime;
      this.bassShelf.gain.setTargetAtTime(p.bassGain, now, 0.06);
      this.exhaustPeak.frequency.setTargetAtTime(p.midPeakHz, now, 0.06);
      this.exhaustPeak.gain.setTargetAtTime(p.midGain, now, 0.06);
    }
  }

  /**
   * Plays an ACTUAL recorded Ferrari 458 / Lamborghini V12 / Nissan GT-R exhaust clip in the Garage!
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
    g.gain.linearRampToValueAtTime(0.80, now + 0.08);
    g.gain.setValueAtTime(0.80, now + Math.max(0.2, dur - 0.35));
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
      this.turboGain.gain.setTargetAtTime(0, now, 0.08);
      if (this.envLoops.roll) this.envLoops.roll.gain.gain.setTargetAtTime(0, now, 0.10);
      if (this.envLoops.skid) this.envLoops.skid.gain.gain.setTargetAtTime(0, now, 0.08);
      return;
    }

    const p = CAR_SOUND_PROFILES[this.profile] || CAR_SOUND_PROFILES.ferrari;
    const nitroActive = nitroLevel > 0;
    const shockwave = nitroLevel === 2;

    // Gear-shift clunk + exhaust crackle + turbo BOV flutter
    if (gear > this.lastGear && rpmNorm > 0.20) {
      this.shiftDip = 0.085;
      this._playOneShot('shift_1', 0.50, 0.96 + Math.random() * 0.12);
      if (p.crackle > 0.35 && throttle > 0.4) this.playExhaustPop(0.24 * p.crackle);
      if (p.turbo > 0.3) this.playTurboFlutter(0.20 * p.turbo);
    } else if (gear < this.lastGear && speedKmh > 65) {
      this._playOneShot('shift_1', 0.30, 0.80);
      if (p.crackle > 0.4) this.playExhaustPop(0.20 * p.crackle);
    }
    if (this.lastThrottle > 0.65 && throttle < 0.18 && rpmNorm > 0.52) {
      if (p.turbo > 0.3) this.playTurboFlutter(0.18 * p.turbo);
      if (p.crackle > 0.4) this.playExhaustPop(0.22 * p.crackle);
    }
    this.lastGear = gear;
    this.lastThrottle = throttle;
    this.shiftDip = Math.max(0, this.shiftDip - dt);

    // Smooth RPM tracking so pitch never steps or clicks
    const targetRpm = Math.max(0.05, Math.min(1.0, rpmNorm));
    this.smoothedRpm += (targetRpm - this.smoothedRpm) * Math.min(1, dt * 16);
    const r = this.smoothedRpm;

    // Natural non-linear pitch curve matching real engine acoustics
    const pitchCurve = Math.pow(r, 0.92);
    const baseRate = p.minRate + pitchCurve * (p.maxRate - p.minRate);
    const rate = baseRate * (airborne ? 1.09 : 1.0) * (this.shiftDip > 0 ? 0.91 : 1.0) * (shockwave ? 1.06 : nitroActive ? 1.03 : 1.0);

    // Enable ONLY the active car's true microphone-recorded loop (zero multi-engine clashing!)
    for (const [k, loop] of Object.entries(this.engineLoops)) {
      if (!loop) continue;
      if (k === p.loopKey) {
        loop.src.playbackRate.setTargetAtTime(rate, now, 0.028);
        loop.gain.gain.setTargetAtTime(1.0, now, 0.04);
      } else {
        loop.gain.gain.setTargetAtTime(0.0, now, 0.04);
      }
    }

    // Authentic throttle-load exhaust tone (muffled burble off-throttle -> wide-open scream on gas!)
    const load = Math.max(0.18, throttle * 0.85 + (nitroActive ? 0.25 : 0));
    const cutoffHz = 1150 + r * 3200 + load * 3400 + (nitroActive ? 1800 : 0);
    this.throttleFilter.frequency.setTargetAtTime(cutoffHz, now, 0.035);
    this.tunnelWet.gain.setTargetAtTime(inTunnel ? 0.44 : 0.0, now, 0.14);

    // Engine volume grows dynamically with RPM + throttle load (like a real exhaust!)
    const engVol = (0.36 + r * 0.32 + load * 0.34) * (this.shiftDip > 0 ? 0.62 : 1.0);
    this.engineBus.gain.setTargetAtTime(engVol, now, 0.035);

    // Road tire roll (drops completely to silence when wheels leave the asphalt!)
    const spdNorm = Math.max(0, Math.min(1, speedKmh / 360));
    if (this.envLoops.roll) {
      this.envLoops.roll.src.playbackRate.setTargetAtTime(0.75 + spdNorm * 0.90, now, 0.07);
      this.envLoops.roll.gain.gain.setTargetAtTime(airborne ? 0.0 : spdNorm * 0.28, now, 0.05);
    }

    // Airborne wind rush when jumping through the air!
    if (airborne) {
      this.windFilter.frequency.setTargetAtTime(320 + spdNorm * 420, now, 0.06);
      this.windGain.gain.setTargetAtTime(0.16 + spdNorm * 0.18, now, 0.06);
    } else {
      this.windGain.gain.setTargetAtTime(0, now, 0.06);
    }

    // Real recorded tire screech when drifting on asphalt
    if (this.envLoops.skid) {
      const skidVol = airborne ? 0 : Math.max(0, Math.min(0.42, driftAmount * 0.42));
      this.envLoops.skid.src.playbackRate.setTargetAtTime(0.92 + driftAmount * 0.24, now, 0.05);
      this.envLoops.skid.gain.gain.setTargetAtTime(skidVol, now, 0.05);
    }

    // Subtle turbo spool whine on turbo cars
    if (p.turbo > 0 && throttle > 0.25 && r > 0.25) {
      this.turboOsc.frequency.setTargetAtTime(1900 + r * 3200 + (nitroActive ? 750 : 0), now, 0.05);
      this.turboGain.gain.setTargetAtTime(0.024 * p.turbo * r * throttle, now, 0.05);
    } else {
      this.turboGain.gain.setTargetAtTime(0, now, 0.08);
    }

    // Nitro / Shockwave jet afterburner
    if (nitroActive) {
      this.nitroFilter.frequency.setTargetAtTime(shockwave ? 700 + r * 700 : 440 + r * 540, now, 0.05);
      this.nitroGain.gain.setTargetAtTime(shockwave ? 0.34 : 0.20, now, 0.04);
    } else {
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
    }
  }

  /**
   * Short realistic exhaust backfire pop on high-RPM upshift / lift-off!
   */
  playExhaustPop(volume = 0.22) {
    if (!this.ctx || this.muted || !this.noiseBuf) return;
    const now = this.ctx.currentTime;
    const pops = Math.random() < 0.5 ? 2 : 1;
    for (let i = 0; i < pops; i++) {
      const t = now + i * (0.045 + Math.random() * 0.035);
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 360 + Math.random() * 240;
      bp.Q.value = 1.6;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(volume * (i === 0 ? 1 : 0.65), t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
      src.connect(bp).connect(g).connect(this.compressor);
      src.start(t);
      src.stop(t + 0.06);
    }
  }

  playTurboFlutter(volume = 0.16) {
    if (!this.ctx || this.muted || !this.noiseBuf) return;
    const now = this.ctx.currentTime;
    for (let i = 0; i < 4; i++) {
      const t = now + i * 0.046;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const f = this.ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(2650 - i * 310, t);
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
    this._playOneShot('shift_1', 0.42, 1.32);
  }

  /**
   * Multi-layered realistic car landing impact:
   * 1) Heavy suspension bottom-out bass thump (sub punch + low-passed real impact)
   * 2) Secondary suspension rebound thud 95ms later
   * 3) Brief rubber tire touchdown chirp as spinning wheels bite asphalt
   * 4) Subtle metallic chassis scrape on hard landings
   */
  playLandingThud(strength = 1.0) {
    if (!this.ctx || this.muted) return;
    const s = Math.max(0.45, Math.min(1.25, strength));
    const now = this.ctx.currentTime;

    // 1. Heavy low-passed chassis/tire slam
    this._playOneShot('crash_thud', 0.85 * s, 0.72, 340);
    this._playOneShot('crash_big', 0.62 * s, 0.78, 220, 0.34);

    // 2. Deep physical suspension compression punch (110Hz -> 34Hz)
    const sub = this.ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(112, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.22);
    const subG = this.ctx.createGain();
    subG.gain.setValueAtTime(0.68 * s, now);
    subG.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    sub.connect(subG).connect(this.compressor);
    sub.start(now);
    sub.stop(now + 0.28);

    // 3. Secondary shock-absorber rebound bump (~95ms after first hit)
    const reb = this.ctx.createOscillator();
    reb.type = 'sine';
    reb.frequency.setValueAtTime(78, now + 0.095);
    reb.frequency.exponentialRampToValueAtTime(42, now + 0.24);
    const rebG = this.ctx.createGain();
    rebG.gain.setValueAtTime(0.001, now);
    rebG.gain.setValueAtTime(0.28 * s, now + 0.095);
    rebG.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    reb.connect(rebG).connect(this.compressor);
    reb.start(now + 0.09);
    reb.stop(now + 0.26);

    // 4. Short rubber tire grip chirp on asphalt touchdown!
    this._playOneShot('tire_skid', 0.36 * s, 1.12, 2600, 0.17);

    // 5. Subtle underside scrape if dropping hard
    if (s > 0.78) {
      this._playOneShot('crash_crunch', 0.22 * s, 0.85, 1600, 0.14);
    }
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
