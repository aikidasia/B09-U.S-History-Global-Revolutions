import Phaser from 'phaser';
import type { GameState } from './types';

interface LandmarkNode {
  id: string;
  texture: string;
  /** Normalized coordinates (0..1) on the 2048x1024 map image */
  nx: number;
  ny: number;
  baseScale: number;
  role: 'dam' | 'bridge' | 'bank' | 'farm';
  sprite?: Phaser.GameObjects.Image;
  halo?: Phaser.GameObjects.Arc;
  ring?: Phaser.GameObjects.Arc;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  alpha: number;
}

export class MapScene extends Phaser.Scene {
  private mapBg?: Phaser.GameObjects.Image;
  private gridGfx?: Phaser.GameObjects.Graphics;
  private dustGfx?: Phaser.GameObjects.Graphics;
  private vignetteGfx?: Phaser.GameObjects.Graphics;

  private nodes: LandmarkNode[] = [];
  private dustMotes: DustMote[] = [];
  private simTime = 0;
  private currentState: GameState | null = null;
  private mapRect = { x: 0, y: 0, w: 1280, h: 640 };
  private flashRedTimer = 0;
  private powerPulseTimer = 0;
  private onResizeBound?: (size: Phaser.Structs.Size) => void;

  constructor() {
    super('MapScene');
  }

  init(): void {
    this.simTime = 0;
    this.flashRedTimer = 0;
    this.powerPulseTimer = 0;
    this.nodes = [
      // Tennessee Valley Hydroelectric Dam (Southeast/Appalachia)
      { id: 'tva_dam', texture: 'dam_hydro', nx: 0.65, ny: 0.57, baseScale: 0.34, role: 'dam' },
      // WPA / Hoover-style Western Steel Bridge (West/Midwest corridor)
      { id: 'wpa_bridge', texture: 'bridge_steel', nx: 0.32, ny: 0.44, baseScale: 0.32, role: 'bridge' },
      // Federal Reserve / FDIC Banking Center (Northeast)
      { id: 'fdic_bank', texture: 'bank_reserve', nx: 0.78, ny: 0.36, baseScale: 0.32, role: 'bank' },
      // Great Plains CCC & Rural Power Pylon (Central Plains)
      { id: 'plains_tower', texture: 'farm_tower', nx: 0.49, ny: 0.48, baseScale: 0.34, role: 'farm' },
      // Upper Midwest / Pacific Rural Tower
      { id: 'west_tower', texture: 'farm_tower', nx: 0.21, ny: 0.31, baseScale: 0.27, role: 'farm' },
    ];
    this.dustMotes = [];
    for (let i = 0; i < 42; i++) {
      this.dustMotes.push({
        x: Math.random(),
        y: 0.22 + Math.random() * 0.48,
        vx: 0.16 + Math.random() * 0.22,
        vy: -0.02 + Math.random() * 0.04,
        len: 18 + Math.random() * 34,
        alpha: 0.2 + Math.random() * 0.35,
      });
    }
  }

