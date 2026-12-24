import Phaser from 'phaser';
import { CITY_CONFIGS } from './data';
import type { GameSimulation } from './simulation';
import type { CityId, WireState } from './types';

interface CityNodeVisual {
  id: CityId;
  container: Phaser.GameObjects.Container;
  emblem: Phaser.GameObjects.Image;
  ringGfx: Phaser.GameObjects.Graphics;
  namePlate: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  statusText: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private sim!: GameSimulation;
  private onSceneReadyCb?: () => void;
  private onSelectCb?: () => void;

  private mapImg!: Phaser.GameObjects.Image;
  private compassImg!: Phaser.GameObjects.Image;
  private wireGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;

  private cityVisuals: Record<CityId, CityNodeVisual> = {} as Record<CityId, CityNodeVisual>;
  private courierPool: Map<number, Phaser.GameObjects.Image> = new Map();
  private stormPool: Map<number, Phaser.GameObjects.Image> = new Map();

  private mapRect = { x: 0, y: 0, w: 1280, h: 720 };
  private animTime = 0;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bind(sim: GameSimulation, onReady: () => void, onSelect: () => void): void {
    this.sim = sim;
    this.onSceneReadyCb = onReady;
    this.onSelectCb = onSelect;
  }

  public preload(): void {
    this.load.image('europe_map', 'assets/backgrounds/europe_map.png');
    this.load.image('city_emblem', 'assets/sprites/city_emblem.png');
    this.load.image('courier', 'assets/sprites/courier.png');
    this.load.image('compass_rose', 'assets/sprites/compass_rose.png');
    this.load.image('storm_cloud', 'assets/sprites/storm_cloud.png');
  }

  public create(): void {
    this.animTime = 0;
    this.courierPool.clear();
    this.stormPool.clear();

    this.cameras.main.setBackgroundColor('#1b150f');

    // Lithograph map background
    this.mapImg = this.add.image(0, 0, 'europe_map').setOrigin(0.5, 0.5).setDepth(0);

    // Ornate engraved compass rose in lower-left sea corner
    this.compassImg = this.add.image(0, 0, 'compass_rose').setOrigin(0.5, 0.5).setDepth(2).setAlpha(0.86);

    // Telegraph & rail wires graphics layer
    this.wireGfx = this.add.graphics().setDepth(3);

    // Sparks, pulses, static arcs layer
    this.fxGfx = this.add.graphics().setDepth(6);

    // Create 5 capital nodes
    this.cityVisuals = {} as Record<CityId, CityNodeVisual>;
    for (const cfg of CITY_CONFIGS) {
      const container = this.add.container(0, 0).setDepth(5);
      const ringGfx = this.add.graphics();
      const emblem = this.add.image(0, 0, 'city_emblem').setOrigin(0.5, 0.5);
      const namePlate = this.add.graphics();
      const nameText = this.add
        .text(0, 32, cfg.name.toUpperCase(), {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#241911',
          align: 'center',
        })
        .setOrigin(0.5, 0.5);

      const statusText = this.add
        .text(0, 48, '', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#f5ead0',
          align: 'center',
          stroke: '#241911',
          strokeThickness: 3,
        })
        .setOrigin(0.5, 0.5);

      container.add([ringGfx, emblem, namePlate, nameText, statusText]);
      this.cityVisuals[cfg.id] = {
        id: cfg.id,
        container,
        emblem,
        ringGfx,
        namePlate,
        nameText,
        statusText,
      };
    }

    // Unified pointer handler for cities and wires (works identically for mouse & touch)
    this.input.on('pointerdown', this.handlePointerDown, this);

