import Phaser from 'phaser';
import { MapScene } from './scenes/MapScene';
import { StrategyAudio } from './systems/audio';
import { CampaignSimulation } from './systems/simulation';
import { HudController } from './ui/HudController';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback serif if font loading is interrupted
    }
  }

  const sim = new CampaignSimulation();
  const audio = new StrategyAudio();
  const hud = new HudController(sim, audio);
  const mapScene = new MapScene();

  mapScene.bindSimulation(sim, () => {
    hud.setMapReady();
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1a2d33',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
  });

  // WebGL context loss safeguard
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (ev) => {
        ev.preventDefault();
      });
    }
  });

  // Expose deterministic state & test handle on window.game
  const buildPublicState = () => {
    const st = sim.state;
    const controlledRegions = sim.getControlledRegions('liberation').length;
    const diversifiedRegions = sim.getDiversifiedCount();
    return {
      screen: st.screen,
      score: st.score,
      lives: controlledRegions,
      year: st.year,
      ap: st.ap,
      food: st.food,
      morale: st.morale,
      leverage: st.leverage,
      controlledRegions,
      diversifiedRegions,
      canProclaim: st.canProclaimIndependence,
      player: { x: 0.65, y: 0.32 },
    };
  };

  window.game = {
    get state() {
      return buildPublicState();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        mapScene.update(performance.now(), 16.667);
      }
    },
    pause() {
      game.scene.pause('MapScene');
    },
    resume() {
      game.scene.resume('MapScene');
    },
    startCampaign() {
      sim.startNewCampaign();
    },
    endTurn() {
      sim.endTurn();
    },
    selectRegion(id: string) {
      sim.selectRegion(id);
    },
  };
}

void bootstrap();
