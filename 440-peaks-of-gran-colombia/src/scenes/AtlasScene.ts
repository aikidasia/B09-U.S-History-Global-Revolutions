import Phaser from 'phaser';
import { CITIES, ROUTES } from '../data/campaignData';
import { AudioSystem } from '../systems/AudioSystem';
import { CampaignSim } from '../systems/CampaignSim';
import { CityId, HazardType, RouteDef } from '../types';

const MAP_W = 2048;
const MAP_H = 1024;

interface CityVisual {
  id: CityId;
  x: number;
  y: number;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Sprite;
  selectionRing: Phaser.GameObjects.Arc;
  unrestArc: Phaser.GameObjects.Graphics;
  namePlate: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  garrisonText: Phaser.GameObjects.Text;
}

interface InkBloom {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: number;
  alpha: number;
  seed: number;
}

interface SkirmishSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: number;
  size: number;
}

export class AtlasScene extends Phaser.Scene {
  private sim!: CampaignSim;
  private audio!: AudioSystem;

  private mapImage!: Phaser.GameObjects.Image;
  private washGfx!: Phaser.GameObjects.Graphics;
  private routesGfx!: Phaser.GameObjects.Graphics;
  private effectsGfx!: Phaser.GameObjects.Graphics;

  private cityVisuals: Map<CityId, CityVisual> = new Map();
  private columnSprites: Map<string, Phaser.GameObjects.Container> = new Map();
  private hazardSprites: Map<string, Phaser.GameObjects.Container> = new Map();

  private inkBlooms: InkBloom[] = [];
  private sparks: SkirmishSpark[] = [];
  private elapsed = 0;

  // Camera drag/pan state
  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;
  private dragMoved = false;

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private unbindSimListeners: Array<() => void> = [];

  constructor() {
    super({ key: 'AtlasScene' });
  }

  public init(data: { sim: CampaignSim; audio: AudioSystem }): void {
    this.sim = data.sim;
    this.audio = data.audio;
    this.cityVisuals.clear();
    this.columnSprites.clear();
    this.hazardSprites.clear();
    this.inkBlooms = [];
    this.sparks = [];
    this.isDragging = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;
    this.dragMoved = false;
    this.elapsed = 0;
  }

  public preload(): void {
    this.load.image('atlas_map', 'assets/backgrounds/andean_atlas_map.png');
    this.load.image('col_republic', 'assets/sprites/liberation_column.png');
    this.load.image('col_royalist', 'assets/sprites/royalist_garrison.png');
    this.load.image('col_envoy', 'assets/sprites/envoy_emblem.png');
    this.load.spritesheet('city_emblems', 'assets/sprites/city_emblems_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('hazard_emblems', 'assets/sprites/hazard_emblems_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
  }

  public create(): void {
    // Base painted South American atlas
    this.mapImage = this.add.image(MAP_W / 2, MAP_H / 2, 'atlas_map').setDepth(0);

    // Subtle watercolor territory wash & ink-spread layer
    this.washGfx = this.add.graphics().setDepth(2);

    // Cartographic mountain pass routes
    this.routesGfx = this.add.graphics().setDepth(4);

    // Dynamic particles / ink rings / skirmish bursts
    this.effectsGfx = this.add.graphics().setDepth(25);

    // Create interactive city nodes
    this.createCityNodes();

    // Camera setup & responsive framing
    this.cameras.main.setBounds(0, 0, MAP_W, MAP_H);
    this.cameras.main.setBackgroundColor('#1b2833');
    this.applyResponsiveCamera(this.scale.width, this.scale.height);

    // Pointer pan & wheel zoom
    this.setupCameraInput();

    // Subscribe to simulation events for VFX + SFX
    this.bindSimEvents();

    // Resize listener with clean teardown
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.applyResponsiveCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
      for (const unbind of this.unbindSimListeners) {
        unbind();
      }
      this.unbindSimListeners = [];
    });

