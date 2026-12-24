import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import {
  DistrictParcel,
  OverlayMode,
  ZoningTool,
} from '../types';
import { GRID_COLS, GRID_ROWS, MetroSimulation } from '../sim/simulation';

interface MovingVehicle {
  t: number;
  speed: number;
  dir: 1 | -1;
  branch: 'ew' | 'ns';
  color: number;
}

export class MetroMapScene extends Phaser.Scene {
  private sim!: MetroSimulation;
  private bus!: EventEmitter;
  private overlayMode: OverlayMode = 'zoning';
  private activeTool: ZoningTool = 'inspect';
  private selectedParcelId: string | null = 'p_2_2';
  private hoveredParcelId: string | null = null;

  private bgImage!: Phaser.GameObjects.Image;
  private overlayGfx!: Phaser.GameObjects.Graphics;
  private corridorGfx!: Phaser.GameObjects.Graphics;
  private reticleGfx!: Phaser.GameObjects.Graphics;
  private vehicleGfx!: Phaser.GameObjects.Graphics;
  private parcelSprites = new Map<string, Phaser.GameObjects.Image>();
  private parcelLabels = new Map<string, Phaser.GameObjects.Text>();
  private vehicles: MovingVehicle[] = [];

  // Isometric layout metrics (computed dynamically on resize)
  private tileW = 112;
  private tileH = 56;
  private originX = 640;
  private originY = 180;

