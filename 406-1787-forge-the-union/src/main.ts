import Phaser from 'phaser';
import { SoundController } from './audio/soundController';
import { HallScene } from './scenes/HallScene';
import { ConstitutionSim } from './sim/constitutionSim';
import { OverlayUI } from './ui/OverlayUI';
import { GameHandle } from './types';

async function bootstrap(): Promise<void> {
  // Ensure offline Spectral fonts are ready before drawing Canvas/DOM text
  try {
    await document.fonts.ready;
  } catch {
    // ignore font readiness errors
  }

  const sim = new ConstitutionSim();
  const sound = new SoundController();
  void sound.preload();

  const uiLayer = document.getElementById('ui-layer');
  if (!uiLayer) throw new Error('Missing #ui-layer');
  const overlay = new OverlayUI(uiLayer, sim, sound);

  const hallScene = new HallScene();
  hallScene.configure({
    sim,
    onStateChanged: () => overlay.render(),
    onOpenModal: (modal) => overlay.openModal(modal),
    onPlaySfx: (key) => sound.play(key),
    onFirstGesture: () => sound.unlockAndStartBgm(),
    onSceneReady: () => overlay.setSceneReady(true),
    isModalOpen: () => overlay.currentModal !== null,
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'phaser-container',
    backgroundColor: '#1a0f0a',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true,
    },
    scene: [hallScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & state inspection
  const handle: GameHandle = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const stepDt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(stepDt);
      }
      overlay.render();
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    startNewGame() {
      sound.unlockAndStartBgm();
      overlay.closeModal();
      sim.reset(true);
      overlay.render();
    },
    openDraft(tab = 'representation') {
      overlay.openModal({ kind: 'draft', tab });
    },
    openCaucus(stateId: string) {
      overlay.openModal({ kind: 'caucus', stateId });
    },
    openPodium() {
      overlay.openModal({ kind: 'podium' });
    },
    closeModal() {
      overlay.closeModal();
    },
    callRatificationVote() {
      sim.callRatificationVote();
      overlay.render();
    },
    triggerRecess() {
      sim.triggerRecess();
      overlay.render();
    },
  };

  window.game = handle;

  // Escape key closes open modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.currentModal) {
      sound.play('click');
      overlay.closeModal();
    }
  });
}

void bootstrap();
