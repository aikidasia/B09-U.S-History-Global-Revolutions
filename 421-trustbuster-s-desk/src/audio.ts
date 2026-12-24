import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'paper_rustle'
  | 'pin_click'
  | 'brass_tick'
  | 'stamp_thud'
  | 'press_clatter'
  | 'libel_gavel'
  | 'gear_clank'
  | 'error_buzz'
  | 'victory_fanfare';

const AUDIO_MANIFEST: Record<string, string> = {
  bgm: 'assets/audio/bgm_newsroom_noir.mp3',
  paper_rustle: 'assets/audio/sfx_paper_rustle.wav',
  pin_click: 'assets/audio/sfx_pin_click.wav',
  brass_tick: 'assets/audio/sfx_brass_tick.wav',
  stamp_thud: 'assets/audio/sfx_stamp_thud.wav',
  press_clatter: 'assets/audio/sfx_press_clatter.wav',
  libel_gavel: 'assets/audio/sfx_libel_gavel.wav',
  gear_clank: 'assets/audio/sfx_gear_clank.wav',
  error_buzz: 'assets/audio/sfx_error_buzz.wav',
  victory_fanfare: 'assets/audio/sfx_victory_fanfare.wav',
};

export class NewsroomAudio {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.32,
      sfxVolume: 0.72,
      muteStorageKey: 'trustbusters_desk_mute',
      defaultSfxMinGapMs: 55,
    });
  }

  async unlockAndStart(): Promise<void> {
    try {
      await this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load(AUDIO_MANIFEST);
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
      }
    } catch {
      // Headless or restricted audio contexts safely no-op
    }
  }

  playSfx(key: SfxKey, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    if (!this.loaded) return;
    try {
      this.audio.playSfx(key, {
        volume: opts?.volume ?? 0.75,
        rate: opts?.rate ?? 1,
        jitter: opts?.jitter ?? 0.05,
      });
    } catch {
      // Ignore playback errors in headless browsers
    }
  }

  toggleMute(): boolean {
    return this.audio.toggleMute();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  dispose(): void {
    this.audio.dispose();
  }
}
