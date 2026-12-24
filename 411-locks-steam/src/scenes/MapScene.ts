import Phaser from 'phaser';
import { ELEVATION_FEET, GRID_COLS, GRID_ROWS, PALETTE } from '../config';
import type { GameSimulation } from '../simulation';
import type { UIController } from '../ui';
import type { HubCity, TransportMode } from '../types';

interface BoardLayout {
  tileSize: number;
  originX: number;
  originY: number;
  boardW: number;
  boardH: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: GameSimulation;
  private ui!: UIController;

  private layout: BoardLayout = {
    tileSize: 56,
    originX: 40,
    originY: 80,
    boardW: 896,
    boardH: 504,
  };

  private bgTile!: Phaser.GameObjects.TileSprite;
  private staticGfx!: Phaser.GameObjects.Graphics;
  private dynamicGfx!: Phaser.GameObjects.Graphics;
  private hoverGfx!: Phaser.GameObjects.Graphics;

  private elevTexts: Phaser.GameObjects.Text[] = [];
  private waterLabels: Phaser.GameObjects.Text[] = [];
  private hubSprites = new Map<string, Phaser.GameObjects.Sprite>();
  private hubLabels = new Map<string, Phaser.GameObjects.Text>();
  private warehouseSprites: Phaser.GameObjects.Image[] = [];
  private vehicleSprites = new Map<number, Phaser.GameObjects.Image>();
  private popTexts = new Map<number, Phaser.GameObjects.Text>();

  private gridDirty = true;
  private pulseClock = 0;

  constructor() {
    super('MapScene');
  }

  init(data: { sim: GameSimulation; ui: UIController }): void {
    this.sim = data.sim;
    this.ui = data.ui;
    this.gridDirty = true;
  }

  preload(): void {
    this.load.image('parchment_tile', 'assets/backgrounds/parchment_tile.png');
    this.load.spritesheet('town_tiers', 'assets/sprites/town_tiers_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.image('canal_barge', 'assets/sprites/canal_barge.png');
    this.load.image('steamboat', 'assets/sprites/steamboat.png');
    this.load.image('wagon', 'assets/sprites/wagon.png');
    this.load.image('locomotive', 'assets/sprites/locomotive.png');
    this.load.image('warehouse', 'assets/sprites/warehouse.png');
  }

  create(): void {
    // Seamless parchment paper backdrop
    this.bgTile = this.add
      .tileSprite(0, 0, this.scale.width, this.scale.height, 'parchment_tile')
      .setOrigin(0, 0)
      .setDepth(0);

    this.staticGfx = this.add.graphics().setDepth(2);
    this.dynamicGfx = this.add.graphics().setDepth(12);
    this.hoverGfx = this.add.graphics().setDepth(24);

    // Elevation header labels & water body captions
    const elevDefs: Array<{ col: number; label: string }> = [
      { col: 2.5, label: 'LAKE ERIE PLATEAU • 570 FT' },
      { col: 7.5, label: 'GENESEE TERRACE • 420 FT' },
      { col: 11, label: 'MOHAWK • 220 FT' },
      { col: 14, label: 'HUDSON • 0 FT' },
    ];
    this.elevTexts = elevDefs.map((d) =>
      this.add
        .text(0, 0, d.label, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#2B2118',
          backgroundColor: 'rgba(244,236,216,0.82)',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5, 0)
        .setDepth(6)
        .setData('col', d.col)
    );

    this.waterLabels = [
      this.add
        .text(0, 0, 'LAKE ERIE', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'italic bold',
          color: '#F4ECD8',
        })
        .setOrigin(0.5, 0.5)
        .setAlpha(0.75)
        .setDepth(5)
        .setData('gridPos', { col: 3.1, row: 4.1 }),
      this.add
        .text(0, 0, 'HUDSON\nRIVER', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '10px',
          fontStyle: 'italic bold',
          color: '#F4ECD8',
          align: 'center',
        })
        .setOrigin(0.5, 0.5)
        .setAlpha(0.78)
        .setDepth(5)
        .setData('gridPos', { col: 14.5, row: 3.0 }),
    ];

