export type SoundType = "tactile" | "clicky" | "linear" | "wood" | "none";

export class MechanicalKeyboardSynth {
  private ctx: AudioContext | null = null;
  public volume: number = 0.5;
  public soundType: SoundType = "tactile";

  private initCtx() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public play() {
    if (this.soundType === "none" || typeof window === "undefined") return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(this.volume * 0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

      if (this.soundType === "clicky") {
        // High-pitched click + release
        const osc = this.ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(1400, t);
        osc.frequency.exponentialRampToValueAtTime(120, t + 0.04);

        // White noise overlay for key friction
        const noise = this.ctx.createBufferSource();
        const bufferSize = this.ctx.sampleRate * 0.015;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        noise.buffer = buffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.setValueAtTime(3500, t);

        noise.connect(filter);
        filter.connect(gain);
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + 0.05);
        noise.start(t);
      } else if (this.soundType === "linear") {
        // Soft linear tap
        const osc = this.ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(180, t);
        osc.frequency.exponentialRampToValueAtTime(45, t + 0.08);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + 0.08);
      } else if (this.soundType === "wood") {
        // Deep wooden clack
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        osc1.type = "triangle";
        osc2.type = "sine";

        osc1.frequency.setValueAtTime(110, t);
        osc1.frequency.exponentialRampToValueAtTime(35, t + 0.12);
        osc2.frequency.setValueAtTime(75, t);
        osc2.frequency.exponentialRampToValueAtTime(25, t + 0.15);

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(250, t);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc1.start(t);
        osc1.stop(t + 0.12);
        osc2.start(t);
        osc2.stop(t + 0.15);
      } else {
        // Tactile (brown-alike snappy bump)
        const osc = this.ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(260, t);
        osc.frequency.exponentialRampToValueAtTime(60, t + 0.07);

        const filter = this.ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1100, t);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + 0.08);
      }
    } catch (e) {
      console.warn("Keyboard Audio Web Synth failed to play:", e);
    }
  }
}

// Global singleton instance
export const synth = new MechanicalKeyboardSynth();