  private onResizeBound?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MetroMapScene' });
  }

  public bindContext(sim: MetroSimulation, bus: EventEmitter): void {
    this.sim = sim;
    this.bus = bus;
  }

  public preload(): void {
    this.load.image('bg_drafting', 'assets/backgrounds/drafting_map_bg.png');
    this.load.image('spr_downtown', 'assets/sprites/downtown_core.png');
    this.load.image('spr_inner_ring', 'assets/sprites/inner_ring_neighborhood.png');
    this.load.image('spr_suburban', 'assets/sprites/suburban_tract.png');
    this.load.image('spr_commercial', 'assets/sprites/commercial_enterprise.png');
    this.load.image('spr_transit', 'assets/sprites/transit_station.png');
    this.load.image('spr_highway', 'assets/sprites/highway_interchange.png');
  }

  public create(): void {
    this.parcelSprites.clear();
    this.parcelLabels.clear();
    this.selectedParcelId = 'p_2_2';
    this.hoveredParcelId = null;

    // Drafting table background
    this.bgImage = this.add.image(0, 0, 'bg_drafting').setOrigin(0.5, 0.5).setDepth(0);

    // Layered architectural graphics
    this.overlayGfx = this.add.graphics().setDepth(2);
    this.corridorGfx = this.add.graphics().setDepth(4);
    this.vehicleGfx = this.add.graphics().setDepth(18);
    this.reticleGfx = this.add.graphics().setDepth(20);

    // Create ambient transit trains / highway commuter vehicles
    this.vehicles = [
      { t: 0.08, speed: 0.12, dir: 1, branch: 'ew', color: 0x1d64ab },
      { t: 0.42, speed: 0.12, dir: -1, branch: 'ew', color: 0x1d64ab },
      { t: 0.76, speed: 0.12, dir: 1, branch: 'ew', color: 0x1d64ab },
      { t: 0.22, speed: 0.14, dir: 1, branch: 'ns', color: 0x1d64ab },
      { t: 0.68, speed: 0.14, dir: -1, branch: 'ns', color: 0x1d64ab },
    ];

    // Pointer interaction for isometric grid picking
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const hit = this.pickParcelAt(pointer.x, pointer.y);
      const nextId = hit ? hit.id : null;
      if (nextId !== this.hoveredParcelId) {
        this.hoveredParcelId = nextId;
        this.drawReticle();
      }
    });

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      const hit = this.pickParcelAt(pointer.x, pointer.y);
      if (!hit) return;
      this.selectedParcelId = hit.id;
      this.bus.emit('parcel:clicked', { parcel: hit, tool: this.activeTool });
      this.drawReticle();
    });

    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
    });

    this.layoutScene(this.scale.width, this.scale.height);
    this.refreshMap(false);
    this.bus.emit('scene:ready');
  }

  public setOverlay(mode: OverlayMode): void {
    this.overlayMode = mode;
    this.refreshMap(false);
  }

  public setTool(tool: ZoningTool): void {
    this.activeTool = tool;
  }

  public getSelectedParcelId(): string | null {
    return this.selectedParcelId;
  }

  public setSelectedParcelId(id: string | null): void {
    this.selectedParcelId = id;
    this.drawReticle();
  }

  private layoutScene(width: number, height: number): void {
    if (!this.bgImage) return;

    // Cover background seamlessly
    const scaleX = width / this.bgImage.width;
    const scaleY = height / this.bgImage.height;
    const bgScale = Math.max(scaleX, scaleY);
    this.bgImage.setPosition(width / 2, height / 2).setScale(bgScale);

    // Reserve clean visual space between left overlay panel and right policy dossier on desktop
    const isNarrow = width <= 780 || height <= 520;
    const leftMargin = isNarrow ? 175 : Math.min(255, width * 0.2);
    const rightMargin = isNarrow ? 24 : Math.min(330, width * 0.26);
    const topMargin = isNarrow ? 54 : 74;
    const bottomMargin = isNarrow ? 56 : 82;

    const availW = Math.max(280, width - leftMargin - rightMargin);
    const availH = Math.max(200, height - topMargin - bottomMargin);

    // Total isometric diamond bounding box is ((GRID_COLS + GRID_ROWS) / 2) * tileW wide
    // and ((GRID_COLS + GRID_ROWS) / 2) * tileH tall.
    const spanUnits = (GRID_COLS + GRID_ROWS) * 0.5; // 5.5
    const maxTileW = availW / (spanUnits + 0.55);
    const maxTileH = availH / (spanUnits + 0.85);
    this.tileW = Math.max(58, Math.min(138, Math.min(maxTileW, maxTileH * 2)));
    this.tileH = this.tileW * 0.5;

    const centerX = leftMargin + availW * 0.5;
    const centerY = topMargin + availH * 0.5;

    // Offset so the center of the 6x5 grid (col=2.5, row=2.0) sits squarely at (centerX, centerY)
    const centerIsoX = (2.5 - 2.0) * (this.tileW * 0.5);
    const centerIsoY = (2.5 + 2.0) * (this.tileH * 0.5);
    this.originX = centerX - centerIsoX;
    this.originY = centerY - centerIsoY;

    this.refreshMap(false);
  }

  private gridToScreen(col: number, row: number): { x: number; y: number } {
    return {
      x: this.originX + (col - row) * (this.tileW * 0.5),
      y: this.originY + (col + row) * (this.tileH * 0.5),
    };
  }

  private pickParcelAt(px: number, py: number): DistrictParcel | null {
    if (!this.sim) return null;
    const dx = px - this.originX;
    const dy = py - this.originY;
    const halfW = this.tileW * 0.5;
    const halfH = this.tileH * 0.5;
    const col = Math.round((dx / halfW + dy / halfH) * 0.5);
    const row = Math.round((dy / halfH - dx / halfW) * 0.5);

    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) {
      return null;
    }
    return this.sim.parcels.find((p) => p.col === col && p.row === row) ?? null;
  }

  public refreshMap(animateNew: boolean): void {
    if (!this.sim || !this.overlayGfx) return;

    this.overlayGfx.clear();
    this.corridorGfx.clear();

    const isHighway = this.sim.policies.infrastructure === 'highway';
    const highwayBuilt = isHighway && this.sim.year >= 1956;

    // 1. Draw Isometric Base & Overlay Diamond Plates
    for (const p of this.sim.parcels) {
      const pos = this.gridToScreen(p.col, p.row);
      const { fill, alpha, stroke, hatched } = this.getParcelOverlayStyle(p);
      this.drawDiamond(this.overlayGfx, pos.x, pos.y, this.tileW * 0.96, this.tileH * 0.96, fill, alpha, stroke, hatched);

      // Update or create sprite for developed parcels
      const texKey = this.getParcelTextureKey(p, isHighway, highwayBuilt);
      let spr = this.parcelSprites.get(p.id);

      if (texKey) {
        const depth = 6 + (p.col + p.row);
        const targetScale = (this.tileW * 0.92) / 256;
        if (!spr) {
          spr = this.add.image(pos.x, pos.y - this.tileH * 0.12, texKey).setOrigin(0.5, 0.58).setDepth(depth);
          this.parcelSprites.set(p.id, spr);
          if (animateNew) {
            spr.setScale(targetScale * 0.65).setAlpha(0.2);
            this.tweens.add({
              targets: spr,
              scaleX: targetScale,
              scaleY: targetScale,
              alpha: 1,
              duration: 240,
              ease: 'Back.easeOut',
            });
          } else {
            spr.setScale(targetScale).setAlpha(1);
          }
        } else {
          if (spr.texture.key !== texKey) {
            spr.setTexture(texKey);
            if (animateNew) {
              spr.setScale(targetScale * 0.78);
              this.tweens.add({
                targets: spr,
                scaleX: targetScale,
                scaleY: targetScale,
                duration: 200,
                ease: 'Back.easeOut',
              });
            } else {
              spr.setScale(targetScale);
            }
          } else {
            spr.setScale(targetScale);
          }
          spr.setPosition(pos.x, pos.y - this.tileH * 0.12).setDepth(depth).setVisible(true);
        }

        // Subtle tint cue on bisected/redlined blocks when inspecting redlining/wealth
        if (this.overlayMode === 'redlining' && p.holcGrade === 'D') {
          spr.setAlpha(0.82);
        } else if (p.isBisectedByHighway && this.overlayMode === 'infrastructure') {
          spr.setAlpha(0.76);
        } else {
          spr.setAlpha(1);
        }
      } else if (spr) {
        spr.setVisible(false);
      }

      // Concise overlay badge label (HOLC Grade or Equity $k)
      this.updateParcelLabel(p, pos.x, pos.y);
    }

    // 2. Draw Infrastructure Corridors (Transit Rail Line vs 1956 Interstate Highway)
    this.drawInfrastructureCorridors(isHighway, highwayBuilt);

    // 3. Draw Hover & Selection Reticle
    this.drawReticle();
  }

  private getParcelTextureKey(
    p: DistrictParcel,
    isHighway: boolean,
    highwayBuilt: boolean
  ): string | null {
    if (isHighway && highwayBuilt && p.hasHighwayInterchange) {
      return 'spr_highway';
    }
    if (!isHighway && p.hasTransitStation && p.zone !== 'downtown') {
      return 'spr_transit';
    }
    switch (p.zone) {
      case 'downtown':
        return 'spr_downtown';
      case 'inner_ring':
        return 'spr_inner_ring';
      case 'suburban':
        return 'spr_suburban';
      case 'commercial':
        return 'spr_commercial';
      case 'undeveloped':
      default:
        return null;
    }
  }

  private getParcelOverlayStyle(p: DistrictParcel): {
    fill: number;
    alpha: number;
    stroke: number;
    hatched: boolean;
  } {
    if (this.overlayMode === 'zoning') {
      switch (p.zone) {
        case 'downtown':
          return { fill: 0x236477, alpha: 0.32, stroke: 0x1b2d3e, hatched: false };
        case 'inner_ring':
          return { fill: 0xc45735, alpha: 0.28, stroke: 0x5c2b1a, hatched: false };
        case 'suburban':
          return { fill: 0x629260, alpha: 0.28, stroke: 0x2c4b2b, hatched: false };
        case 'commercial':
          return { fill: 0xd49b2a, alpha: 0.32, stroke: 0x6e4f12, hatched: false };
        case 'undeveloped':
        default:
          return { fill: 0xe6decb, alpha: 0.22, stroke: 0x7b8c99, hatched: false };
      }
    }

    if (this.overlayMode === 'redlining') {
      switch (p.holcGrade) {
        case 'A':
          return { fill: 0x2e8b57, alpha: 0.38, stroke: 0x1b5435, hatched: false };
        case 'B':
          return { fill: 0x2a7ab0, alpha: 0.34, stroke: 0x184b6e, hatched: false };
        case 'C':
          return { fill: 0xd9a834, alpha: 0.38, stroke: 0x7d5d14, hatched: false };
        case 'D':
        default:
          return { fill: 0xb83232, alpha: 0.44, stroke: 0x7c1515, hatched: true };
      }
    }

    if (this.overlayMode === 'infrastructure') {
      const isHighway = this.sim.policies.infrastructure === 'highway';
      if (p.isBisectedByHighway) {
        return { fill: 0xc93424, alpha: 0.5, stroke: 0x7a120a, hatched: true };
      }
      if (!isHighway && (p.hasTransitStation || p.isCorridor || p.col === 2)) {
        return { fill: 0x1d64ab, alpha: 0.34, stroke: 0x103b66, hatched: false };
      }
      if (isHighway && p.isCorridor) {
        return { fill: 0xd95b2b, alpha: 0.36, stroke: 0x7d2c10, hatched: false };
      }
      return { fill: 0xdcd4c0, alpha: 0.16, stroke: 0x7b8c99, hatched: false };
    }

    // 'wealth' heatmap ($4k -> $60k)
    const t = Phaser.Math.Clamp((p.homeEquity - 6) / 44, 0, 1);
    const fill =
      t < 0.25
        ? 0xb84032
        : t < 0.5
          ? 0xd98a36
          : t < 0.75
            ? 0x78a863
            : 0x1f7a5c;
    return { fill, alpha: 0.44, stroke: 0x1b2d3e, hatched: false };
  }

  private drawDiamond(
    gfx: Phaser.GameObjects.Graphics,
    cx: number,
    cy: number,
    w: number,
    h: number,
    fillColor: number,
    fillAlpha: number,
    strokeColor: number,
    hatched: boolean
  ): void {
    const hw = w * 0.5;
    const hh = h * 0.5;

    gfx.fillStyle(fillColor, fillAlpha);
    gfx.beginPath();
    gfx.moveTo(cx, cy - hh);
    gfx.lineTo(cx + hw, cy);
    gfx.lineTo(cx, cy + hh);
    gfx.lineTo(cx - hw, cy);
    gfx.closePath();
    gfx.fillPath();

    // Redlining / Displacement diagonal architectural hatching
    if (hatched) {
      gfx.lineStyle(1.4, strokeColor, 0.55);
      for (let step = -2; step <= 2; step++) {
        const frac = step * 0.22;
        const x1 = cx + frac * hw - hw * 0.38;
        const y1 = cy - hh * 0.38 + Math.abs(frac) * hh * 0.2;
        const x2 = cx + frac * hw + hw * 0.38;
        const y2 = cy + hh * 0.38 - Math.abs(frac) * hh * 0.2;
        gfx.lineBetween(x1, y1, x2, y2);
      }
    }

    gfx.lineStyle(1.25, strokeColor, 0.58);
    gfx.beginPath();
    gfx.moveTo(cx, cy - hh);
    gfx.lineTo(cx + hw, cy);
    gfx.lineTo(cx, cy + hh);
    gfx.lineTo(cx - hw, cy);
    gfx.closePath();
    gfx.strokePath();
  }

  private drawInfrastructureCorridors(isHighway: boolean, highwayBuilt: boolean): void {
    this.corridorGfx.setDepth(this.overlayMode === 'infrastructure' ? 16 : 4);
    const ewStart = this.gridToScreen(0, 2);
    const ewEnd = this.gridToScreen(GRID_COLS - 1, 2);
    const nsStart = this.gridToScreen(2, 0);
    const nsEnd = this.gridToScreen(2, GRID_ROWS - 1);

    if (!isHighway) {
      // Cobalt-Blue Public Transit Commuter Rail Line
      this.corridorGfx.lineStyle(5, 0x1d64ab, 0.82);
      this.corridorGfx.lineBetween(ewStart.x, ewStart.y, ewEnd.x, ewEnd.y);
      this.corridorGfx.lineBetween(nsStart.x, nsStart.y, nsEnd.x, nsEnd.y);

      // Inner white rail center stripe
      this.corridorGfx.lineStyle(1.5, 0xf5efe2, 0.9);
      this.corridorGfx.lineBetween(ewStart.x, ewStart.y, ewEnd.x, ewEnd.y);
      this.corridorGfx.lineBetween(nsStart.x, nsStart.y, nsEnd.x, nsEnd.y);

      // Station nodes
      for (const p of this.sim.parcels) {
        if (p.hasTransitStation) {
          const pos = this.gridToScreen(p.col, p.row);
          this.corridorGfx.fillStyle(0xf5efe2, 1);
          this.corridorGfx.fillCircle(pos.x, pos.y + this.tileH * 0.22, 5.5);
          this.corridorGfx.lineStyle(2.2, 0x1d64ab, 1);
          this.corridorGfx.strokeCircle(pos.x, pos.y + this.tileH * 0.22, 5.5);
        }
      }
    } else {
      // 1956 Interstate Highway Corridor (dashed blueprint plan before 1956, full bold vermilion expressway from 1956+)
      const alpha = highwayBuilt ? 0.9 : 0.45;
      const lineW = highwayBuilt ? 7 : 4;
      this.corridorGfx.lineStyle(lineW, 0xd44627, alpha);
      this.corridorGfx.lineBetween(ewStart.x, ewStart.y, ewEnd.x, ewEnd.y);
      this.corridorGfx.lineBetween(nsStart.x, nsStart.y, nsEnd.x, nsEnd.y);

      // Center asphalt lane stripe
      this.corridorGfx.lineStyle(1.5, 0xf7e7c8, alpha);
      this.corridorGfx.lineBetween(ewStart.x, ewStart.y, ewEnd.x, ewEnd.y);
      this.corridorGfx.lineBetween(nsStart.x, nsStart.y, nsEnd.x, nsEnd.y);
    }
  }

  private updateParcelLabel(p: DistrictParcel, x: number, y: number): void {
    let txt = this.parcelLabels.get(p.id);
    let labelStr = '';
    let bgColor = 'rgba(27,45,62,0.82)';

    if (this.overlayMode === 'redlining') {
      labelStr = p.holcGrade === 'D' ? 'D · REDLINED' : `GRADE ${p.holcGrade}`;
      bgColor = p.holcGrade === 'D' ? 'rgba(155,28,28,0.92)' : 'rgba(27,45,62,0.82)';
    } else if (this.overlayMode === 'wealth') {
      labelStr = `$${p.homeEquity.toFixed(0)}k`;
      bgColor = p.homeEquity < 15 ? 'rgba(155,44,32,0.9)' : 'rgba(26,84,62,0.88)';
    } else if (this.overlayMode === 'infrastructure' && p.isBisectedByHighway) {
      labelStr = 'BISECTED';
      bgColor = 'rgba(170,34,20,0.94)';
    }

    if (!labelStr) {
      if (txt) txt.setVisible(false);
      return;
    }

    if (!txt) {
      txt = this.add
        .text(x, y + this.tileH * 0.28, labelStr, {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '10px',
          fontStyle: 'bold',
          color: '#f5efe2',
          backgroundColor: bgColor,
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5, 0.5)
        .setDepth(22);
      this.parcelLabels.set(p.id, txt);
    } else {
      txt
        .setText(labelStr)
        .setBackgroundColor(bgColor)
        .setPosition(x, y + this.tileH * 0.28)
        .setVisible(true);
    }
  }

  private drawReticle(): void {
    if (!this.reticleGfx || !this.sim) return;
    this.reticleGfx.clear();

    if (this.hoveredParcelId && this.hoveredParcelId !== this.selectedParcelId) {
      const hp = this.sim.parcels.find((p) => p.id === this.hoveredParcelId);
      if (hp) {
        const pos = this.gridToScreen(hp.col, hp.row);
        this.drawDiamond(
          this.reticleGfx,
          pos.x,
          pos.y,
          this.tileW * 0.99,
          this.tileH * 0.99,
          0xffffff,
          0.12,
          0x1b2d3e,
          false
        );
      }
    }

    if (this.selectedParcelId) {
      const sp = this.sim.parcels.find((p) => p.id === this.selectedParcelId);
      if (sp) {
        const pos = this.gridToScreen(sp.col, sp.row);
        const hw = this.tileW * 0.51;
        const hh = this.tileH * 0.51;
        this.reticleGfx.lineStyle(3, 0x1b2d3e, 0.95);
        this.reticleGfx.beginPath();
        this.reticleGfx.moveTo(pos.x, pos.y - hh);
        this.reticleGfx.lineTo(pos.x + hw, pos.y);
        this.reticleGfx.lineTo(pos.x, pos.y + hh);
        this.reticleGfx.lineTo(pos.x - hw, pos.y);
        this.reticleGfx.closePath();
        this.reticleGfx.strokePath();
      }
    }
  }

  public update(_time: number, delta: number): void {
    if (!this.sim || !this.vehicleGfx) return;

    const dt = Math.min(0.05, delta / 1000);
    this.vehicleGfx.clear();

    const isHighway = this.sim.policies.infrastructure === 'highway';
    const ewStart = this.gridToScreen(0, 2);
    const ewEnd = this.gridToScreen(GRID_COLS - 1, 2);
    const nsStart = this.gridToScreen(2, 0);
    const nsEnd = this.gridToScreen(2, GRID_ROWS - 1);

    for (const v of this.vehicles) {
      v.t += v.speed * v.dir * dt * (isHighway ? 1.45 : 0.95);
      if (v.t > 1) {
        v.t = 1;
        v.dir = -1;
      } else if (v.t < 0) {
        v.t = 0;
        v.dir = 1;
      }

      const p1 = v.branch === 'ew' ? ewStart : nsStart;
      const p2 = v.branch === 'ew' ? ewEnd : nsEnd;
      const vx = Phaser.Math.Linear(p1.x, p2.x, v.t);
      const vy = Phaser.Math.Linear(p1.y, p2.y, v.t);

      if (!isHighway) {
        // Streamlined silver-and-cobalt commuter rail car
        this.vehicleGfx.fillStyle(0xf5efe2, 1);
        this.vehicleGfx.fillCircle(vx, vy, 4.2);
        this.vehicleGfx.lineStyle(2, 0x1d64ab, 1);
        this.vehicleGfx.strokeCircle(vx, vy, 4.2);
      } else {
        // 1950s highway commuter sedan dot
        this.vehicleGfx.fillStyle(0xd44627, 1);
        this.vehicleGfx.fillCircle(vx, vy, 3.4);
        this.vehicleGfx.lineStyle(1.2, 0xf5efe2, 1);
        this.vehicleGfx.strokeCircle(vx, vy, 3.4);
      }
    }
  }
}
