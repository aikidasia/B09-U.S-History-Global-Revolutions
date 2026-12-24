import Phaser from 'phaser';
import { GRID_COLS, GRID_ROWS, WIND_VECTORS } from '../config';
import type { FarmSimulation } from '../simulation';
import type { GameAudio } from '../audio';
import type { TileData, ToolId } from '../types';

interface TileVisual {
  bg: Phaser.GameObjects.Image;
  tree: Phaser.GameObjects.Image;
  mulch: Phaser.GameObjects.Image;
  col: number;
  row: number;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: number;
}

interface LocustVisual {
  sprite: Phaser.GameObjects.Image;
  vx: number;
  vy: number;
  wobblePhase: number;
}

export class FarmScene extends Phaser.Scene {
  private sim!: FarmSimulation;
  private audio!: GameAudio;
  private onHoverTile?: (tile: TileData | null) => void;

  private backdrop!: Phaser.GameObjects.Image;
  private boardFrame!: Phaser.GameObjects.Graphics;
  private tileVisuals: TileVisual[] = [];
  private overlayGfx!: Phaser.GameObjects.Graphics;
  private weatherGfx!: Phaser.GameObjects.Graphics;
  private stormVeil!: Phaser.GameObjects.Rectangle;
  private agronomist!: Phaser.GameObjects.Image;
  private locusts: LocustVisual[] = [];
  private dustParticles: DustParticle[] = [];

  private boardX = 0;
  private boardY = 0;
  private tileSize = 64;
  private hoverCol = -1;
  private hoverRow = -1;
  private isPointerDown = false;
  private lastPaintedKey = '';
  private simClock = 0;
  private agroTargetX = 0;
  private agroTargetY = 0;
  private windSpawnAcc = 0;
  private padMoveCooldown = 0;
  private padBtnLatch: Record<number, boolean> = {};

  private boundResize = () => this.layout();
  private boundTileWorked = (col: number, row: number, tool: ToolId) =>
    this.handleTileWorked(col, row, tool);
  private boundFloatingText = (col: number, row: number, text: string, color: string) =>
    this.spawnFloatingText(col, row, text, color);
  private boundHazardStarted = (type: 'blizzard' | 'locust' | 'flood') =>
    this.handleHazardStarted(type);

  constructor(
    sim: FarmSimulation,
    audio: GameAudio,
    onHoverTile?: (tile: TileData | null) => void
  ) {
    super({ key: 'FarmScene' });
    this.sim = sim;
    this.audio = audio;
    this.onHoverTile = onHoverTile;
  }

  public init(): void {
    this.tileVisuals = [];
    this.locusts = [];
    this.dustParticles = [];
    this.hoverCol = -1;
    this.hoverRow = -1;
    this.isPointerDown = false;
    this.lastPaintedKey = '';
    this.agroTargetX = 0;
    this.agroTargetY = 0;
    this.simClock = 0;
    this.windSpawnAcc = 0;
    this.padMoveCooldown = 0;
    this.padBtnLatch = {};
  }

  public preload(): void {
    this.load.image('plains_backdrop', 'assets/backgrounds/plains_backdrop.png');
    this.load.image('tile_bare', 'assets/sprites/tile_bare.png');
    this.load.image('tile_contour', 'assets/sprites/tile_contour.png');
    this.load.image('tile_strip', 'assets/sprites/tile_strip.png');
    this.load.image('tile_grass', 'assets/sprites/tile_grass.png');
    this.load.image('tile_trees', 'assets/sprites/tile_trees.png');
    this.load.image('tile_mulch', 'assets/sprites/tile_mulch.png');
    this.load.image('agronomist', 'assets/sprites/agronomist.png');
    this.load.image('locust', 'assets/sprites/locust.png');
  }

