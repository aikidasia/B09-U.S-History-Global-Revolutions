import Phaser from 'phaser';
import { MOVEMENT_ORDER } from './data/campaignData';
import { MapScene } from './scenes/MapScene';
import { AudioSystem } from './systems/AudioSystem';
import { CampaignEngine } from './systems/CampaignEngine';
import { MovementId, ResourceType, TownId } from './types';
import { EditorialUI } from './ui/EditorialUI';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const audio = new AudioSystem();
  void audio.preload();

  const engine = new CampaignEngine();
  engine.on('sfx', (name) => audio.play(name));

  const mapScene = new MapScene();
  mapScene.bindEngine(engine);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#2b2118',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR'
    },
    scene: [mapScene]
  });

  // Handle WebGL context loss gracefully
  game.events.once(Phaser.Core.Events.READY, () => {
    game.canvas?.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    });
  });

  new EditorialUI(engine, audio);

  // Expose deterministic window.game handle for playtesting & inspection
  const syncWindowState = () => {
    const snap = engine.getSnapshot();
    const billsPassed = MOVEMENT_ORDER.filter((m) => snap.bills[m].passed).length;
    const selTown = snap.selectedTownId ? snap.towns[snap.selectedTownId] : null;
    if (window.game) {
      window.game.state = {
        screen: snap.screen,
        score: snap.score,
        lives: Math.max(0, Math.min(snap.reputation, snap.unity)),
        week: snap.week,
        reputation: snap.reputation,
        unity: snap.unity,
        billsPassed,
        totalSignatures: snap.totalSignatures,
        player: {
          x: selTown ? Math.round(selTown.xNorm * 1000) : 500,
          y: selTown ? Math.round(selTown.yNorm * 1000) : 500,
          selectedTown: snap.selectedTownId
        }
      };
    }
  };

  window.game = {
    state: {
      screen: 'title',
      score: 0,
      lives: 68,
      week: 1,
      reputation: 68,
      unity: 72,
      billsPassed: 0,
      totalSignatures: 360,
      player: { x: 418, y: 465, selectedTown: 'seneca_falls' }
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        game.step(performance.now() + i * 16.67, 16.67);
      }
      syncWindowState();
    },
    pause() {
      game.scene.pause('MapScene');
    },
    resume() {
      game.scene.resume('MapScene');
    },
    selectTown(townId: TownId) {
      engine.selectTown(townId);
    },
    allocate(townId: TownId, resource: ResourceType, movement: MovementId) {
      return engine.allocateResource(townId, resource, movement);
    },
    advanceWeek() {
      engine.advanceWeek();
    },
    resolveEventChoice(choiceIndex: number) {
      engine.resolveEventChoice(choiceIndex);
    }
  };

  engine.on('stateChanged', syncWindowState);
  syncWindowState();
}

void bootstrap();
