import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { SoundManager } from './audio/SoundManager';
import { MapScene } from './scenes/MapScene';
import { Simulation } from './sim/Simulation';
import { LedgerUI } from './ui/LedgerUI';

async function bootstrap(): Promise<void> {
  // Wait for curated offline Spectral/SpaceMono fonts before drawing canvas text
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const savedBest = await loadState<number>('sails_to_spindles_best_score', 0);
  const sim = new Simulation(Number.isFinite(savedBest) ? savedBest : 0);
  const sound = new SoundManager();

  // Preload BGM and SFX asynchronously without blocking game boot
  void sound.preload();

  sim.on('sfx', (key) => sound.play(key));
  sim.on('gameOver', (state) => {
    void saveState('sails_to_spindles_best_score', state.bestScore);
  });

  const mapScene = new MapScene();
  mapScene.setSimulation(sim);

  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#1b2d3e',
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

  // Wire up the diegetic Port Ledger HTML overlay
  new LedgerUI(sim, sound, () => {
    // Re-frame the map when transitioning from title to playing (ledger panel appears)
    if (phaserGame.isBooted) {
      phaserGame.scale.refresh();
    }
  });

  // Handle WebGL context loss gracefully
  phaserGame.events.once(Phaser.Core.Events.READY, () => {
    const canvas = phaserGame.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        sim.setPaused(true);
      });
    }
  });

  // Expose deterministic window.game handle for pf-playtest and debugging
  window.game = {
    get state() {
      const s = sim.state;
      return {
        screen: s.screen,
        score: s.score,
        lives: s.capital > -400 ? 1 : 0,
        player: {
          capital: s.capital,
          domesticBolts: s.domesticBoltsPerMonth,
          coastalDefense: s.coastalDefense,
          year: s.year,
          month: s.month,
        },
        simState: s,
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    startGame() {
      sound.unlockAndStartBgm();
      sim.startNewGame();
      if (phaserGame.isBooted) {
        phaserGame.scale.refresh();
      }
    },
    restartGame() {
      sound.unlockAndStartBgm();
      sim.startNewGame();
      if (phaserGame.isBooted) {
        phaserGame.scale.refresh();
      }
    },
  };
}

void bootstrap();