  public create(): void {
    this.backdrop = this.add.image(0, 0, 'plains_backdrop').setOrigin(0.5, 0.5).setDepth(0);
    this.boardFrame = this.add.graphics().setDepth(1);

    // Create 10x8 tile visual stack
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const bg = this.add.image(0, 0, 'tile_bare').setOrigin(0.5, 0.5).setDepth(2);
        const mulch = this.add
          .image(0, 0, 'tile_mulch')
          .setOrigin(0.5, 0.5)
          .setDepth(3)
          .setAlpha(0.88)
          .setVisible(false);
        const tree = this.add
          .image(0, 0, 'tile_trees')
          .setOrigin(0.5, 0.5)
          .setDepth(4)
          .setVisible(false);
        this.tileVisuals.push({ bg, tree, mulch, col: c, row: r });
      }
    }

    this.overlayGfx = this.add.graphics().setDepth(5);
    this.agronomist = this.add.image(0, 0, 'agronomist').setOrigin(0.5, 0.5).setDepth(6);
    this.weatherGfx = this.add.graphics().setDepth(7);

    // Pool of locust sprites for swarm events
    for (let i = 0; i < 16; i++) {
      const sprite = this.add
        .image(-100, -100, 'locust')
        .setOrigin(0.5, 0.5)
        .setDepth(8)
        .setVisible(false);
      this.locusts.push({ sprite, vx: 120, vy: 20, wobblePhase: i * 0.7 });
    }

    this.stormVeil = this.add
      .rectangle(0, 0, 100, 100, 0x8f4d1e, 0)
      .setOrigin(0, 0)
      .setDepth(9);

    this.layout();

    // Place agronomist at starting plot
    const startPt = this.tileCenter(this.sim.playerPos.col, this.sim.playerPos.row);
    this.agroTargetX = startPt.x;
    this.agroTargetY = startPt.y;
    this.agronomist.setPosition(startPt.x, startPt.y);

    // Pointer input for click & drag painting
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.sim.screen !== 'playing') return;
      this.audio.unlockAndStart();
      this.isPointerDown = true;
      this.lastPaintedKey = '';
      this.handlePointerAt(pointer.x, pointer.y, true);
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      this.handlePointerAt(pointer.x, pointer.y, this.isPointerDown && pointer.isDown);
    });

    this.input.on('pointerup', () => {
      this.isPointerDown = false;
      this.lastPaintedKey = '';
    });

    this.scale.on('resize', this.boundResize);
    this.sim.on('tileWorked', this.boundTileWorked);
    this.sim.on('floatingText', this.boundFloatingText);
    this.sim.on('hazardStarted', this.boundHazardStarted);

    this.events.once('shutdown', () => {
      this.scale.off('resize', this.boundResize);
      this.sim.off('tileWorked', this.boundTileWorked);
      this.sim.off('floatingText', this.boundFloatingText);
      this.sim.off('hazardStarted', this.boundHazardStarted);
    });
  }

  public layout(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    if (w <= 0 || h <= 0) return;

    // Cover viewport with plains_backdrop
    this.backdrop.setPosition(w / 2, h / 2);
    const bgScale = Math.max(w / 2048, h / 1024);
    this.backdrop.setScale(bgScale);

    this.stormVeil.setSize(w, h);

    // Reserve clean vertical safe bands for top HUD and bottom tool palette
    const isCompact = w <= 920 || h <= 520;
    const topMargin = isCompact ? 68 : 84;
    const bottomMargin = isCompact ? 84 : 132;
    const sideMargin = isCompact ? 16 : 36;

    const availW = Math.max(200, w - sideMargin * 2);
    const availH = Math.max(160, h - topMargin - bottomMargin);

    this.tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
    const boardW = this.tileSize * GRID_COLS;
    const boardH = this.tileSize * GRID_ROWS;

    this.boardX = Math.floor((w - boardW) / 2);
    this.boardY = Math.floor(topMargin + (availH - boardH) / 2);

    // Draw WPA woodcut frame around farmland board
    this.boardFrame.clear();
    this.boardFrame.fillStyle(0x1f1914, 0.92);
    this.boardFrame.fillRoundedRect(
      this.boardX - 10,
      this.boardY - 10,
      boardW + 20,
      boardH + 20,
      6
    );
    this.boardFrame.lineStyle(3, 0xc88a36, 1);
    this.boardFrame.strokeRoundedRect(
      this.boardX - 10,
      this.boardY - 10,
      boardW + 20,
      boardH + 20,
      6
    );
    this.boardFrame.lineStyle(1, 0xf4ead2, 0.35);
    this.boardFrame.strokeRect(this.boardX - 2, this.boardY - 2, boardW + 4, boardH + 4);

    // Position tile visuals
    for (const tv of this.tileVisuals) {
      const cx = this.boardX + (tv.col + 0.5) * this.tileSize;
      const cy = this.boardY + (tv.row + 0.5) * this.tileSize;
      tv.bg.setPosition(cx, cy).setDisplaySize(this.tileSize - 1, this.tileSize - 1);
      tv.mulch.setPosition(cx, cy).setDisplaySize(this.tileSize * 0.9, this.tileSize * 0.9);
      tv.tree.setPosition(cx, cy).setDisplaySize(this.tileSize * 0.92, this.tileSize * 0.92);
    }

    const agroScale = (this.tileSize * 0.72) / 256;
    this.agronomist.setScale(agroScale);
    const pt = this.tileCenter(this.sim.playerPos.col, this.sim.playerPos.row);
    this.agroTargetX = pt.x;
    this.agroTargetY = pt.y;
    if (this.agronomist.x === 0 && this.agronomist.y === 0) {
      this.agronomist.setPosition(pt.x, pt.y);
    }

    const locustScale = (this.tileSize * 0.55) / 256;
    for (const l of this.locusts) {
      l.sprite.setScale(locustScale);
    }
  }

  private tileCenter(col: number, row: number): { x: number; y: number } {
    return {
      x: this.boardX + (col + 0.5) * this.tileSize,
      y: this.boardY + (row + 0.5) * this.tileSize,
    };
  }

  private handlePointerAt(px: number, py: number, shouldPaint: boolean): void {
    const col = Math.floor((px - this.boardX) / this.tileSize);
    const row = Math.floor((py - this.boardY) / this.tileSize);
    if (col >= 0 && col < GRID_COLS && row >= 0 && row < GRID_ROWS) {
      this.hoverCol = col;
      this.hoverRow = row;
      const tile = this.sim.getTile(col, row) ?? null;
      this.onHoverTile?.(tile);

      if (shouldPaint && this.sim.screen === 'playing') {
        const key = `${col},${row}`;
        if (key !== this.lastPaintedKey) {
          this.lastPaintedKey = key;
          this.sim.applyTool(col, row);
        }
      }
    } else {
      this.hoverCol = -1;
      this.hoverRow = -1;
      this.onHoverTile?.(null);
    }
  }

  private handleTileWorked(col: number, row: number, tool: ToolId): void {
    const pt = this.tileCenter(col, row);
    this.agroTargetX = pt.x;
    this.agroTargetY = pt.y;

    // Face agronomist toward work tile
    const angle = Phaser.Math.Angle.Between(this.agronomist.x, this.agronomist.y, pt.x, pt.y);
    if (Phaser.Math.Distance.Between(this.agronomist.x, this.agronomist.y, pt.x, pt.y) > 4) {
      this.agronomist.setRotation(angle);
    }

    // Play matched SFX
    if (tool === 'contour') this.audio.play('plow', 0.7);
    else if (tool === 'trees') this.audio.play('tree', 0.78);
    else if (tool === 'mulch') this.audio.play('mulch', 0.72);
    else this.audio.play('plant', 0.7);

    // Subtle tactile vibration on mobile
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(12);
    }

    // Burst of soil/leaf particles
    const burstColor =
      tool === 'trees' || tool === 'grass'
        ? 0x5ee38c
        : tool === 'mulch'
          ? 0xf2d06b
          : 0xd49a5a;
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
      const spd = 25 + Math.random() * 45;
      this.dustParticles.push({
        x: pt.x,
        y: pt.y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: 3 + Math.random() * 3,
        alpha: 0.9,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.2,
        color: burstColor,
      });
    }
  }

  private handleHazardStarted(type: 'blizzard' | 'locust' | 'flood'): void {
    if (type === 'blizzard') {
      this.audio.play('wind', 0.85);
      this.cameras.main.shake(260, 0.004);
    } else if (type === 'flood') {
      this.audio.play('rain', 0.85);
    } else if (type === 'locust') {
      this.audio.play('locust', 0.8);
      // Spawn locust wave along upwind edge
      const w = this.scale.width;
      const h = this.scale.height;
      for (let i = 0; i < this.locusts.length; i++) {
        const l = this.locusts[i];
        l.sprite.setVisible(true);
        l.sprite.setPosition(
          this.boardX - 60 - Math.random() * 140,
          this.boardY + Math.random() * (this.tileSize * GRID_ROWS)
        );
        l.vx = 135 + Math.random() * 90;
        l.vy = (Math.random() - 0.5) * 45;
        if (w < 100 || h < 100) continue;
      }
    }
  }

  private spawnFloatingText(col: number, row: number, text: string, color: string): void {
    const pt = this.tileCenter(col, row);
    const label = this.add
      .text(pt.x, pt.y - this.tileSize * 0.22, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: `${Math.max(12, Math.floor(this.tileSize * 0.22))}px`,
        fontStyle: 'bold',
        color,
        stroke: '#1f1914',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(10);

    this.tweens.add({
      targets: label,
      y: pt.y - this.tileSize * 0.72,
      alpha: 0,
      duration: 950,
      ease: 'Cubic.easeOut',
      onComplete: () => label.destroy(),
    });
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.05);
    this.simClock += dt;

    // Step simulation
    this.sim.step(dt);

    // Poll hardware gamepad if connected
    this.pollGamepad(dt);

    // Smoothly glide agronomist toward target tile
    const lerp = Math.min(1, dt * 10);
    this.agronomist.x = Phaser.Math.Linear(this.agronomist.x, this.agroTargetX, lerp);
    this.agronomist.y = Phaser.Math.Linear(this.agronomist.y, this.agroTargetY, lerp);

    // Dynamic WPA atmosphere tint on backdrop (sepia ochre -> warm emerald sunlight)
    const avgFert = this.sim.getAverageFertility();
    const tHealth = Phaser.Math.Clamp((avgFert - 25) / 50, 0, 1);
    const bgR = Math.round(Phaser.Math.Linear(210, 232, tHealth));
    const bgG = Math.round(Phaser.Math.Linear(154, 245, tHealth));
    const bgB = Math.round(Phaser.Math.Linear(104, 212, tHealth));
    this.backdrop.setTint(Phaser.Display.Color.GetColor(bgR, bgG, bgB));

    // Update tile sprites & overlay indicators
    this.renderTilesAndOverlays();

    // Update weather particles, locusts, and storm veil
    this.renderWeather(dt);
  }

  private renderTilesAndOverlays(): void {
    const gfx = this.overlayGfx;
    gfx.clear();

    const windVec = WIND_VECTORS[this.sim.currentSeason.windDir];
    const isNorthWind = this.sim.currentSeason.windDir === 'N';

    for (const tv of this.tileVisuals) {
      const tile = this.sim.getTile(tv.col, tv.row);
      if (!tile) continue;

      // Pick ground texture
      let tex = 'tile_bare';
      if (tile.practice === 'contour') tex = 'tile_contour';
      else if (tile.practice === 'strip') tex = 'tile_strip';
      else if (tile.practice === 'grass' || tile.practice === 'trees') tex = 'tile_grass';
      if (tv.bg.texture.key !== tex) {
        tv.bg.setTexture(tex);
      }

      // Tint ground dynamically by topsoil fertility & hazards
      if (tile.practice === 'hardpan') {
        tv.bg.setTint(0x9b8775); // pale parched hardpan ash
      } else if (tile.locustFlash > 0) {
        tv.bg.setTint(0xe8d24c);
      } else if (tile.floodFlash > 0) {
        tv.bg.setTint(0x7cc4e8);
      } else {
        // Subtle enrichment from dusty ochre (low topsoil) to vibrant full tone (high topsoil)
        const f = Phaser.Math.Clamp(tile.topsoil / 85, 0, 1);
        const r = Math.round(Phaser.Math.Linear(198, 255, f));
        const g = Math.round(Phaser.Math.Linear(168, 255, f));
        const b = Math.round(Phaser.Math.Linear(134, 245, f));
        tv.bg.setTint(Phaser.Display.Color.GetColor(r, g, b));
      }

      // Tree shelterbelt overlay
      tv.tree.setVisible(tile.practice === 'trees');
      if (tile.practice === 'trees') {
        tv.tree.setRotation(isNorthWind ? Math.PI / 2 : 0);
      }

      // Stubble mulch overlay
      tv.mulch.setVisible(tile.mulchTimer > 0 && tile.practice !== 'trees');
      if (tile.mulchTimer > 0) {
        tv.mulch.setAlpha(Math.min(0.88, 0.35 + (tile.mulchTimer / 10) * 0.53));
      }

      const tx = this.boardX + tv.col * this.tileSize;
      const ty = this.boardY + tv.row * this.tileSize;

      // Subtle emerald wind-shadow tint on sheltered plots
      if (tile.shelterLevel > 0 && tile.practice !== 'trees') {
        gfx.fillStyle(0x46c276, 0.08 * tile.shelterLevel);
        gfx.fillRect(tx + 1, ty + 1, this.tileSize - 2, this.tileSize - 2);
      }

      // Hardpan X crack indicator
      if (tile.practice === 'hardpan') {
        gfx.lineStyle(2, 0x4d2a1b, 0.7);
        gfx.strokeRect(tx + 3, ty + 3, this.tileSize - 6, this.tileSize - 6);
      }

      // Compact bottom fertility bar inside each tile
      const barW = this.tileSize - 10;
      const barH = Math.max(3, Math.floor(this.tileSize * 0.075));
      const bx = tx + 5;
      const by = ty + this.tileSize - barH - 4;
      gfx.fillStyle(0x140f0c, 0.65);
      gfx.fillRect(bx, by, barW, barH);

      const fillColor =
        tile.topsoil >= 65 ? 0x5ee38c : tile.topsoil >= 35 ? 0xe5b244 : 0xe0583e;
      gfx.fillStyle(fillColor, 0.95);
      gfx.fillRect(bx, by, Math.max(1, (barW * tile.topsoil) / 100), barH);

      // Tiny moisture indicator pip in top-right corner
      if (tile.moisture >= 25) {
        const mAlpha = Phaser.Math.Clamp(tile.moisture / 100, 0.3, 0.95);
        gfx.fillStyle(0x6ec3e8, mAlpha);
        gfx.fillCircle(tx + this.tileSize - 8, ty + 8, Math.max(2.5, this.tileSize * 0.055));
      }
    }

    // Hover highlight + 3-tile wind shadow preview for Shelterbelt tool
    if (this.hoverCol >= 0 && this.hoverRow >= 0 && this.sim.screen === 'playing') {
      const hx = this.boardX + this.hoverCol * this.tileSize;
      const hy = this.boardY + this.hoverRow * this.tileSize;
      gfx.lineStyle(3, 0xf4ead2, 0.95);
      gfx.strokeRect(hx + 2, hy + 2, this.tileSize - 4, this.tileSize - 4);

      if (this.sim.selectedTool === 'trees') {
        for (let dist = 1; dist <= 3; dist++) {
          const sc = this.hoverCol + windVec.dx * dist;
          const sr = this.hoverRow + windVec.dy * dist;
          if (sc >= 0 && sc < GRID_COLS && sr >= 0 && sr < GRID_ROWS) {
            const sx = this.boardX + sc * this.tileSize;
            const sy = this.boardY + sr * this.tileSize;
            gfx.fillStyle(0x5ee38c, 0.24 - dist * 0.05);
            gfx.fillRect(sx + 2, sy + 2, this.tileSize - 4, this.tileSize - 4);
            gfx.lineStyle(2, 0x5ee38c, 0.65);
            gfx.strokeRect(sx + 2, sy + 2, this.tileSize - 4, this.tileSize - 4);
          }
        }
      }
    }
  }

  private renderWeather(dt: number): void {
    const weather = this.sim.activeWeather;
    const windVec = WIND_VECTORS[this.sim.currentSeason.windDir];
    const windSpd = this.sim.currentWindMph * 5.2;
    const boardW = this.tileSize * GRID_COLS;
    const boardH = this.tileSize * GRID_ROWS;

    // Storm veil tint & opacity
    let targetVeilAlpha = 0;
    let veilColor = 0x8f4d1e;
    if (weather === 'blizzard') {
      targetVeilAlpha = 0.26 + Math.sin(this.simClock * 4.5) * 0.05;
      veilColor = 0x7a3b14;
    } else if (weather === 'flood') {
      targetVeilAlpha = 0.16;
      veilColor = 0x224a63;
    } else if (weather === 'locust') {
      targetVeilAlpha = 0.12;
      veilColor = 0x6b5d1e;
    }
    this.stormVeil.setFillStyle(veilColor, targetVeilAlpha);

    // Spawn ambient wind/dust or rain particles
    const spawnRate = weather === 'blizzard' ? 95 : weather === 'flood' ? 75 : 22;
    this.windSpawnAcc += dt * spawnRate;
    while (this.windSpawnAcc >= 1) {
      this.windSpawnAcc -= 1;
      if (this.dustParticles.length > 220) break;

      if (weather === 'flood') {
        this.dustParticles.push({
          x: this.boardX + Math.random() * boardW,
          y: this.boardY - 12 + Math.random() * (boardH * 0.6),
          vx: windVec.dx * 70 + 35,
          vy: 280 + Math.random() * 90,
          size: 2,
          alpha: 0.72,
          life: 0,
          maxLife: 0.55,
          color: 0x9ad7f5,
        });
      } else {
        // Pick random point on board; bare eroding tiles kick up heavier ochre dust
        const rx = this.boardX + Math.random() * boardW;
        const ry = this.boardY + Math.random() * boardH;
        const col = Math.floor((rx - this.boardX) / this.tileSize);
        const row = Math.floor((ry - this.boardY) / this.tileSize);
        const tile = this.sim.getTile(col, row);
        const exp = tile ? tile.windExposure : 1;
        const isEroding = tile && tile.erodingRate > 0.35;

        this.dustParticles.push({
          x: rx,
          y: ry,
          vx: (windVec.dx === 0 ? 0.15 : windVec.dx) * windSpd * (0.45 + 0.55 * exp),
          vy: (windVec.dy === 0 ? (Math.random() - 0.5) * 0.25 : windVec.dy) * windSpd * (0.45 + 0.55 * exp),
          size: isEroding || weather === 'blizzard' ? 3.5 + Math.random() * 4 : 2 + Math.random() * 2,
          alpha: weather === 'blizzard' ? 0.65 : isEroding ? 0.55 : 0.26,
          life: 0,
          maxLife: 0.75 + Math.random() * 0.65,
          color: weather === 'blizzard' ? 0xc47b3b : isEroding ? 0xd9a15b : 0xf4ead2,
        });
      }
    }

    // Draw & step particles
    const wg = this.weatherGfx;
    wg.clear();
    for (let i = this.dustParticles.length - 1; i >= 0; i--) {
      const p = this.dustParticles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.dustParticles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const fade = Math.sin((p.life / p.maxLife) * Math.PI);
      const a = p.alpha * fade;

      if (weather === 'flood' && p.color === 0x9ad7f5) {
        wg.lineStyle(1.8, p.color, a);
        wg.lineBetween(p.x, p.y, p.x - p.vx * 0.04, p.y - p.vy * 0.04);
      } else {
        wg.lineStyle(p.size * 0.55, p.color, a);
        wg.lineBetween(p.x, p.y, p.x - p.vx * 0.055, p.y - p.vy * 0.055);
      }
    }

    // Update locust swarm sprites
    const showLocusts = weather === 'locust';
    for (const l of this.locusts) {
      if (!showLocusts) {
        l.sprite.setVisible(false);
        continue;
      }
      l.sprite.setVisible(true);
      l.wobblePhase += dt * 11;
      l.sprite.x += l.vx * dt;
      l.sprite.y += (l.vy + Math.sin(l.wobblePhase) * 48) * dt;
      const flyAngle = Math.atan2(l.vy, l.vx);
      l.sprite.setRotation(flyAngle + Math.PI / 2);

      if (l.sprite.x > this.boardX + boardW + 80) {
        l.sprite.x = this.boardX - 60 - Math.random() * 80;
        l.sprite.y = this.boardY + Math.random() * boardH;
      }
    }
  }

  private pollGamepad(dt: number): void {
    if (this.sim.screen !== 'playing' || typeof navigator === 'undefined' || !navigator.getGamepads) {
      return;
    }
    const pads = navigator.getGamepads();
    const pad = pads?.[0];
    if (!pad) return;

    this.padMoveCooldown = Math.max(0, this.padMoveCooldown - dt);
    const axX = pad.axes[0] ?? 0;
    const axY = pad.axes[1] ?? 0;
    const dRight = pad.buttons[15]?.pressed || axX > 0.5;
    const dLeft = pad.buttons[14]?.pressed || axX < -0.5;
    const dDown = pad.buttons[13]?.pressed || axY > 0.5;
    const dUp = pad.buttons[12]?.pressed || axY < -0.5;

    if (this.padMoveCooldown <= 0 && (dRight || dLeft || dDown || dUp)) {
      if (this.hoverCol < 0) {
        this.hoverCol = this.sim.playerPos.col;
        this.hoverRow = this.sim.playerPos.row;
      }
      if (dRight) this.hoverCol = Math.min(GRID_COLS - 1, this.hoverCol + 1);
      if (dLeft) this.hoverCol = Math.max(0, this.hoverCol - 1);
      if (dDown) this.hoverRow = Math.min(GRID_ROWS - 1, this.hoverRow + 1);
      if (dUp) this.hoverRow = Math.max(0, this.hoverRow - 1);
      this.onHoverTile?.(this.sim.getTile(this.hoverCol, this.hoverRow) ?? null);
      this.padMoveCooldown = 0.16;
    }

    const pressedOnce = (idx: number): boolean => {
      const now = Boolean(pad.buttons[idx]?.pressed);
      const prev = Boolean(this.padBtnLatch[idx]);
      this.padBtnLatch[idx] = now;
      return now && !prev;
    };

    if (pressedOnce(0) && this.hoverCol >= 0 && this.hoverRow >= 0) {
      this.sim.applyTool(this.hoverCol, this.hoverRow);
    }
    if (pressedOnce(4) || pressedOnce(5)) {
      const order: ToolId[] = ['contour', 'strip', 'grass', 'trees', 'mulch'];
      const cur = order.indexOf(this.sim.selectedTool);
      const next = (cur + (pressedOnce(5) ? 1 : -1) + order.length) % order.length;
      this.sim.setSelectedTool(order[next]);
    }
    if (pressedOnce(9)) {
      this.sim.togglePause();
    }
  }
}
