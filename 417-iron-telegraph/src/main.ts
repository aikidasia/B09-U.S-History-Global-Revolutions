import Phaser from 'phaser';
import { createAudio } from '@pillowfort/web-kit/audio';
import { LogisticsSim } from './simulation/LogisticsSim';
import { MapScene } from './scenes/MapScene';
import { HudController } from './ui/HudController';
import { DispatchType, HubId } from './types';

async function boot(): Promise<void> {
  // Wait for local OFL Spectral fonts before rendering Canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 1200)),
      ]);
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  const audio = createAudio({
    bgmVolume: 0.34,
    sfxVolume: 0.65,
    muteStorageKey: 'iron_telegraph_muted',
    defaultSfxMinGapMs: 70,
  });

  let audioLoaded = false;
  let bgmStarted = false;

  const ensureAudioReady = () => {
    audio.unlock();
    if (!audioLoaded) {
      audioLoaded = true;
      audio
        .load({
          bgm: 'assets/audio/bgm_command.mp3',
          telegraph: 'assets/audio/sfx_telegraph.wav',
          whistle: 'assets/audio/sfx_whistle.wav',
          repair: 'assets/audio/sfx_repair.wav',
          raid: 'assets/audio/sfx_raid.wav',
          capture: 'assets/audio/sfx_capture.wav',
          blockade: 'assets/audio/sfx_blockade.wav',
          ui: 'assets/audio/sfx_ui.wav',
        })
        .then(() => {
          if (!bgmStarted) {
            bgmStarted = true;
            audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
          }
        })
        .catch(() => {});
    } else if (!bgmStarted) {
      bgmStarted = true;
      audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 400 });
    }
  };

  const playSfx = (key: string) => {
    audio.playSfx(key, { jitter: 0.04 });
  };

  const sim = new LogisticsSim();
  const mapScene = new MapScene();
  mapScene.bindSim(sim, playSfx);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#1b110b',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Initialize diegetic brass HUD
  new HudController(sim, {
    onUnlockAudio: ensureAudioReady,
    onPlaySfx: playSfx,
    onToggleMute: () => {
      ensureAudioReady();
      return audio.toggleMute();
    },
  });

  // Unlock audio on any first pointerdown gesture
  window.addEventListener('pointerdown', ensureAudioReady, { once: true });

  // Register deterministic window.game debug & playtest handle
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
    },
    pause() {
      sim.setSpeed(0);
    },
    resume() {
      sim.setSpeed(1);
    },
    startGame() {
      ensureAudioReady();
      sim.startGame();
    },
    restart() {
      sim.reset(true);
    },
    selectHub(id: HubId | null) {
      sim.selectHub(id);
    },
    dispatchTrain(from: HubId, to: HubId) {
      return sim.dispatchTrain(from, to);
    },
    sendTelegraph(type: DispatchType) {
      return sim.sendTelegraph(type);
    },
    toggleBlockade(portId: HubId) {
      return sim.toggleBlockade(portId);
    },
    repairEdge(edgeId: string) {
      return sim.repairEdge(edgeId);
    },
  };
}

boot();