    // Hub sprites & labels
    this.hubSprites.clear();
    this.hubLabels.clear();
    for (const hub of this.sim.hubs) {
      const spr = this.add
        .sprite(0, 0, 'town_tiers', hub.tier - 1)
        .setOrigin(0.5, 0.55)
        .setDepth(10);
      this.hubSprites.set(hub.id, spr);

      const lbl = this.add
        .text(0, 0, hub.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#2B2118',
          backgroundColor: 'rgba(244,236,216,0.9)',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5, 0)
        .setDepth(20);
      this.hubLabels.set(hub.id, lbl);
    }

    this.computeBoardLayout(this.scale.width, this.scale.height);
    this.rebuildStaticMap();

    // Pointer interactions
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      const cell = this.screenToGrid(p.x, p.y);
      const prev = this.sim.hoveredTile;
      if (cell?.col !== prev?.col || cell?.row !== prev?.row) {
        this.sim.hoveredTile = cell;
        this.ui.renderCrossSection();
      }
    });

    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
      const cell = this.screenToGrid(p.x, p.y);
      if (cell) {
        this.sim.hoveredTile = cell;
        this.sim.clickTile(cell.col, cell.row);
        this.ui.renderCrossSection();
      }
    });

    const onGridChanged = () => {
      this.gridDirty = true;
    };
    this.sim.on('gridChanged', onGridChanged);

    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.computeBoardLayout(gameSize.width, gameSize.height);
      this.gridDirty = true;
    };
    this.scale.on('resize', onResize);

    this.events.once('shutdown', () => {
      this.sim.off('gridChanged', onGridChanged);
      this.scale.off('resize', onResize);
      this.vehicleSprites.forEach((s) => s.destroy());
      this.vehicleSprites.clear();
      this.popTexts.forEach((t) => t.destroy());
      this.popTexts.clear();
      this.warehouseSprites.forEach((w) => w.destroy());
      this.warehouseSprites = [];
    });
  }

  private computeBoardLayout(w: number, h: number): void {
    this.bgTile.setSize(w, h);

    // Reserve space for top bar, bottom toolbar, and desktop right ledger
    const isDesktopWide = w > 960;
    const isShortPhone = h <= 480;
    const padLeft = 14;
    const padRight = isDesktopWide ? 286 : 14;
    const padTop = isShortPhone ? 72 : 100;
    const padBottom = isShortPhone ? 52 : 70;

    const availW = Math.max(240, w - padLeft - padRight);
    const availH = Math.max(160, h - padTop - padBottom);

    const tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
    const boardW = tileSize * GRID_COLS;
    const boardH = tileSize * GRID_ROWS;
    const originX = Math.floor(padLeft + (availW - boardW) / 2);
    const originY = Math.floor(padTop + (availH - boardH) / 2);

    this.layout = { tileSize, originX, originY, boardW, boardH };
    this.positionStaticLabels();
  }

  private gridToWorld(col: number, row: number): { x: number; y: number } {
    return {
      x: this.layout.originX + (col + 0.5) * this.layout.tileSize,
      y: this.layout.originY + (row + 0.5) * this.layout.tileSize,
    };
  }

  private screenToGrid(px: number, py: number): { col: number; row: number } | null {
    const col = Math.floor((px - this.layout.originX) / this.layout.tileSize);
    const row = Math.floor((py - this.layout.originY) / this.layout.tileSize);
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
    return { col, row };
  }

  private positionStaticLabels(): void {
    const { originX, originY, tileSize } = this.layout;
    for (const txt of this.elevTexts) {
      const col = txt.getData('col') as number;
      txt.setPosition(originX + col * tileSize, originY + 4);
      txt.setFontSize(tileSize < 40 ? '9px' : '11px');
    }
    for (const txt of this.waterLabels) {
      const pos = txt.getData('gridPos') as { col: number; row: number };
      txt.setPosition(originX + pos.col * tileSize, originY + pos.row * tileSize);
    }
  }

  private rebuildStaticMap(): void {
    this.gridDirty = false;
    const g = this.staticGfx;
    g.clear();

    const { originX, originY, tileSize, boardW, boardH } = this.layout;
    const isWinter = this.sim.isWinter;

    // Outer engraved map frame
    g.fillStyle(PALETTE.parchmentDark, 0.45);
    g.fillRect(originX - 5, originY - 5, boardW + 10, boardH + 10);
    g.lineStyle(2.5, PALETTE.ink, 1);
    g.strokeRect(originX - 4, originY - 4, boardW + 8, boardH + 8);
    g.lineStyle(1, PALETTE.brass, 0.9);
    g.strokeRect(originX - 1, originY - 1, boardW + 2, boardH + 2);

    const elevColors: Record<0 | 1 | 2 | 3, number> = {
      3: PALETTE.sage3,
      2: PALETTE.sage2,
      1: PALETTE.sage1,
      0: PALETTE.sage0,
    };

    // 1. Terrain tiles (land elevation bands + natural waterways)
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[r][c];
        const x = originX + c * tileSize;
        const y = originY + r * tileSize;

        if (tile.terrain === 'lake' || tile.terrain === 'river') {
          g.fillStyle(isWinter ? PALETTE.ice : PALETTE.water, 0.95);
          g.fillRect(x, y, tileSize, tileSize);
          // Engraved horizontal water hatching / winter ice cracks
          g.lineStyle(1, isWinter ? 0x8ea9ba : 0x355064, 0.45);
          for (let wy = 8; wy < tileSize; wy += 12) {
            g.beginPath();
            g.moveTo(x + 5, y + wy);
            g.lineTo(x + tileSize - 6, y + wy);
            g.strokePath();
          }
        } else {
          g.fillStyle(elevColors[tile.elevation], isWinter ? 0.35 : 0.48);
          g.fillRect(x, y, tileSize, tileSize);
        }

        // Subtle cartographic grid
        g.lineStyle(1, PALETTE.ink, 0.14);
        g.strokeRect(x, y, tileSize, tileSize);

        // Escarpment elevation step hatching along the west edge of columns 6, 10, 13
        if (tile.isStepBorder) {
          g.lineStyle(2, PALETTE.ink, 0.6);
          g.beginPath();
          g.moveTo(x + 1, y);
          g.lineTo(x + 1, y + tileSize);
          g.strokePath();

          // Contour hachure ticks showing downhill slope east
          g.lineStyle(1.2, PALETTE.brassDark, 0.85);
          for (let hy = 6; hy < tileSize; hy += 10) {
            g.beginPath();
            g.moveTo(x + 1, y + hy);
            g.lineTo(x + 8, y + hy);
            g.strokePath();
          }
        }
      }
    }

    // 2. Wagon Turnpikes (dashed warm sepia road)
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[r][c];
        if (!tile.hasTurnpike) continue;
        const cx = originX + (c + 0.5) * tileSize;
        const cy = originY + (r + 0.5) * tileSize;
        const neighbors = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ];
        g.lineStyle(Math.max(3, tileSize * 0.12), PALETTE.turnpike, 0.9);
        for (const [dc, dr] of neighbors) {
          const nc = c + dc;
          const nr = r + dr;
          if (nc >= 0 && nc < GRID_COLS && nr >= 0 && nr < GRID_ROWS) {
            const nt = this.sim.grid[nr][nc];
            if (nt.hasTurnpike || nt.hubId !== null) {
              g.beginPath();
              g.moveTo(cx, cy);
              g.lineTo(cx + dc * tileSize * 0.5, cy + dr * tileSize * 0.5);
              g.strokePath();
            }
          }
        }
      }
    }

    // 3. Canals (stone-banked slate-blue channels)
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[r][c];
        if (!tile.hasCanal && !tile.hasLock) continue;
        const cx = originX + (c + 0.5) * tileSize;
        const cy = originY + (r + 0.5) * tileSize;
        const canalW = Math.max(10, tileSize * 0.34);

        const connect = (dc: number, dr: number) => {
          const nc = c + dc;
          const nr = r + dr;
          if (nc < 0 || nc >= GRID_COLS || nr < 0 || nr >= GRID_ROWS) return false;
          const nt = this.sim.grid[nr][nc];
          return nt.hasCanal || nt.hasLock || nt.hubId !== null || nt.terrain !== 'land';
        };

        // Stone towpath border
        g.fillStyle(PALETTE.ink, 0.85);
        g.fillRect(cx - canalW / 2 - 2, cy - canalW / 2 - 2, canalW + 4, canalW + 4);
        if (connect(1, 0)) g.fillRect(cx, cy - canalW / 2 - 2, tileSize / 2, canalW + 4);
        if (connect(-1, 0)) g.fillRect(cx - tileSize / 2, cy - canalW / 2 - 2, tileSize / 2, canalW + 4);
        if (connect(0, 1)) g.fillRect(cx - canalW / 2 - 2, cy, canalW + 4, tileSize / 2);
        if (connect(0, -1)) g.fillRect(cx - canalW / 2 - 2, cy - tileSize / 2, canalW + 4, tileSize / 2);

        // Canal water fill
        g.fillStyle(isWinter ? PALETTE.ice : PALETTE.canalWater, 1);
        g.fillRect(cx - canalW / 2, cy - canalW / 2, canalW, canalW);
        if (connect(1, 0)) g.fillRect(cx, cy - canalW / 2, tileSize / 2, canalW);
        if (connect(-1, 0)) g.fillRect(cx - tileSize / 2, cy - canalW / 2, tileSize / 2, canalW);
        if (connect(0, 1)) g.fillRect(cx - canalW / 2, cy, canalW, tileSize / 2);
        if (connect(0, -1)) g.fillRect(cx - canalW / 2, cy - tileSize / 2, canalW, tileSize / 2);

        // If on an escarpment step WITHOUT a lock, draw an amber "needs lock" warning outline
        if (tile.isStepBorder && !tile.hasLock) {
          g.lineStyle(2, PALETTE.crimson, 0.95);
          g.strokeRect(
            originX + c * tileSize + 4,
            originY + r * tileSize + 4,
            tileSize - 8,
            tileSize - 8
          );
        }
      }
    }

    // 4. Railroads (iron twin rails + sleepers)
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[r][c];
        if (!tile.hasRail) continue;
        const cx = originX + (c + 0.5) * tileSize;
        const cy = originY + (r + 0.5) * tileSize;
        const offset = tileSize * 0.22;

        g.lineStyle(2.5, PALETTE.ink, 0.95);
        g.beginPath();
        g.moveTo(cx - tileSize * 0.5, cy + offset - 2);
        g.lineTo(cx + tileSize * 0.5, cy + offset - 2);
        g.moveTo(cx - tileSize * 0.5, cy + offset + 2);
        g.lineTo(cx + tileSize * 0.5, cy + offset + 2);
        g.strokePath();

        // Cross ties
        g.lineStyle(1.5, PALETTE.wood, 0.9);
        for (let tx = -tileSize * 0.45; tx <= tileSize * 0.45; tx += 7) {
          g.beginPath();
          g.moveTo(cx + tx, cy + offset - 5);
          g.lineTo(cx + tx, cy + offset + 5);
          g.strokePath();
        }
      }
    }

    // 5. Update Hub sprites, labels & stone warehouse sprites
    this.warehouseSprites.forEach((w) => w.destroy());
    this.warehouseSprites = [];

    for (const hub of this.sim.hubs) {
      const pos = this.gridToWorld(hub.col, hub.row);
      const spr = this.hubSprites.get(hub.id);
      if (spr) {
        spr.setFrame(hub.tier - 1);
        spr.setPosition(pos.x, pos.y);
        // Scale proportionally to tileSize and visibly grow per tier
        const tierMult = hub.tier === 1 ? 0.96 : hub.tier === 2 ? 1.12 : 1.28;
        const targetPx = tileSize * tierMult;
        spr.setScale(targetPx / 512);
      }

      const lbl = this.hubLabels.get(hub.id);
      if (lbl) {
        const stars = '★'.repeat(hub.tier);
        const sub = hub.role === 'atlantic' ? 'Market' : `$${hub.bestCostToNY}/t`;
        lbl.setText(`${hub.name} ${stars}\n${sub}`);
        lbl.setPosition(pos.x, pos.y + tileSize * 0.34);
        lbl.setFontSize(tileSize < 42 ? '9px' : '11px');
      }

      // Draw expanding stone warehouses neatly beside each hub
      for (let i = 0; i < hub.warehouses; i++) {
        const wx = pos.x + (i - 0.8) * (tileSize * 0.34);
        const wy = pos.y - tileSize * 0.44;
        const wh = this.add
          .image(wx, wy, 'warehouse')
          .setOrigin(0.5, 0.5)
          .setScale((tileSize * 0.42) / 256)
          .setDepth(11);
        this.warehouseSprites.push(wh);
      }
    }
  }

  update(_time: number, delta: number): void {
    const dt = delta / 1000;
    this.pulseClock += dt;
    this.sim.step(dt);

    if (this.gridDirty) {
      this.rebuildStaticMap();
    }

    this.renderDynamicElements();
    this.renderHoverPreview();
    this.syncVehicles();
    this.syncFloatingPops();
  }

  private renderDynamicElements(): void {
    const g = this.dynamicGfx;
    g.clear();
    const { originX, originY, tileSize } = this.layout;

    // 1. Wooden Canal Locks (timber chamber + animated mitre gates + saboteur warning)
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[r][c];
        if (!tile.hasLock) continue;
        const cx = originX + (c + 0.5) * tileSize;
        const cy = originY + (r + 0.5) * tileSize;
        const lockW = tileSize * 0.62;
        const lockH = tileSize * 0.5;

        // Masonry/timber lock walls
        g.fillStyle(tile.lockDamaged ? PALETTE.crimson : PALETTE.wood, 1);
        g.fillRect(cx - lockW / 2, cy - lockH / 2, lockW, 5);
        g.fillRect(cx - lockW / 2, cy + lockH / 2 - 5, lockW, 5);
        g.lineStyle(1.5, PALETTE.ink, 1);
        g.strokeRect(cx - lockW / 2, cy - lockH / 2, lockW, lockH);

        // Animated wooden mitre gates swinging open when barges pass
        const openAngle = tile.lockGateOpen * 0.9;
        const gateLen = lockH * 0.44;
        const gx = cx;
        g.lineStyle(3, PALETTE.parchment, 1);
        // Upper leaf
        g.beginPath();
        g.moveTo(gx, cy - lockH / 2 + 4);
        g.lineTo(gx - Math.sin(openAngle) * gateLen, cy - lockH / 2 + 4 + Math.cos(openAngle) * gateLen);
        g.strokePath();
        // Lower leaf
        g.beginPath();
        g.moveTo(gx, cy + lockH / 2 - 4);
        g.lineTo(gx - Math.sin(openAngle) * gateLen, cy + lockH / 2 - 4 - Math.cos(openAngle) * gateLen);
        g.strokePath();

        // Flashing crimson saboteur ring if damaged
        if (tile.lockDamaged) {
          const pulse = 0.5 + 0.5 * Math.sin(this.pulseClock * 8);
          g.lineStyle(3, PALETTE.crimson, 0.45 + pulse * 0.55);
          g.strokeCircle(cx, cy, tileSize * (0.42 + pulse * 0.1));
        }
      }
    }

    // 2. Morse Telegraph Lines + Animated Electrical Zaps!
    for (const link of this.sim.telegraphs) {
      const from = this.sim.hubs.find((h) => h.id === link.fromHubId);
      const to = this.sim.hubs.find((h) => h.id === link.toHubId);
      if (!from || !to) continue;
      const p1 = this.gridToWorld(from.col, from.row);
      const p2 = this.gridToWorld(to.col, to.row);
      const yOff = -tileSize * 0.34;

      // Brass wire
      g.lineStyle(1.8, PALETTE.brassDark, 0.85);
      g.beginPath();
      g.moveTo(p1.x, p1.y + yOff);
      g.lineTo(p2.x, p2.y + yOff);
      g.strokePath();

      // Telegraph poles at endpoints
      g.lineStyle(2, PALETTE.ink, 0.9);
      g.beginPath();
      g.moveTo(p1.x, p1.y + yOff - 5);
      g.lineTo(p1.x, p1.y + yOff + 6);
      g.moveTo(p2.x, p2.y + yOff - 5);
      g.lineTo(p2.x, p2.y + yOff + 6);
      g.strokePath();

      // Zapping Morse pulse traveling along the wire
      if (link.zapTimer <= 0) {
        const zx = Phaser.Math.Linear(p1.x, p2.x, link.zapProgress);
        const zy = Phaser.Math.Linear(p1.y + yOff, p2.y + yOff, link.zapProgress);
        g.fillStyle(0xffdf7a, 1);
        g.fillCircle(zx, zy, 4.5);
        g.lineStyle(1.5, PALETTE.brass, 0.9);
        g.strokeCircle(zx, zy, 7.5);
      }
    }
  }

  private renderHoverPreview(): void {
    const g = this.hoverGfx;
    g.clear();
    const hover = this.sim.hoveredTile;
    if (!hover || this.sim.screen !== 'playing') return;

    const { originX, originY, tileSize } = this.layout;
    const x = originX + hover.col * tileSize;
    const y = originY + hover.row * tileSize;
    const tile = this.sim.grid[hover.row][hover.col];
    const tool = this.sim.selectedTool;

    let valid = true;
    if (tool === 'canal') valid = tile.terrain === 'land' && tile.hubId === null && !tile.hasCanal && !tile.hasLock;
    if (tool === 'lock') valid = tile.terrain === 'land' && tile.hubId === null && tile.isStepBorder && !tile.hasLock;
    if (tool === 'steamboat') valid = tile.terrain === 'lake' || tile.terrain === 'river';
    if (tool === 'rail') valid = this.sim.railUnlocked && tile.terrain === 'land' && tile.hubId === null && !tile.hasRail;
    if (tile.hasLock && tile.lockDamaged) valid = true;

    const strokeColor = valid ? PALETTE.brass : PALETTE.crimson;
    g.fillStyle(strokeColor, 0.16);
    g.fillRect(x + 1, y + 1, tileSize - 2, tileSize - 2);
    g.lineStyle(2.5, strokeColor, 0.95);
    g.strokeRect(x + 1, y + 1, tileSize - 2, tileSize - 2);

    // Highlight all escarpment step tiles subtly when Lock tool is selected
    if (tool === 'lock') {
      g.lineStyle(1.5, PALETTE.brass, 0.55);
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.sim.grid[r][c];
          if (t.isStepBorder && !t.hasLock && t.hubId === null) {
            g.strokeRect(originX + c * tileSize + 3, originY + r * tileSize + 3, tileSize - 6, tileSize - 6);
          }
        }
      }
    }
  }

  private syncVehicles(): void {
    const { tileSize } = this.layout;
    const activeIds = new Set<number>();

    const textureForMode: Record<TransportMode, string> = {
      wagon: 'wagon',
      canal: 'canal_barge',
      steamboat: 'steamboat',
      rail: 'locomotive',
    };

    for (const v of this.sim.vehicles) {
      activeIds.add(v.id);
      const pos = this.gridToWorld(v.x, v.y);
      const tex = textureForMode[v.mode];
      let spr = this.vehicleSprites.get(v.id);
      if (!spr) {
        spr = this.add.image(pos.x, pos.y, tex).setOrigin(0.5, 0.5).setDepth(16);
        this.vehicleSprites.set(v.id, spr);
      } else if (spr.texture.key !== tex) {
        spr.setTexture(tex);
      }

      spr.setPosition(pos.x, pos.y);
      spr.setRotation(v.angle);
      const desiredW = v.mode === 'steamboat' ? tileSize * 0.78 : tileSize * 0.68;
      spr.setScale(desiredW / 256);
      spr.setAlpha(v.frozen ? 0.55 : 1);
    }

    // Cleanup despawned vehicles
    for (const [id, spr] of this.vehicleSprites.entries()) {
      if (!activeIds.has(id)) {
        spr.destroy();
        this.vehicleSprites.delete(id);
      }
    }
  }

  private syncFloatingPops(): void {
    const activeIds = new Set<number>();
    for (const p of this.sim.pops) {
      activeIds.add(p.id);
      const pos = this.gridToWorld(p.col, p.row);
      const lift = (p.age / p.duration) * 28;
      const alpha = Math.max(0, 1 - p.age / p.duration);
      let txt = this.popTexts.get(p.id);
      if (!txt) {
        txt = this.add
          .text(pos.x, pos.y - 12, p.text, {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '13px',
            fontStyle: 'bold',
            color: p.color,
            backgroundColor: 'rgba(244,236,216,0.88)',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5, 0.5)
          .setDepth(28);
        this.popTexts.set(p.id, txt);
      }
      txt.setPosition(pos.x, pos.y - 14 - lift);
      txt.setAlpha(alpha);
    }

    for (const [id, txt] of this.popTexts.entries()) {
      if (!activeIds.has(id)) {
        txt.destroy();
        this.popTexts.delete(id);
      }
    }
  }
}

export function getElevationFeetLabel(elev: 0 | 1 | 2 | 3): string {
  return `${ELEVATION_FEET[elev]} ft`;
}
