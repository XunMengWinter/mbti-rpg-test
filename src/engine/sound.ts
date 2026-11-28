const MUTE_KEY = 'mbti_rpg_sound_muted_v1';

class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  constructor() {
    try {
      this.muted = localStorage.getItem(MUTE_KEY) === '1';
    } catch {
      this.muted = false;
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    try {
      localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
    } catch {
      // Ignore
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    if (!this.muted) {
      this.playClick();
    }
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = 'square',
    gainPeak = 0.06
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.015);
  }

  public playClick(): void {
    this.tone(587.33, 0, 0.065, 'square', 0.045); // D5
    this.tone(880, 0.035, 0.055, 'square', 0.035); // A5
  }

  public playBack(): void {
    this.tone(440, 0, 0.06, 'triangle', 0.06); // A4
    this.tone(329.63, 0.045, 0.08, 'triangle', 0.05); // E4
  }

  public playStart(): void {
    const notes = [392.0, 523.25, 659.25, 783.99]; // G4 C5 E5 G5
    notes.forEach((n, idx) => {
      this.tone(n, idx * 0.065, 0.11, 'square', 0.045);
    });
  }

  public playLevelUp(): void {
    // Classic joyful JRPG class-change fanfare
    const melody: Array<[number, number, number]> = [
      [523.25, 0.0, 0.09], // C5
      [659.25, 0.09, 0.09], // E5
      [783.99, 0.18, 0.09], // G5
      [1046.5, 0.28, 0.26], // C6
      [783.99, 0.42, 0.08], // G5
      [1046.5, 0.51, 0.32], // C6
    ];
    melody.forEach(([f, offset, dur]) => {
      this.tone(f, offset, dur, 'square', 0.045);
    });
  }

  public playShutter(): void {
    this.tone(1046.5, 0, 0.06, 'triangle', 0.06);
    this.tone(1318.5, 0.055, 0.11, 'triangle', 0.055);
  }
}

export const soundEngine = new RetroSoundEngine();
