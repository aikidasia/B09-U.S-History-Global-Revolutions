import Phaser from 'phaser';
import { createAudio } from '@pillowfort/web-kit/audio';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { RatificationEngine } from './engine';
import { CounterScene, enableTileSpriteHardwareRepeat } from './phaserScene';
import { PressUI } from './ui';
import { GameHandle } from './types';

async function boot(): Promise<void> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font-loading rejections on headless engines
    }
  }

  const saved = await loadState<{ bestScore: number }>('ratification_press_v1', { bestScore: 0 });
  const engine = new RatificationEngine(saved?.bestScore ?? 0);

  const audio = createAudio({
    bgmVolume: 0.35,
    sfxVolume: 0.85,
    muteStorageKey: 'ratification_press_mute'
  });

  // Load music and tactile SFX asynchronously
  void audio.load({
    theme: 'assets/audio/colonial_theme.mp3',
    paper: 'assets/audio/sfx_paper.wav',
    stamp: 'assets/audio/sfx_stamp.wav',
    quill: 'assets/audio/sfx_quill.wav',
    wax: 'assets/audio/sfx_wax.wav',
    gavel: 'assets/audio/sfx_gavel.wav',
    backlash: 'assets/audio/sfx_backlash.wav',
    courier: 'assets/audio/sfx_courier.wav',
    victory: 'assets/audio/sfx_victory.wav'
  });

  engine.on('gameover', (_victory, score) => {
    if (score >= engine.state.bestScore) {
      void saveState('ratification_press_v1', { bestScore: engine.state.bestScore });
    }
  });

  const counterScene = new CounterScene(engine);

  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'phaser-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#2c1a0e',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR'
    },
    callbacks: {
      postBoot: (game) => {
        enableTileSpriteHardwareRepeat(game);
        const canvas = game.canvas;
        if (canvas) {
          canvas.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
          });
        }
      }
    },
    scene: [counterScene]
  });

  const uiRoot = document.getElementById('ui-root');
  if (!uiRoot) throw new Error('Missing #ui-root');
  new PressUI(engine, audio, uiRoot);

  const buildHandleState = (): GameHandle['state'] => {
    const active = engine.getActiveState();
    return {
      screen: engine.state.screen,
      score: engine.state.score,
      lives: Math.max(0, 3 - engine.state.deadlockedCount),
      ratifiedCount: engine.state.ratifiedCount,
      deadlockedCount: engine.state.deadlockedCount,
      subscriptions: engine.state.subscriptions,
      ink: engine.state.ink,
      typeMetal: engine.state.typeMetal,
      activeState: active ? active.name : null,
      victory: engine.state.victory,
      player: {
        subscriptions: engine.state.subscriptions,
        ink: engine.state.ink,
        typeMetal: engine.state.typeMetal,
        ratifiedCount: engine.state.ratifiedCount
      }
    };
  };

  window.game = {
    get state() {
      return buildHandleState();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        counterScene.stepVisuals(dt);
      }
    },
    pause() {
      engine.setPaused(true);
      phaserGame.scene.pause('CounterScene');
    },
    resume() {
      engine.setPaused(false);
      phaserGame.scene.resume('CounterScene');
    },
    start() {
      engine.startNewGame();
    },
    reset() {
      engine.startNewGame();
    }
  };
}

void boot();
