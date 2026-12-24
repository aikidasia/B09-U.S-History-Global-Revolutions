import Phaser from 'phaser';
import { ProgramSim } from './simulation';
import { RetroAudio, SfxName } from './audio';
import { TelemetryScene } from './scene/TelemetryScene';
import { ConsoleUI } from './ui/ConsoleUI';

async function bootstrap(): Promise<void> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // proceed with fallback fonts
    }
  }

  const sim = new ProgramSim();
  const audio = new RetroAudio();
  await Promise.all([sim.hydrateLifetime(), audio.init()]);

  sim.on('sfx', (name: SfxName) => {
    audio.play(name);
  });

  // Unlock audio on first user gesture anywhere
  const onFirstGesture = () => {
    audio.unlockAndStartBgm();
  };
  window.addEventListener('pointerdown', onFirstGesture, { once: true });

  const ui = new ConsoleUI(sim, audio);
  void ui;

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#060b13',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [TelemetryScene],
  });

  game.scene.start('TelemetryScene', { sim });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Expose deterministic window.game handle for pf-inspect / pf-playtest
  window.game = {
    get state() {
      return sim.state;
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
    },
    pause() {
      sim.pause();
    },
    resume() {
      sim.resume();
    },
    startGame() {
      sim.startGame();
    },
    selectArchitecture(id) {
      sim.selectArchitecture(id);
    },
    resolveSetback(runReview) {
      sim.resolveSetback(runReview);
    },
    launchCurrentMission() {
      sim.launchCurrentMission();
    },
    investPillar(pillar) {
      return sim.investPillar(pillar);
    },
    advanceResearchQuarter() {
      sim.advanceResearchQuarter();
    },
    continueDebrief() {
      sim.continueDebrief();
    },
  };
}

void bootstrap();
