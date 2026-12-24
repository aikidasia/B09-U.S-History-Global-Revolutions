import Phaser from 'phaser';
import { AudioController } from './audio';
import { formatQuarter } from './data/watershed';
import { WatershedScene } from './scenes/WatershedScene';
import { WatershedSim } from './sim/simulation';
import { HudController } from './ui/hud';
import { PolicyTool } from './types';

async function bootstrap(): Promise<void> {
  // Wait for curated offline 1970s poster fonts before rendering canvas labels
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed if font promise rejects
    }
  }

  const sim = new WatershedSim();
  const audio = new AudioController();
  const hud = new HudController(sim, audio);

  void audio.init();
  void sim.loadBestScore();

  const container = document.getElementById('game-container')!;

  const watershedScene = new WatershedScene({
    sim,
    onNodeClick: (node) => hud.handleNodeClick(node),
    onCrisisClick: () => hud.handleCrisisClick(),
    onHoverNode: (node, sx, sy) => hud.handleHoverNode(node, sx, sy),
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#23332b',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [watershedScene],
  });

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
      const s = sim.state;
      return {
        screen: s.screen,
        score: s.score,
        lives: s.employment >= 40 ? 1 : 0,
        airQuality: Math.round(s.airQuality),
        riverClarity: Math.round(s.riverClarity),
        employment: Math.round(s.employment),
        budget: Math.round(s.budget),
        quarter: formatQuarter(s.quarterIndex),
        activeCrisis: Boolean(s.activeCrisis),
        player: { x: 1024, y: 512 },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
    },
    pause() {
      sim.setSpeed(0);
    },
    resume() {
      sim.setSpeed(1);
    },
    startTerm() {
      sim.startNewTerm();
    },
    selectTool(tool: PolicyTool) {
      sim.selectTool(tool);
    },
    triggerCrisisNow() {
      sim.triggerCrisis();
    },
  };
}

void bootstrap();
