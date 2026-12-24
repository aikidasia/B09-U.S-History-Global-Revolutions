import Phaser from 'phaser';
import { CampaignEngine } from './state/campaignEngine';
import { SoundManager } from './audio/soundManager';
import { HudController } from './ui/hudController';
import { MapScene } from './scenes/MapScene';

async function bootstrap(): Promise<void> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font load errors and proceed with fallback serif
    }
  }

  const engine = new CampaignEngine();
  const sound = new SoundManager();
  const mapScene = new MapScene();

  const hud = new HudController(engine, sound, () => {
    mapScene.fitMapToViewport();
  });

  mapScene.bindExternal(engine, sound, () => {
    hud.markSceneReady();
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#e9dcc0',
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
  game.events.once(Phaser.Core.Events.READY, () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Register deterministic window.game handle for playtesting and inspection
  const syncWindowHandle = () => {
    const snap = engine.getSnapshot();
    window.game = {
      state: {
        screen: snap.screen,
        score: snap.score,
        lives: Math.max(0, snap.maxTurns - snap.turn + 1),
        player: {
          turn: snap.turn,
          phase: snap.phase,
          funds: snap.funds,
          ratifiedCount: snap.ratifiedCount,
          federalPressure: snap.federalPressure,
          selectedStateId: snap.selectedStateId,
        },
      },
      sim(seconds: number) {
        engine.sim(seconds);
      },
      pause() {
        game.scene.pause('MapScene');
      },
      resume() {
        game.scene.resume('MapScene');
      },
      startCampaign() {
        engine.startCampaign();
      },
      selectState(stateId: string | null) {
        engine.selectState(stateId);
      },
      advanceTurn() {
        engine.advanceTurn();
      },
    };
  };

  engine.on('stateChanged', syncWindowHandle);
  syncWindowHandle();
}

void bootstrap();
