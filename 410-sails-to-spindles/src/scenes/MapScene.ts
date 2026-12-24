import Phaser from 'phaser';
import { PHASE_CONFIG, PORT_SITES } from '../data/historicalData';
import type { FloatingPopEvent, Simulation } from '../sim/Simulation';
import type { SimState } from '../types';

interface MillVisual {
  id: string;
  container: Phaser.GameObjects.Container;
  blueprintGfx: Phaser.GameObjects.Graphics;
  millSprite: Phaser.GameObjects.Image;
  wheelSprite: Phaser.GameObjects.Image;
  guildBadge: Phaser.GameObjects.Container;
  selectRing: Phaser.GameObjects.Graphics;
  labelText: Phaser.GameObjects.Text;
  hitZone: Phaser.GameObjects.Zone;
}

interface PatrolShip {
  sprite: Phaser.GameObjects.Image;
  portIndex: number;
  angle: number;
  speed: number;
  orbitScale: number;
  nation: 'british' | 'french';
}

interface MerchantShip {
  sprite: Phaser.GameObjects.Image;
  baseNx: number;
  baseNy: number;
  phaseOffset: number;
  speed: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: Simulation;
  private mapImage!: Phaser.GameObjects.Image;
  private droughtTintOverlay!: Phaser.GameObjects.Rectangle;
  private blockadeGfx!: Phaser.GameObjects.Graphics;
  private laneGfx!: Phaser.GameObjects.Graphics;
  private millVisuals: MillVisual[] = [];
  private fortSprites: Phaser.GameObjects.Image[] = [];
  private portLabels: Phaser.GameObjects.Text[] = [];
  private patrolShips: PatrolShip[] = [];
  private merchantShips: MerchantShip[] = [];
  private timeElapsed = 0;

  // Computed map layout rectangle in screen pixels
  private mapX = 0;
  private mapY = 0;
  private mapW = 1280;
  private mapH = 720;

