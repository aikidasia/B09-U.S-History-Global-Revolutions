import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'paper'
  | 'click'
  | 'gavel'
  | 'link'
  | 'stamp'
  | 'objection'
  | 'victory';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_courtroom.mp3',
  paper: 'assets/audio/sfx_paper.wav',
  click: 'assets/audio/sfx_click.wav',
  gavel: 'assets/audio/sfx_gavel.wav',
  link: 'assets/audio/sfx_link.wav',
  stamp: 'assets/audio/sfx_stamp.wav',
  objection: 'assets/audio/sfx_objection.wav',
  victory: 'assets/audio/sfx_victory.wav',
};

class SoundController {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'chain_of_precedent_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async unlockAndStartBgm(): Promise<void> {
    await this.manager.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.manager.load(TRACKS);
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  play(key: SfxKey, opts?: { volume?: number; rate?: number }): void {
    if (!this.loaded) return;
    this.manager.playSfx(key, {
      volume: opts?.volume ?? 0.78,
      rate: opts?.rate ?? 1,
      jitter: 0.03,
    });
  }

  toggleMute(): boolean {
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }
}

export const sound = new SoundController();
