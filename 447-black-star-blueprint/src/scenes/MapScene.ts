import Phaser from 'phaser';
import { REGIONS } from '../data/gameData';
import type { GameEngine } from '../sim/engine';
import type { NodeId, SimState } from '../types';

interface NodeVisual {
  id: NodeId;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Sprite;
  ring: Phaser.GameObjects.Graphics;
  plate: Phaser.GameObjects.Graphics;
  label: Phaser.GameObjects.Text;
  stagePip: Phaser.GameObjects.Text;
}

interface ShipVisual {
  gfx: Phaser.GameObjects.Graphics;
  t: number;
  speed: number;
  dir: 1 | -1;
  laneY: number;
}

export class MapScene extends Phaser.Scene {
  private engine!: GameEngine;
  private onReadyCallback?: () => void;

  private mapImg!: Phaser.GameObjects.Image;
  private powerLinesGfx!: Phaser.GameObjects.Graphics;
  private oceanGfx!: Phaser.GameObjects.Graphics;
  private nodes: Partial<Record<NodeId, NodeVisual>> = {};
  private ships: ShipVisual[] = [];

  private mapScale = 1;
  private mapLeft = 0;
  private mapTop = 0;
  private mapW = 2048;
  private mapH = 1024;
  private animClock = 0;

  // Bound listener refs for clean teardown
  private onResizeBound?: (gameSize: Phaser.Structs.Size) => void;
  private onStateChangedBound?: (state: SimState) => void;
  private onNodeUpgradedBound?: (nodeId: NodeId, newStage: number) => void;
  private onFloatingTextBound?: (nodeId: NodeId, text: string, color: string) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindEngine(engine: GameEngine, onReady?: () => void): void {
    this.engine = engine;
    this.onReadyCallback = onReady;
  }

  preload(): void {
    if (!this.textures.exists('ghana_map')) {
      this.load.image('ghana_map', 'assets/backgrounds/ghana_map.png');
    }
    if (!this.textures.exists('node_dam')) {
      this.load.spritesheet('node_dam', 'assets/sprites/node_dam_4x1.png', {
        frameWidth: 256,
        frameHeight: 256,
      });
    }
    if (!this.textures.exists('node_cocoa')) {
      this.load.spritesheet('node_cocoa', 'assets/sprites/node_cocoa_4x1.png', {
        frameWidth: 256,
        frameHeight: 256,
      });
    }
    if (!this.textures.exists('node_port')) {
      this.load.spritesheet('node_port', 'assets/sprites/node_port_4x1.png', {
        frameWidth: 512,
        frameHeight: 512,
      });
    }
    if (!this.textures.exists('node_school')) {
      this.load.spritesheet('node_school', 'assets/sprites/node_school_4x1.png', {
        frameWidth: 512,
        frameHeight: 512,
      });
    }
    if (!this.textures.exists('node_accra')) {
      this.load.spritesheet('node_accra', 'assets/sprites/node_accra_4x1.png', {
        frameWidth: 512,
        frameHeight: 512,
      });
    }
  }

  create(): void {
    this.nodes = {};
    this.ships = [];
    this.animClock = 0;

    // Base Ghana painted map
    this.mapImg = this.add.image(0, 0, 'ghana_map').setOrigin(0.5, 0.5).setDepth(0);

    // Subtle animated ocean waves & power transmission lines layer
    this.oceanGfx = this.add.graphics().setDepth(2);
    this.powerLinesGfx = this.add.graphics().setDepth(4);

    // Animated Atlantic merchant ships sailing near Tema/Takoradi coast
    for (let i = 0; i < 3; i++) {
      const gfx = this.add.graphics().setDepth(5);
      this.drawShipGraphic(gfx, i % 2 === 0 ? 0xc22d2d : 0x1b7f8e);
      this.ships.push({
        gfx,
        t: i * 0.34,
        speed: 0.022 + i * 0.006,
        dir: i % 2 === 0 ? 1 : -1,
        laneY: 0.90 + i * 0.025,
      });
    }

    // Create 5 interactive region nodes
    (Object.keys(REGIONS) as NodeId[]).forEach((id) => {
      this.createRegionNode(id);
    });

    // Clicking empty map clears selection
    this.input.on('pointerdown', (_pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      if (currentlyOver.length === 0 && this.engine?.state.screen === 'playing') {
        this.engine.selectNode(null);
      }
    });

    // Layout once now & on resize
    this.layoutScene(this.scale.width, this.scale.height);

    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);

