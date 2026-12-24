import Phaser from 'phaser';
import type { BoycottSim } from '../sim/BoycottSim';
import type { PortState, RoadState, RiderState } from '../types';
import { gameAudio } from '../audio';

const MAP_W = 2048;
const MAP_H = 1024;

interface PortVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Sprite;
  labelBg: Phaser.GameObjects.Graphics;
  labelText: Phaser.GameObjects.Text;
  gaugeGfx: Phaser.GameObjects.Graphics;
  haloGfx: Phaser.GameObjects.Graphics;
}

interface RiderVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Sprite;
  glow: Phaser.GameObjects.Arc;
  barGfx: Phaser.GameObjects.Graphics;
}

export class MapScene extends Phaser.Scene {
  private sim!: BoycottSim;
  private onHoverPort?: (port: PortState | null, screenX: number, screenY: number) => void;
  private onSceneReady?: () => void;

  private mapImage!: Phaser.GameObjects.Image;
  private roadGfx!: Phaser.GameObjects.Graphics;
  private dragGfx!: Phaser.GameObjects.Graphics;
  private trailGfx!: Phaser.GameObjects.Graphics;

  private portVisuals = new Map<string, PortVisual>();
  private riderVisuals = new Map<number, RiderVisual>();
  private patrolSprites = new Map<string, Phaser.GameObjects.Image>();

  private mapRect = { x: 0, y: 0, w: MAP_W, h: MAP_H, scale: 1 };
  private dragSourceId: string | null = null;
  private dragPointerPos = { x: 0, y: 0 };
  private hoveredPortId: string | null = null;
  private animTime = 0;

  // Bound listener references for clean shutdown
  private handleResizeBound?: (gameSize: Phaser.Structs.Size) => void;
  private onArrivedBound?: (info: { rider: RiderState; port: PortState; boycottGain: number }) => void;
  private onInterceptedBound?: (info: { rider: RiderState; port: PortState; road: RoadState }) => void;
  private onCollapsedBound?: (port: PortState) => void;
  private onDispatchedBound?: (rider: RiderState) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindExternal(
    sim: BoycottSim,
    callbacks: {
      onHoverPort: (port: PortState | null, screenX: number, screenY: number) => void;
      onSceneReady: () => void;
    }
  ): void {
    this.sim = sim;
    this.onHoverPort = callbacks.onHoverPort;
    this.onSceneReady = callbacks.onSceneReady;
  }

