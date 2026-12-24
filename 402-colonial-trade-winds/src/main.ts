import Phaser from 'phaser';
import { createAudio } from '@pillowfort/web-kit/audio';
import { ChartScene } from './scenes/ChartScene';
import { TradeSim } from './sim/TradeSim';
import { HudController } from './ui/HudController';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed if font loading fails
    }
  }

  const audio = createAudio({
    bgmVolume: 0.34,
    sfxVolume: 0.65,
    muteStorageKey: 'colonial_trade_winds_mute',
  });

  const audioLoadPromise = audio.load({
    bgm: 'assets/audio/bgm_seaboard.mp3',
    bell: 'assets/audio/sfx_bell.wav',
    parchment: 'assets/audio/sfx_parchment.wav',
    coin: 'assets/audio/sfx_coin.wav',
    sail: 'assets/audio/sfx_sail.wav',
    horn: 'assets/audio/sfx_horn.wav',
    season: 'assets/audio/sfx_season.wav',
  });

  let bgmStarted = false;
  const ensureAudioUnlocked = async () => {
    await audio.unlock();
    await audioLoadPromise;
    if (!bgmStarted) {
      bgmStarted = true;
      audio.playBgm('bgm', { loop: true, fadeMs: 600 });
    }
  };

  window.addEventListener(
    'pointerdown',
    () => {
      void ensureAudioUnlocked();
    },
    { once: true }
  );

  const sim = new TradeSim();
  sim.on('sfx', (key) => {
    if (bgmStarted || audio.context) {
      audio.playSfx(key);
    }
  });

  const hud = new HudController(sim, {
    onStartClicked: () => {
      void ensureAudioUnlocked();
      sim.startGame();
    },
    onToggleMute: () => {
      audio.toggleMute();
      return audio.isMuted();
    },
    isMuted: () => audio.isMuted(),
  });

  const chartScene = new ChartScene();
  chartScene.bindRuntime(
    sim,
    () => {
      hud.setReady();
      hud.render();
    },
    () => {
      if (sim.screen === 'playing') {
        hud.updateProgressTick();
      }
    }
  );

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1c282b',
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true,
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [chartScene],
  };

  const game = new Phaser.Game(config);

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      hud.render();
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    start() {
      sim.startGame();
    },
    selectPort(portId) {
      sim.selectPort(portId);
    },
    assignIndustry(portId, commodity) {
      return sim.assignIndustry(portId, commodity);
    },
  };
}

void bootstrap();
