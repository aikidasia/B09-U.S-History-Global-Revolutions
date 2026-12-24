import Phaser from 'phaser';
import { TrailScene, enableTileSpriteHardwareRepeat } from './scenes/TrailScene';
import { AudioController } from './systems/audio';
import { TrailSimulation } from './systems/simulation';
import { HudController } from './ui/HudController';

async function boot(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Proceed even if font readiness rejects
  }

  const audio = new AudioController();
  const sim = new TrailSimulation();
  const trailScene = new TrailScene();
  trailScene.bindSimulation(sim);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#231b14',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: (g) => {
        enableTileSpriteHardwareRepeat(g);
        const canvas = g.canvas;
        if (canvas) {
          canvas.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
          });
        }
      },
    },
    scene: [trailScene],
  });

  // Mount diegetic HTML/CSS HUD synchronized with simulation
  new HudController(sim, audio);

  // Basic hardware gamepad polling for pace/overlay convenience
  let lastGpButtons: boolean[] = [];
  window.setInterval(() => {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (!pad || sim.state.screen !== 'playing') return;
    const pressed = (idx: number) => Boolean(pad.buttons[idx]?.pressed && !lastGpButtons[idx]);
    if (pressed(0)) {
      sim.setPace(sim.state.pace === 'halt' ? 'steady' : 'halt');
    } else if (pressed(2)) {
      sim.toggleOverlay();
    } else if (pressed(3)) {
      sim.toggleCargoDrawer();
    }
    lastGpButtons = pad.buttons.map((b) => Boolean(b.pressed));
  }, 120);

  // Expose deterministic debug & playtest handle
  window.game = {
    get state() {
      return sim.state;
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds * 10));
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
    setOverlay(enabled: boolean) {
      sim.setOverlay(enabled);
    },
    startQuickJourney() {
      sim.startQuickJourney();
    },
  };

  void game;
}

void boot();
