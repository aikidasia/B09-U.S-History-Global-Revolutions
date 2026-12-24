import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'quill_scratch'
  | 'wax_seal'
  | 'gavel_strike'
  | 'assembly_murmur'
  | 'paper_click'
  | 'reform_chime'
  | 'alarm_bell';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'bread_debt_ballots_muted',
      defaultSfxMinGapMs: 60,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/versailles_chamber.mp3',
      quill_scratch: 'assets/audio/quill_scratch.wav',
      wax_seal: 'assets/audio/wax_seal.wav',
      gavel_strike: 'assets/audio/gavel_strike.wav',
      assembly_murmur: 'assets/audio/assembly_murmur.wav',
      paper_click: 'assets/audio/paper_click.wav',
      reform_chime: 'assets/audio/reform_chime.wav',
      alarm_bell: 'assets/audio/alarm_bell.wav',
    });
  }

  public unlockAndStartBgm(): void {
    void this.audio.unlock().then(() => {
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
      }
    });
  }

  public play(key: SfxKey, volume = 0.78): void {
    if (this.audio.isMuted()) return;
    this.audio.playSfx(key, { volume, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    const next = !this.audio.isMuted();
    this.audio.setMuted(next);
    return next;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