    // Initial render
    this.redrawRoutes();
    this.redrawWashes();
    this.syncCities();
    this.syncColumns();
    this.syncHazards();
  }

  private createCityNodes(): void {
    for (const def of CITIES) {
      const x = def.nx * MAP_W;
      const y = def.ny * MAP_H;

      const container = this.add.container(x, y).setDepth(10);

      const selectionRing = this.add
        .circle(0, 4, 42, 0xe5b74d, 0.16)
        .setStrokeStyle(3, 0xe5b74d, 0.95)
        .setVisible(false);

      const unrestArc = this.add.graphics();

      const sprite = this.add
        .sprite(0, -6, 'city_emblems', def.initialOwner === 'republic' ? 0 : 1)
        .setScale(0.205)
        .setOrigin(0.5, 0.56);

      // Parchment nameplate below citadel
      const labelStr = def.name;
      const plateW = Math.max(82, labelStr.length * 10.5 + 32);
      const namePlate = this.add.graphics();
      namePlate.fillStyle(0xf8eed9, 0.94);
      namePlate.lineStyle(1.8, 0x5c4126, 0.88);
      namePlate.fillRoundedRect(-plateW / 2, 26, plateW, 24, 6);
      namePlate.strokeRoundedRect(-plateW / 2, 26, plateW, 24, 6);

      const nameText = this.add
        .text(-10, 38, labelStr, {
          fontFamily: 'SpectralAtlas, Georgia, serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#2b1d12',
        })
        .setOrigin(0.5, 0.5);

      const garrisonText = this.add
        .text(plateW / 2 - 15, 38, `${def.initialGarrison}`, {
          fontFamily: 'SpectralAtlas, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#1f3b5c',
        })
        .setOrigin(0.5, 0.5);

      container.add([selectionRing, unrestArc, sprite, namePlate, nameText, garrisonText]);

      // Interactive hit area
      const hitZone = this.add
        .zone(0, 4, 86, 86)
        .setInteractive({ useHandCursor: true });
      container.add(hitZone);

      hitZone.on('pointerup', () => {
        if (this.dragMoved) return;
        this.onCityClicked(def.id);
      });

      this.cityVisuals.set(def.id, {
        id: def.id,
        x,
        y,
        container,
        sprite,
        selectionRing,
        unrestArc,
        namePlate,
        nameText,
        garrisonText,
      });
    }
  }

  private onCityClicked(cityId: CityId): void {
    this.audio.unlockAndStartBgm();
    if (this.sim.screen !== 'playing') return;

    const currentSel = this.sim.selectedCityId;
    const origin = this.sim.cities[currentSel];
    const target = this.sim.cities[cityId];

    // If clicking a connected city from a selected Republic stronghold, dispatch a column!
    if (
      currentSel !== cityId &&
      origin.owner === 'republic' &&
      this.sim.findRoute(currentSel, cityId)
    ) {
      const dispatched = this.sim.dispatchColumn(currentSel, cityId);
      if (dispatched) {
        this.audio.playSfx('march');
        return;
      }
    }

    this.audio.playSfx('click', { volume: 0.5 });
    this.sim.selectCity(cityId);
    if (target) {
      this.redrawRoutes();
    }
  }

  private setupCameraInput(): void {
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.audio.unlockAndStartBgm();
      this.isDragging = true;
      this.dragMoved = false;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartX = this.cameras.main.scrollX;
      this.camStartY = this.cameras.main.scrollY;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !pointer.isDown) return;
      const dx = pointer.x - this.dragStartX;
      const dy = pointer.y - this.dragStartY;
      if (Math.hypot(dx, dy) > 8) {
        this.dragMoved = true;
      }
      if (this.dragMoved) {
        const zoom = this.cameras.main.zoom;
        this.cameras.main.scrollX = this.camStartX - dx / zoom;
        this.cameras.main.scrollY = this.camStartY - dy / zoom;
      }
    });

    this.input.on('pointerup', () => {
      this.isDragging = false;
    });

    this.input.on(
      'wheel',
      (
        _pointer: Phaser.Input.Pointer,
        _go: Phaser.GameObjects.GameObject[],
        _dx: number,
        dy: number
      ) => {
        const cam = this.cameras.main;
        const minZoom = this.computeFitZoom(this.scale.width, this.scale.height);
        const nextZoom = Phaser.Math.Clamp(cam.zoom - dy * 0.0008, minZoom, 1.85);
        cam.setZoom(nextZoom);
      }
    );
  }

  private computeFitZoom(viewW: number, viewH: number): number {
    // Cover the viewport cleanly while showing the Andean corridor from Caracas to Lima
    const zoomX = viewW / (MAP_W * 0.72);
    const zoomY = viewH / (MAP_H * 0.96);
    return Math.max(viewW / MAP_W, viewH / MAP_H, Math.min(zoomX, zoomY));
  }

  private applyResponsiveCamera(viewW: number, viewH: number): void {
    if (!this.cameras || !this.cameras.main) return;
    const cam = this.cameras.main;
    const zoom = this.computeFitZoom(viewW, viewH);
    cam.setZoom(zoom);
    // Focus over the Andean spine (Caracas to Lima) with compass rose on left
    cam.centerOn(MAP_W * 0.51, MAP_H * 0.55);
  }

  private bindSimEvents(): void {
    const onLiberate = (p: { cityId: CityId; nx: number; ny: number }) => {
      const x = p.nx * MAP_W;
      const y = p.ny * MAP_H;
      this.spawnInkBloom(x, y, 0x265985, 130);
      this.spawnInkBloom(x, y, 0xd8a33a, 95);
      this.spawnSparks(x, y, 0xe5b74d, 18);
      this.cameras.main.shake(180, 0.003);
      this.audio.playSfx('liberate');
    };

    const onSkirmish = (p: { nx: number; ny: number; won: boolean }) => {
      const x = p.nx * MAP_W;
      const y = p.ny * MAP_H;
      this.spawnSparks(x, y, p.won ? 0xf2c94c : 0xc0392b, 14);
      this.audio.playSfx('skirmish');
    };

    const onEnvoy = (p: { nx: number; ny: number }) => {
      const x = p.nx * MAP_W;
      const y = p.ny * MAP_H;
      this.spawnInkBloom(x, y, 0x2d6a4f, 110);
      this.spawnSparks(x, y, 0xf9e5a0, 10);
      this.audio.playSfx('decree', { volume: 0.55 });
    };

    const onDecreeSigned = (p: { choice: 'federal' | 'centralized' }) => {
      const color = p.choice === 'federal' ? 0x2d6a4f : 0x1f3b5c;
      for (const c of Object.values(this.sim.cities)) {
        if (c.owner === 'republic') {
          this.spawnInkBloom(c.nx * MAP_W, c.ny * MAP_H, color, 105);
        }
      }
      this.audio.playSfx('decree');
    };

    const onHazard = (p: { route: RouteDef }) => {
      const a = this.sim.cities[p.route.from];
      const b = this.sim.cities[p.route.to];
      if (a && b) {
        const mx = ((a.nx + b.nx) * 0.5) * MAP_W;
        const my = ((a.ny + b.ny) * 0.5) * MAP_H;
        this.spawnSparks(mx, my, 0xdbeeff, 10);
      }
      this.audio.playSfx('hazard', { volume: 0.55 });
    };

    const onBrace = () => {
      this.audio.playSfx('decree', { volume: 0.5 });
    };

    const onGameOver = (p: { victory: boolean }) => {
      this.audio.playSfx(p.victory ? 'victory' : 'hazard');
    };

    const onStateChange = () => {
      this.redrawRoutes();
      this.syncCities();
    };

    this.sim.on('liberate', onLiberate);
    this.sim.on('skirmish', onSkirmish);
    this.sim.on('envoy', onEnvoy);
    this.sim.on('decree_signed', onDecreeSigned);
    this.sim.on('hazard', onHazard);
    this.sim.on('brace', onBrace);
    this.sim.on('gameover', onGameOver);
    this.sim.on('state_change', onStateChange);

    this.unbindSimListeners = [
      () => this.sim.off('liberate', onLiberate),
      () => this.sim.off('skirmish', onSkirmish),
      () => this.sim.off('envoy', onEnvoy),
      () => this.sim.off('decree_signed', onDecreeSigned),
      () => this.sim.off('hazard', onHazard),
      () => this.sim.off('brace', onBrace),
      () => this.sim.off('gameover', onGameOver),
      () => this.sim.off('state_change', onStateChange),
    ];
  }

  private spawnInkBloom(x: number, y: number, color: number, maxRadius: number): void {
    this.inkBlooms.push({
      x,
      y,
      radius: 14,
      maxRadius,
      color,
      alpha: 0.42,
      seed: Math.random() * Math.PI * 2,
    });
  }

  private spawnSparks(x: number, y: number, color: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.35;
      const spd = 28 + Math.random() * 68;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.45,
        color,
        size: 3 + Math.random() * 3.5,
      });
    }
  }

  private redrawWashes(): void {
    const g = this.washGfx;
    g.clear();

    // Subtle permanent watercolor aura under each city showing allegiance
    for (const c of Object.values(this.sim.cities)) {
      const x = c.nx * MAP_W;
      const y = c.ny * MAP_H;
      const color =
        c.owner === 'republic'
          ? 0x265985
          : c.owner === 'rebel'
          ? 0xc47d1e
          : 0x8c2824;
      const baseR = c.isCapital ? 72 : 54;
      const pulse = c.inkPulse * 24;

      g.fillStyle(color, c.owner === 'republic' ? 0.16 : 0.11);
      g.fillCircle(x, y, baseR + pulse);
      g.fillStyle(color, 0.08);
      g.fillCircle(x + 14, y - 8, (baseR + pulse) * 0.72);
      g.fillCircle(x - 12, y + 10, (baseR + pulse) * 0.65);
    }
  }

  private redrawRoutes(): void {
    const g = this.routesGfx;
    g.clear();

    const sel = this.sim.selectedCityId;
    const selCity = this.sim.cities[sel];

    for (const route of ROUTES) {
      const a = this.sim.cities[route.from];
      const b = this.sim.cities[route.to];
      if (!a || !b) continue;

      const ax = a.nx * MAP_W;
      const ay = a.ny * MAP_H;
      const bx = b.nx * MAP_W;
      const by = b.ny * MAP_H;

      const isReachable =
        selCity?.owner === 'republic' && (route.from === sel || route.to === sel);

      let color = 0x5c4228;
      let width = 3;
      if (route.terrain === 'high_pass') {
        color = 0x3b5b78;
        width = 3.5;
      } else if (route.terrain === 'cliff_shortcut') {
        color = 0xa85722;
        width = 3;
      } else if (route.terrain === 'river') {
        color = 0x2b6e8c;
        width = 3.2;
      }

      if (isReachable) {
        g.lineStyle(width + 5, 0xe5b74d, 0.34);
        g.beginPath();
        g.moveTo(ax, ay);
        g.lineTo(bx, by);
        g.strokePath();
      }

      // Draw crisp cartographic dashed trail
      const dist = Math.hypot(bx - ax, by - ay);
      const dashLen = route.terrain === 'cliff_shortcut' ? 8 : 13;
      const gapLen = 8;
      const steps = Math.max(2, Math.floor(dist / (dashLen + gapLen)));
      g.lineStyle(isReachable ? width + 1.2 : width, color, isReachable ? 0.95 : 0.68);

      for (let i = 0; i < steps; i++) {
        const t0 = (i * (dashLen + gapLen)) / dist;
        const t1 = Math.min(1, t0 + dashLen / dist);
        g.beginPath();
        g.moveTo(Phaser.Math.Linear(ax, bx, t0), Phaser.Math.Linear(ay, by, t0));
        g.lineTo(Phaser.Math.Linear(ax, bx, t1), Phaser.Math.Linear(ay, by, t1));
        g.strokePath();
      }
    }
  }

  private syncCities(): void {
    for (const [id, vis] of this.cityVisuals.entries()) {
      const state = this.sim.cities[id];
      if (!state) continue;

      const frameIdx =
        state.owner === 'republic' ? 0 : state.owner === 'royalist' ? 1 : 2;
      if (vis.sprite.frame.name !== String(frameIdx)) {
        vis.sprite.setFrame(frameIdx);
      }

      const isSelected = this.sim.selectedCityId === id;
      vis.selectionRing.setVisible(isSelected);
      if (isSelected) {
        const s = 1 + Math.sin(this.elapsed * 5) * 0.07;
        vis.selectionRing.setScale(s);
      }

      // Subtle shake during active frontline skirmish
      if (state.skirmishTimer > 0) {
        vis.sprite.x = Math.sin(this.elapsed * 42) * 3;
      } else {
        vis.sprite.x = 0;
      }

      // Update garrison text & color
      vis.garrisonText.setText(`${Math.round(state.garrison)}`);
      vis.garrisonText.setColor(
        state.owner === 'republic'
          ? '#1f3b5c'
          : state.owner === 'rebel'
          ? '#9b5916'
          : '#8c2824'
      );

      // Regional unrest arc around republic cities
      vis.unrestArc.clear();
      if (state.owner === 'republic') {
        const unrest = this.sim.regions[state.region].unrest;
        if (unrest > 20) {
          const frac = Math.min(1, unrest / 100);
          const arcColor = unrest >= 65 ? 0xb5342a : 0xd49428;
          vis.unrestArc.lineStyle(4, arcColor, 0.85);
          vis.unrestArc.beginPath();
          vis.unrestArc.arc(
            0,
            4,
            34,
            -Math.PI / 2,
            -Math.PI / 2 + Math.PI * 2 * frac,
            false
          );
          vis.unrestArc.strokePath();
        }
      }
    }
  }

  private syncColumns(): void {
    const activeIds = new Set<string>();

    for (const col of this.sim.columns) {
      activeIds.add(col.id);
      const a = this.sim.cities[col.from];
      const b = this.sim.cities[col.to];
      if (!a || !b) continue;

      const x = Phaser.Math.Linear(a.nx * MAP_W, b.nx * MAP_W, col.progress);
      const y = Phaser.Math.Linear(a.ny * MAP_H, b.ny * MAP_H, col.progress);

      let container = this.columnSprites.get(col.id);
      if (!container) {
        container = this.add.container(x, y).setDepth(18);
        const texKey =
          col.faction === 'republic'
            ? 'col_republic'
            : col.faction === 'envoy'
            ? 'col_envoy'
            : 'col_royalist';
        const token = this.add.image(0, 0, texKey).setScale(0.21);
        const badgeBg = this.add
          .rectangle(0, 26, 40, 18, 0x2b1d12, 0.88)
          .setStrokeStyle(1.2, 0xe5b74d, 0.9);
        const strengthTxt = this.add
          .text(0, 26, `${Math.round(col.strength)}`, {
            fontFamily: 'SpectralAtlas, Georgia, serif',
            fontSize: '12px',
            fontStyle: 'bold',
            color: '#fdf6e3',
          })
          .setOrigin(0.5);
        const alertRing = this.add
          .circle(0, 0, 30, 0xd6453a, 0.22)
          .setStrokeStyle(3, 0xffd166, 0.95)
          .setVisible(false);

        container.add([alertRing, token, badgeBg, strengthTxt]);
        container.setData('strengthTxt', strengthTxt);
        container.setData('alertRing', alertRing);

        // Allow tapping a threatened column directly to Brace/Guide it
        const hit = this.add.zone(0, 0, 62, 62).setInteractive({ useHandCursor: true });
        container.add(hit);
        hit.on('pointerup', () => {
          if (col.hazardHit && !col.braced) {
            this.sim.braceHazard();
          }
        });

        this.columnSprites.set(col.id, container);
      }

      const bob = Math.sin(this.elapsed * 8 + col.progress * 10) * 3.5;
      container.setPosition(x, y + bob);

      const strengthTxt = container.getData('strengthTxt') as Phaser.GameObjects.Text;
      strengthTxt?.setText(`${Math.round(col.strength)}`);

      const alertRing = container.getData('alertRing') as Phaser.GameObjects.Arc;
      if (alertRing) {
        const threatened = col.hazardHit !== null && !col.braced;
        alertRing.setVisible(threatened);
        if (threatened) {
          alertRing.setScale(1 + Math.sin(this.elapsed * 10) * 0.14);
        }
      }
    }

    // Remove finished columns
    for (const [id, cont] of this.columnSprites.entries()) {
      if (!activeIds.has(id)) {
        cont.destroy();
        this.columnSprites.delete(id);
      }
    }
  }

  private syncHazards(): void {
    const activeIds = new Set<string>();
    const frameMap: Record<HazardType, number> = {
      blizzard: 0,
      flood: 1,
      cliff: 2,
    };

    for (const haz of this.sim.hazards) {
      activeIds.add(haz.id);
      const route = ROUTES.find((r) => r.id === haz.routeId);
      if (!route) continue;
      const a = this.sim.cities[route.from];
      const b = this.sim.cities[route.to];
      if (!a || !b) continue;

      const mx = ((a.nx + b.nx) * 0.5) * MAP_W;
      const my = ((a.ny + b.ny) * 0.5) * MAP_H;

      let container = this.hazardSprites.get(haz.id);
      if (!container) {
        container = this.add.container(mx, my).setDepth(14);
        const icon = this.add
          .sprite(0, 0, 'hazard_emblems', frameMap[haz.type])
          .setScale(0.18);
        container.add(icon);
        this.hazardSprites.set(haz.id, container);
      }

      const pulse = 1 + Math.sin(this.elapsed * 4.5) * 0.08;
      container.setScale(pulse);
    }

    for (const [id, cont] of this.hazardSprites.entries()) {
      if (!activeIds.has(id)) {
        cont.destroy();
        this.hazardSprites.delete(id);
      }
    }
  }

  private updateEffects(dt: number): void {
    const g = this.effectsGfx;
    g.clear();

    // Expanding watercolor ink-spread rings
    for (let i = this.inkBlooms.length - 1; i >= 0; i--) {
      const b = this.inkBlooms[i];
      b.radius += (b.maxRadius - b.radius) * Math.min(1, dt * 3.8);
      b.alpha -= dt * 0.28;
      if (b.alpha <= 0.01) {
        this.inkBlooms.splice(i, 1);
        continue;
      }

      // Multi-lobe organic watercolor blotch
      g.fillStyle(b.color, b.alpha * 0.55);
      g.fillCircle(b.x, b.y, b.radius);
      for (let k = 0; k < 5; k++) {
        const ang = b.seed + (Math.PI * 2 * k) / 5;
        const ox = Math.cos(ang) * b.radius * 0.36;
        const oy = Math.sin(ang) * b.radius * 0.36;
        g.fillStyle(b.color, b.alpha * 0.35);
        g.fillCircle(b.x + ox, b.y + oy, b.radius * 0.62);
      }
      g.lineStyle(2.5, 0xe5b74d, b.alpha * 0.9);
      g.strokeCircle(b.x, b.y, b.radius * 0.92);
    }

    // Skirmish & golden sun particles
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        this.sparks.splice(i, 1);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.94;
      s.vy *= 0.94;
      const a = 1 - s.life / s.maxLife;
      g.fillStyle(s.color, a);
      g.fillCircle(s.x, s.y, s.size * a);
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.elapsed += dt;

    this.sim.step(dt);
    this.redrawWashes();
    this.syncCities();
    this.syncColumns();
    this.syncHazards();
    this.updateEffects(dt);
  }
}
