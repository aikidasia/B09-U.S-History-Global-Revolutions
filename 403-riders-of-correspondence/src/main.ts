import Phaser from 'phaser';
import { BoycottSim } from './sim/BoycottSim';
import { MapScene } from './scenes/MapScene';
import { BroadsideUI } from './ui/BroadsideUI';
import { gameAudio } from './audio';
import type { DispatchMode, GameHandle } from './types';

async function bootstrap(): Promise<void> {
  // Ensure offline Spectral font is ready before Phaser renders port labels
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Fallback safely to Georgia serif
    }
  }

  void gameAudio.preload();

  const sim = new BoycottSim();
  const ui = new BroadsideUI(sim);
  const mapScene = new MapScene();

  mapScene.bindExternal(sim, {
    onHoverPort: (port, sx, sy) => ui.showTooltip(port, sx, sy),
    onSceneReady: () => ui.markSceneReady(),
  });

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#221810',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
  };

  const game = new Phaser.Game(config);

  // WebGL context lost safeguard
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

  // Expose deterministic window.game handle for playtesting & debugging
  const handle: GameHandle = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      sim.step(seconds);
      ui.syncHud();
    },
    pause() {
      sim.paused = true;
    },
    resume() {
      sim.paused = false;
    },
    start() {
      ui.startFromTitle();
    },
    dispatch(fromId: string, toId: string, mode?: DispatchMode) {
      return sim.dispatchRider(fromId, toId, mode);
    },
    setMode(mode: DispatchMode) {
      sim.setDispatchMode(mode);
    },
    nextStage() {
      sim.startStage(sim.stageIndex + 1);
      ui.syncHud();
    },
    restart() {
      ui.startFromTitle();
    },
  };

  window.game = handle;
}

void bootstrap();
