import { createAudio, AudioManager } from '@pillowfort/web-kit/audio';

export class TreasuryAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.32,
      sfxVolume: 0.72,
      muteStorageKey: 'federal_ledger_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load({
      bgm: 'assets/audio/bgm_treasury.mp3',
      dial_tick: 'assets/audio/dial_tick.wav',
      quill: 'assets/audio/quill_scratch.wav',
      wax_seal: 'assets/audio/wax_seal_thud.wav',
      coins: 'assets/audio/coin_clink.wav',
      gavel: 'assets/audio/gavel_pass.wav',
      paper_flip: 'assets/audio/paper_flip.wav',
      warning: 'assets/audio/warning_bell.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  playDialTick(): void {
    this.mgr.playSfx('dial_tick', { volume: 0.45, jitter: 0.08, minGapMs: 55 });
  }

  playQuill(): void {
    this.mgr.playSfx('quill', { volume: 0.55, jitter: 0.06, minGapMs: 90 });
  }

  playWaxSeal(): void {
    this.mgr.playSfx('wax_seal', { volume: 0.85, minGapMs: 120 });
  }

  playCoins(): void {
    this.mgr.playSfx('coins', { volume: 0.65, jitter: 0.05, minGapMs: 100 });
  }

  playGavel(): void {
    this.mgr.playSfx('gavel', { volume: 0.75, minGapMs: 150 });
  }

  playPaperFlip(): void {
    this.mgr.playSfx('paper_flip', { volume: 0.6, jitter: 0.06, minGapMs: 75 });
  }

  playWarning(): void {
    this.mgr.playSfx('warning', { volume: 0.7, minGapMs: 150 });
  }

  toggleMute(): boolean {
    this.mgr.toggleMute();
    return this.mgr.isMuted();
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
