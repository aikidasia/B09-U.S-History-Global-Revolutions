import Phaser from 'phaser';
import { BoycottSim } from './sim';
import { AudioController } from './audio';
import { HudController } from './ui';
import { MapScene } from './scenes/MapScene';
import { GARAGE_POS } from './mapData';

async function boot(): Promise<void> {
  // Wait for bundled OFL fonts before rendering canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 1200)),
      ]);
    } catch {
      // ignore font loading timeout
    }
  }

  const sim = new BoycottSim();
  const audio = new AudioController();
  void audio.preload();

  sim.on('sfx', (name, rate) => audio.play(name, rate));

  const hud = new HudController(sim, audio);

  const mapScene = new MapScene(sim);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#e8d8b7',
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

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    sim.setPaused(true);
  });

  // Optional hardware gamepad polling for quick dispatch actions
  let lastGamepadMask = 0;
  const pollGamepad = () => {
    const pads = navigator.getGamepads?.();
    const pad = pads?.[0];
    if (pad && sim.screen === 'playing') {
      let mask = 0;
      if (pad.buttons[0]?.pressed) mask |= 1;
      if (pad.buttons[1]?.pressed) mask |= 2;
      if (pad.buttons[2]?.pressed) mask |= 4;
      if (pad.buttons[3]?.pressed) mask |= 8;
      if (pad.buttons[9]?.pressed) mask |= 16;

      const pressed = mask & ~lastGamepadMask;
      if (pressed & 1) sim.deployMechanic();
      if (pressed & 2) sim.triggerSundayRally();
      if (pressed & 4) sim.triggerMidnightSupply();
      if (pressed & 8) sim.recruitWagon();
      if (pressed & 16) sim.togglePause();
      lastGamepadMask = mask;
    }
    requestAnimationFrame(pollGamepad);
  };
  requestAnimationFrame(pollGamepad);

  // Register typed window.game handle for deterministic playtests
  window.game = {
    get state() {
      const snap = sim.getSnapshot();
      return {
        screen: snap.screen,
        score: snap.score,
        lives: Math.max(0, Math.ceil(snap.momentum / 25)),
        day: snap.day,
        coverage: snap.coverage,
        momentum: snap.momentum,
        fuel: snap.fuel,
        tires: snap.tires,
        cash: snap.cash,
        fleetCount: snap.fleetCount,
        player: { x: GARAGE_POS.x, y: GARAGE_POS.y },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      sim.emitSnapshot();
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    start() {
      sim.start();
    },
    restart() {
      sim.restart();
    },
    triggerRally() {
      return sim.triggerSundayRally();
    },
    triggerSupply() {
      return sim.triggerMidnightSupply();
    },
    deployMechanic() {
      return sim.deployMechanic();
    },
  };

  // Cleanup hook
  window.addEventListener('beforeunload', () => {
    hud.dispose();
    audio.dispose();
  });
}

void boot();
