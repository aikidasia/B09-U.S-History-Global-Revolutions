import Phaser from 'phaser';
import { GameSimulation } from './simulation';
import { UIController } from './ui';
import { MapScene } from './scenes/MapScene';
import type { ToolId } from './types';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => any } })?.renderNodes;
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

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const sim = new GameSimulation();
  const ui = new UIController(sim);
  ui.render(sim.getSnapshot());

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#F4ECD8',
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
    scene: [MapScene],
  };

  const game = new Phaser.Game(config);
  game.scene.start('MapScene', { sim, ui });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for pf-playtest & debugging
  window.game = {
    get state() {
      const snap = sim.getSnapshot();
      return {
        ...snap,
        lives: 1,
        player: {
          tool: sim.selectedTool,
          treasury: sim.treasury,
        },
      };
    },
    sim(seconds: number) {
      const stepDt = 1 / 30;
      let rem = Math.max(0, seconds);
      while (rem > 0) {
        const dt = Math.min(stepDt, rem);
        sim.step(dt);
        rem -= dt;
      }
      ui.render(sim.getSnapshot());
    },
    pause() {
      sim.paused = true;
      ui.render(sim.getSnapshot());
    },
    resume() {
      sim.paused = false;
      ui.render(sim.getSnapshot());
    },
    startGame() {
      sim.startGame();
      ui.render(sim.getSnapshot());
    },
    selectTool(tool: ToolId) {
      sim.setTool(tool);
      ui.render(sim.getSnapshot());
    },
    clickTile(col: number, row: number) {
      return sim.clickTile(col, row);
    },
    repairDamagedLock() {
      return sim.repairDamagedLock();
    },
  };
}

boot();