  private boundOnStateChanged?: (state: SimState) => void;
  private boundOnFloatingPop?: (pop: FloatingPopEvent) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public setSimulation(sim: Simulation): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('map_bg', 'assets/backgrounds/new_england_map.png');
    this.load.image('merchant_ship', 'assets/sprites/merchant_ship.png');
    this.load.image('warship', 'assets/sprites/warship.png');
    this.load.image('textile_mill', 'assets/sprites/textile_mill.png');
    this.load.image('water_wheel', 'assets/sprites/water_wheel.png');
    this.load.image('coastal_fort', 'assets/sprites/coastal_fort.png');
  }

  public create(): void {
    this.millVisuals = [];
    this.fortSprites = [];
    this.portLabels = [];
    this.patrolShips = [];
    this.merchantShips = [];
    this.timeElapsed = 0;

    // 1. New England Nautical Chart Backdrop
    this.mapImage = this.add.image(0, 0, 'map_bg').setOrigin(0, 0).setDepth(0);

    // 2. Subtle warm sepia drought overlay (hidden unless drought active)
    this.droughtTintOverlay = this.add
      .rectangle(0, 0, 100, 100, 0xc88a2e, 0.22)
      .setOrigin(0, 0)
      .setDepth(1)
      .setVisible(false);

    // 3. Shipping lanes & Blockade rings graphics layers
    this.laneGfx = this.add.graphics().setDepth(2);
    this.blockadeGfx = this.add.graphics().setDepth(3);

    // 4. Coastal Port Labels & Fort Sprites
    PORT_SITES.forEach((port) => {
      const fort = this.add
        .image(0, 0, 'coastal_fort')
        .setDepth(5)
        .setVisible(false);
      this.fortSprites.push(fort);

      const label = this.add
        .text(0, 0, port.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#16324f',
          backgroundColor: 'rgba(246, 238, 220, 0.85)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5, 0)
        .setDepth(8);
      this.portLabels.push(label);
    });

    // 5. Blockade Patrol Warships (British crimson & French navy frigates)
    PORT_SITES.forEach((_, idx) => {
      for (let k = 0; k < 2; k++) {
        const sprite = this.add.image(0, 0, 'warship').setDepth(6);
        const nation: 'british' | 'french' = k === 0 ? 'british' : 'french';
        if (nation === 'french') {
          sprite.setTint(0xc8dcff);
        }
        this.patrolShips.push({
          sprite,
          portIndex: idx,
          angle: idx * 1.9 + k * Math.PI,
          speed: 0.35 + idx * 0.06,
          orbitScale: k === 0 ? 1.0 : 1.32,
          nation,
        });
      }
    });

    // 6. American Merchant Tall Ships
    const merchantRoutes = [
      { baseNx: 0.65, baseNy: 0.49, phaseOffset: 0, speed: 0.55 },
      { baseNx: 0.68, baseNy: 0.62, phaseOffset: 2.1, speed: 0.45 },
      { baseNx: 0.64, baseNy: 0.38, phaseOffset: 4.2, speed: 0.5 },
    ];
    merchantRoutes.forEach((r) => {
      const sprite = this.add.image(0, 0, 'merchant_ship').setDepth(6);
      this.merchantShips.push({ sprite, ...r });
    });

    // 7. Interactive River Mill Sites
    for (const mill of this.sim.state.mills) {
      const container = this.add.container(0, 0).setDepth(7);

      const selectRing = this.add.graphics();
      const blueprintGfx = this.add.graphics();
      const millSprite = this.add.image(0, -6, 'textile_mill').setVisible(false);
      const wheelSprite = this.add.image(24, 10, 'water_wheel').setVisible(false);

      // Guild Star Badge (shown when Apprentice Guild is trained -> 0% errors)
      const guildBg = this.add.circle(0, 0, 10, 0xb8872f, 1).setStrokeStyle(2, 0xfff4d6);
      const guildStar = this.add
        .text(0, 0, '★', {
          fontFamily: 'Spectral, serif',
          fontSize: '12px',
          color: '#fff9ec',
        })
        .setOrigin(0.5);
      const guildBadge = this.add.container(-22, -22, [guildBg, guildStar]).setVisible(false);

      const labelText = this.add
        .text(0, 26, mill.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#1b2838',
          backgroundColor: 'rgba(248, 241, 224, 0.92)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5, 0);

      const hitZone = this.add
        .zone(0, 0, 86, 74)
        .setInteractive({ useHandCursor: true });

      hitZone.on('pointerdown', () => {
        if (this.sim.state.screen === 'playing') {
          this.sim.selectMill(mill.id);
        }
      });

      container.add([selectRing, blueprintGfx, millSprite, wheelSprite, guildBadge, labelText, hitZone]);

      this.millVisuals.push({
        id: mill.id,
        container,
        blueprintGfx,
        millSprite,
        wheelSprite,
        guildBadge,
        selectRing,
        labelText,
        hitZone,
      });
    }

    // Subscribe to Simulation updates
    this.boundOnStateChanged = () => this.syncFromState();
    this.boundOnFloatingPop = (pop) => this.spawnFloatingPop(pop);
    this.sim.on('stateChanged', this.boundOnStateChanged);
    this.sim.on('floatingPop', this.boundOnFloatingPop);

    this.scale.on('resize', this.handleResize, this);
    this.events.once('shutdown', () => {
      this.scale.off('resize', this.handleResize, this);
      if (this.boundOnStateChanged) this.sim.off('stateChanged', this.boundOnStateChanged);
      if (this.boundOnFloatingPop) this.sim.off('floatingPop', this.boundOnFloatingPop);
    });

    this.handleResize();
    this.syncFromState();
  }

  private normToScreen(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapX + nx * this.mapW,
      y: this.mapY + ny * this.mapH,
    };
  }

  private handleResize(): void {
    const viewW = this.scale.width;
    const viewH = this.scale.height;
    const isPlaying = this.sim?.state.screen === 'playing';
    const isCompact = viewW <= 920 || viewH <= 500;
    const topBarH = isPlaying ? (isCompact ? 44 : 54) : 0;
    const ledgerW = isPlaying ? (isCompact ? 274 : 344) : 0;

    const availW = Math.max(320, viewW - ledgerW);
    const availH = Math.max(240, viewH - topBarH);

    // Map image is 2048x1024 (2:1). Cover the available map viewport cleanly,
    // centering around normalized x = 0.54 (New England coast + rivers + Atlantic blockade)
    const mapAspect = 2.0;
    const availAspect = availW / availH;

    if (availAspect > mapAspect) {
      this.mapW = availW;
      this.mapH = availW / mapAspect;
      this.mapX = 0;
      this.mapY = topBarH + (availH - this.mapH) * 0.5;
    } else {
      this.mapH = availH;
      this.mapW = availH * mapAspect;
      // Focus horizontally around nx = 0.52 so rivers + ports + Atlantic blockade stay centered
      const desiredCenterX = availW * 0.52;
      this.mapX = Phaser.Math.Clamp(desiredCenterX - this.mapW * 0.53, availW - this.mapW, 0);
      this.mapY = topBarH;
    }

    this.mapImage.setPosition(this.mapX, this.mapY).setDisplaySize(this.mapW, this.mapH);
    this.droughtTintOverlay.setPosition(this.mapX, this.mapY).setSize(this.mapW * 0.62, this.mapH);

    const spriteScale = Phaser.Math.Clamp(this.mapH / 820, 0.55, 1.05);

    // Position Ports & Forts
    PORT_SITES.forEach((port, idx) => {
      const pos = this.normToScreen(port.nx, port.ny);
      this.fortSprites[idx].setPosition(pos.x, pos.y).setScale(0.20 * spriteScale);
      this.portLabels[idx].setPosition(pos.x, pos.y + 18 * spriteScale);
    });

    // Position Mill Sites
    this.millVisuals.forEach((mv) => {
      const millData = this.sim.state.mills.find((m) => m.id === mv.id);
      if (!millData) return;
      const pos = this.normToScreen(millData.nx, millData.ny);
      mv.container.setPosition(pos.x, pos.y).setScale(spriteScale);
    });

    this.syncFromState();
  }

  private syncFromState(): void {
    if (!this.sim) return;
    const s = this.sim.state;

    // Drought tint
    this.droughtTintOverlay.setVisible(s.droughtMonthsLeft > 0);

    // Coastal Forts appear progressively as defense increases
    this.fortSprites.forEach((fort, idx) => {
      const threshold = (idx + 1) * 30; // 30%, 60%, 90% (or show first fort at 40%)
      fort.setVisible(s.coastalDefense >= threshold);
    });

    // Update each River Mill Visual
    for (const mv of this.millVisuals) {
      const mill = s.mills.find((m) => m.id === mv.id);
      if (!mill) continue;

      const isSelected = s.selectedMillId === mill.id && s.screen === 'playing';
      mv.selectRing.clear();
      if (isSelected) {
        mv.selectRing.lineStyle(2.5, 0xa8422d, 0.95);
        mv.selectRing.strokeRoundedRect(-40, -34, 80, 62, 8);
      }

      mv.blueprintGfx.clear();
      if (!mill.built) {
        // Crisp architectural blueprint footprint
        mv.millSprite.setVisible(false);
        mv.wheelSprite.setVisible(false);
        mv.guildBadge.setVisible(false);

        mv.blueprintGfx.fillStyle(0x1f4e79, 0.84);
        mv.blueprintGfx.fillRoundedRect(-28, -22, 56, 40, 5);
        mv.blueprintGfx.lineStyle(1.8, 0xd9ecff, 0.92);
        mv.blueprintGfx.strokeRoundedRect(-28, -22, 56, 40, 5);
        // Blueprint grid lines
        mv.blueprintGfx.lineStyle(1, 0x8cc2f2, 0.45);
        mv.blueprintGfx.lineBetween(-28, -2, 28, -2);
        mv.blueprintGfx.lineBetween(0, -22, 0, 18);
        mv.blueprintGfx.strokeRect(-16, -13, 32, 22);
        mv.labelText.setText(`${mill.name} (Blueprint)`);
      } else {
        mv.millSprite.setVisible(true).setScale(0.24 + (mill.wheelLevel - 1) * 0.025);
        // Water wheel visibly grows when upgraded to Larger Water Wheel!
        const wheelScale = 0.12 + (mill.wheelLevel - 1) * 0.04;
        mv.wheelSprite.setVisible(true).setScale(wheelScale);
        mv.guildBadge.setVisible(mill.guildTrained);

        const bolts = this.sim.getMillMonthlyBolts(mill);
        mv.labelText.setText(`${mill.name} • ${bolts}b/m`);
      }
    }
  }

  private spawnFloatingPop(pop: FloatingPopEvent): void {
    const pos = this.normToScreen(pop.nx, pop.ny);
    const txt = this.add
      .text(pos.x, pos.y, pop.text, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#ffffff',
        backgroundColor: pop.color,
        padding: { x: 6, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(20);

    this.tweens.add({
      targets: txt,
      y: pos.y - 36,
      alpha: 0,
      duration: 1500,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  public update(_time: number, delta: number): void {
    const dtSec = Math.min(delta / 1000, 0.1);
    this.timeElapsed += dtSec;

    // Step simulation
    if (this.sim) {
      this.sim.step(dtSec);
    }

    const s = this.sim.state;
    const phaseMeta = PHASE_CONFIG[s.phase];
    const spriteScale = Phaser.Math.Clamp(this.mapH / 820, 0.55, 1.05);

    // 1. Spin water wheels (halted during unmitigated river drought!)
    const droughtHalt = s.droughtMonthsLeft > 0 && !s.droughtMitigated;
    const droughtSlow = s.droughtMonthsLeft > 0 && s.droughtMitigated ? 0.45 : 1.0;
    const simSpeedFactor = s.paused && s.screen === 'playing' ? 0.15 : s.speed;

    for (const mv of this.millVisuals) {
      const mill = s.mills.find((m) => m.id === mv.id);
      if (mill && mill.built && !droughtHalt) {
        const spinRate = (1.1 + mill.wheelLevel * 0.75) * droughtSlow * (0.6 + simSpeedFactor * 0.4);
        mv.wheelSprite.rotation += dtSec * spinRate;
      }
    }

    // 2. Draw Atlantic Shipping Lanes
    this.laneGfx.clear();
    const laneAlpha = s.merchantPolicy === 'run' ? 0.55 : 0.18;
    this.laneGfx.lineStyle(2, 0xf6eedc, laneAlpha);
    PORT_SITES.forEach((port) => {
      const p1 = this.normToScreen(port.nx + 0.01, port.ny);
      const p2 = this.normToScreen(0.95, port.ny - 0.04);
      this.drawDashedLine(this.laneGfx, p1.x, p1.y, p2.x, p2.y, 10, 8);
    });

    // 3. Draw Animated Coastal Blockade Rings (British crimson & French navy)
    this.blockadeGfx.clear();
    const strength = phaseMeta.blockadeStrength;
    // Blockade rings visibly tighten closer to shore during Embargo & War of 1812!
    const tightness = 1.28 - strength * 0.42;
    const pulse = 1 + Math.sin(this.timeElapsed * 2.4) * 0.035;

    PORT_SITES.forEach((port, idx) => {
      const center = this.normToScreen(port.nx + 0.015, port.ny);
      const baseR = port.blockadeRadiusNorm * this.mapW * tightness * pulse;

      // Outer French patrol ring (royal navy blue)
      this.blockadeGfx.lineStyle(2, 0x26548a, 0.35 + strength * 0.4);
      this.drawDashedArc(this.blockadeGfx, center.x, center.y, baseR * 1.28, -Math.PI * 0.48, Math.PI * 0.48, 12);

      // Inner British naval blockade ring (crimson)
      this.blockadeGfx.lineStyle(2.8, 0x9e2a2b, 0.42 + strength * 0.52);
      this.drawDashedArc(this.blockadeGfx, center.x, center.y, baseR, -Math.PI * 0.52, Math.PI * 0.52, 10);

      // Update warships patrolling along the blockade rings
      this.patrolShips
        .filter((p) => p.portIndex === idx)
        .forEach((ship) => {
          const speedMult = 0.5 + strength * 1.1;
          ship.angle += dtSec * ship.speed * speedMult;
          const arcAngle = Math.sin(ship.angle) * 0.85; // patrol eastern ocean arc
          const r = baseR * ship.orbitScale;
          const sx = center.x + Math.cos(arcAngle) * r;
          const sy = center.y + Math.sin(arcAngle) * r;
          ship.sprite.setPosition(sx, sy).setScale(0.22 * spriteScale);
          // Point tangent to patrol arc
          const dir = Math.cos(ship.angle) >= 0 ? 1 : -1;
          ship.sprite.setRotation(arcAngle + (Math.PI / 2) * dir);
          ship.sprite.setAlpha(ship.nation === 'british' ? 0.95 : 0.45 + strength * 0.5);
        });
    });

    // 4. Animate American Merchant Tall Ships
    this.merchantShips.forEach((ms, idx) => {
      const port = PORT_SITES[idx % PORT_SITES.length];
      ms.sprite.setScale(0.21 * spriteScale);
      if (s.merchantPolicy === 'run' || s.screen === 'title') {
        const wave = Math.sin(this.timeElapsed * ms.speed + ms.phaseOffset);
        const nx = port.nx + 0.03 + (wave * 0.5 + 0.5) * 0.14;
        const ny = port.ny + Math.cos(this.timeElapsed * ms.speed * 0.8 + ms.phaseOffset) * 0.018;
        const pos = this.normToScreen(nx, ny);
        ms.sprite.setPosition(pos.x, pos.y);
        ms.sprite.setFlipX(Math.cos(this.timeElapsed * ms.speed + ms.phaseOffset) < 0);
        ms.sprite.setAlpha(0.95);
      } else {
        // Moored safely inside harbor when holding ships in port
        const pos = this.normToScreen(port.nx - 0.008, port.ny + 0.005);
        const bob = Math.sin(this.timeElapsed * 2.0 + ms.phaseOffset) * 2.5;
        ms.sprite.setPosition(pos.x, pos.y + bob);
        ms.sprite.setFlipX(false);
        ms.sprite.setAlpha(0.75);
      }
    });
  }

  private drawDashedLine(
    gfx: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    dashLen: number,
    gapLen: number
  ): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist <= 0) return;
    const steps = Math.floor(dist / (dashLen + gapLen));
    for (let i = 0; i <= steps; i++) {
      const t0 = (i * (dashLen + gapLen)) / dist;
      const t1 = Math.min(1, (i * (dashLen + gapLen) + dashLen) / dist);
      gfx.lineBetween(x1 + dx * t0, y1 + dy * t0, x1 + dx * t1, y1 + dy * t1);
    }
  }

  private drawDashedArc(
    gfx: Phaser.GameObjects.Graphics,
    cx: number,
    cy: number,
    r: number,
    startAngle: number,
    endAngle: number,
    segments: number
  ): void {
    const step = (endAngle - startAngle) / segments;
    for (let i = 0; i < segments; i++) {
      const a0 = startAngle + i * step;
      const a1 = a0 + step * 0.62;
      gfx.beginPath();
      gfx.arc(cx, cy, r, a0, a1, false);
      gfx.strokePath();
    }
  }
}