  public preload(): void {
    this.load.image('colonial_seaboard', 'assets/backgrounds/colonial_seaboard.png');
    this.load.image('express_rider', 'assets/sprites/express_rider.png');
    this.load.image('governor_patrol', 'assets/sprites/governor_patrol.png');
    this.load.image('wax_seal', 'assets/sprites/wax_seal.png');
    this.load.spritesheet('port_states', 'assets/sprites/port_states_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
  }

  public create(): void {
    this.portVisuals.clear();
    this.riderVisuals.clear();
    this.patrolSprites.clear();
    this.dragSourceId = null;
    this.hoveredPortId = null;

    // Map background
    this.mapImage = this.add.image(0, 0, 'colonial_seaboard').setOrigin(0, 0).setDepth(0);

    // Road, trail, and drag graphics layers
    this.roadGfx = this.add.graphics().setDepth(2);
    this.trailGfx = this.add.graphics().setDepth(4);
    this.dragGfx = this.add.graphics().setDepth(9);

    // Create 13 colonial port town markers
    for (const port of this.sim.ports.values()) {
      this.createPortVisual(port);
    }

    // Pointer drag & release handlers
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.dragSourceId) {
        this.dragPointerPos.x = pointer.x;
        this.dragPointerPos.y = pointer.y;
      }
      if (this.hoveredPortId) {
        const p = this.sim.ports.get(this.hoveredPortId) ?? null;
        this.onHoverPort?.(p, pointer.x, pointer.y);
      }
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (!this.dragSourceId) return;
      const sourceId = this.dragSourceId;
      this.dragSourceId = null;
      this.dragGfx.clear();

      // Find port under drop point
      const droppedPort = this.findPortNear(pointer.x, pointer.y, 44);
      if (droppedPort && droppedPort.id !== sourceId) {
        gameAudio.unlockAndStartBgm();
        this.sim.dispatchRider(sourceId, droppedPort.id);
      }
    });

    // Subscribe to simulation visual events
    this.onDispatchedBound = (rider) => {
      gameAudio.playSfx(rider.mode === 'standard' ? 'dispatch' : 'press');
    };
    this.onArrivedBound = ({ port, boycottGain }) => {
      gameAudio.playSfx('seal');
      this.spawnWaxSealPopup(port, `+${boycottGain}%`);
    };
    this.onInterceptedBound = ({ port }) => {
      gameAudio.playSfx('warning');
      this.spawnAlertRing(port, 0xb82929, 'LEAK!');
      this.cameras.main.shake(220, 0.004);
    };
    this.onCollapsedBound = (port) => {
      gameAudio.playSfx('collapse');
      this.spawnAlertRing(port, 0x8a1818, 'COLLAPSED');
      this.cameras.main.shake(300, 0.006);
    };

    this.sim.on('rider_dispatched', this.onDispatchedBound);
    this.sim.on('rider_arrived', this.onArrivedBound);
    this.sim.on('rider_intercepted', this.onInterceptedBound);
    this.sim.on('port_collapsed', this.onCollapsedBound);

    // Responsive layout
    this.layoutMap(this.scale.width, this.scale.height);
    this.handleResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutMap(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.handleResizeBound);

    this.events.once('shutdown', () => {
      if (this.handleResizeBound) this.scale.off('resize', this.handleResizeBound);
      if (this.onDispatchedBound) this.sim.off('rider_dispatched', this.onDispatchedBound);
      if (this.onArrivedBound) this.sim.off('rider_arrived', this.onArrivedBound);
      if (this.onInterceptedBound) this.sim.off('rider_intercepted', this.onInterceptedBound);
      if (this.onCollapsedBound) this.sim.off('port_collapsed', this.onCollapsedBound);
    });

    this.onSceneReady?.();
  }

  private createPortVisual(port: PortState): void {
    const container = this.add.container(0, 0).setDepth(5);
    const haloGfx = this.add.graphics();
    const sprite = this.add.sprite(0, 0, 'port_states', 0).setOrigin(0.5, 0.55);
    const gaugeGfx = this.add.graphics();
    const labelBg = this.add.graphics();
    const labelText = this.add
      .text(0, 0, port.name, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#24170e',
      })
      .setOrigin(0.5, 0.5);

    container.add([haloGfx, sprite, gaugeGfx, labelBg, labelText]);

    // Generous hit circle for comfortable click & touch
    const hitZone = this.add
      .zone(0, 0, 62, 62)
      .setInteractive({ useHandCursor: true });
    container.add(hitZone);

    hitZone.on('pointerover', (pointer: Phaser.Input.Pointer) => {
      this.hoveredPortId = port.id;
      this.onHoverPort?.(this.sim.ports.get(port.id) ?? null, pointer.x, pointer.y);
    });

    hitZone.on('pointerout', () => {
      if (this.hoveredPortId === port.id) {
        this.hoveredPortId = null;
        this.onHoverPort?.(null, 0, 0);
      }
    });

    hitZone.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.sim.screen !== 'playing') return;
      gameAudio.unlockAndStartBgm();
      this.dragSourceId = port.id;
      this.dragPointerPos.x = pointer.x;
      this.dragPointerPos.y = pointer.y;

      // Also support immediate click-to-dispatch when pointerup lands on same port
      const startX = pointer.x;
      const startY = pointer.y;
      const onUp = (upPtr: Phaser.Input.Pointer) => {
        this.input.off('pointerup', onUp);
        const dist = Phaser.Math.Distance.Between(startX, startY, upPtr.x, upPtr.y);
        if (dist < 18) {
          this.sim.handlePortClick(port.id);
        }
      };
      this.input.on('pointerup', onUp);
    });

    this.portVisuals.set(port.id, {
      container,
      sprite,
      labelBg,
      labelText,
      gaugeGfx,
      haloGfx,
    });
  }

  private mapToScreen(u: number, v: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + u * this.mapRect.w,
      y: this.mapRect.y + v * this.mapRect.h,
    };
  }

  private findPortNear(sx: number, sy: number, maxDist: number): PortState | null {
    let best: PortState | null = null;
    let bestD = maxDist;
    for (const p of this.sim.ports.values()) {
      const pos = this.mapToScreen(p.u, p.v);
      const d = Phaser.Math.Distance.Between(sx, sy, pos.x, pos.y);
      if (d < bestD) {
        bestD = d;
        best = p;
      }
    }
    return best;
  }

  private layoutMap(viewW: number, viewH: number): void {
    if (!this.mapImage || viewW <= 0 || viewH <= 0) return;

    // Cover full viewport edge-to-edge so no dark letterbox bars appear,
    // while keeping the coastal port band (u: 0.20..0.88, v: 0.15..0.82) inside HUD safe bounds.
    const scaleCover = Math.max(viewW / MAP_W, viewH / MAP_H);
    const w = MAP_W * scaleCover;
    const h = MAP_H * scaleCover;
    const x = (viewW - w) * 0.5;
    const y = (viewH - h) * 0.5;

    this.mapRect = { x, y, w, h, scale: scaleCover };
    this.mapImage.setPosition(x, y).setDisplaySize(w, h);

    // Reposition all 13 ports
    const iconScale = Phaser.Math.Clamp(scaleCover * 0.24, 0.13, 0.24);
    const fontSize = viewW < 900 ? 11 : 13;

    for (const port of this.sim.ports.values()) {
      const vis = this.portVisuals.get(port.id);
      if (!vis) continue;
      const pos = this.mapToScreen(port.u, port.v);
      vis.container.setPosition(pos.x, pos.y);
      vis.sprite.setScale(iconScale);

      const lx = port.labelOffset.x * Phaser.Math.Clamp(scaleCover * 1.45, 0.72, 1.15);
      const ly = port.labelOffset.y * Phaser.Math.Clamp(scaleCover * 1.45, 0.72, 1.15);
      vis.labelText.setFontSize(`${fontSize}px`);
      vis.labelText.setPosition(lx, ly);

      const padX = 6;
      const padY = 2;
      const bw = vis.labelText.width + padX * 2;
      const bh = vis.labelText.height + padY * 2;
      vis.labelBg.clear();
      vis.labelBg.fillStyle(0xf5e8c8, 0.92);
      vis.labelBg.lineStyle(1.25, 0x3b2618, 0.9);
      vis.labelBg.fillRoundedRect(lx - bw / 2, ly - bh / 2, bw, bh, 3);
      vis.labelBg.strokeRoundedRect(lx - bw / 2, ly - bh / 2, bw, bh, 3);
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;
    this.sim.step(dt);

    this.renderRoadsAndPatrols();
    this.renderPorts();
    this.renderRiders();
    this.renderDragLine();
  }

  private getRoadMidpoint(a: { x: number; y: number }, b: { x: number; y: number }): { x: number; y: number } {
    const mx = (a.x + b.x) * 0.5;
    const my = (a.y + b.y) * 0.5;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    // Slight inland curve
    const nx = -dy * 0.1;
    const ny = dx * 0.1;
    return { x: mx + nx, y: my + ny };
  }

  private sampleQuad(
    a: { x: number; y: number },
    c: { x: number; y: number },
    b: { x: number; y: number },
    t: number
  ): { x: number; y: number } {
    const inv = 1 - t;
    return {
      x: inv * inv * a.x + 2 * inv * t * c.x + t * t * b.x,
      y: inv * inv * a.y + 2 * inv * t * c.y + t * t * b.y,
    };
  }

  private renderRoadsAndPatrols(): void {
    this.roadGfx.clear();
    const activePatrolIds = new Set<string>();
    const pulse = 0.65 + 0.35 * Math.sin(this.animTime * 4.5);

    for (const road of this.sim.roads.values()) {
      const pa = this.sim.ports.get(road.fromId)!;
      const pb = this.sim.ports.get(road.toId)!;
      const a = this.mapToScreen(pa.u, pa.v);
      const b = this.mapToScreen(pb.u, pb.v);
      const mid = this.getRoadMidpoint(a, b);

      const isSelectedLink =
        this.sim.screen === 'playing' &&
        (road.fromId === this.sim.selectedPortId || road.toId === this.sim.selectedPortId);

      // Draw curved road using 12 segments
      const pts: Array<{ x: number; y: number }> = [];
      for (let i = 0; i <= 12; i++) {
        pts.push(this.sampleQuad(a, mid, b, i / 12));
      }

      // Base ink road line
      this.roadGfx.lineStyle(isSelectedLink ? 4 : 2.6, 0x3b2718, isSelectedLink ? 0.85 : 0.55);
      this.strokePolyline(this.roadGfx, pts);

      // Glowing amber synchronized road
      if (road.syncGlow > 0.08) {
        this.roadGfx.lineStyle(5.5, 0xe8b43c, road.syncGlow * 0.32 * pulse);
        this.strokePolyline(this.roadGfx, pts);
        this.roadGfx.lineStyle(2.4, 0xf6cf65, road.syncGlow * 0.88);
        this.strokePolyline(this.roadGfx, pts);
      }

      // Outgoing highlight from selected port
      if (isSelectedLink) {
        this.roadGfx.lineStyle(3, 0xffd268, 0.55 * pulse);
        this.strokePolyline(this.roadGfx, pts);
      }

      // Hazard overlays
      if (road.hazard === 'weather') {
        this.roadGfx.lineStyle(3.5, 0x3b6c8c, 0.85);
        for (let i = 0; i < pts.length - 1; i += 2) {
          this.roadGfx.lineBetween(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y);
        }
        // Storm droplet indicator at midpoint
        const mp = pts[6];
        this.roadGfx.fillStyle(0x2c5773, 0.92);
        this.roadGfx.fillCircle(mp.x, mp.y, 8);
        this.roadGfx.lineStyle(1.5, 0xe8dec8, 0.9);
        this.roadGfx.strokeCircle(mp.x, mp.y, 8);
      } else if (road.hazard === 'patrol') {
        this.roadGfx.lineStyle(4, 0xb52b2b, 0.55 * pulse);
        this.strokePolyline(this.roadGfx, pts);

        activePatrolIds.add(road.id);
        let patrolImg = this.patrolSprites.get(road.id);
        if (!patrolImg) {
          patrolImg = this.add.image(0, 0, 'governor_patrol').setDepth(7).setOrigin(0.5, 0.65);
          this.patrolSprites.set(road.id, patrolImg);
        }
        const pos = this.sampleQuad(a, mid, b, road.patrolProgress);
        const nextPos = this.sampleQuad(a, mid, b, Math.min(1, road.patrolProgress + 0.03 * road.patrolDir));
        const pScale = Phaser.Math.Clamp(this.mapRect.scale * 0.21, 0.11, 0.2);
        patrolImg.setPosition(pos.x, pos.y + Math.sin(this.animTime * 9) * 1.5);
        patrolImg.setScale(pScale);
        patrolImg.setFlipX(nextPos.x < pos.x);
      }
    }

    // Remove expired patrol sprites
    for (const [roadId, img] of this.patrolSprites.entries()) {
      if (!activePatrolIds.has(roadId)) {
        img.destroy();
        this.patrolSprites.delete(roadId);
      }
    }
  }

  private strokePolyline(gfx: Phaser.GameObjects.Graphics, pts: Array<{ x: number; y: number }>): void {
    gfx.beginPath();
    gfx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      gfx.lineTo(pts[i].x, pts[i].y);
    }
    gfx.strokePath();
  }

  private renderPorts(): void {
    const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 5);

    for (const port of this.sim.ports.values()) {
      const vis = this.portVisuals.get(port.id);
      if (!vis) continue;

      const frame = port.status === 'active' ? 0 : port.status === 'pressured' ? 1 : 2;
      if (vis.sprite.frame.name !== String(frame)) {
        vis.sprite.setFrame(frame);
      }

      // Halo rings (selection, blockade, boost flash)
      vis.haloGfx.clear();
      const isSelected = this.sim.screen === 'playing' && this.sim.selectedPortId === port.id;
      if (isSelected) {
        vis.haloGfx.lineStyle(3, 0xe8b43c, 0.9);
        vis.haloGfx.strokeCircle(0, 0, 26 + pulse * 3);
        vis.haloGfx.fillStyle(0xf5cf6b, 0.18);
        vis.haloGfx.fillCircle(0, 0, 25);
      }
      if (port.blockadedTimer > 0) {
        vis.haloGfx.lineStyle(3, 0xc73832, 0.9);
        vis.haloGfx.strokeCircle(0, 0, 30);
      }
      if (port.boostFlash > 0) {
        vis.haloGfx.lineStyle(3, 0xffe49c, port.boostFlash);
        vis.haloGfx.strokeCircle(0, 0, 22 + (1 - port.boostFlash) * 20);
      }

      // Compact dual port gauges below emblem (Boycott gold bar + Customs crimson bar)
      vis.gaugeGfx.clear();
      const barW = 36;
      const bx = -barW / 2;
      const by = 19;

      // Boycott gauge
      vis.gaugeGfx.fillStyle(0x281c14, 0.88);
      vis.gaugeGfx.fillRect(bx - 1, by - 1, barW + 2, 6);
      const bFill = Math.max(0, Math.min(1, port.boycott / 100)) * barW;
      vis.gaugeGfx.fillStyle(port.status === 'active' ? 0xe5b241 : 0xb38b47, 1);
      vis.gaugeGfx.fillRect(bx, by, bFill, 4);

      // Customs Pressure gauge
      vis.gaugeGfx.fillStyle(0x281c14, 0.88);
      vis.gaugeGfx.fillRect(bx - 1, by + 6, barW + 2, 5);
      const pFill = Math.max(0, Math.min(1, port.pressure / 100)) * barW;
      vis.gaugeGfx.fillStyle(port.pressure >= 70 ? 0xd9382e : 0xa3352e, 1);
      vis.gaugeGfx.fillRect(bx, by + 7, pFill, 3);
    }
  }

  private renderRiders(): void {
    this.trailGfx.clear();
    const aliveIds = new Set<number>();
    const riderScale = Phaser.Math.Clamp(this.mapRect.scale * 0.22, 0.12, 0.21);

    for (const rider of this.sim.riders) {
      aliveIds.add(rider.id);
      const pa = this.sim.ports.get(rider.fromId);
      const pb = this.sim.ports.get(rider.toId);
      if (!pa || !pb) continue;

      const a = this.mapToScreen(pa.u, pa.v);
      const b = this.mapToScreen(pb.u, pb.v);
      const mid = this.getRoadMidpoint(a, b);
      const pos = this.sampleQuad(a, mid, b, rider.progress);
      const ahead = this.sampleQuad(a, mid, b, Math.min(1, rider.progress + 0.04));

      // Glowing amber/indigo rider trail
      const trailColor =
        rider.mode === 'cipher' ? 0x62a8d4 : rider.mode === 'decoy' ? 0xd9534f : 0xf4c34c;
      for (let k = 1; k <= 5; k++) {
        const tPrev = Math.max(0, rider.progress - k * 0.035);
        const tp = this.sampleQuad(a, mid, b, tPrev);
        this.trailGfx.fillStyle(trailColor, (1 - k / 6) * 0.65);
        this.trailGfx.fillCircle(tp.x, tp.y, 4.5 - k * 0.6);
      }

      let rv = this.riderVisuals.get(rider.id);
      if (!rv) {
        const container = this.add.container(pos.x, pos.y).setDepth(8);
        const glow = this.add.circle(0, 0, 14, trailColor, 0.28);
        const sprite = this.add.sprite(0, 0, 'express_rider').setOrigin(0.5, 0.65);
        const barGfx = this.add.graphics();
        container.add([glow, sprite, barGfx]);
        rv = { container, sprite, glow, barGfx };
        this.riderVisuals.set(rider.id, rv);
      }

      const gallopBob = Math.sin(this.animTime * 16 + rider.id) * 2.2;
      rv.container.setPosition(pos.x, pos.y + gallopBob);
      rv.sprite.setScale(riderScale);
      rv.sprite.setFlipX(ahead.x < pos.x);
      rv.glow.setFillStyle(trailColor, 0.25 + 0.12 * Math.sin(this.animTime * 8));

      // Delayed deadline bar above rider
      rv.barGfx.clear();
      if (rider.delayed) {
        const ratio = Math.max(0, rider.deadline / rider.maxDeadline);
        rv.barGfx.fillStyle(0x1f140d, 0.9);
        rv.barGfx.fillRect(-15, -24, 30, 5);
        rv.barGfx.fillStyle(ratio > 0.35 ? 0xe6a832 : 0xd9382e, 1);
        rv.barGfx.fillRect(-14, -23, 28 * ratio, 3);
      }
    }

    for (const [id, rv] of this.riderVisuals.entries()) {
      if (!aliveIds.has(id)) {
        rv.container.destroy();
        this.riderVisuals.delete(id);
      }
    }
  }

  private renderDragLine(): void {
    this.dragGfx.clear();
    if (!this.dragSourceId || this.sim.screen !== 'playing') return;
    const src = this.sim.ports.get(this.dragSourceId);
    if (!src) return;
    const start = this.mapToScreen(src.u, src.v);
    this.dragGfx.lineStyle(3.5, 0xf2c34f, 0.9);
    this.dragGfx.lineBetween(start.x, start.y, this.dragPointerPos.x, this.dragPointerPos.y);
    this.dragGfx.fillStyle(0xf2c34f, 0.95);
    this.dragGfx.fillCircle(this.dragPointerPos.x, this.dragPointerPos.y, 6);
  }

  private spawnWaxSealPopup(port: PortState, label: string): void {
    const pos = this.mapToScreen(port.u, port.v);
    const seal = this.add.image(pos.x, pos.y - 6, 'wax_seal').setDepth(12).setScale(0.05);
    const txt = this.add
      .text(pos.x, pos.y - 26, label, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#2b1b10',
        backgroundColor: '#f5e8c8',
        padding: { x: 4, y: 1 },
      })
      .setOrigin(0.5)
      .setDepth(13);

    this.tweens.add({
      targets: seal,
      scale: 0.16,
      duration: 180,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: seal,
          alpha: 0,
          y: pos.y - 22,
          duration: 620,
          delay: 140,
          onComplete: () => seal.destroy(),
        });
      },
    });

    this.tweens.add({
      targets: txt,
      y: pos.y - 52,
      alpha: 0,
      duration: 860,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private spawnAlertRing(port: PortState, color: number, text: string): void {
    const pos = this.mapToScreen(port.u, port.v);
    const ring = this.add.circle(pos.x, pos.y, 16, color, 0).setStrokeStyle(4, color, 1).setDepth(12);
    const txt = this.add
      .text(pos.x, pos.y - 28, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#fff2e6',
        backgroundColor: '#9b2626',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(13);

    this.tweens.add({
      targets: ring,
      scale: 2.6,
      alpha: 0,
      duration: 650,
      ease: 'Quad.easeOut',
      onComplete: () => ring.destroy(),
    });

    this.tweens.add({
      targets: txt,
      y: pos.y - 56,
      alpha: 0,
      duration: 950,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }
}
