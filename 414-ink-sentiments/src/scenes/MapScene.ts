import Phaser from 'phaser';
import { MOVEMENTS } from '../data/campaignData';
import { CampaignEngine } from '../systems/CampaignEngine';
import { CampaignSnapshot, TownId, WeekResolutionPopup } from '../types';

interface TownVisual {
  id: TownId;
  container: Phaser.GameObjects.Container;
  glowRing: Phaser.GameObjects.Arc;
  selectRing: Phaser.GameObjects.Arc;
  oppRing: Phaser.GameObjects.Arc;
  pinSprite: Phaser.GameObjects.Image;
  lanternSprite: Phaser.GameObjects.Image;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  badgeText: Phaser.GameObjects.Text;
  pipContainer: Phaser.GameObjects.Container;
  baseY: number;
}

export class MapScene extends Phaser.Scene {
  private engine!: CampaignEngine;
  private mapImage!: Phaser.GameObjects.Image;
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private weatherGraphics!: Phaser.GameObjects.Graphics;
  private courierDotGraphics!: Phaser.GameObjects.Graphics;
  private townVisuals: Partial<Record<TownId, TownVisual>> = {};
  private mapBounds = { x: 0, y: 0, w: 1280, h: 720 };
  private elapsed = 0;
  private latestSnapshot: CampaignSnapshot | null = null;
  private onStateBound?: (snap: CampaignSnapshot) => void;
  private onWeekBound?: (popups: WeekResolutionPopup[]) => void;
  private onResizeBound?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindEngine(engine: CampaignEngine): void {
    this.engine = engine;
  }

  public preload(): void {
    this.load.image('ny_map', 'assets/backgrounds/ny_map_1840s.png');
    this.load.image('town_pin', 'assets/sprites/town_hall_pin.png');
    this.load.image('safehouse_lantern', 'assets/sprites/safehouse_lantern.png');
  }

  public create(): void {
    this.townVisuals = {};
    this.elapsed = 0;

    // 1. Background parchment map
    this.mapImage = this.add.image(0, 0, 'ny_map').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Graphics layers for routes, animated couriers, and weather squalls
    this.routeGraphics = this.add.graphics().setDepth(2);
    this.courierDotGraphics = this.add.graphics().setDepth(3);
    this.weatherGraphics = this.add.graphics().setDepth(4);

    // 3. Create interactive town-hall pins
    const snap = this.engine.getSnapshot();
    this.latestSnapshot = snap;

    for (const town of Object.values(snap.towns)) {
      const container = this.add.container(0, 0).setDepth(10);

      const glowRing = this.add.circle(0, 4, 34, 0xd7a94f, 0.28);
      const oppRing = this.add.circle(0, 4, 38, 0x9c2b23, 0).setStrokeStyle(3, 0x9c2b23, 0);
      const selectRing = this.add.circle(0, 4, 42, 0xfdf7eb, 0).setStrokeStyle(3, 0xb38637, 0);

      const pinSprite = this.add.image(0, -10, 'town_pin').setDisplaySize(54, 54);
      const lanternSprite = this.add
        .image(24, -18, 'safehouse_lantern')
        .setDisplaySize(28, 28)
        .setVisible(false);

      const labelBg = this.add
        .rectangle(0, 26, 118, 22, 0x241c15, 0.86)
        .setStrokeStyle(1.5, 0xcfa048, 0.9);
      const labelText = this.add
        .text(0, 26, town.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#f8f0df'
        })
        .setOrigin(0.5, 0.5);

      const badgeText = this.add
        .text(0, 44, '', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#f7d98b',
          backgroundColor: 'rgba(36, 28, 21, 0.85)',
          padding: { x: 5, y: 1 }
        })
        .setOrigin(0.5, 0.5)
        .setVisible(false);

      const pipContainer = this.add.container(0, -40);

      container.add([glowRing, oppRing, selectRing, pinSprite, lanternSprite, labelBg, labelText, badgeText, pipContainer]);
      container.setInteractive(new Phaser.Geom.Circle(0, 0, 44), Phaser.Geom.Circle.Contains);
      if (container.input) container.input.cursor = 'pointer';

      container.on('pointerdown', () => {
        this.engine.selectTown(town.id);
      });

