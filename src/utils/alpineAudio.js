// Procedural Web Audio API Alpine Soundscape & Tactile UI Foley Synthesizer
// Zero external MP3s, 100% real-time Web Audio synthesis, opt-in muted by default.

class AlpineAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientNodes = [];
    this.enabled = false;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;
    this.masterGain.connect(this.ctx.destination);
  }

  startAmbient() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    if (this.ambientNodes.length === 0) {
      // 1. Warm harmonic pad chord (C3, G3, B3, D4, E4 - serene Cmaj9 alpine atmosphere)
      const freqs = [130.81, 196.0, 246.94, 293.66, 329.63];
      const padFilter = this.ctx.createBiquadFilter();
      padFilter.type = 'lowpass';
      padFilter.frequency.value = 540;
      padFilter.Q.value = 0.8;

      const padGain = this.ctx.createGain();
      padGain.gain.value = 0.045;
      padFilter.connect(padGain);
      padGain.connect(this.masterGain);

      // Slow LFO gently breathing the lowpass filter
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.09;
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain);
      lfoGain.connect(padFilter.frequency);
      lfo.start();
      this.ambientNodes.push(lfo);

      freqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = f;
        osc.detune.value = (idx - 2) * 3.5;
        const g = this.ctx.createGain();
        g.gain.value = idx === 0 ? 0.36 : 0.16;
        osc.connect(g);
        g.connect(padFilter);
        osc.start();
        this.ambientNodes.push(osc);
      });

      // 2. Soft filtered alpine breeze (procedural pink-ish noise buffer)
      const bufferSize = this.ctx.sampleRate * 3;
      const noiseBuf = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i += 1) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2) * 0.18;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuf;
      noise.loop = true;

      const windFilter = this.ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 420;
      windFilter.Q.value = 1.6;

      const windGain = this.ctx.createGain();
      windGain.gain.value = 0.03;

      noise.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(this.masterGain);
      noise.start();
      this.ambientNodes.push(noise);
    }

    this.enabled = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.85, now + 1.1);
  }

  stopAmbient() {
    this.enabled = false;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0, now + 0.55);
  }

  toggle() {
    if (this.enabled) {
      this.stopAmbient();
      return false;
    }
    this.startAmbient();
    this.playChime(587.33);
    return true;
  }

  // Subtle crystalline UI chime (only plays when user opted-in to sound)
  playChime(freq = 659.25) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.006, now + 0.16);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }
}

export const alpineAudio = new AlpineAudioEngine();
