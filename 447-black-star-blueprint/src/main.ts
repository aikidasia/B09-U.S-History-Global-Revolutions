import Phaser from 'phaser';
import { gameAudio } from './audio';
import { MapScene } from './scenes/MapScene';
import { GameEngine } from './sim/engine';
import type { NodeId } from './types';
import { HudController } from './ui/hud';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed cleanly if font check fails
    }
  }

  const engine = new GameEngine();
  const hud = new HudController(engine);
  const mapScene = new MapScene();

  mapScene.bindEngine(engine, () => {
    hud.enableStartButton();
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#14221d',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [mapScene],
  });

  // WebGL context loss safeguard
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Keyboard shortcuts for desktop accessibility
  window.addEventListener('keydown', (e) => {
    if (engine.state.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      const startBtn = document.getElementById('btn-start-game') as HTMLButtonElement | null;
      if (startBtn && !startBtn.disabled) {
        e.preventDefault();
        void gameAudio.initOnGesture();
        engine.startNewGame();
      }
      return;
    }
    if (engine.state.screen !== 'playing') return;

    const nodeOrder: NodeId[] = ['dam', 'cocoa', 'port', 'school', 'accra'];
    const keyMap: Record<string, NodeId> = {
      '1': 'dam',
      '2': 'cocoa',
      '3': 'port',
      '4': 'school',
      '5': 'accra',
    };
    if (keyMap[e.key]) {
      engine.selectNode(keyMap[e.key]);
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      const idx = engine.state.selectedNode ? nodeOrder.indexOf(engine.state.selectedNode) : -1;
      engine.selectNode(nodeOrder[(idx + 1) % nodeOrder.length]);
    } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      const idx = engine.state.selectedNode ? nodeOrder.indexOf(engine.state.selectedNode) : 0;
      engine.selectNode(nodeOrder[(idx - 1 + nodeOrder.length) % nodeOrder.length]);
    } else if (e.key === 'Escape') {
      document.getElementById('help-modal')?.classList.add('hidden');
      engine.selectNode(null);
    } else if (e.key === 'm' || e.key === 'M') {
      gameAudio.toggleMute();
      hud.render(engine.state);
    } else if (e.key === 'Enter' && engine.state.activeEvent) {
      e.preventDefault();
      const first = engine.state.activeEvent.choices[0];
      if (first) engine.resolveEventChoice(first.id);
    } else if (e.key === 'Enter' && !engine.state.activeEvent) {
      e.preventDefault();
      engine.advanceTerm();
    }
  });

  // Expose deterministic window.game handle for pf-inspect and pf-playtest
  window.game = {
    get state() {
      const s = engine.state;
      return {
        screen: s.screen,
        score: s.score,
        lives: Math.max(0, 100 - s.foreignDebt),
        player: {
          term: s.term,
          treasury: s.treasury,
          sovereignGrowth: s.sovereignGrowth,
          foreignDebt: s.foreignDebt,
          selectedNode: s.selectedNode,
        },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        mapScene.update(i * 16.67, 16.67);
      }
    },
    pause() {
      game.loop.sleep();
    },
    resume() {
      game.loop.wake();
    },
    selectNode(nodeId: NodeId | null) {
      engine.selectNode(nodeId);
    },
    advanceTerm() {
      engine.advanceTerm();
    },
  };
}

void bootstrap();
