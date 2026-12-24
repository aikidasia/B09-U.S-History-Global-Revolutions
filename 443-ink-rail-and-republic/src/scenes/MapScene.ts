import Phaser from 'phaser';
import type { GameSimulation } from '../state/simulation';
import type { GameStateSnapshot, MapEffectEvent, Province, RailLink } from '../types';

interface ProvinceVisual {
  id: string;
  container: Phaser.GameObjects.Container;
  glowRing: Phaser.GameObjects.Arc;
  selectionRing: Phaser.GameObjects.Arc;
  statusDisc: Phaser.GameObjects.Arc;
  warlordHatch: Phaser.GameObjects.Graphics;
  mainIcon: Phaser.GameObjects.Sprite;
  pressBadge: Phaser.GameObjects.Sprite;
  uniBadge: Phaser.GameObjects.Sprite;
  permitBadge: Phaser.GameObjects.Sprite;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
}

interface TrainVisual {
  railId: string;
  sprite: Phaser.GameObjects.Sprite;
  t: number;
  dir: number;
  speed: number;
}

interface MistPuff {
  gfx: Phaser.GameObjects.Ellipse;
  speedX: number;
  baseAlpha: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: GameSimulation;
  private onHoverProvince?: (province: Province | null, clientX: number, clientY: number) => void;

  private mapImage!: Phaser.GameObjects.Image;
  private railGraphics!: Phaser.GameObjects.Graphics;
  private provinceVisuals = new Map<string, ProvinceVisual>();
  private trainVisuals = new Map<string, TrainVisual>();
  private mistPuffs: MistPuff[] = [];
  private steamParticles: { gfx: Phaser.GameObjects.Arc; life: number; maxLife: number; vx: number; vy: number }[] = [];

  private mapLeft = 0;
  private mapTop = 0;
  private mapWidth = 1280;
  private mapHeight = 720;
  private mapScale = 1;
  private pulseTime = 0;
  private steamTimer = 0;

  private boundStateHandler?: (snap: GameStateSnapshot) => void;
  private boundEffectHandler?: (ev: MapEffectEvent) => void;
  private boundResizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindSimulation(
    sim: GameSimulation,
    onHoverProvince: (province: Province | null, clientX: number, clientY: number) => void,
  ): void {
    this.sim = sim;
    this.onHoverProvince = onHoverProvince;
  }

  public preload(): void {
    if (!this.textures.exists('china_map')) {
      this.load.image('china_map', 'assets/backgrounds/china_map.png');
    }
    if (!this.textures.exists('hub_icons')) {
      this.load.spritesheet('hub_icons', 'assets/sprites/hub_icons_4x1.png', {
        frameWidth: 512,
        frameHeight: 512,
      });
    }
    if (!this.textures.exists('locomotive')) {
      this.load.image('locomotive', 'assets/sprites/locomotive.png');
    }
    if (!this.textures.exists('permit_seal')) {
      this.load.image('permit_seal', 'assets/sprites/permit_seal.png');
    }
  }

