import Phaser from 'phaser';
import { ConfederationSim } from './game/simulation';
import { gameAudio } from './game/audio';
import { DeskScene } from './scenes/DeskScene';
import { HudController } from './ui/HudController';
import type { BillId, TacticalActionId } from './types';

async function bootstrap(): Promise<void> {
  // Wait for Spectral offline fonts so typography renders cleanly
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore font loading timeout
    }
  }

  const sim = new ConfederationSim();
  void gameAudio.preload();

  const container = document.getElementById('game-container');
  const uiRoot = document.getElementById('ui-root');
  if (!container || !uiRoot) {
    throw new Error('Missing #game-container or #ui-root');
  }

  const hud = new HudController(uiRoot, sim);

  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#241309',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    scene: [new DeskScene(sim)],
  });

  // Handle WebGL context loss gracefully
  phaserGame.canvas?.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
  });

  // Keyboard shortcuts for convenience (Enter/Space to start, D for Dossier, M for Mute)
  window.addEventListener('keydown', (e) => {
    if (sim.state.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      sim.startNewGame();
      return;
    }
    if (sim.state.screen === 'playing') {
      if (e.key === 'd' || e.key === 'D') {
        hud.toggleDossier();
      } else if (e.key === 'm' || e.key === 'M') {
        gameAudio.toggleMute();
        sim.events.emit('stateChanged', sim.state);
      }
    }
  });

  // Unlock WebAudio on first pointer gesture anywhere
  window.addEventListener(
    'pointerdown',
    () => {
      gameAudio.unlockAndStartBgm();
    },
    { once: true }
  );

  // Register deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return sim.state;
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const scene = phaserGame.scene.getScene('DeskScene') as DeskScene | null;
      if (scene && scene.scene.isActive()) {
        for (let i = 0; i < steps; i++) {
          scene.update(i * 16.67, 16.67);
        }
      }
    },
    pause() {
      phaserGame.scene.pause('DeskScene');
    },
    resume() {
      phaserGame.scene.resume('DeskScene');
    },
    startGame() {
      sim.startNewGame();
    },
    sendRequisition() {
      sim.sendRequisition();
    },
    proposeBill(billId: BillId) {
      sim.proposeBill(billId);
    },
    performAction(actionId: TacticalActionId) {
      sim.performAction(actionId);
    },
    payWarDebt() {
      sim.payWarDebt();
    },
    advanceQuarter() {
      sim.advanceQuarter();
    },
    toggleDossier(open?: boolean) {
      hud.toggleDossier(open);
    },
  };
}

void bootstrap();