    if (this.engine) {
      this.onStateChangedBound = (s: SimState) => this.syncFromState(s);
      this.onNodeUpgradedBound = (nodeId: NodeId) => this.playUpgradePulse(nodeId);
      this.onFloatingTextBound = (nodeId: NodeId, text: string, color: string) =>
        this.spawnFloatingText(nodeId, text, color);

      this.engine.on('stateChanged', this.onStateChangedBound);
      this.engine.on('nodeUpgraded', this.onNodeUpgradedBound);
      this.engine.on('floatingText', this.onFloatingTextBound);
      this.syncFromState(this.engine.state);
    }

    this.events.once('shutdown', () => this.cleanupListeners());
    this.events.once('destroy', () => this.cleanupListeners());

    if (this.onReadyCallback) {
      this.onReadyCallback();
    }
  }

  private cleanupListeners(): void {
    if (this.onResizeBound) {
      this.scale.off('resize', this.onResizeBound);
      this.onResizeBound = undefined;
    }
    if (this.engine) {
      if (this.onStateChangedBound) this.engine.off('stateChanged', this.onStateChangedBound);
      if (this.onNodeUpgradedBound) this.engine.off('nodeUpgraded', this.onNodeUpgradedBound);
      if (this.onFloatingTextBound) this.engine.off('floatingText', this.onFloatingTextBound);
    }
  }

  private drawShipGraphic(gfx: Phaser.GameObjects.Graphics, hullColor: number): void {
    gfx.clear();
    // Tiny stylized mid-century cargo freighter
    gfx.fillStyle(0x161d18, 0.35);
    gfx.fillEllipse(0, 5, 28, 7);
    gfx.fillStyle(hullColor, 1);
    gfx.fillRoundedRect(-12, -2, 24, 7, 3);
    gfx.fillStyle(0xfbf4e4, 1);
    gfx.fillRect(-5, -8, 10, 6);
    gfx.fillStyle(0xe6ad1e, 1);
    gfx.fillRect(-2, -12, 4, 4);
  }

  private createRegionNode(id: NodeId): void {
    const def = REGIONS[id];
    const container = this.add.container(0, 0).setDepth(10);

    const ring = this.add.graphics();
    const sprite = this.add
      .sprite(0, 0, def.textureKey, 0)
      .setOrigin(0.5, 0.96);

    const plate = this.add.graphics();
    const label = this.add
      .text(0, 14, def.shortName, {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '15px',
        color: '#fbf4e4',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);

    const stagePip = this.add
      .text(0, 30, 'Stage 1/3', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '11px',
        color: '#e6ad1e',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);

    container.add([ring, sprite, plate, label, stagePip]);

    // Generous interactive hit area for comfortable touch & mouse clicks
    const hitArea = new Phaser.Geom.Circle(0, -34, 68);
    container.setInteractive(hitArea, Phaser.Geom.Circle.Contains);
    container.input!.cursor = 'pointer';

    container.on('pointerdown', () => {
      if (this.engine?.state.screen === 'playing') {
        this.engine.selectNode(id);
      }
    });

    container.on('pointerover', () => {
      this.tweens.add({
        targets: sprite,
        scaleX: this.getNodeSpriteScale() * 1.07,
        scaleY: this.getNodeSpriteScale() * 1.07,
        duration: 120,
        ease: 'Quad.easeOut',
      });
    });

    container.on('pointerout', () => {
      this.tweens.add({
        targets: sprite,
        scaleX: this.getNodeSpriteScale(),
        scaleY: this.getNodeSpriteScale(),
        duration: 120,
        ease: 'Quad.easeOut',
      });
    });

    this.nodes[id] = { id, container, sprite, ring, plate, label, stagePip };
    this.redrawLabelPlate(this.nodes[id]!, false);
  }

  private getNodeSpriteScale(): number {
    // All 5 spritesheets have ~250px opaque subject width regardless of 256 or 512 frame cell
    const base = Math.max(0.42, Math.min(0.86, this.mapScale * 0.92));
    return base;
  }

  private redrawLabelPlate(nv: NodeVisual, selected: boolean): void {
    const w = Math.max(114, nv.label.width + 24);
    nv.plate.clear();
    nv.plate.fillStyle(0x161d18, selected ? 0.96 : 0.86);
    nv.plate.fillRoundedRect(-w / 2, 2, w, 38, 8);
    nv.plate.lineStyle(2, selected ? 0xe6ad1e : 0x4e6656, 1);
    nv.plate.strokeRoundedRect(-w / 2, 2, w, 38, 8);

    nv.ring.clear();
    if (selected) {
      nv.ring.lineStyle(4, 0xe6ad1e, 0.95);
      nv.ring.strokeEllipse(0, -14, 128 * this.getNodeSpriteScale(), 64 * this.getNodeSpriteScale());
      nv.ring.lineStyle(2, 0xfbf4e4, 0.65);
      nv.ring.strokeEllipse(0, -14, 146 * this.getNodeSpriteScale(), 74 * this.getNodeSpriteScale());
    } else {
      nv.ring.lineStyle(2, 0xe6ad1e, 0.35);
      nv.ring.strokeEllipse(0, -14, 114 * this.getNodeSpriteScale(), 56 * this.getNodeSpriteScale());
    }
  }

  private mapToWorld(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapLeft + nx * this.mapW * this.mapScale,
      y: this.mapTop + ny * this.mapH * this.mapScale,
    };
  }

  public layoutScene(viewW: number, viewH: number): void {
    if (!this.mapImg) return;
    // Cover-fit map so no letterboxing while keeping all 5 nodes well inside viewport
    const scaleX = viewW / this.mapW;
    const scaleY = viewH / this.mapH;
    this.mapScale = Math.max(scaleX, scaleY);

    this.mapImg.setPosition(viewW / 2, viewH / 2);
    this.mapImg.setScale(this.mapScale);

    this.mapLeft = viewW / 2 - (this.mapW * this.mapScale) / 2;
    this.mapTop = viewH / 2 - (this.mapH * this.mapScale) / 2;

    const spriteScale = this.getNodeSpriteScale();
    const compact = viewH < 460 || viewW < 860;

    // Safe vertical band for nodes so they never hide under top HUD or bottom buttons
    const topSafe = compact ? 74 : 96;
    const bottomSafe = compact ? viewH - 58 : viewH - 84;
    const leftSafe = 78;
    const rightSafe = viewW - 78;

    (Object.keys(REGIONS) as NodeId[]).forEach((id) => {
      const def = REGIONS[id];
      const nv = this.nodes[id];
      if (!nv) return;
      const pos = this.mapToWorld(def.mapX, def.mapY);
      const cx = Phaser.Math.Clamp(pos.x, leftSafe, rightSafe);
      const cy = Phaser.Math.Clamp(pos.y, topSafe + 40, bottomSafe);
      nv.container.setPosition(cx, cy);
      nv.sprite.setScale(spriteScale);
      nv.label.setFontSize(compact ? '13px' : '15px');
      nv.stagePip.setFontSize(compact ? '10px' : '11px');
      this.redrawLabelPlate(nv, this.engine?.state.selectedNode === id);
    });
  }

  public syncFromState(state: SimState): void {
    (Object.keys(REGIONS) as NodeId[]).forEach((id) => {
      const nv = this.nodes[id];
      if (!nv) return;
      const stage = state.stages[id];
      nv.sprite.setFrame(stage);
      nv.stagePip.setText(`Stage ${stage + 1}/3`);
      this.redrawLabelPlate(nv, state.selectedNode === id);
    });
  }

  private playUpgradePulse(nodeId: NodeId): void {
    const nv = this.nodes[nodeId];
    if (!nv) return;
    const base = this.getNodeSpriteScale();
    this.tweens.add({
      targets: nv.sprite,
      scaleX: base * 1.22,
      scaleY: base * 1.22,
      duration: 180,
      yoyo: true,
      ease: 'Back.easeOut',
    });
  }

  private spawnFloatingText(nodeId: NodeId, text: string, color: string): void {
    const nv = this.nodes[nodeId];
    if (!nv) return;
    const popup = this.add
      .text(nv.container.x, nv.container.y - 60, text, {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '18px',
        color,
        stroke: '#161d18',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(30);

    this.tweens.add({
      targets: popup,
      y: popup.y - 46,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.easeOut',
      onComplete: () => popup.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animClock += dt;

    // 1. Animate Atlantic cargo ships
    for (const ship of this.ships) {
      ship.t = (ship.t + ship.speed * dt) % 1;
      const nx = ship.dir === 1 ? 0.08 + ship.t * 0.84 : 0.92 - ship.t * 0.84;
      const bob = Math.sin(this.animClock * 2.5 + ship.t * 14) * 2.5;
      const pos = this.mapToWorld(nx, ship.laneY);
      ship.gfx.setPosition(pos.x, pos.y + bob);
      ship.gfx.setScale(ship.dir * Math.max(0.75, this.mapScale * 0.9), Math.max(0.75, this.mapScale * 0.9));
    }

    // 2. Subtle ocean shimmer ripples
    this.oceanGfx.clear();
    this.oceanGfx.lineStyle(2, 0xffffff, 0.22);
    for (let i = 0; i < 7; i++) {
      const nx = 0.1 + i * 0.13 + Math.sin(this.animClock * 0.8 + i) * 0.015;
      const ny = 0.89 + (i % 2) * 0.04;
      const p = this.mapToWorld(nx, ny);
      const len = 24 + Math.sin(this.animClock * 2 + i) * 8;
      this.oceanGfx.lineBetween(p.x - len / 2, p.y, p.x + len / 2, p.y);
    }

    // 3. Pulsing Hydroelectric Transmission Lines from Akosombo Dam to Cocoa Belt & Accra
    this.powerLinesGfx.clear();
    const dam = this.nodes.dam;
    const cocoa = this.nodes.cocoa;
    const accra = this.nodes.accra;
    if (dam && cocoa && accra && this.engine) {
      const mw = this.engine.state.electricity;
      const alpha = Math.min(0.85, 0.25 + mw / 110);
      const lineWidth = mw >= 35 ? 3 : 2;
      this.powerLinesGfx.lineStyle(lineWidth, 0xe6ad1e, alpha);
      this.powerLinesGfx.lineBetween(dam.container.x, dam.container.y - 20, cocoa.container.x, cocoa.container.y - 20);
      this.powerLinesGfx.lineBetween(dam.container.x, dam.container.y - 20, accra.container.x, accra.container.y - 20);

      // Travelling energy sparks along transmission lines
      const pulseT = (this.animClock * (0.45 + mw * 0.008)) % 1;
      const sx1 = Phaser.Math.Linear(dam.container.x, cocoa.container.x, pulseT);
      const sy1 = Phaser.Math.Linear(dam.container.y - 20, cocoa.container.y - 20, pulseT);
      const sx2 = Phaser.Math.Linear(dam.container.x, accra.container.x, pulseT);
      const sy2 = Phaser.Math.Linear(dam.container.y - 20, accra.container.y - 20, pulseT);
      this.powerLinesGfx.fillStyle(0xfff3b0, 0.95);
      this.powerLinesGfx.fillCircle(sx1, sy1, 4.5);
      this.powerLinesGfx.fillCircle(sx2, sy2, 4.5);
    }
  }
}