  public create(): void {
    this.provinceVisuals.clear();
    this.trainVisuals.clear();
    this.mistPuffs = [];
    this.steamParticles = [];
    this.pulseTime = 0;
    this.steamTimer = 0;

    // 1. Background ink-wash China map
    this.mapImage = this.add.image(0, 0, 'china_map').setOrigin(0.5, 0.5).setDepth(0);

    // Subtle drifting ink-wash mist wisps over the seas/mountains for living atmosphere
    for (let i = 0; i < 5; i++) {
      const puff = this.add
        .ellipse(
          Phaser.Math.Between(100, 1100),
          Phaser.Math.Between(120, 620),
          Phaser.Math.Between(180, 320),
          Phaser.Math.Between(40, 75),
          0xf7f1e3,
          0.14,
        )
        .setDepth(1);
      this.mistPuffs.push({
        gfx: puff,
        speedX: 4 + i * 1.8,
        baseAlpha: 0.1 + (i % 3) * 0.03,
      });
    }

    // 2. Rail lines layer
    this.railGraphics = this.add.graphics().setDepth(2);

    // 3. Province node containers
    const snap = this.sim.getSnapshot();
    for (const prov of snap.provinces) {
      this.createProvinceVisual(prov);
    }

    // 4. Layout and initial draw
    this.layoutMap(this.scale.width, this.scale.height);
    this.syncVisuals(snap);

    // 5. Subscribe to simulation & resize events (cleaned up on shutdown)
    this.boundStateHandler = (s) => this.syncVisuals(s);
    this.boundEffectHandler = (ev) => this.spawnMapEffect(ev);
    this.boundResizeHandler = (gameSize) => this.layoutMap(gameSize.width, gameSize.height);

    this.sim.on('stateChanged', this.boundStateHandler);
    this.sim.on('mapEffect', this.boundEffectHandler);
    this.scale.on('resize', this.boundResizeHandler);

    this.events.once('shutdown', () => {
      if (this.boundStateHandler) this.sim.off('stateChanged', this.boundStateHandler);
      if (this.boundEffectHandler) this.sim.off('mapEffect', this.boundEffectHandler);
      if (this.boundResizeHandler) this.scale.off('resize', this.boundResizeHandler);
    });
  }

  private createProvinceVisual(prov: Province): void {
    const container = this.add.container(0, 0).setDepth(5);

    // Ochre glow ring (visible when Student Press is active)
    const glowRing = this.add.circle(0, 0, 31, 0xc88a36, 0.28).setVisible(false);

    // Selection pulse ring
    const selectionRing = this.add
      .circle(0, 0, 27, 0x1f6e6c, 0)
      .setStrokeStyle(3, 0x1f6e6c, 0.95)
      .setVisible(false);

    // Backing disc for crisp contrast over parchment
    const statusDisc = this.add
      .circle(0, 0, 22, 0xf6efe0, 0.94)
      .setStrokeStyle(2.5, 0x1e1c1a, 0.9);

    // Hatched warlord ink overlay
    const warlordHatch = this.add.graphics().setVisible(false);
    warlordHatch.lineStyle(1.5, 0x8a281b, 0.45);
    for (let d = -16; d <= 16; d += 6) {
      warlordHatch.lineBetween(-14, d, 14, d - 8);
    }

    // Main emblem icon (frame 0 = constitutional pavilion, frame 3 = vermilion warlord seal)
    // hub_icons cells are bottom-center anchored (content spans y=254..508 in 512px cell -> center at 0.745)
    const mainIcon = this.add.sprite(0, 0, 'hub_icons', 0).setOrigin(0.5, 0.745).setScale(0.145);

    // Feature badges around node
    const pressBadge = this.add.sprite(24, -17, 'hub_icons', 1).setOrigin(0.5, 0.745).setScale(0.088).setVisible(false);
    const uniBadge = this.add.sprite(-24, -17, 'hub_icons', 2).setOrigin(0.5, 0.745).setScale(0.088).setVisible(false);
    const permitBadge = this.add.sprite(24, 15, 'permit_seal').setOrigin(0.5, 0.5).setScale(0.105).setVisible(false);

    // Nameplate
    const shortName = prov.name.replace(' (Wuchang)', '').replace(' (Canton)', '');
    const labelText = this.add
      .text(0, 31, shortName, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#1E1C1A',
      })
      .setOrigin(0.5, 0.5);

    const padX = 12;
    const labelBg = this.add
      .rectangle(0, 31, labelText.width + padX, 20, 0xf6efe0, 0.92)
      .setStrokeStyle(1.2, 0x1e1c1a, 0.65);

    container.add([
      glowRing,
      selectionRing,
      statusDisc,
      warlordHatch,
      mainIcon,
      pressBadge,
      uniBadge,
      permitBadge,
      labelBg,
      labelText,
    ]);

    // Generous 56x56 interactive hit zone (>= 44px phone tap target)
    const hitZone = new Phaser.Geom.Circle(0, 0, 28);
    container.setInteractive(hitZone, Phaser.Geom.Circle.Contains);
    container.input!.cursor = 'pointer';

