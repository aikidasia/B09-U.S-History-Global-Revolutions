import Phaser from 'phaser';
import { ShipyardScene } from './scenes/ShipyardScene';
import { gameStore } from './systems/gameStore';
import { HudController } from './ui/HudController';
import { StationId } from './types';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => any } })
    ?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite');
  const texturer = nodes?.getNode?.('TexturerTileSprite');
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (this: any, ctx: any, go: any, el: any) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f.u0 === 0 &&
      f.v0 === 1 &&
      f.u1 === 1 &&
      f.v1 === 0;
    submitter._renderOptions.wrapFrame = !hwRepeat;
    if (hwRepeat) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

let activeScene: ShipyardScene | null = null;

const hud = new HudController((station: StationId) => {
  if (activeScene) {
    activeScene.walkToStation(station);
  } else {
    gameStore.openModal(station);
  }
});

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: '#232c33',
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.NO_CENTER,
  },
  render: {
    antialias: true,
    mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
  },
  callbacks: {
    postBoot: enableTileSpriteHardwareRepeat,
  },
  scene: [ShipyardScene],
};

async function boot(): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready.catch(() => undefined);
  }
  const phaserGame = new Phaser.Game(config);
  phaserGame.events.once('shipyard-ready', () => {
    activeScene = phaserGame.scene.getScene('ShipyardScene') as ShipyardScene;
    hud.markSceneReady();
  });

  // WebGL context loss safety
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Deterministic debug & playtest handle
  window.game = {
    get state() {
      return gameStore.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        gameStore.tick(dt);
      }
    },
    pause() {
      gameStore.setPaused(true);
    },
    resume() {
      gameStore.setPaused(false);
    },
    startGame() {
      gameStore.startNewGame();
    },
    openStation(station: StationId) {
      gameStore.openModal(station);
    },
  };
}

void boot();
