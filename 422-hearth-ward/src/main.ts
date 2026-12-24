import Phaser from 'phaser';
import { GameAudio } from './audio';
import { NeighborhoodScene } from './scenes/NeighborhoodScene';
import { Simulation } from './simulation';
import { RoomId } from './types';
import { HudController } from './ui';

async function boot(): Promise<void> {
  // Wait for local OFL Spectral fonts before rendering Canvas/WebGL text
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  const audio = new GameAudio();
  const sim = new Simulation();
  const scene = new NeighborhoodScene();
  scene.setSimulation(sim);

  // Initialize diegetic HTML/CSS HUD controller
  new HudController(sim, audio);

  // Boot Phaser 4 full-viewport responsive canvas
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#231812',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true,
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && sim.getSnapshot().screen === 'playing') {
      e.preventDefault();
      sim.togglePause();
    } else if (e.key === '1') {
      if (sim.getSnapshot().speed !== 1) sim.toggleSpeed();
    } else if (e.key === '2') {
      if (sim.getSnapshot().speed !== 2) sim.toggleSpeed();
    } else if (e.key.toLowerCase() === 'm') {
      audio.toggleMute();
      sim.emitState();
    } else if (e.key === 'Escape') {
      document.getElementById('modal-help')?.classList.add('hidden');
      if (sim.getSnapshot().screen === 'playing' && !sim.getSnapshot().pendingEvent) {
        sim.setPaused(false);
      }
    }
  });

  // Expose deterministic window.game handle for playtesting and inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const stepSize = 0.1;
      let remaining = Math.max(0, seconds);
      while (remaining > 0) {
        const dt = Math.min(stepSize, remaining);
        sim.step(dt);
        remaining -= dt;
      }
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    startGame() {
      audio.unlockAndStartBgm();
      sim.startGame();
    },
    restartGame() {
      audio.unlockAndStartBgm();
      sim.restartGame();
    },
    selectWard(wardId: string) {
      sim.selectWard(wardId);
    },
    toggleRoom(roomId: RoomId) {
      sim.toggleRoom(roomId);
    },
    convertRoom(roomId: RoomId) {
      sim.convertRoom(roomId);
    },
    upgradeRoom(roomId: RoomId) {
      sim.upgradeRoom(roomId);
    },
    dispatchSanitation(wardId?: string) {
      return sim.dispatchSanitation(wardId);
    },
    dispatchHousingRelief(wardId?: string) {
      return sim.dispatchHousingRelief(wardId);
    },
    dispatchTriage(wardId?: string) {
      return sim.dispatchTriage(wardId);
    },
    triggerOutbreak(wardId?: string) {
      sim.triggerOutbreak(wardId);
    },
    buySupplies() {
      return sim.buySupplies();
    },
    runFunding(kind: 'penny' | 'gala' | 'grant') {
      return sim.runFunding(kind);
    },
    resolveEvent(choiceIndex: number) {
      return sim.resolveEvent(choiceIndex);
    },
  };
}

void boot();