      this.townVisuals[town.id] = {
        id: town.id,
        container,
        glowRing,
        selectRing,
        oppRing,
        pinSprite,
        lanternSprite,
        labelBg,
        labelText,
        badgeText,
        pipContainer,
        baseY: 0
      };
    }

    // 4. Bind engine & resize listeners (cleanup on shutdown)
    this.onStateBound = (nextSnap: CampaignSnapshot) => {
      this.latestSnapshot = nextSnap;
      this.refreshTownVisuals();
    };
    this.onWeekBound = (popups: WeekResolutionPopup[]) => {
      this.spawnResolutionPopups(popups);
    };
    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };

    this.engine.on('stateChanged', this.onStateBound);
    this.engine.on('weekResolved', this.onWeekBound);
    this.scale.on('resize', this.onResizeBound);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this.onStateBound) this.engine.off('stateChanged', this.onStateBound);
      if (this.onWeekBound) this.engine.off('weekResolved', this.onWeekBound);
      if (this.onResizeBound) this.scale.off('resize', this.onResizeBound);
    });

    this.layoutScene(this.scale.width, this.scale.height);
    this.refreshTownVisuals();
  }

  private layoutScene(width: number, height: number): void {
    if (!this.mapImage) return;

    // Cover viewport cleanly while keeping NY corridor centered
    const texW = 2048;
    const texH = 1024;
    const scale = Math.max(width / texW, height / texH) * 1.06;
    const drawW = texW * scale;
    const drawH = texH * scale;

    // Shift slightly left on wide desktop so right Town Dispatch Drawer doesn't cover Albany/NYC,
    // clamped so the map always covers both left and right viewport edges.
    const maxShift = Math.max(0, (drawW - width) * 0.5);
    const desiredShift = width >= 900 ? width * 0.055 : width * 0.025;
    const offsetX = -Math.min(maxShift, desiredShift);
    const cx = width * 0.5 + offsetX;
    const cy = height * 0.5;

    this.mapImage.setPosition(cx, cy).setDisplaySize(drawW, drawH);
    this.mapBounds = {
      x: cx - drawW * 0.5,
      y: cy - drawH * 0.5,
      w: drawW,
      h: drawH
    };

    const pinScale = Phaser.Math.Clamp(Math.min(width, height) / 720, 0.72, 1.05);
    const snap = this.latestSnapshot ?? this.engine.getSnapshot();

    for (const town of Object.values(snap.towns)) {
      const vis = this.townVisuals[town.id];
      if (!vis) continue;
      const pos = this.normToWorld(town.xNorm, town.yNorm);
      vis.container.setPosition(pos.x, pos.y).setScale(pinScale);
      vis.baseY = pos.y;
    }
  }

  private normToWorld(xNorm: number, yNorm: number): { x: number; y: number } {
    return {
      x: this.mapBounds.x + xNorm * this.mapBounds.w,
      y: this.mapBounds.y + yNorm * this.mapBounds.h
    };
  }

  private refreshTownVisuals(): void {
    const snap = this.latestSnapshot;
    if (!snap) return;

    for (const town of Object.values(snap.towns)) {
      const vis = this.townVisuals[town.id];
      if (!vis) continue;

      const isSelected = snap.selectedTownId === town.id && snap.screen === 'playing';
      vis.selectRing.setStrokeStyle(3, 0xf7d98b, isSelected ? 1 : 0);

      const highOpp = town.opposition >= 55;
      vis.oppRing.setStrokeStyle(3, 0x9c2b23, highOpp ? 0.9 : 0);
      vis.lanternSprite.setVisible(town.safehouseActive);

      // Update status badge
      if (town.rivalPamphletActive) {
        vis.badgeText.setText('! Rival Pamphlets').setColor('#ff9d94').setVisible(true);
      } else if (town.localAllianceActive) {
        vis.badgeText.setText('★ Local Alliance').setColor('#f7d98b').setVisible(true);
      } else if (highOpp && !town.safehouseActive) {
        vis.badgeText.setText(`Opposition ${town.opposition}%`).setColor('#ffb5ad').setVisible(true);
      } else {
        vis.badgeText.setVisible(false);
      }

      // Draw assigned resource pips above pin
      vis.pipContainer.removeAll(true);
      const count = town.assignments.length;
      if (count > 0) {
        const spacing = 16;
        const startX = -((count - 1) * spacing) * 0.5;
        town.assignments.forEach((asg, idx) => {
          const color = MOVEMENTS[asg.movement].colorInt;
          const pip = this.add.circle(startX + idx * spacing, 0, 6.5, color, 1).setStrokeStyle(1.8, 0xfaf2e2, 1);
          vis.pipContainer.add(pip);
        });
      }
    }
  }

  private spawnResolutionPopups(popups: WeekResolutionPopup[]): void {
    const snap = this.latestSnapshot;
    if (!snap) return;

    popups.forEach((p, idx) => {
      const town = snap.towns[p.townId];
      if (!town) return;
      const pos = this.normToWorld(town.xNorm, town.yNorm);
      const txt = this.add
        .text(pos.x, pos.y - 44 - idx * 6, p.text, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: '#fdf7eb',
          backgroundColor: p.color,
          padding: { x: 8, y: 3 }
        })
        .setOrigin(0.5, 0.5)
        .setDepth(25);

      this.tweens.add({
        targets: txt,
        y: txt.y - 52,
        alpha: 0,
        duration: 1750,
        ease: 'Cubic.easeOut',
        onComplete: () => txt.destroy()
      });
    });
  }

  public update(_time: number, delta: number): void {
    this.elapsed += delta * 0.001;
    const snap = this.latestSnapshot;
    if (!snap) return;

    // 1. Animate glowing town-hall pins
    for (const town of Object.values(snap.towns)) {
      const vis = this.townVisuals[town.id];
      if (!vis) continue;
      const pulse = 0.22 + 0.14 * Math.sin(this.elapsed * 2.6 + town.xNorm * 8);
      vis.glowRing.setAlpha(town.localAllianceActive ? pulse + 0.25 : pulse);
      vis.glowRing.setFillStyle(town.localAllianceActive ? 0xf2c14e : 0xd7a94f, 1);
      const bob = Math.sin(this.elapsed * 2.1 + town.yNorm * 10) * 2.2;
      vis.pinSprite.setY(-10 + bob);
    }

    // 2. Render courier routes, alliance arcs, coded courier dashes, and weather squalls
    this.routeGraphics.clear();
    this.courierDotGraphics.clear();
    this.weatherGraphics.clear();

    for (const route of snap.routes) {
      const a = this.normToWorld(snap.towns[route.from].xNorm, snap.towns[route.from].yNorm);
      const b = this.normToWorld(snap.towns[route.to].xNorm, snap.towns[route.to].yNorm);

      // Base ink courier route
      if (route.codedCourier) {
        this.routeGraphics.lineStyle(4.5, 0xd7a94f, 0.95);
        this.drawDashedLine(this.routeGraphics, a.x, a.y, b.x, b.y, 12, 8);
      } else if (route.allianceFlowActive) {
        this.routeGraphics.lineStyle(4, 0xcf9b3a, 0.85);
        this.routeGraphics.lineBetween(a.x, a.y, b.x, b.y);
      } else if (route.weatherDelayed) {
        this.routeGraphics.lineStyle(3, 0x4d6278, 0.7);
        this.drawDashedLine(this.routeGraphics, a.x, a.y, b.x, b.y, 6, 8);
      } else {
        this.routeGraphics.lineStyle(2.5, 0x4a3929, 0.55);
        this.routeGraphics.lineBetween(a.x, a.y, b.x, b.y);
      }

      // Animated courier pulse along active alliance or coded routes
      if (route.allianceFlowActive || route.codedCourier) {
        const t = (this.elapsed * 0.42 + (route.id.charCodeAt(0) % 5) * 0.19) % 1;
        const cx = Phaser.Math.Linear(a.x, b.x, t);
        const cy = Phaser.Math.Linear(a.y, b.y, t);
        this.courierDotGraphics.fillStyle(route.codedCourier ? 0xfff3c4 : 0xd7a94f, 0.95);
        this.courierDotGraphics.fillCircle(cx, cy, 4.5);
        this.courierDotGraphics.lineStyle(1.5, 0x241c15, 0.9);
        this.courierDotGraphics.strokeCircle(cx, cy, 4.5);
      }

      // Weather delay storm squall animation
      if (route.weatherDelayed) {
        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5;
        const drift = Math.sin(this.elapsed * 2.2) * 5;
        this.weatherGraphics.fillStyle(0x4b5d6e, 0.45);
        this.weatherGraphics.fillEllipse(mx + drift, my - 4, 46, 22);
        this.weatherGraphics.fillEllipse(mx + drift - 14, my + 2, 30, 16);
        this.weatherGraphics.fillEllipse(mx + drift + 14, my + 2, 30, 16);
        this.weatherGraphics.lineStyle(1.5, 0xdce7f2, 0.75);
        for (let i = -1; i <= 1; i++) {
          const rx = mx + drift + i * 10;
          const ry = my + 8 + ((this.elapsed * 24 + i * 5) % 10);
          this.weatherGraphics.lineBetween(rx, ry, rx - 3, ry + 6);
        }
      }
    }
  }

  private drawDashedLine(
    g: Phaser.GameObjects.Graphics,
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
    if (dist < 1) return;
    const ux = dx / dist;
    const uy = dy / dist;
    let d = 0;
    while (d < dist) {
      const end = Math.min(d + dashLen, dist);
      g.lineBetween(x1 + ux * d, y1 + uy * d, x1 + ux * end, y1 + uy * end);
      d += dashLen + gapLen;
    }
  }
}