    container.on('pointerdown', () => {
      const snap = this.sim.getSnapshot();
      if (snap.screen !== 'playing' || snap.activeEvent) return;
      this.sim.selectProvince(prov.id);
    });

    container.on('pointerover', (pointer: Phaser.Input.Pointer) => {
      container.setScale(this.getNodeScale() * 1.09);
      const current = this.sim.getProvince(prov.id) ?? prov;
      const ev = pointer.event as MouseEvent | PointerEvent | undefined;
      this.onHoverProvince?.(current, ev?.clientX ?? pointer.x, ev?.clientY ?? pointer.y);
    });

    container.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const current = this.sim.getProvince(prov.id) ?? prov;
      const ev = pointer.event as MouseEvent | PointerEvent | undefined;
      this.onHoverProvince?.(current, ev?.clientX ?? pointer.x, ev?.clientY ?? pointer.y);
    });

    container.on('pointerout', () => {
      container.setScale(this.getNodeScale());
      this.onHoverProvince?.(null, 0, 0);
    });

    this.provinceVisuals.set(prov.id, {
      id: prov.id,
      container,
      glowRing,
      selectionRing,
      statusDisc,
      warlordHatch,
      mainIcon,
      pressBadge,
      uniBadge,
      permitBadge,
      labelBg,
      labelText,
    });
  }

  private getNodeScale(): number {
    return Phaser.Math.Clamp(this.mapScale * 1.38, 0.68, 1.08);
  }

  private toScreenPos(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapLeft + nx * this.mapWidth,
      y: this.mapTop + ny * this.mapHeight,
    };
  }

  private layoutMap(viewW: number, viewH: number): void {
    if (!this.mapImage) return;

    const texW = 2048;
    const texH = 1024;
    const isCompact = viewW < 900;
    const isShort = viewH < 460;
    const rightCardW = isShort ? 268 : isCompact ? 280 : 336;
    const topHudH = isShort ? 52 : 68;
    const bottomBarH = isShort ? 10 : 40;

    // Fit all 8 provinces (nx 0.515..0.805, ny 0.305..0.835) cleanly inside the open map area
    const openH = Math.max(220, viewH - topHudH - bottomBarH - 28);
    const scaleCover = Math.max(viewW / texW, viewH / texH);
    const minScaleForEastMargin = (rightCardW + 58) / ((1 - 0.805) * texW);
    const maxScaleForHeight = openH / ((0.865 - 0.275) * texH);
    this.mapScale = Math.max(scaleCover, Math.min(minScaleForEastMargin, maxScaleForHeight));

    this.mapWidth = texW * this.mapScale;
    this.mapHeight = texH * this.mapScale;

    // Place the eastern edge of our 8-province cluster (nx=0.805) safely left of the right ledger card
    const targetRightEdge = viewW - rightCardW - 56;
    let left = targetRightEdge - 0.805 * this.mapWidth;
    const targetMidY = topHudH + openH * 0.5;
    let top = targetMidY - 0.57 * this.mapHeight;

    // Clamp so map background always covers the viewport
    left = Phaser.Math.Clamp(left, viewW - this.mapWidth, 0);
    top = Phaser.Math.Clamp(top, viewH - this.mapHeight, 0);

    this.mapLeft = left;
    this.mapTop = top;

    this.mapImage
      .setPosition(left + this.mapWidth / 2, top + this.mapHeight / 2)
      .setDisplaySize(this.mapWidth, this.mapHeight);

    // Reposition provinces
    const snap = this.sim.getSnapshot();
    const nodeScale = this.getNodeScale();
    for (const prov of snap.provinces) {
      const vis = this.provinceVisuals.get(prov.id);
      if (!vis) continue;
      const pos = this.toScreenPos(prov.nx, prov.ny);
      vis.container.setPosition(pos.x, pos.y).setScale(nodeScale);
    }

    this.drawRails(snap);
  }

  private syncVisuals(snap: GameStateSnapshot): void {
    if (!this.railGraphics) return;

    this.drawRails(snap);

    // Sync province icons & state colors
    for (const prov of snap.provinces) {
      const vis = this.provinceVisuals.get(prov.id);
      if (!vis) continue;

      const isSelected = snap.selectedProvinceId === prov.id && snap.screen === 'playing';
      vis.selectionRing.setVisible(isSelected);
      vis.glowRing.setVisible(prov.hasPress);
      vis.pressBadge.setVisible(prov.hasPress);
      vis.uniBadge.setVisible(prov.hasUniversity);
      vis.permitBadge.setVisible(prov.safePassageTurns > 0);
      vis.warlordHatch.setVisible(prov.status === 'warlord');

      if (prov.status === 'warlord') {
        vis.statusDisc.setFillStyle(0xe5cfc6, 0.94).setStrokeStyle(2.5, 0xb83b2a, 1);
        vis.mainIcon.setFrame(3).setScale(0.148);
      } else if (prov.status === 'contested') {
        vis.statusDisc.setFillStyle(0xf5e7cc, 0.94).setStrokeStyle(2.5, 0xc88a36, 1);
        vis.mainIcon.setFrame(0).setScale(0.142);
      } else {
        vis.statusDisc.setFillStyle(0xf6efe0, 0.95).setStrokeStyle(2.5, 0x1f6e6c, 1);
        vis.mainIcon.setFrame(0).setScale(0.145);
      }
    }

    // Sync animated locomotives on built rails
    const builtRailIds = new Set(snap.rails.filter((r) => r.built).map((r) => r.id));
    for (const [id, train] of this.trainVisuals.entries()) {
      if (!builtRailIds.has(id)) {
        train.sprite.destroy();
        this.trainVisuals.delete(id);
      }
    }
    for (const rail of snap.rails) {
      if (rail.built && !this.trainVisuals.has(rail.id)) {
        const sprite = this.add.sprite(0, 0, 'locomotive').setDepth(4).setScale(0.14);
        this.trainVisuals.set(rail.id, {
          railId: rail.id,
          sprite,
          t: Math.random(),
          dir: Math.random() > 0.5 ? 1 : -1,
          speed: 0.14 + Math.random() * 0.06,
        });
      }
    }
  }

  private drawRails(snap: GameStateSnapshot): void {
    this.railGraphics.clear();
    const provMap = new Map(snap.provinces.map((p) => [p.id, p]));

    for (const rail of snap.rails) {
      const p1 = provMap.get(rail.from);
      const p2 = provMap.get(rail.to);
      if (!p1 || !p2) continue;

      const a = this.toScreenPos(p1.nx, p1.ny);
      const b = this.toScreenPos(p2.nx, p2.ny);
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) continue;

      const ux = dx / dist;
      const uy = dy / dist;
      const nx = -uy;
      const ny = ux;

      if (rail.built) {
        // Wooden cross-ties / sleepers
        this.railGraphics.lineStyle(2, 0x4a433b, 0.65);
        const step = 11;
        for (let d = 18; d < dist - 18; d += step) {
          const cx = a.x + ux * d;
          const cy = a.y + uy * d;
          this.railGraphics.lineBetween(cx - nx * 4.5, cy - ny * 4.5, cx + nx * 4.5, cy + ny * 4.5);
        }
        // Double-ruled warm teal & ink rails
        this.railGraphics.lineStyle(2.4, 0x1f6e6c, 0.95);
        this.railGraphics.lineBetween(a.x + nx * 2.2, a.y + ny * 2.2, b.x + nx * 2.2, b.y + ny * 2.2);
        this.railGraphics.lineBetween(a.x - nx * 2.2, a.y - ny * 2.2, b.x - nx * 2.2, b.y - ny * 2.2);
      } else {
        // Dashed ink potential rail corridor
        this.railGraphics.lineStyle(1.8, 0x4a433b, 0.36);
        const dash = 8;
        const gap = 8;
        for (let d = 22; d < dist - 22; d += dash + gap) {
          const dEnd = Math.min(d + dash, dist - 22);
          this.railGraphics.lineBetween(
            a.x + ux * d,
            a.y + uy * d,
            a.x + ux * dEnd,
            a.y + uy * dEnd,
          );
        }
      }
    }
  }

  private spawnMapEffect(ev: MapEffectEvent): void {
    const prov = this.sim.getProvince(ev.provinceId);
    if (!prov) return;
    const pos = this.toScreenPos(prov.nx, prov.ny);

    // Expanding ink-ring ripple
    const hexNum = parseInt(ev.color.replace('#', ''), 16);
    const ring = this.add.circle(pos.x, pos.y, 18, hexNum, 0.16).setStrokeStyle(3, hexNum, 0.9).setDepth(7);
    this.tweens.add({
      targets: ring,
      scale: 2.5,
      alpha: 0,
      duration: 650,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });

    // Floating broadsheet feedback banner
    const txt = this.add
      .text(pos.x, pos.y - 28, ev.text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#FDF8EE',
        backgroundColor: ev.color,
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(8);

    this.tweens.add({
      targets: txt,
      y: pos.y - 72,
      alpha: 0,
      duration: 1350,
      ease: 'Quad.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs, 50) / 1000;
    this.pulseTime += dt;
    this.steamTimer += dt;

    // Gentle mist drift
    const viewW = this.scale.width;
    for (const m of this.mistPuffs) {
      m.gfx.x += m.speedX * dt;
      m.gfx.alpha = m.baseAlpha + Math.sin(this.pulseTime * 0.7 + m.speedX) * 0.03;
      if (m.gfx.x - m.gfx.width / 2 > viewW + 40) {
        m.gfx.x = -m.gfx.width / 2 - 20;
      }
    }

    // Pulse ochre press glow & selection rings
    const glowScale = 1 + Math.sin(this.pulseTime * 3.0) * 0.12;
    const selScale = 1 + Math.sin(this.pulseTime * 4.2) * 0.08;
    for (const vis of this.provinceVisuals.values()) {
      if (vis.glowRing.visible) vis.glowRing.setScale(glowScale);
      if (vis.selectionRing.visible) vis.selectionRing.setScale(selScale);
    }

    // Update animated steam locomotives along built rails
    const snap = this.sim.getSnapshot();
    const provMap = new Map(snap.provinces.map((p) => [p.id, p]));
    const spawnSteam = this.steamTimer >= 0.28;
    if (spawnSteam) this.steamTimer = 0;

    const locoScale = Phaser.Math.Clamp(this.mapScale * 0.21, 0.11, 0.19);
    for (const train of this.trainVisuals.values()) {
      const rail = snap.rails.find((r) => r.id === train.railId);
      if (!rail) continue;
      const p1 = provMap.get(rail.from);
      const p2 = provMap.get(rail.to);
      if (!p1 || !p2) continue;

      train.t += train.dir * train.speed * dt;
      if (train.t >= 0.88) {
        train.t = 0.88;
        train.dir = -1;
      } else if (train.t <= 0.12) {
        train.t = 0.12;
        train.dir = 1;
      }

      const a = this.toScreenPos(p1.nx, p1.ny);
      const b = this.toScreenPos(p2.nx, p2.ny);
      const x = Phaser.Math.Linear(a.x, b.x, train.t);
      const y = Phaser.Math.Linear(a.y, b.y, train.t);
      const vx = (b.x - a.x) * train.dir;

      train.sprite.setPosition(x, y - 4).setScale(locoScale).setFlipX(vx < 0);

      if (spawnSteam && this.steamParticles.length < 24) {
        const puff = this.add.circle(x, y - 10, 3.2, 0x4a433b, 0.35).setDepth(3);
        this.steamParticles.push({
          gfx: puff,
          life: 0,
          maxLife: 0.9,
          vx: (Math.random() - 0.5) * 10,
          vy: -14 - Math.random() * 8,
        });
      }
    }

    // Update steam puffs
    for (let i = this.steamParticles.length - 1; i >= 0; i--) {
      const p = this.steamParticles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.gfx.destroy();
        this.steamParticles.splice(i, 1);
      } else {
        const frac = p.life / p.maxLife;
        p.gfx.x += p.vx * dt;
        p.gfx.y += p.vy * dt;
        p.gfx.setScale(1 + frac * 1.6);
        p.gfx.setAlpha(0.35 * (1 - frac));
      }
    }
  }
}
