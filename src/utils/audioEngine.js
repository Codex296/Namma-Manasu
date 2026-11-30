/**
 * Procedural Web Audio API Sound Generator
 * Generates relaxing ambient soundscapes and chimes without external mp3 downloads.
 * 100% offline, privacy-safe, lightweight, and responsive.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.activeNodes = {};
    this.isPlaying = false;
    this.currentTrack = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play gentle bell/singing bowl tone
  playChime(freq = 432, duration = 3) {
    try {
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      // Gentle pitch decay
      osc.frequency.exponentialRampToValueAtTime(freq * 0.99, this.ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.2, this.ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Audio autoplay policy fallback
    }
  }

  // Soft procedural rain sound (filtered pink noise)
  startRain() {
    this.stopAll();
    this.init();
    if (!this.ctx) return;

    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99 * b0 + white * 0.05;
      b1 = 0.96 * b1 + white * 0.11;
      b2 = 0.86 * b2 + white * 0.25;
      output[i] = (b0 + b1 + b2) * 0.2;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter to sound like soft rainfall outside a window
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    whiteNoise.start();
    this.activeNodes.rain = { source: whiteNoise, gain };
    this.isPlaying = true;
    this.currentTrack = 'rain';
  }

  // Warm grounding drone (harmonic peaceful chord)
  startWarmDrone() {
    this.stopAll();
    this.init();
    if (!this.ctx) return;

    const frequencies = [130.81, 164.81, 196.0, 261.63]; // C3, E3, G3, C4
    const nodes = [];
    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    masterGain.connect(this.ctx.destination);

    frequencies.forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start();
      nodes.push(osc);
    });

    this.activeNodes.drone = { sources: nodes, masterGain };
    this.isPlaying = true;
    this.currentTrack = 'drone';
  }

  // Alpha wave binaural pulsation for focus & anxiety reduction
  startAlphaWaves() {
    this.stopAll();
    this.init();
    if (!this.ctx) return;

    const baseFreq = 216; // A 432 Hz octave
    const alphaDifference = 10; // 10Hz calming alpha waves

    const oscLeft = this.ctx.createOscillator();
    const oscRight = this.ctx.createOscillator();

    oscLeft.type = 'sine';
    oscLeft.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);

    oscRight.type = 'sine';
    oscRight.frequency.setValueAtTime(baseFreq + alphaDifference, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);

    oscLeft.connect(gain);
    oscRight.connect(gain);
    gain.connect(this.ctx.destination);

    oscLeft.start();
    oscRight.start();

    this.activeNodes.alpha = { sources: [oscLeft, oscRight], gain };
    this.isPlaying = true;
    this.currentTrack = 'alpha';
  }

  stopAll() {
    if (this.activeNodes.rain) {
      try { this.activeNodes.rain.source.stop(); } catch {}
    }
    if (this.activeNodes.drone) {
      this.activeNodes.drone.sources.forEach((s) => {
        try { s.stop(); } catch {}
      });
    }
    if (this.activeNodes.alpha) {
      this.activeNodes.alpha.sources.forEach((s) => {
        try { s.stop(); } catch {}
      });
    }
    this.activeNodes = {};
    this.isPlaying = false;
    this.currentTrack = null;
  }
}

export const audioEngine = new SoundEngine();