    // Responsive resize
    this.layout(this.scale.width, this.scale.height);
    this.scale.on('resize', this.handleResize, this);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.handleResize, this);
      this.input.off('pointerdown', this.handlePointerDown, this);
      this.courierPool.clear();
      this.stormPool.clear();
    });

    if (this.onSceneReadyCb) this.onSceneReadyCb();
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    this.layout(gameSize.width, gameSize.height);
  }

  private layout(vw: number, vh: number): void {
    // Fit 2:1 europe_map cleanly while preserving aspect and filling nicely
    const mapAspect = 2048 / 1024; // 2.0
    const hudTopPad = vw < 900 ? 52 : 68;
    const hudBottomPad = vw < 900 ? 78 : 96;
    const availW = Math.max(320, vw - 16);
    const availH = Math.max(220, vh - hudTopPad - hudBottomPad);

    let drawW = availW;
    let drawH = drawW / mapAspect;
    if (drawH > availH) {
      drawH = availH;
      drawW = drawH * mapAspect;
    }
    // Slight bleed-fill on wide screens so parchment looks rich
    const cx = vw * 0.5;
    const cy = hudTopPad + availH * 0.5;

    this.mapRect = { x: cx - drawW * 0.5, y: cy - drawH * 0.5, w: drawW, h: drawH };
    this.mapImg.setPosition(cx, cy).setDisplaySize(drawW, drawH);

    // Compass rose in bottom-left Atlantic/Bay of Biscay corner of the map
    const compassScale = Math.max(0.24, Math.min(0.46, drawW / 2400));
    this.compassImg
      .setPosition(this.mapRect.x + drawW * 0.11, this.mapRect.y + drawH * 0.80)
      .setScale(compassScale);

    // Update city node positions & scale
    const nodeScale = Math.max(0.19, Math.min(0.32, drawW / 3700));
    const plateOffsetY = Math.round(256 * nodeScale * 0.54 + 10);

    for (const cfg of CITY_CONFIGS) {
      const vis = this.cityVisuals[cfg.id];
      if (!vis) continue;
      const pt = this.mapToScreen(cfg.u, cfg.v);
      vis.container.setPosition(pt.x, pt.y);
      vis.emblem.setScale(nodeScale);

      const fontSize = vw < 900 ? 12 : 14;
      vis.nameText.setFontSize(fontSize).setPosition(0, plateOffsetY);
      vis.statusText.setFontSize(Math.max(10, fontSize - 3)).setPosition(0, plateOffsetY + 16);

      const pw = Math.max(66, vis.nameText.width + 16);
      const ph = fontSize + 7;
      vis.namePlate.clear();
      vis.namePlate.fillStyle(0xf2e4c4, 0.94);
      vis.namePlate.lineStyle(1.6, 0x2b1d12, 0.92);
      vis.namePlate.fillRoundedRect(-pw * 0.5, plateOffsetY - ph * 0.5, pw, ph, 3);
      vis.namePlate.strokeRoundedRect(-pw * 0.5, plateOffsetY - ph * 0.5, pw, ph, 3);
    }
  }

  private mapToScreen(u: number, v: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + u * this.mapRect.w,
      y: this.mapRect.y + v * this.mapRect.h,
    };
  }

  private handlePointerDown(pointer: Phaser.Input.Pointer): void {
    if (!this.sim || this.sim.screen !== 'playing' || this.sim.paused) return;

    const px = pointer.x;
    const py = pointer.y;

    // 1. Hit-test cities first (generous tap radius for touch)
    const cityHitR = Math.max(32, this.mapRect.w * 0.036);
    for (const cfg of CITY_CONFIGS) {
      const pt = this.mapToScreen(cfg.u, cfg.v);
      if (Math.hypot(px - pt.x, py - pt.y) <= cityHitR) {
        const alreadySelected =
          this.sim.selected?.kind === 'city' && this.sim.selected.id === cfg.id;
        this.sim.selectCity(cfg.id);
        const city = this.sim.cities[cfg.id];
        if (!city.charterRatified && city.charterProgress >= 100) {
          this.sim.openCharterForCity(cfg.id);
        } else if (alreadySelected) {
          if (city.isOffline || city.signal < 40) {
            this.sim.boostCitySignal(cfg.id);
          } else {
            this.sim.dispatchFromCity(cfg.id);
          }
        }
        if (this.onSelectCb) this.onSelectCb();
        return;
      }
    }

    // 2. Hit-test telegraph wires (distance to segment)
    const wireHitDist = Math.max(18, this.mapRect.w * 0.018);
    let bestWire: WireState | null = null;
    let bestDist = wireHitDist;
    for (const wire of this.sim.wires) {
      const a = this.mapToScreen(this.sim.cities[wire.from].u, this.sim.cities[wire.from].v);
      const b = this.mapToScreen(this.sim.cities[wire.to].u, this.sim.cities[wire.to].v);
      const d = this.distToSegment(px, py, a.x, a.y, b.x, b.y);
      if (d < bestDist) {
        bestDist = d;
        bestWire = wire;
      }
    }

    if (bestWire) {
      const alreadySelected =
        this.sim.selected?.kind === 'wire' && this.sim.selected.id === bestWire.id;
      this.sim.selectWire(bestWire.id);
      if (alreadySelected) {
        if (bestWire.status === 'cut') this.sim.repairWire(bestWire.id);
        else if (bestWire.status === 'jammed') this.sim.clearJamming(bestWire.id);
      }
      if (this.onSelectCb) this.onSelectCb();
    }
  }

  private distToSegment(
    px: number,
    py: number,
    x1: number,
    y1: number,
    x2: number,
    y2: number
  ): number {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq < 0.001) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  public update(_time: number, deltaMs: number): void {
    if (!this.sim) return;
    const dt = Math.min(deltaMs / 1000, 0.1);
    this.animTime += dt;

    // Gentle engraved compass breathing sway
    this.compassImg.setRotation(Math.sin(this.animTime * 0.35) * 0.04);

    this.drawWiresAndFx();
    this.updateCityVisuals();
    this.syncCouriers();
    this.syncStorms();
  }

  private drawWiresAndFx(): void {
    this.wireGfx.clear();
    this.fxGfx.clear();

    for (const wire of this.sim.wires) {
      const a = this.mapToScreen(this.sim.cities[wire.from].u, this.sim.cities[wire.from].v);
      const b = this.mapToScreen(this.sim.cities[wire.to].u, this.sim.cities[wire.to].v);
      const isSelected = this.sim.selected?.kind === 'wire' && this.sim.selected.id === wire.id;

      // Subtle rail cross-ties along intact or jammed lines for 19th-century lithograph rail/telegraph aesthetic
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy);
      const nx = -dy / Math.max(1, len);
      const ny = dx / Math.max(1, len);

      if (isSelected) {
        this.wireGfx.lineStyle(9, 0xe6b44c, 0.35);
        this.wireGfx.beginPath();
        this.wireGfx.moveTo(a.x, a.y);
        this.wireGfx.lineTo(b.x, b.y);
        this.wireGfx.strokePath();
      }

      if (wire.status === 'intact') {
        // Inked base wire + warm brass sheen
        this.wireGfx.lineStyle(3.2, 0x2d2015, 0.85);
        this.wireGfx.beginPath();
        this.wireGfx.moveTo(a.x, a.y);
        this.wireGfx.lineTo(b.x, b.y);
        this.wireGfx.strokePath();

        this.wireGfx.lineStyle(1.4, 0xd8a64c, 0.75);
        this.wireGfx.beginPath();
        this.wireGfx.moveTo(a.x, a.y);
        this.wireGfx.lineTo(b.x, b.y);
        this.wireGfx.strokePath();

        // Rail cross-ticks
        const step = 18;
        this.wireGfx.lineStyle(1.1, 0x2d2015, 0.45);
        for (let d = 22; d < len - 22; d += step) {
          const t = d / len;
          const mx = a.x + dx * t;
          const my = a.y + dy * t;
          this.wireGfx.beginPath();
          this.wireGfx.moveTo(mx - nx * 3.5, my - ny * 3.5);
          this.wireGfx.lineTo(mx + nx * 3.5, my + ny * 3.5);
          this.wireGfx.strokePath();
        }
      } else if (wire.status === 'cut') {
        // Broken ends with a central gap and BRIGHT ORANGE CRACKLING SPARKS
        const gap = 0.09;
        const m1x = a.x + dx * (0.5 - gap);
        const m1y = a.y + dy * (0.5 - gap);
        const m2x = a.x + dx * (0.5 + gap);
        const m2y = a.y + dy * (0.5 + gap);

        this.wireGfx.lineStyle(3, 0x5c2016, 0.85);
        this.wireGfx.beginPath();
        this.wireGfx.moveTo(a.x, a.y);
        this.wireGfx.lineTo(m1x, m1y);
        this.wireGfx.moveTo(m2x, m2y);
        this.wireGfx.lineTo(b.x, b.y);
        this.wireGfx.strokePath();

        // Crackling bright orange electrical sparks at the severed gap!
        const cx = (m1x + m2x) * 0.5;
        const cy = (m1y + m2y) * 0.5;
        const pulse = 0.65 + 0.35 * Math.sin(this.animTime * 28 + wire.sparkTimer * 10);

        // Glowing orange halo
        this.fxGfx.fillStyle(0xff6a00, 0.35 * pulse);
        this.fxGfx.fillCircle(cx, cy, 18);
        this.fxGfx.fillStyle(0xffae22, 0.75 * pulse);
        this.fxGfx.fillCircle(cx, cy, 8);

        // Jagged bright orange-yellow spark arcs
        this.fxGfx.lineStyle(2.2, 0xff8c1a, 0.95);
        for (let s = 0; s < 5; s++) {
          const ang = (this.animTime * 11 + s * 1.35 + wire.id.length) % (Math.PI * 2);
          const r1 = 6 + ((s * 7) % 6);
          const r2 = 15 + ((Math.floor(this.animTime * 20) + s * 5) % 10);
          const jx = cx + Math.cos(ang) * r1;
          const jy = cy + Math.sin(ang) * r1;
          const ex = cx + Math.cos(ang + 0.25) * r2;
          const ey = cy + Math.sin(ang + 0.25) * r2;
          this.fxGfx.beginPath();
          this.fxGfx.moveTo(cx, cy);
          this.fxGfx.lineTo(jx, jy);
          this.fxGfx.lineTo(ex, ey);
          this.fxGfx.strokePath();
        }
        // Bright white-hot core
        this.fxGfx.fillStyle(0xfff1b8, 0.95);
        this.fxGfx.fillCircle(cx, cy, 3.5);
      } else if (wire.status === 'repairing') {
        this.wireGfx.lineStyle(3, 0x6b4c24, 0.75);
        this.wireGfx.beginPath();
        this.wireGfx.moveTo(a.x, a.y);
        this.wireGfx.lineTo(b.x, b.y);
        this.wireGfx.strokePath();

        // Repair progress highlight
        const rx = a.x + dx * wire.repairProgress;
        const ry = a.y + dy * wire.repairProgress;
        this.wireGfx.lineStyle(4, 0xe6b44c, 0.95);
        this.wireGfx.beginPath();
        this.wireGfx.moveTo(a.x, a.y);
        this.wireGfx.lineTo(rx, ry);
        this.wireGfx.strokePath();
      } else if (wire.status === 'jammed') {
        // Imperial jamming: crimson-violet interference zigzag wave
        this.wireGfx.lineStyle(3.2, 0x6b1d3a, 0.88);
        this.wireGfx.beginPath();
        this.wireGfx.moveTo(a.x, a.y);
        this.wireGfx.lineTo(b.x, b.y);
        this.wireGfx.strokePath();

        const segs = 14;
        this.fxGfx.lineStyle(2.0, 0xd9385a, 0.85);
        this.fxGfx.beginPath();
        for (let k = 0; k <= segs; k++) {
          const t = k / segs;
          const amp = Math.sin(t * Math.PI) * 7 * Math.sin(this.animTime * 14 + k * 1.4);
          const wx = a.x + dx * t + nx * amp;
          const wy = a.y + dy * t + ny * amp;
          if (k === 0) this.fxGfx.moveTo(wx, wy);
          else this.fxGfx.lineTo(wx, wy);
        }
        this.fxGfx.strokePath();
      }
    }

    // Draw glowing telegraph pulses along wires
    for (const p of this.sim.pulses) {
      const a = this.mapToScreen(this.sim.cities[p.from].u, this.sim.cities[p.from].v);
      const b = this.mapToScreen(this.sim.cities[p.to].u, this.sim.cities[p.to].v);
      const px = a.x + (b.x - a.x) * p.t;
      const py = a.y + (b.y - a.y) * p.t;

      const tailT = Math.max(0, p.t - 0.08);
      const tx = a.x + (b.x - a.x) * tailT;
      const ty = a.y + (b.y - a.y) * tailT;

      if (p.kind === 'jammed') {
        this.fxGfx.lineStyle(3.5, 0xd9385a, 0.6);
        this.fxGfx.beginPath();
        this.fxGfx.moveTo(tx, ty);
        this.fxGfx.lineTo(px, py);
        this.fxGfx.strokePath();
        this.fxGfx.fillStyle(0xff7799, 0.9);
        this.fxGfx.fillCircle(px, py, 4.5);
      } else {
        const isDispatch = p.kind === 'dispatch';
        const outerR = isDispatch ? 13 : 8.5;
        const innerR = isDispatch ? 5.5 : 3.5;

        this.fxGfx.lineStyle(isDispatch ? 4.5 : 2.5, 0xffb833, isDispatch ? 0.82 : 0.55);
        this.fxGfx.beginPath();
        this.fxGfx.moveTo(tx, ty);
        this.fxGfx.lineTo(px, py);
        this.fxGfx.strokePath();

        this.fxGfx.fillStyle(0xffa622, isDispatch ? 0.36 : 0.24);
        this.fxGfx.fillCircle(px, py, outerR);
        this.fxGfx.fillStyle(0xfff4c2, 0.98);
        this.fxGfx.fillCircle(px, py, innerR);
      }
    }
  }

  private updateCityVisuals(): void {
    const baseR = Math.max(24, Math.min(36, this.mapRect.w * 0.029));

    for (const cfg of CITY_CONFIGS) {
      const city = this.sim.cities[cfg.id];
      const vis = this.cityVisuals[cfg.id];
      if (!city || !vis) continue;

      const isSelected = this.sim.selected?.kind === 'city' && this.sim.selected.id === city.id;
      vis.ringGfx.clear();

      // Selection halo
      if (isSelected) {
        vis.ringGfx.lineStyle(3, 0xffd269, 0.9);
        vis.ringGfx.strokeCircle(0, 0, baseR + 7);
      }

      // Dispatch flash ripple
      if (city.dispatchFlash > 0) {
        const rr = baseR + (1 - city.dispatchFlash) * 26;
        vis.ringGfx.lineStyle(3, 0xffc84a, city.dispatchFlash * 0.85);
        vis.ringGfx.strokeCircle(0, 0, rr);
      }

      // Signal strength ring around the medallion
      const sigFrac = city.signal / 100;
      const ringColor = city.isOffline
        ? 0xd93829
        : city.isFading
          ? 0x7e7e7e
          : city.charterRatified
            ? 0x3b8c52
            : 0xd99b2e;

      vis.ringGfx.lineStyle(4, 0x241911, 0.5);
      vis.ringGfx.strokeCircle(0, 0, baseR + 2);

      if (sigFrac > 0.01) {
        vis.ringGfx.lineStyle(3.5, ringColor, 0.95);
        vis.ringGfx.beginPath();
        vis.ringGfx.arc(0, 0, baseR + 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sigFrac, false);
        vis.ringGfx.strokePath();
      }

      // Charter Ready pulsing golden outer beacon
      if (!city.charterRatified && city.charterProgress >= 100) {
        const beat = 0.55 + 0.45 * Math.sin(this.animTime * 6.5);
        vis.ringGfx.lineStyle(3, 0xffe07a, beat);
        vis.ringGfx.strokeCircle(0, 0, baseR + 11 + beat * 4);
      }

      // Dim gray pulsing visual when signal fades (<35%), red flash when offline
      if (city.isOffline) {
        const flash = Math.sin(this.animTime * 10) > 0;
        vis.emblem.setTint(flash ? 0x993333 : 0x555555).setTintMode(Phaser.TintModes.MULTIPLY);
        vis.emblem.setAlpha(0.75);
        vis.statusText.setText('OFFLINE').setColor('#ff8c7a');
      } else if (city.isFading) {
        const dim = 0.45 + 0.35 * Math.sin(this.animTime * 5.2);
        const g = Math.floor(dim * 195);
        const grayColor = (g << 16) | (g << 8) | g;
        vis.emblem.setTint(grayColor).setTintMode(Phaser.TintModes.MULTIPLY);
        vis.emblem.setAlpha(0.68 + dim * 0.22);
        vis.statusText.setText(`STATIC ${Math.round(city.signal)}%`).setColor('#d0d0d0');
      } else {
        vis.emblem.clearTint().setTintMode(Phaser.TintModes.MULTIPLY).setAlpha(1);
        if (city.charterRatified) {
          vis.statusText.setText('RATIFIED ★').setColor('#8ef0a8');
        } else if (city.charterProgress >= 100) {
          vis.statusText.setText('CHARTER READY!').setColor('#ffe27a');
        } else {
          vis.statusText.setText(`${Math.round(city.charterProgress)}%`).setColor('#f2dfb7');
        }
      }
    }
  }

  private syncCouriers(): void {
    const activeIds = new Set<number>();
    const courierScale = Math.max(0.14, Math.min(0.24, this.mapRect.w / 5200));

    for (const c of this.sim.couriers) {
      activeIds.add(c.id);
      let sprite = this.courierPool.get(c.id);
      if (!sprite) {
        sprite = this.add.image(0, 0, 'courier').setDepth(7).setOrigin(0.5, 0.5);
        this.courierPool.set(c.id, sprite);
      }
      const a = this.mapToScreen(this.sim.cities[c.from].u, this.sim.cities[c.from].v);
      const b = this.mapToScreen(this.sim.cities[c.to].u, this.sim.cities[c.to].v);
      const x = a.x + (b.x - a.x) * c.t;
      const y = a.y + (b.y - a.y) * c.t + Math.sin(this.animTime * 14 + c.id) * 2.5;
      sprite.setPosition(x, y).setScale(courierScale);
    }

    for (const [id, sprite] of this.courierPool.entries()) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.courierPool.delete(id);
      }
    }
  }

  private syncStorms(): void {
    const activeIds = new Set<number>();

    for (const s of this.sim.storms) {
      activeIds.add(s.id);
      let sprite = this.stormPool.get(s.id);
      if (!sprite) {
        sprite = this.add.image(0, 0, 'storm_cloud').setDepth(8).setOrigin(0.5, 0.5);
        this.stormPool.set(s.id, sprite);
      }
      const pt = this.mapToScreen(s.u, s.v);
      const targetDiam = s.radiusU * this.mapRect.w * 2.05;
      const fadeIn = Math.min(1, s.life / 2.0);
      const fadeOut = Math.min(1, (s.maxLife - s.life) / 2.5);
      sprite
        .setPosition(pt.x, pt.y)
        .setDisplaySize(targetDiam, targetDiam)
        .setRotation(s.rotation)
        .setAlpha(0.76 * fadeIn * fadeOut);
    }

    for (const [id, sprite] of this.stormPool.entries()) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.stormPool.delete(id);
      }
    }
  }
}
