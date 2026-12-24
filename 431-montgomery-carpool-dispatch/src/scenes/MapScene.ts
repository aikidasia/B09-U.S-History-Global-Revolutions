import Phaser from 'phaser';
import { BoycottSim } from '../sim';
import {
  GARAGE_POS,
  MAP_NODES,
  NODE_BY_ID,
  ROAD_EDGES,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../mapData';
import type { FloatingCallout } from '../types';

interface HubVisual {
  nodeId: string;
  container: Phaser.GameObjects.Container;
  pin: Phaser.GameObjects.Image;
  glow: Phaser.GameObjects.Arc;
  badgeBg?: Phaser.GameObjects.Arc;
  badgeText?: Phaser.GameObjects.Text;
  label: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private sim!: BoycottSim;

  private roadGraphics!: Phaser.GameObjects.Graphics;
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private dragGraphics!: Phaser.GameObjects.Graphics;
  private walkerGraphics!: Phaser.GameObjects.Graphics;
  private fxGraphics!: Phaser.GameObjects.Graphics;

  private hubVisuals: Map<string, HubVisual> = new Map();
  private wagonSprites: Map<string, Phaser.GameObjects.Container> = new Map();
  private checkpointSprites: Map<string, Phaser.GameObjects.Container> = new Map();
  private mechanicSprite!: Phaser.GameObjects.Container;

  private selectedChurchId: string | null = null;
  private pointerWorld = { x: WORLD_WIDTH * 0.5, y: WORLD_HEIGHT * 0.5 };
  private ripples: Array<{ x: number; y: number; r: number; maxR: number; color: number; alpha: number }> = [];

  private boundOnResize?: (gameSize: Phaser.Structs.Size) => void;
  private boundOnCallout?: (c: FloatingCallout) => void;
  private boundOnRally?: () => void;
  private boundOnSupply?: () => void;

  constructor(sim: BoycottSim) {
    super({ key: 'MapScene' });
    this.sim = sim;
  }

  init(data?: { sim?: BoycottSim }): void {
    if (data?.sim) this.sim = data.sim;
    this.selectedChurchId = null;
    this.hubVisuals.clear();
    this.wagonSprites.clear();
    this.checkpointSprites.clear();
    this.ripples = [];
  }

  preload(): void {
    this.load.image('montgomery_map', 'assets/backgrounds/montgomery_map.png');
    this.load.image('wagon_base', 'assets/sprites/wagon_base.png');
    this.load.image('wagon_ochre', 'assets/sprites/wagon_ochre.png');
    this.load.image('wagon_burgundy', 'assets/sprites/wagon_burgundy.png');
    this.load.image('mechanic_van', 'assets/sprites/mechanic_van.png');
    this.load.image('church_hub', 'assets/sprites/church_hub.png');
    this.load.image('workplace_hub', 'assets/sprites/workplace_hub.png');
    this.load.image('checkpoint', 'assets/sprites/checkpoint.png');
  }

  create(): void {
    // 1. Mid-century parchment Montgomery map backdrop
    const bg = this.add.image(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5, 'montgomery_map');
    bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
    bg.setDepth(0);

    // Subtle warm paper vignette frame
    const frame = this.add.graphics().setDepth(1);
    frame.lineStyle(8, 0x8b6738, 0.55);
    frame.strokeRect(10, 10, WORLD_WIDTH - 20, WORLD_HEIGHT - 20);
    frame.lineStyle(2, 0xc8963e, 0.7);
    frame.strokeRect(18, 18, WORLD_WIDTH - 36, WORLD_HEIGHT - 36);

    // 2. Road network layer (main avenues & neighborhood backroads)
    this.roadGraphics = this.add.graphics().setDepth(2);
    this.drawStaticRoads();

    // 3. Pin-and-string route lines layer
    this.routeGraphics = this.add.graphics().setDepth(3);

    // 4. Drag preview string & ripple FX layers
    this.fxGraphics = this.add.graphics().setDepth(4);
    this.dragGraphics = this.add.graphics().setDepth(5);
    this.walkerGraphics = this.add.graphics().setDepth(12);

    // 5. Central MIA Garage marker
    this.drawGarageMarker();

    // 6. Glowing Church Pickup Hubs & Workplace Drop-Off Pins
    this.createHubPins();

    // 7. Mobile Mechanic Van sprite
    this.createMechanicSprite();

    // 8. Input handlers (tap/click/drag routes, click checkpoints, click routes)
    this.bindInput();

    // 9. Simulation event hooks
    this.boundOnCallout = (c: FloatingCallout) => this.spawnFloatingText(c);
    this.boundOnRally = () => {
      for (const node of MAP_NODES) {
        if (node.kind === 'church') {
          this.ripples.push({ x: node.x, y: node.y, r: 16, maxR: 150, color: 0xe7b85c, alpha: 0.9 });
        }
      }
    };
    this.boundOnSupply = () => {
      for (const node of MAP_NODES) {
        if (node.kind === 'church') {
          this.ripples.push({ x: node.x, y: node.y, r: 16, maxR: 130, color: 0x3a6b4c, alpha: 0.9 });
        }
      }
    };
    this.sim.on('callout', this.boundOnCallout);
    this.sim.on('rallyRipple', this.boundOnRally);
    this.sim.on('supplyRipple', this.boundOnSupply);

    // 10. Responsive camera framing
    this.fitCamera(this.scale.width, this.scale.height);
    this.boundOnResize = (gameSize: Phaser.Structs.Size) => {
      this.fitCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.boundOnResize);

    this.events.once('shutdown', () => {
      if (this.boundOnResize) this.scale.off('resize', this.boundOnResize);
      if (this.boundOnCallout) this.sim.off('callout', this.boundOnCallout);
      if (this.boundOnRally) this.sim.off('rallyRipple', this.boundOnRally);
      if (this.boundOnSupply) this.sim.off('supplyRipple', this.boundOnSupply);
    });
  }

  private fitCamera(viewW: number, viewH: number): void {
    const cam = this.cameras.main;
    if (!cam) return;
    // Leave subtle top/bottom room for HUD bars while keeping map lush & full
    const topPad = viewH < 480 ? 54 : 78;
    const botPad = viewH < 480 ? 54 : 72;
    const availH = Math.max(200, viewH - topPad - botPad);
    const availW = Math.max(280, viewW - 16);

    const zoomX = availW / WORLD_WIDTH;
    const zoomY = availH / WORLD_HEIGHT;
    const zoom = Math.max(Math.min(zoomX, zoomY) * 1.03, 0.35);

    cam.setZoom(zoom);
    cam.centerOn(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5 + (topPad - botPad) * 0.25);
  }

  private drawStaticRoads(): void {
    const g = this.roadGraphics;
    g.clear();

    // Neighborhood backroads (subtle warm dashed side streets)
    for (const edge of ROAD_EDGES) {
      if (edge.kind !== 'backroad') continue;
      const a = NODE_BY_ID[edge.from];
      const b = NODE_BY_ID[edge.to];
      this.drawDashedLine(g, a.x, a.y, b.x, b.y, 10, 8, 4.5, 0x6b7f5e, 0.55);
    }

    // Main Avenues (warm inked borders + cream avenue fill)
    for (const edge of ROAD_EDGES) {
      if (edge.kind !== 'main') continue;
      const a = NODE_BY_ID[edge.from];
      const b = NODE_BY_ID[edge.to];
      g.lineStyle(13, 0x5c4631, 0.5);
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.lineTo(b.x, b.y);
      g.strokePath();

      g.lineStyle(8, 0xf2e4c6, 0.85);
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.lineTo(b.x, b.y);
      g.strokePath();
    }

    // Subtle brass junction tacks
    for (const node of MAP_NODES) {
      if (node.kind !== 'junction') continue;
      g.fillStyle(0x8b6738, 0.7);
      g.fillCircle(node.x, node.y, 5);
      g.fillStyle(0xf5ebd6, 0.9);
      g.fillCircle(node.x, node.y, 2.2);
    }
  }

  private drawDashedLine(
    g: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    dashLen: number,
    gapLen: number,
    lineWidth: number,
    color: number,
    alpha: number,
  ): void {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const dx = (x2 - x1) / Math.max(1, dist);
    const dy = (y2 - y1) / Math.max(1, dist);
    g.lineStyle(lineWidth, color, alpha);
    let pos = 0;
    while (pos < dist) {
      const end = Math.min(dist, pos + dashLen);
      g.beginPath();
      g.moveTo(x1 + dx * pos, y1 + dy * pos);
      g.lineTo(x1 + dx * end, y1 + dy * end);
      g.strokePath();
      pos += dashLen + gapLen;
    }
  }

  private drawGarageMarker(): void {
    const c = this.add.container(GARAGE_POS.x, GARAGE_POS.y).setDepth(6);
    const disc = this.add.circle(0, 0, 18, 0x241c15, 0.78).setStrokeStyle(2, 0xc8963e);
    const txt = this.add
      .text(0, 0, 'MIA', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '10px',
        color: '#f5ebd6',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);
    c.add([disc, txt]);
  }

  private createHubPins(): void {
    for (const node of MAP_NODES) {
      if (node.kind === 'junction') continue;
      const isChurch = node.kind === 'church';
      const container = this.add.container(node.x, node.y).setDepth(isChurch ? 10 : 9);

      // Warm glowing halo under Church Pickup Hubs
      const glow = this.add.circle(
        0,
        0,
        isChurch ? 36 : 30,
        isChurch ? 0xe7b85c : 0x2a5282,
        isChurch ? 0.32 : 0.22,
      );
      container.add(glow);

      const pin = this.add
        .image(0, -14, isChurch ? 'church_hub' : 'workplace_hub')
        .setOrigin(0.5, 0.75)
        .setScale(isChurch ? 0.29 : 0.27);
      container.add(pin);

      // Crisp name ribbon under pin
      const labelBg = this.add
        .rectangle(0, 26, isChurch ? 104 : 112, 20, isChurch ? 0x2b1e12 : 0x15253b, 0.9)
        .setStrokeStyle(1.5, 0xc8963e);
      const label = this.add
        .text(0, 26, node.shortName, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#fff6e5',
        })
        .setOrigin(0.5);
      container.add([labelBg, label]);

      let badgeBg: Phaser.GameObjects.Arc | undefined;
      let badgeText: Phaser.GameObjects.Text | undefined;
      if (isChurch) {
        badgeBg = this.add.circle(24, -36, 13, 0xb83b2d, 1).setStrokeStyle(2, 0xf5ebd6);
        badgeText = this.add
          .text(24, -36, '4', {
            fontFamily: 'SpaceMono, monospace',
            fontSize: '12px',
            fontStyle: 'bold',
            color: '#ffffff',
          })
          .setOrigin(0.5);
        container.add([badgeBg, badgeText]);
      }

      // Generous interactive hit zone for mouse & touch
      const hit = this.add
        .circle(0, -4, 42, 0x000000, 0)
        .setInteractive({ useHandCursor: true });
      container.add(hit);

      hit.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        pointer.event?.stopPropagation();
        if (this.sim.screen !== 'playing') return;
        if (isChurch) {
          this.selectedChurchId = node.id;
          this.sim.emit('sfx', 'pin_click', 1.0);
        } else if (this.selectedChurchId) {
          this.sim.pinRoute(this.selectedChurchId, node.id);
          this.selectedChurchId = null;
        } else {
          // Clicking a workplace first shows a gentle hint
          this.spawnFloatingText({
            id: 0,
            x: node.x,
            y: node.y - 44,
            text: 'SELECT A CHURCH HUB FIRST',
            color: '#1d3557',
          });
        }
      });

      hit.on('pointerup', () => {
        if (this.sim.screen !== 'playing') return;
        if (!isChurch && this.selectedChurchId) {
          this.sim.pinRoute(this.selectedChurchId, node.id);
          this.selectedChurchId = null;
        }
      });

      this.hubVisuals.set(node.id, {
        nodeId: node.id,
        container,
        pin,
        glow,
        badgeBg,
        badgeText,
        label,
      });
    }
  }

  private createMechanicSprite(): void {
    const c = this.add.container(GARAGE_POS.x, GARAGE_POS.y).setDepth(15);
    const shadow = this.add.ellipse(2, 5, 44, 22, 0x1a120a, 0.32);
    // Uniform scale: mechanic_van body is 248px wide -> target ~50px
    const img = this.add.image(0, 0, 'mechanic_van').setScale(50 / 248);
    c.add([shadow, img]);
    c.setVisible(false);
    this.mechanicSprite = c;
  }

  private bindInput(): void {
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      this.pointerWorld.x = p.worldX;
      this.pointerWorld.y = p.worldY;
    });

    this.input.on('pointerdown', (p: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      this.pointerWorld.x = p.worldX;
      this.pointerWorld.y = p.worldY;
      if (currentlyOver.length > 0) return;
      if (this.sim.screen !== 'playing') return;

      // If a church was selected, clear selection on empty map click
      if (this.selectedChurchId) {
        this.selectedChurchId = null;
        return;
      }

      // Check if player clicked near an active route string to toggle Backroads Detour
      const hitRouteId = this.findRouteNearPoint(p.worldX, p.worldY, 22);
      if (hitRouteId) {
        this.sim.toggleRouteBackroads(hitRouteId);
      }
    });
  }

  private findRouteNearPoint(px: number, py: number, threshold: number): string | null {
    let bestId: string | null = null;
    let bestD = threshold;
    for (const r of this.sim.routes) {
      for (let i = 0; i < r.pathNodes.length - 1; i++) {
        const a = NODE_BY_ID[r.pathNodes[i]];
        const b = NODE_BY_ID[r.pathNodes[i + 1]];
        const d = this.pointToSegmentDist(px, py, a.x, a.y, b.x, b.y);
        if (d < bestD) {
          bestD = d;
          bestId = r.id;
        }
      }
    }
    return bestId;
  }

  private pointToSegmentDist(
    px: number,
    py: number,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
  ): number {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  private spawnFloatingText(c: FloatingCallout): void {
    const txt = this.add
      .text(c.x, c.y, c.text, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#fff9ec',
        backgroundColor: c.color,
        padding: { x: 7, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(30);

    this.tweens.add({
      targets: txt,
      y: c.y - 38,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.sim.step(dt);

    this.renderRoutes();
    this.renderDragString();
    this.renderRipples(dt);
    this.syncHubs();
    this.syncWagons();
    this.syncCheckpoints();
    this.syncMechanic();
    this.renderWalkers();
  }

  private renderRoutes(): void {
    const g = this.routeGraphics;
    g.clear();

    for (let idx = 0; idx < this.sim.routes.length; idx++) {
      const r = this.sim.routes[idx];
      const offset = ((idx % 3) - 1) * 3.5;

      for (let i = 0; i < r.pathNodes.length - 1; i++) {
        const a = NODE_BY_ID[r.pathNodes[i]];
        const b = NODE_BY_ID[r.pathNodes[i + 1]];

        if (r.useBackroads) {
          this.drawDashedLine(
            g,
            a.x + offset,
            a.y + offset,
            b.x + offset,
            b.y + offset,
            12,
            7,
            5,
            0x2e6f56,
            0.9,
          );
        } else {
          // Warm pin-and-string look: subtle shadow + braided colored cord
          g.lineStyle(7, 0x241c15, 0.22);
          g.beginPath();
          g.moveTo(a.x + offset, a.y + offset + 2);
          g.lineTo(b.x + offset, b.y + offset + 2);
          g.strokePath();

          g.lineStyle(4.5, r.color, 0.9);
          g.beginPath();
          g.moveTo(a.x + offset, a.y + offset);
          g.lineTo(b.x + offset, b.y + offset);
          g.strokePath();
        }
      }
    }
  }

  private renderDragString(): void {
    const g = this.dragGraphics;
    g.clear();
    if (!this.selectedChurchId) return;

    const cNode = NODE_BY_ID[this.selectedChurchId];
    if (!cNode) return;

    // Highlight selected church hub with pulsing brass ring
    g.lineStyle(4, 0xe7b85c, 0.95);
    g.strokeCircle(cNode.x, cNode.y, 40);

    // Highlight all Workplace drop-off targets
    for (const node of MAP_NODES) {
      if (node.kind === 'workplace') {
        g.lineStyle(3, 0x1d3557, 0.85);
        g.strokeCircle(node.x, node.y, 38);
      }
    }

    // Dashed pin-and-string preview to pointer
    this.drawDashedLine(
      g,
      cNode.x,
      cNode.y,
      this.pointerWorld.x,
      this.pointerWorld.y,
      10,
      7,
      4,
      0xc8963e,
      0.95,
    );
  }

  private renderRipples(dt: number): void {
    const g = this.fxGraphics;
    g.clear();
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rp = this.ripples[i];
      rp.r += 165 * dt;
      rp.alpha = Math.max(0, 1 - rp.r / rp.maxR);
      if (rp.r >= rp.maxR) {
        this.ripples.splice(i, 1);
        continue;
      }
      g.lineStyle(4, rp.color, rp.alpha);
      g.strokeCircle(rp.x, rp.y, rp.r);
    }
  }

  private syncHubs(): void {
    for (const [id, vis] of this.hubVisuals) {
      const church = this.sim.churches.get(id);
      if (!church) continue;

      const count = Math.ceil(church.waitingRiders);
      const pulse = 1 + Math.sin(church.pulseTimer * 3.2) * 0.12;
      vis.glow.setScale(pulse);

      // Urgency color shift if riders are piling up
      const crowded = count >= 13;
      vis.glow.setFillStyle(crowded ? 0xb83b2d : 0xe7b85c, crowded ? 0.45 : 0.32);

      if (vis.badgeBg && vis.badgeText) {
        vis.badgeText.setText(String(count));
        vis.badgeBg.setFillStyle(crowded ? 0xb83b2d : count >= 8 ? 0xd9822b : 0x2e6f56);
      }
    }
  }

  private syncWagons(): void {
    const activeIds = new Set(this.sim.wagons.map((w) => w.id));

    for (const [id, sprite] of this.wagonSprites) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.wagonSprites.delete(id);
      }
    }

    for (const w of this.sim.wagons) {
      let container = this.wagonSprites.get(w.id);
      if (!container) {
        container = this.add.container(w.x, w.y).setDepth(14);
        const shadow = this.add.ellipse(2, 5, 42, 20, 0x1a120a, 0.3);
        // Uniform scale based on core body width (248px) so all 3 wagon colors match 1:1
        const body = this.add.image(0, 0, w.spriteKey).setScale(48 / 248);
        const alertBadge = this.add
          .text(0, -24, '⚠ FIX', {
            fontFamily: 'SpaceMono, monospace',
            fontSize: '10px',
            fontStyle: 'bold',
            color: '#ffffff',
            backgroundColor: '#b83b2d',
            padding: { x: 4, y: 2 },
          })
          .setOrigin(0.5)
          .setVisible(false);

        const hit = this.add.circle(0, 0, 26, 0x000000, 0).setInteractive({ useHandCursor: true });
        hit.on('pointerdown', (p: Phaser.Input.Pointer) => {
          p.event?.stopPropagation();
          if (this.sim.screen !== 'playing') return;
          if (w.status === 'broken') {
            if (!this.sim.deployMechanic(w.id)) {
              this.sim.walkRidersFromWagon(w.id);
            }
          } else {
            this.sim.toggleRouteBackroads(w.routeId);
          }
        });

        container.add([shadow, body, alertBadge, hit]);
        container.setData('body', body);
        container.setData('alertBadge', alertBadge);
        this.wagonSprites.set(w.id, container);
      }

      container.setPosition(w.x, w.y);
      const body = container.getData('body') as Phaser.GameObjects.Image;
      const badge = container.getData('alertBadge') as Phaser.GameObjects.Text;
      body.setRotation(w.angle);

      if (w.status === 'broken') {
        badge.setText('⚠ BROKEN').setVisible(true);
        body.setTint(0xffaa99);
      } else if (w.status === 'delayed') {
        badge.setText('⏳ DELAYED').setVisible(true);
        body.setTint(0xffe099);
      } else {
        badge.setVisible(false);
        body.clearTint();
      }
    }
  }

  private syncCheckpoints(): void {
    const activeIds = new Set(this.sim.checkpoints.map((c) => c.id));

    for (const [id, sprite] of this.checkpointSprites) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.checkpointSprites.delete(id);
      }
    }

    for (const cp of this.sim.checkpoints) {
      let container = this.checkpointSprites.get(cp.id);
      if (!container) {
        container = this.add.container(cp.x, cp.y).setDepth(16);
        const halo = this.add.circle(0, 0, 32, 0xb83b2d, 0.28).setStrokeStyle(2, 0xe05344);
        const img = this.add.image(0, -2, 'checkpoint').setScale(0.24);
        const tag = this.add
          .text(0, 24, 'REROUTE', {
            fontFamily: 'SpaceMono, monospace',
            fontSize: '10px',
            fontStyle: 'bold',
            color: '#fff6e5',
            backgroundColor: '#b83b2d',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5);

        const hit = this.add.circle(0, 0, 38, 0x000000, 0).setInteractive({ useHandCursor: true });
        hit.on('pointerdown', (p: Phaser.Input.Pointer) => {
          p.event?.stopPropagation();
          if (this.sim.screen !== 'playing') return;
          this.sim.scrambleAroundCheckpoint(cp.id);
        });

        container.add([halo, img, tag, hit]);
        this.checkpointSprites.set(cp.id, container);
      }
      container.setPosition(cp.x, cp.y);
    }
  }

  private syncMechanic(): void {
    const m = this.sim.mechanic;
    this.mechanicSprite.setVisible(m.active);
    if (m.active) {
      this.mechanicSprite.setPosition(m.x, m.y);
      const img = this.mechanicSprite.list[1] as Phaser.GameObjects.Image;
      img.setRotation(m.angle);
    }
  }

  private renderWalkers(): void {
    const g = this.walkerGraphics;
    g.clear();
    for (const grp of this.sim.walkers) {
      g.fillStyle(0xf5ebd6, 0.95);
      g.fillCircle(grp.x, grp.y, 7);
      g.fillStyle(0x1d3557, 1);
      g.fillCircle(grp.x - 3, grp.y, 3.2);
      g.fillCircle(grp.x + 3, grp.y - 2, 3.2);
      g.fillCircle(grp.x, grp.y + 3, 3.2);
    }
  }
}
