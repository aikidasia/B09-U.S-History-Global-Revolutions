import Phaser from 'phaser';
import { CampaignAudio } from './audio';
import { CampaignScene } from './scenes/CampaignScene';
import { CampaignSimulation } from './simulation';
import { CampaignUI } from './ui';

async function boot(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Proceed even if font API is unavailable
  }

  const sim = new CampaignSimulation();
  const audio = new CampaignAudio();
  const ui = new CampaignUI(sim, audio);
  const scene = new CampaignScene();
  scene.bindContext(sim, audio);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1c2229',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        sim.setPaused(true);
      });
    }
  });

  // Refresh DOM HUD cleanly at ~10 Hz (and immediately on actions)
  window.setInterval(() => {
    ui.render();
  }, 120);

  // Keyboard shortcuts for desktop players
  window.addEventListener('keydown', (e) => {
    if (sim.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      void audio.unlockAndStartBgm();
      sim.start();
      ui.render();
      return;
    }
    if (sim.screen !== 'playing') return;

    const k = e.key.toLowerCase();
    if (k === '1') sim.dispatchDepot('lancaster');
    else if (k === '2') sim.dispatchDepot('reading');
    else if (k === '3') sim.dispatchDepot('york');
    else if (k === 'r') sim.cycleRationsMode();
    else if (k === 's') sim.orderSanitationSweep();
    else if (k === 'd') sim.toggleDrill();
    else if (k === 'e') sim.sendParisEnvoy();
    else if (k === 'p' || k === ' ') {
      e.preventDefault();
      sim.setPaused(!sim.paused);
    } else if (k === 'm') {
      audio.toggleMute();
    } else {
      return;
    }
    ui.render();
  });

  // Expose deterministic window.game debug & playtest handle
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
      ui.render();
    },
    pause() {
      sim.setPaused(true);
      ui.render();
    },
    resume() {
      sim.setPaused(false);
      ui.render();
    },
    start() {
      sim.start();
      ui.render();
    },
    restart() {
      sim.start();
      ui.render();
    },
    dispatchDepot(id) {
      const ok = sim.dispatchDepot(id);
      ui.render();
      return ok;
    },
    toggleDepotRoute(id) {
      sim.toggleDepotRoute(id);
      ui.render();
    },
    cycleRations() {
      sim.cycleRationsMode();
      ui.render();
    },
    orderSanitation() {
      const ok = sim.orderSanitationSweep();
      ui.render();
      return ok;
    },
    toggleDrill() {
      sim.toggleDrill();
      ui.render();
    },
    sendEnvoy() {
      const ok = sim.sendParisEnvoy();
      ui.render();
      return ok;
    },
  };
}

void boot();
