import Phaser from 'phaser';
import { GameAudio } from './audio';
import { ChamberScene } from './ChamberScene';
import { Simulation } from './simulation';
import { ClubId, DrawerTab } from './types';
import { UIController } from './ui';

async function bootstrap(): Promise<void> {
  // Ensure Spectral OFL fonts are loaded before Phaser renders canvas text
  try {
    await document.fonts.ready;
  } catch {
    // Proceed gracefully if Font Loading API is unavailable
  }

  const audio = new GameAudio();
  void audio.preload();

  const sim = new Simulation();
  const ui = new UIController(sim, audio);
  const chamberScene = new ChamberScene();

  let sceneReady = false;
  const startBtn = document.getElementById('btn-start') as HTMLButtonElement | null;
  if (startBtn) startBtn.disabled = true;

  chamberScene.configure(
    sim,
    (tab: DrawerTab, focusClub?: ClubId) => {
      audio.unlockAndStartBgm();
      ui.openTab(tab, focusClub);
    },
    () => {
      sceneReady = true;
      if (startBtn) startBtn.disabled = false;
    }
  );

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#0c1528',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [chamberScene],
  });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        sim.state.paused = true;
      });
      canvas.addEventListener('webglcontextrestored', () => {
        sim.state.paused = false;
      });
    }
  });

  // Intuitive keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyM') {
      audio.toggleMute();
      ui.syncMuteButton();
      return;
    }
    if (sim.state.screen === 'title' && (e.code === 'Space' || e.code === 'Enter')) {
      if (!sceneReady) return;
      e.preventDefault();
      audio.unlockAndStartBgm();
      audio.play('gavel_seal', 0.72);
      sim.startNewGame();
      return;
    }
    if (sim.state.screen !== 'playing') return;

    if (e.code === 'Space' && !sim.state.activeCrisis) {
      e.preventDefault();
      audio.unlockAndStartBgm();
      if (sim.advanceSession()) {
        audio.play('parchment', 0.7);
      }
    } else if (e.code === 'Digit1') {
      ui.openTab('decrees');
    } else if (e.code === 'Digit2') {
      ui.openTab('borders');
    } else if (e.code === 'Digit3') {
      ui.openTab('clubs');
    } else if (e.code === 'Escape') {
      ui.openTab(null);
    }
  });

  // Expose deterministic window.game handle for automated playtesting & inspection
  window.game = {
    get state() {
      return sim.state;
    },
    sim(seconds: number) {
      sim.sim(seconds);
    },
    pause() {
      sim.state.paused = true;
    },
    resume() {
      sim.state.paused = false;
    },
    start() {
      audio.unlockAndStartBgm();
      sim.startNewGame();
    },
    restart() {
      sim.startNewGame();
    },
    openTab(tab: DrawerTab) {
      ui.openTab(tab);
    },
  };
}

void bootstrap();
