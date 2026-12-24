import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'packet'
  | 'wire'
  | 'cut'
  | 'repair'
  | 'overload'
  | 'punchcard'
  | 'probe'
  | 'milestone'
  | 'victory'
  | 'collapse';

export class SoundEngine {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  // Dynamic congestion static drone (connected to audio.sfxGain so mute/volume apply automatically)
  private droneReady = false;
  private droneGain: GainNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private droneHumOsc: OscillatorNode | null = null;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'psp_audio_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_lab.mp3',
      packet: 'assets/audio/sfx_packet.wav',
      wire: 'assets/audio/sfx_wire.wav',
      cut: 'assets/audio/sfx_cut.wav',
      repair: 'assets/audio/sfx_repair.wav',
      overload: 'assets/audio/sfx_overload.wav',
      punchcard: 'assets/audio/sfx_punchcard.wav',
      probe: 'assets/audio/sfx_probe.wav',
      milestone: 'assets/audio/sfx_milestone.wav',
      victory: 'assets/audio/sfx_victory.wav',
      collapse: 'assets/audio/sfx_collapse.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
    this.ensureDrone();
  }

  private ensureDrone(): void {
    if (this.droneReady) return;
    const ctx = this.audio.context;
    const out = this.audio.sfxGain;
    if (!ctx || !out) return;

    try {
      // Filtered brown/pink static + 60Hz deep hum
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = data[i];
        data[i] *= 2.8;
      }

      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      noiseSrc.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 140;
      filter.Q.value = 1.6;

      const humOsc = ctx.createOscillator();
      humOsc.type = 'sawtooth';
      humOsc.frequency.value = 58;

      const humGain = ctx.createGain();
      humGain.gain.value = 0.28;

      const masterDrone = ctx.createGain();
      masterDrone.gain.value = 0.0001;

      noiseSrc.connect(filter);
      filter.connect(masterDrone);
      humOsc.connect(humGain);
      humGain.connect(filter);
      masterDrone.connect(out);

      noiseSrc.start();
      humOsc.start();

      this.droneFilter = filter;
      this.droneGain = masterDrone;
      this.droneHumOsc = humOsc;
      this.droneReady = true;
    } catch {
      // AudioContext may not be ready in headless environments
    }
  }

  public updateCongestionDrone(congestion: number, active: boolean): void {
    if (!this.droneReady || !this.droneGain || !this.droneFilter || !this.audio.context) return;
    const now = this.audio.context.currentTime;
    // Deep static drone intensifies smoothly during peak congestion (> 0.35)
    const intensity = active ? Math.max(0, (congestion - 0.28) / 0.72) : 0;
    const targetGain = intensity > 0.01 ? 0.015 + intensity * intensity * 0.26 : 0.0001;
    const targetFreq = 115 + intensity * 420;
    this.droneGain.gain.setTargetAtTime(targetGain, now, 0.14);
    this.droneFilter.frequency.setTargetAtTime(targetFreq, now, 0.14);
    if (this.droneHumOsc) {
      this.droneHumOsc.frequency.setTargetAtTime(55 + intensity * 26, now, 0.2);
    }
  }

  public play(key: SfxKey, opts?: { volume?: number; rate?: number; jitter?: number; minGapMs?: number }): void {
    this.audio.playSfx(key, opts);
  }

  public toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
