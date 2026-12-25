// Procedural Web Audio API sound engine (unique engines, turbo flutter, SFX, zero external files)

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.engineGain = null;
    this.osc1 = null;
    this.osc2 = null;
    this.subOsc = null;
    this.engineFilter = null;
    this.turboOsc = null;
    this.turboGain = null;
    this.nitroGain = null;
    this.nitroFilter = null;
    this.screechGain = null;
    this.screechFilter = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.initialized = false;
    this.engineType = 'v12';
    this.lastGear = 1;
    this.lastThrottle = 0;
    this.shiftDip = 0;
  }

  unlock() {
    if (!this.initialized) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.42;
      this.master.connect(this.ctx.destination);

      // Shared white noise buffer
      const bufSize = this.ctx.sampleRate * 2;
      this.noiseBuffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      // Engine harmonic stack
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 600;
      this.engineFilter.Q.value = 2.6;

      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0.0;

      this.osc1 = this.ctx.createOscillator();
      this.osc2 = this.ctx.createOscillator();
      this.subOsc = this.ctx.createOscillator();
      this.osc1.type = 'sawtooth';
      this.osc2.type = 'triangle';
      this.subOsc.type = 'sawtooth';

      const g1 = this.ctx.createGain();
      const g2 = this.ctx.createGain();
      const gSub = this.ctx.createGain();
      g1.gain.value = 0.34;
      g2.gain.value = 0.25;
      gSub.gain.value = 0.24;

      this.osc1.connect(g1).connect(this.engineFilter);
      this.osc2.connect(g2).connect(this.engineFilter);
      this.subOsc.connect(gSub).connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain).connect(this.master);

      this.osc1.start();
      this.osc2.start();
      this.subOsc.start();

      // Turbo spool whistle
      this.turboOsc = this.ctx.createOscillator();
      this.turboOsc.type = 'sine';
      this.turboOsc.frequency.value = 1800;
      this.turboGain = this.ctx.createGain();
      this.turboGain.gain.value = 0;
      this.turboOsc.connect(this.turboGain).connect(this.master);
      this.turboOsc.start();

      // Nitro jet roar
      const nSrc = this.ctx.createBufferSource();
      nSrc.buffer = this.noiseBuffer;
      nSrc.loop = true;
      this.nitroFilter = this.ctx.createBiquadFilter();
      this.nitroFilter.type = 'bandpass';
      this.nitroFilter.frequency.value = 480;
      this.nitroFilter.Q.value = 0.85;
      this.nitroGain = this.ctx.createGain();
      this.nitroGain.gain.value = 0;
      nSrc.connect(this.nitroFilter).connect(this.nitroGain).connect(this.master);
      nSrc.start();

      // Tire screech
      const sSrc = this.ctx.createBufferSource();
      sSrc.buffer = this.noiseBuffer;
      sSrc.loop = true;
      this.screechFilter = this.ctx.createBiquadFilter();
      this.screechFilter.type = 'bandpass';
      this.screechFilter.frequency.value = 1750;
      this.screechFilter.Q.value = 6.5;
      this.screechGain = this.ctx.createGain();
      this.screechGain.gain.value = 0;
      sSrc.connect(this.screechFilter).connect(this.screechGain).connect(this.master);
      sSrc.start();

      this.initialized = true;
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.42, this.ctx.currentTime, 0.04);
    }
  }

  setEngineType(type) {
    this.engineType = type;
  }

  update({ active, rpmNorm, throttle, gear, nitroActive, driftAmount, dt }) {
    if (!this.initialized || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    if (!active) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.12);
      this.turboGain.gain.setTargetAtTime(0, now, 0.08);
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
      this.screechGain.gain.setTargetAtTime(0, now, 0.08);
      return;
    }

    // Detect upshift crackle / blow-off valve!
    if (gear > this.lastGear && rpmNorm > 0.2) {
      this.shiftDip = 0.14;
      this.playExhaustPop(0.16);
      if (this.engineType === 'rb26' || this.engineType === '2jz') {
        this.playTurboFlutter(this.engineType === '2jz' ? 0.19 : 0.14);
      }
    }
    // Lift-off flutter
    if (this.lastThrottle > 0.6 && throttle < 0.2 && rpmNorm > 0.45) {
      if (this.engineType === 'rb26' || this.engineType === '2jz') {
        this.playTurboFlutter(0.12);
      }
    }
    this.lastGear = gear;
    this.lastThrottle = throttle;
    this.shiftDip = Math.max(0, this.shiftDip - dt);

    // Distinct harmonic profile per car!
    let baseFreq, h2, hSub, cutoff, qVal;
    if (this.engineType === 'v12') {
      baseFreq = 78 + rpmNorm * 235;
      h2 = 1.5;
      hSub = 0.5;
      cutoff = 750 + rpmNorm * 2400 + (nitroActive ? 900 : 0);
      qVal = 3.2;
      this.osc1.type = 'sawtooth';
      this.osc2.type = 'sawtooth';
    } else if (this.engineType === 'v8') {
      baseFreq = 64 + rpmNorm * 185;
      h2 = 1.25;
      hSub = 0.5;
      cutoff = 620 + rpmNorm * 1950 + (nitroActive ? 750 : 0);
      qVal = 2.8;
      this.osc1.type = 'sawtooth';
      this.osc2.type = 'square';
    } else if (this.engineType === 'rb26') {
      baseFreq = 68 + rpmNorm * 192;
      h2 = 1.498;
      hSub = 0.502;
      cutoff = 680 + rpmNorm * 1850 + (nitroActive ? 800 : 0);
      qVal = 3.6;
      this.osc1.type = 'sawtooth';
      this.osc2.type = 'triangle';
    } else {
      // 2jz deep roaring straight-6
      baseFreq = 56 + rpmNorm * 168;
      h2 = 1.5;
      hSub = 0.5;
      cutoff = 520 + rpmNorm * 1600 + (nitroActive ? 850 : 0);
      qVal = 3.0;
      this.osc1.type = 'sawtooth';
      this.osc2.type = 'triangle';
    }

    const dipFactor = this.shiftDip > 0 ? 0.65 : 1.0;
    this.osc1.frequency.setTargetAtTime(baseFreq * dipFactor, now, 0.035);
    this.osc2.frequency.setTargetAtTime(baseFreq * h2 * dipFactor, now, 0.035);
    this.subOsc.frequency.setTargetAtTime(baseFreq * hSub * dipFactor, now, 0.04);
    this.engineFilter.frequency.setTargetAtTime(cutoff, now, 0.045);
    this.engineFilter.Q.setTargetAtTime(qVal, now, 0.06);

    const engVol = (0.09 + throttle * 0.14 + rpmNorm * 0.08 + (nitroActive ? 0.06 : 0)) * (this.shiftDip > 0 ? 0.45 : 1);
    this.engineGain.gain.setTargetAtTime(engVol, now, 0.04);

    // Turbo spool for turbo cars
    const hasTurbo = this.engineType !== 'v12';
    if (hasTurbo && throttle > 0.25 && rpmNorm > 0.25) {
      const tFreq = (this.engineType === '2jz' ? 1400 : 1900) + rpmNorm * 2400 + (nitroActive ? 700 : 0);
      this.turboOsc.frequency.setTargetAtTime(tFreq, now, 0.06);
      const tv = (this.engineType === '2jz' ? 0.038 : this.engineType === 'rb26' ? 0.032 : 0.018) * rpmNorm * throttle;
      this.turboGain.gain.setTargetAtTime(tv, now, 0.06);
    } else {
      this.turboGain.gain.setTargetAtTime(0, now, 0.08);
    }

    // Nitro roar
    if (nitroActive) {
      this.nitroFilter.frequency.setTargetAtTime(420 + rpmNorm * 580, now, 0.05);
      this.nitroGain.gain.setTargetAtTime(0.32, now, 0.05);
    } else {
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
    }

    // Tire screech
    const sVol = Math.max(0, Math.min(0.24, driftAmount * 0.24));
    this.screechFilter.frequency.setTargetAtTime(1450 + driftAmount * 600, now, 0.04);
    this.screechGain.gain.setTargetAtTime(sVol, now, 0.04);
  }

  playExhaustPop(volume = 0.16) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(600, now);
    f.frequency.exponentialRampToValueAtTime(120, now + 0.09);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(volume, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
    src.connect(f).connect(g).connect(this.master);
    src.start(now);
    src.stop(now + 0.1);
  }

  playTurboFlutter(volume = 0.15) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    // Iconic "stututu" gated blow-off flutter
    for (let i = 0; i < 4; i++) {
      const t = now + i * 0.052;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const f = this.ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(2400 - i * 280, t);
      f.Q.value = 5.5;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(volume * Math.pow(0.72, i), t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.042);
      src.connect(f).connect(g).connect(this.master);
      src.start(t);
      src.stop(t + 0.046);
    }
  }

  playNearMiss(combo = 1) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    // Doppler air whoosh
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(1400, now);
    f.frequency.exponentialRampToValueAtTime(220, now + 0.24);
    f.Q.value = 1.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.32, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    src.connect(f).connect(g).connect(this.master);
    src.start(now);
    src.stop(now + 0.26);

    // Rising combo chime
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    const pitch = Math.min(1100, 460 + combo * 65);
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.48, now + 0.14);
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.16, now);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    osc.connect(cg).connect(this.master);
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
    f.frequency.setValueAtTime(1500, now);
    f.frequency.exponentialRampToValueAtTime(160, now + 0.35);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.42 * Math.min(1, severity), now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    src.connect(f).connect(g).connect(this.master);
    src.start(now);
    src.stop(now + 0.4);

    // Deep impact thud
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.26);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.5 * Math.min(1, severity), now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(og).connect(this.master);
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
    osc.connect(g).connect(this.master);
    osc.start(now);
    osc.stop(now + (high ? 0.4 : 0.18));
  }

  playVictory() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      const t = now + i * 0.11;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = n;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(g).connect(this.master);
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
    osc.connect(g).connect(this.master);
    osc.start(now);
    osc.stop(now + 0.055);
  }
}
