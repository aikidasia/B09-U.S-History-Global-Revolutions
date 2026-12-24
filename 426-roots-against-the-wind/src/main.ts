import Phaser from 'phaser';
import { GameAudio } from './audio';
import { FarmScene } from './scenes/FarmScene';
import { FarmSimulation } from './simulation';
import type { ToolId } from './types';
import { GameUI } from './ui';

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue with fallback serif if font loading is interrupted
    }
  }

  const sim = new FarmSimulation();
  const audio = new GameAudio();
  const ui = new GameUI(sim, audio);

  const scene = new FarmScene(sim, audio, (tile) => ui.updateHoverInspector(tile));

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#2b2118',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: '100%',
      height: '100%',
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [scene],
  });

  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        sim.togglePause(true);
      });
      canvas.addEventListener('webglcontextrestored', () => {
        sim.togglePause(false);
      });
    }
  });

  // Expose deterministic window.game handle for playtesting and inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const stepDt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(stepDt);
      }
      ui.sync();
    },
    pause() {
      sim.togglePause(true);
    },
    resume() {
      sim.togglePause(false);
    },
    start() {
      sim.startGame();
    },
    restart() {
      sim.restartGame();
    },
    selectTool(tool: ToolId) {
      sim.setSelectedTool(tool);
    },
    applyTool(col: number, row: number, tool?: ToolId) {
      return sim.applyTool(col, row, tool);
    },
    executeTrade(tradeId: string) {
      return sim.executeTrade(tradeId);
    },
    toggleExchange(open?: boolean) {
      ui.toggleExchange(open);
    },
  };
}

boot();
