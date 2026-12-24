import Phaser from 'phaser';

export const ANIM_KEYS = [
  'ranger_idle',
  'ranger_run',
  'ranger_stamp',
  'ranger_hurt',
  'baron_idle',
  'baron_walk',
] as const;

export type AnimKey = (typeof ANIM_KEYS)[number];

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  public preload(): void {
    // Load static environment & prop textures
    this.load.image('bg_terrain', 'assets/bg_terrain.png');
    this.load.image('factory_building', 'assets/factory_building.png');
    this.load.image('town_hall', 'assets/town_hall.png');
    this.load.image('pine_tree', 'assets/pine_tree.png');
    this.load.image('crate_batch', 'assets/crate_batch.png');
    this.load.image('forest_plot', 'assets/forest_plot.png');
    this.load.image('falling_log', 'assets/falling_log.png');
    this.load.image('charter_podium', 'assets/charter_podium.png');

    // Load animated character sprite packs
    for (const anim of ANIM_KEYS) {
      this.load.pack(`${anim}_pack`, `assets/${anim}/pack.json`);
    }
  }

  public create(): void {
    // Set REPEAT wrap mode on seamless terrain tile so hardware-repeat UV works without seams
    const terrainTex = this.textures.get('bg_terrain');
    if (terrainTex?.source?.[0]?.glTexture) {
      terrainTex.source[0].glTexture.wrapS = Phaser.Textures.WrapMode.REPEAT;
      terrainTex.source[0].glTexture.wrapT = Phaser.Textures.WrapMode.REPEAT;
    }

    this.scene.start('GameScene');
  }
}
