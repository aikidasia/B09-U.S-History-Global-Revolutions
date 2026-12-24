import Phaser from 'phaser';
import { SoundManager } from './audio/soundManager';
import { MapScene } from './scenes/MapScene';
import { GameSimulation } from './sim/simulation';
import { HudController } from './ui/hudController';
import type { CountyId, PillarType } from './types';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  const simulation = new GameSimulation();
  const sound = new SoundManager();
  const hud = new HudController(simulation, sound);
  const mapScene = new MapScene();

  mapScene.configure(
    () => simulation.getSnapshot(),
    (id: CountyId) => simulation.selectCounty(id)
  );

  const container = document.getElementById('game-container') ?? document.body;

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#d8c39e',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
  });

  // WebGL context loss safeguard
  game.canvas?.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
  });

  // Render initial title state
  hud.render(simulation.getSnapshot());

  // Expose deterministic window.game debug/playtest handle
  window.game = {
    get state() {
      return simulation.getSnapshot();
    },
    sim(seconds: number) {
      simulation.stepClock(seconds);
      const ms = Math.max(0, Math.round(seconds * 1000));
      const steps = Math.max(1, Math.round(ms / 16));
      for (let i = 0; i < steps; i += 1) {
        if (game.isBooted && !game.isPaused) {
          mapScene.update(i * 16, 16);
        }
      }
    },
    pause() {
      game.pause();
    },
    resume() {
      game.resume();
    },
    start() {
      simulation.startNewGame();
    },
    selectCounty(id: CountyId) {
      simulation.selectCounty(id);
    },
    fund(pillar: PillarType) {
      return simulation.fundPillar(simulation.getSnapshot().selectedCountyId, pillar);
    },
    fileInjunction() {
      return simulation.fileInjunction(simulation.getSnapshot().selectedCountyId);
    },
    mobilizeVolunteers() {
      return simulation.mobilizeVolunteers(simulation.getSnapshot().selectedCountyId);
    },
    advanceYear() {
      simulation.advanceYear();
    },
    dismissEvent() {
      simulation.dismissEvent();
    },
  };
}

void bootstrap();
