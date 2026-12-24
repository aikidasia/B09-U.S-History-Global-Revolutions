import Phaser from 'phaser';
import { NetworkSim } from './sim/NetworkSim';
import { SoundEngine } from './audio/SoundEngine';
import { HudController } from './ui/HudController';
import { NetworkScene } from './scenes/NetworkScene';
import type { ToolMode } from './types';

async function bootstrap(): Promise<void> {
  // Ensure offline OFL fonts are loaded before Canvas/WebGL text rendering
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font readiness errors in headless environments
    }
  }

  const sim = new NetworkSim();
  const soundEngine = new SoundEngine();
  void soundEngine.preload();

  sim.events.on('sfx', (key) => {
    soundEngine.play(key);
  });

  const hud = new HudController({
    onStart: () => {
      soundEngine.unlockAndStartBgm();
      sim.startGame();
      hud.update(sim.getSnapshot(), 0.016);
    },
    onRestart: () => {
      soundEngine.unlockAndStartBgm();
      sim.reset('playing');
      hud.update(sim.getSnapshot(), 0.016);
    },
    onEndless: () => {
      soundEngine.unlockAndStartBgm();
      sim.enterEndlessMode();
      hud.update(sim.getSnapshot(), 0.016);
    },
    onSelectTool: (tool: ToolMode) => {
      soundEngine.unlockAndStartBgm();
      sim.setTool(tool);
      hud.update(sim.getSnapshot(), 0.016);
    },
    onAdoptTcpIp: () => {
      soundEngine.unlockAndStartBgm();
      sim.adoptTcpIp();
      hud.update(sim.getSnapshot(), 0.016);
    },
    onTogglePause: () => {
      if (sim.screen !== 'playing') return;
      sim.paused = !sim.paused;
      sim.emitState();
      hud.update(sim.getSnapshot(), 0.016);
    },
    onToggleMute: () => {
      soundEngine.unlockAndStartBgm();
      return soundEngine.toggleMute();
    },
  });

  // Initial HUD sync on Title screen
  hud.update(sim.getSnapshot(), 0.016);

  const scene = new NetworkScene();
  scene.bindRuntime(sim, soundEngine, hud);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#060a10',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (ev) => {
        ev.preventDefault();
        sim.paused = true;
      });
      canvas.addEventListener('webglcontextrestored', () => {
        sim.paused = false;
      });
    }
  });

  // Expose deterministic window.game handle for automated playtests & debugging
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
      hud.update(sim.getSnapshot(), 0.016);
    },
    pause() {
      sim.paused = true;
      hud.update(sim.getSnapshot(), 0.016);
    },
    resume() {
      sim.paused = false;
      hud.update(sim.getSnapshot(), 0.016);
    },
    start() {
      sim.startGame();
      hud.update(sim.getSnapshot(), 0.016);
    },
    restart() {
      sim.reset('playing');
      hud.update(sim.getSnapshot(), 0.016);
    },
    selectTool(tool: ToolMode) {
      sim.setTool(tool);
      hud.update(sim.getSnapshot(), 0.016);
    },
    adoptTcpIp() {
      const ok = sim.adoptTcpIp();
      hud.update(sim.getSnapshot(), 0.016);
      return ok;
    },
    triggerPunchCard(nx?: number, ny?: number) {
      const ok = sim.triggerPunchCard(nx, ny);
      hud.update(sim.getSnapshot(), 0.016);
      return ok;
    },
    connectNodes(fromId: string, toId: string) {
      const ok = sim.connectNodes(fromId, toId);
      hud.update(sim.getSnapshot(), 0.016);
      return ok;
    },
    repairTarget(kind: 'node' | 'link', id: string) {
      const ok = kind === 'node' ? sim.repairNode(id) : sim.repairLink(id);
      hud.update(sim.getSnapshot(), 0.016);
      return ok;
    },
  };
}

void bootstrap();
