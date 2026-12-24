import Phaser from 'phaser';
import { CampaignSim } from './systems/simulation';
import { MarchAudio } from './systems/audio';
import { HudController } from './ui/hud';
import { MarchScene } from './scenes/MarchScene';

// Phaser 4 TileSprite hardware-repeat UV patch (prevents 1px mipmap seams)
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

async function bootstrap(): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const sim = new CampaignSim();
  const audio = new MarchAudio();
  void audio.preload();

  const hud = new HudController(sim, audio);
  const marchScene = new MarchScene();
  marchScene.bindSystems(sim, audio, () => {
    hud.setSceneReady();
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#d8a256',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: (bootedGame: Phaser.Game) => {
        enableTileSpriteHardwareRepeat(bootedGame);
        const canvas = bootedGame.canvas;
        if (canvas) {
          canvas.addEventListener('webglcontextlost', (ev) => {
            ev.preventDefault();
          });
        }
      },
    },
    scene: [marchScene],
  });

  // Deterministic debug & playtest handle
  window.game = {
    get state() {
      const s = sim.state;
      return {
        screen: s.screen === 'victory' ? 'gameover' : s.screen,
        score: s.score,
        lives: Math.max(0, Math.ceil(s.morale / 25)),
        player: {
          x: Math.round(s.miles),
          y: 0,
          miles: Math.round(s.miles * 10) / 10,
        },
        day: s.day,
        morale: Math.round(s.morale),
        discipline: Math.round(s.discipline),
        rations: Math.round(s.rations * 10) / 10,
        khadi: Math.round(s.khadi),
        press: Math.round(s.press),
        coalition: s.coalition,
        spinningCircles: s.spinningCircles,
        pace: s.pace,
        weather: s.weather,
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds * 20));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      hud.render(sim.state);
    },
    pause() {
      sim.pause();
    },
    resume() {
      sim.resume();
    },
    startNewGame() {
      sim.startNewGame();
    },
  };

  // Expose game instance for clean inspection if needed
  (window as unknown as { __phaserGame?: Phaser.Game }).__phaserGame = game;
}

void bootstrap();
