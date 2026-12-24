import Phaser from 'phaser';
import { SoundController } from './audio/soundController';
import { VersaillesScene } from './scenes/VersaillesScene';
import { EstatesSimulation } from './sim/simulation';
import type { ActionId, GameHandle, ProposalId } from './types';
import { HudController } from './ui/hudController';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed cleanly if font API rejects
    }
  }

  const sim = new EstatesSimulation();
  const sound = new SoundController();
  void sound.preload();

  const hud = new HudController(sim, sound);

  const canvasParent = document.getElementById('phaser-container')!;
  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: canvasParent,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#e7dcc6',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
      width: '100%',
      height: '100%',
    },
    scene: [VersaillesScene],
  };

  const game = new Phaser.Game(config);
  game.scene.start('VersaillesScene', { sim });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Expose deterministic window.game handle for playtesting and inspection
  const handle: GameHandle = {
    get state() {
      const snap = sim.getSnapshot();
      return {
        screen: snap.screen,
        score: snap.score,
        lives: snap.lives,
        player: {
          treasury: snap.treasury,
          breadPrice: snap.breadPrice,
          unrest: snap.unrest,
          session: snap.session,
          votingRule: snap.votingRule,
          actionsLeft: snap.actionsLeft,
          tennisCourtOath: snap.tennisCourtOath,
          communeActive: snap.communeActive,
          ending: snap.ending,
        },
      };
    },
    sim(seconds: number) {
      sim.step(seconds);
      hud.render(sim.getSnapshot());
    },
    pause() {
      sim.setPaused(true);
      game.scene.pause('VersaillesScene');
    },
    resume() {
      sim.setPaused(false);
      game.scene.resume('VersaillesScene');
    },
    startNewGame() {
      sim.startNewGame();
    },
    performAction(id: ActionId) {
      return sim.performAction(id);
    },
    callVote(id: ProposalId) {
      return sim.callVote(id);
    },
    getSnapshot() {
      return sim.getSnapshot();
    },
  };

  window.game = handle;
}

void bootstrap();