  preload(): void {
    if (!this.textures.exists('cabinet_map_bg')) {
      this.load.image('cabinet_map_bg', 'assets/backgrounds/cabinet_map_bg.png');
    }
    if (!this.textures.exists('dam_hydro')) {
      this.load.image('dam_hydro', 'assets/sprites/dam_hydro.png');
    }
    if (!this.textures.exists('bridge_steel')) {
      this.load.image('bridge_steel', 'assets/sprites/bridge_steel.png');
    }
    if (!this.textures.exists('bank_reserve')) {
      this.load.image('bank_reserve', 'assets/sprites/bank_reserve.png');
    }
    if (!this.textures.exists('farm_tower')) {
      this.load.image('farm_tower', 'assets/sprites/farm_tower.png');
    }
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#0C1520');

    this.mapBg = this.add.image(0, 0, 'cabinet_map_bg').setOrigin(0.5, 0.5);
    this.gridGfx = this.add.graphics();
    this.dustGfx = this.add.graphics();
    this.vignetteGfx = this.add.graphics();

    for (const node of this.nodes) {
      node.halo = this.add.circle(0, 0, 38, 0xf3ca62, 0.22);
      node.ring = this.add.circle(0, 0, 44, 0x000000, 0).setStrokeStyle(2.5, 0xf3ca62, 0.75);
      node.sprite = this.add.image(0, 0, node.texture).setOrigin(0.5, 0.5);
    }

    this.layout(this.scale.width, this.scale.height);

    this.onResizeBound = (size: Phaser.Structs.Size) => {
      this.layout(size.width, size.height);
    };
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
    });

    this.game.events.emit('map-scene-ready');
  }

  setGameState(state: GameState): void {
    this.currentState = state;
  }

  triggerBankRunFlash(): void {
    this.flashRedTimer = 1.4;
    this.cameras.main.shake(260, 0.004);
  }

  triggerPowerPulse(): void {
    this.powerPulseTimer = 1.2;
  }

  stepSim(dtSec: number): void {
    this.simTime += dtSec;
    if (this.flashRedTimer > 0) this.flashRedTimer = Math.max(0, this.flashRedTimer - dtSec);
    if (this.powerPulseTimer > 0) this.powerPulseTimer = Math.max(0, this.powerPulseTimer - dtSec);

    if (this.currentState?.dustBowlActive) {
      for (const m of this.dustMotes) {
        m.x += m.vx * dtSec;
        m.y += m.vy * dtSec;
        if (m.x > 0.78) {
          m.x = 0.22;
          m.y = 0.26 + Math.random() * 0.42;
        }
      }
    }
    this.renderDynamicLayers();
  }

  override update(_time: number, delta: number): void {
    const dtSec = Math.min(delta / 1000, 0.05);
    this.stepSim(dtSec);
  }

  private layout(w: number, h: number): void {
    if (!this.mapBg) return;

    // Reserve lower zone for the analog gauges + 3 R's cabinet console on tall viewports,
    // while keeping the full map lush and visible behind the entire board.
    const topReserve = Math.min(48, h * 0.09);
    const bottomReserve = h < 460 ? h * 0.44 : Math.min(248, h * 0.36);
    const availH = Math.max(160, h - topReserve - bottomReserve);

    const imgW = 2048;
    const imgH = 1024;
    const coverScale = Math.max(w / imgW, h / imgH);
    const fitTopScale = Math.min((w * 0.98) / imgW, (availH * 1.38) / imgH);
    const chosenScale = Math.max(coverScale * 0.92, fitTopScale);

    const dispW = imgW * chosenScale;
    const dispH = imgH * chosenScale;
    const centerX = w * 0.5;
    // Shift map center slightly up so the contiguous U.S. sits squarely in the open window
    const centerY = topReserve + availH * 0.52;

    this.mapBg.setPosition(centerX, centerY).setDisplaySize(dispW, dispH);

    this.mapRect = {
      x: centerX - dispW * 0.5,
      y: centerY - dispH * 0.5,
      w: dispW,
      h: dispH,
    };

    const landmarkUnit = Math.min(w, h) / 720;
    for (const node of this.nodes) {
      const px = this.mapRect.x + node.nx * this.mapRect.w;
      const py = this.mapRect.y + node.ny * this.mapRect.h;
      const s = Math.max(0.18, node.baseScale * landmarkUnit);
      node.sprite?.setPosition(px, py).setScale(s);
      node.halo?.setPosition(px, py).setRadius(Math.max(22, 118 * s));
      node.ring?.setPosition(px, py).setRadius(Math.max(26, 134 * s));
    }

    if (this.vignetteGfx) {
      this.vignetteGfx.clear();
      // Subtle top & bottom framing scrims so HUD plates pop cleanly
      this.vignetteGfx.fillStyle(0x0c1520, 0.38);
      this.vignetteGfx.fillRect(0, 0, w, topReserve + 8);
      this.vignetteGfx.fillStyle(0x0c1520, 0.48);
      this.vignetteGfx.fillRect(0, h - bottomReserve, w, bottomReserve);
    }

    this.renderDynamicLayers();
  }

  private renderDynamicLayers(): void {
    if (!this.gridGfx || !this.dustGfx) return;
    this.gridGfx.clear();
    this.dustGfx.clear();

    const st = this.currentState;
    const powerPct = st ? st.metrics.ruralPower / 100 : 0.15;
    const bankPct = st ? st.metrics.bankStability / 100 : 0.32;
    const tvaLvl = st ? st.allocations.tva : 2;
    const fdicLvl = st ? st.allocations.fdic : 2;
    const bankDanger = Boolean(st?.bankRunAlert) || fdicLvl === 0 || this.flashRedTimer > 0;

    // 1. Draw glowing 1930s regional power transmission corridors between landmarks
    const byId = new Map<string, { x: number; y: number }>();
    for (const n of this.nodes) {
      if (n.sprite) byId.set(n.id, { x: n.sprite.x, y: n.sprite.y });
    }

    const corridors: Array<[string, string, number]> = [
      ['tva_dam', 'plains_tower', 0.15],
      ['tva_dam', 'fdic_bank', 0.25],
      ['plains_tower', 'wpa_bridge', 0.4],
      ['wpa_bridge', 'west_tower', 0.55],
      ['plains_tower', 'fdic_bank', 0.65],
    ];

    for (let i = 0; i < corridors.length; i++) {
      const [aKey, bKey, threshold] = corridors[i];
      const a = byId.get(aKey);
      const b = byId.get(bKey);
      if (!a || !b) continue;

      const energized = powerPct >= threshold || (tvaLvl >= 3 && i === 0);
      const baseAlpha = energized ? 0.85 : 0.22;
      const color = energized ? 0xf3ca62 : 0x5d7288;

      // Outer glow for energized grid lines
      if (energized) {
        const pulseGlow = 0.2 + 0.12 * Math.sin(this.simTime * 4 + i);
        this.gridGfx.lineStyle(7, 0xf3ca62, pulseGlow + this.powerPulseTimer * 0.25);
        this.gridGfx.beginPath();
        this.gridGfx.moveTo(a.x, a.y);
        this.gridGfx.lineTo(b.x, b.y);
        this.gridGfx.strokePath();
      }

      this.gridGfx.lineStyle(energized ? 2.5 : 1.5, color, baseAlpha);
      this.gridGfx.beginPath();
      this.gridGfx.moveTo(a.x, a.y);
      this.gridGfx.lineTo(b.x, b.y);
      this.gridGfx.strokePath();

      // Animated electric spark traveling along energized transmission line
      if (energized) {
        const prog = (this.simTime * (0.45 + tvaLvl * 0.12) + i * 0.31) % 1;
        const sx = Phaser.Math.Linear(a.x, b.x, prog);
        const sy = Phaser.Math.Linear(a.y, b.y, prog);
        this.gridGfx.fillStyle(0xfff5cc, 0.95);
        this.gridGfx.fillCircle(sx, sy, 3.8);
      }
    }

    // 2. Update landmark halos & pulses
    for (let i = 0; i < this.nodes.length; i++) {
      const n = this.nodes[i];
      if (!n.halo || !n.ring || !n.sprite) continue;
      const bob = Math.sin(this.simTime * 2.4 + i * 1.1);

      if (n.role === 'bank') {
        if (bankDanger) {
          const flash = 0.5 + 0.5 * Math.sin(this.simTime * 9.5);
          n.halo.setFillStyle(0xd93829, 0.18 + flash * 0.32);
          n.ring.setStrokeStyle(3, 0xff6b63, 0.5 + flash * 0.5);
        } else {
          n.halo.setFillStyle(0x45a678, 0.14 + bankPct * 0.22);
          n.ring.setStrokeStyle(2.5, 0x7ee0ae, 0.55 + bob * 0.2);
        }
      } else if (n.role === 'dam' || n.role === 'farm') {
        const glow = 0.12 + powerPct * 0.28 + this.powerPulseTimer * 0.2;
        n.halo.setFillStyle(0xf3ca62, Math.min(0.65, glow));
        n.ring.setStrokeStyle(2.5, 0xf3ca62, 0.35 + powerPct * 0.55);
      } else {
        const reliefGlow = st ? (st.allocations.wpa + st.allocations.ccc) / 8 : 0.4;
        n.halo.setFillStyle(0xd65a28, 0.12 + reliefGlow * 0.25);
        n.ring.setStrokeStyle(2.5, 0xf59d73, 0.4 + reliefGlow * 0.45);
      }

      n.ring.setScale(1 + bob * 0.045);
    }

    // 3. Dust Bowl storm streaks across the Great Plains
    if (st?.dustBowlActive) {
      for (const m of this.dustMotes) {
        const px = this.mapRect.x + m.x * this.mapRect.w;
        const py = this.mapRect.y + m.y * this.mapRect.h;
        this.dustGfx.lineStyle(3, 0xb87638, m.alpha);
        this.dustGfx.beginPath();
        this.dustGfx.moveTo(px, py);
        this.dustGfx.lineTo(px - m.len, py + 4);
        this.dustGfx.strokePath();
      }
    }

    // 4. Bank Run red screen flash overlay
    if (this.flashRedTimer > 0) {
      this.dustGfx.fillStyle(0xb9312a, Math.min(0.28, this.flashRedTimer * 0.22));
      this.dustGfx.fillRect(0, 0, this.scale.width, this.scale.height);
    }
  }
}
