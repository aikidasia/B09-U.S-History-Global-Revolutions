import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';
import type { CampaignState } from '../types';

export class MarchAudio {
  private audio: AudioManager;
  private unlocked = false;
  private loaded = false;
  private bgmStarted = false;
  private stepTimer = 0;
  private wheelTimer = 0;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.52,
      muteStorageKey: 'salt_march_loom_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.audio.load({
        bgm: 'assets/audio/bgm_march.mp3',
        wheel: 'assets/audio/sfx_wheel_click.wav',
        footstep: 'assets/audio/sfx_footstep.wav',
        ui: 'assets/audio/sfx_ui_tap.wav',
        milestone: 'assets/audio/sfx_milestone.wav',
        blockade: 'assets/audio/sfx_blockade.wav',
        victory: 'assets/audio/sfx_victory.wav',
      });
    } catch {
      // Non-fatal if audio fails in headless environment
    }
  }

  public unlockAndStartBgm(): void {
    if (!this.unlocked) {
      this.unlocked = true;
      this.audio.unlock();
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  public playSfx(name: string): void {
    if (!this.unlocked) return;
    const rate = name === 'wheel' ? 0.94 + Math.random() * 0.14 : 0.97 + Math.random() * 0.06;
    this.audio.playSfx(name, { rate });
  }

  public updateAmbient(dt: number, state: CampaignState): void {
    if (!this.unlocked || this.audio.isMuted() || state.screen !== 'playing') return;

    // Rhythmic footsteps when marching
    if (state.pace !== 'camp') {
      const stepInterval = state.pace === 'brisk' ? 0.44 : 0.62;
      this.stepTimer += dt;
      if (this.stepTimer >= stepInterval) {
        this.stepTimer -= stepInterval;
        this.audio.playSfx('footstep', { volume: 0.24, rate: 0.92 + Math.random() * 0.18 });
      }
    }

    // Gentle steady clicking of wooden spinning wheels scaled by active circles
    const wheelInterval = Math.max(0.55, 2.2 - state.spinningCircles * 0.18);
    this.wheelTimer += dt;
    if (this.wheelTimer >= wheelInterval) {
      this.wheelTimer -= wheelInterval;
      this.audio.playSfx('wheel', { volume: 0.16, rate: 0.9 + Math.random() * 0.15 });
    }
  }

  public toggleMute(): boolean {
    if (!this.unlocked) {
      this.unlockAndStartBgm();
    }
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
