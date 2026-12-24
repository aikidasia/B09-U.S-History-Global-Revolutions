import Phaser from 'phaser';
import {
  MAP_HEIGHT,
  MAP_WIDTH,
  RIVER_WAYPOINTS,
} from '../data/watershed';
import { SimFeedbackEvent, WatershedSim } from '../sim/simulation';
import { MapNodeState, PolicyTool } from '../types';

interface NodeVisual {
  nodeId: string;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  halo: Phaser.GameObjects.Arc;
  badgeBg: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
  alertGroup: Phaser.GameObjects.Container;
  baseScale: number;
}

interface SmogPuff {
  gfx: Phaser.GameObjects.Arc;
  originX: number;
  originY: number;
  age: number;
  life: number;
  vx: number;
  vy: number;
  isSteam: boolean;
}

interface LeapingFish {
  sprite: Phaser.GameObjects.Image;
  startX: number;
  startY: number;
  age: number;
  duration: number;
  dir: number;
}

export class WatershedScene extends Phaser.Scene {
  private sim!: WatershedSim;
  private onNodeClick!: (node: MapNodeState) => void;
  private onCrisisClick!: () => void;
  private onHoverNode!: (node: MapNodeState | null, screenX: number, screenY: number) => void;

  private bgImage!: Phaser.GameObjects.Image;
  private murkyRiverGfx!: Phaser.GameObjects.Graphics;
  private rippleGfx!: Phaser.GameObjects.Graphics;
  private smogOverlay!: Phaser.GameObjects.Rectangle;
  private nodeVisuals = new Map<string, NodeVisual>();
  private crisisContainer!: Phaser.GameObjects.Container;
  private crisisHalo!: Phaser.GameObjects.Arc;
  private smogPuffs: SmogPuff[] = [];
  private fishPool: LeapingFish[] = [];
  private fishSpawnTimer = 0;
  private smokeSpawnTimer = 0;
  private animTime = 0;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private simListeners: Array<() => void> = [];

  constructor(deps: {
    sim: WatershedSim;
    onNodeClick: (node: MapNodeState) => void;
    onCrisisClick: () => void;
    onHoverNode: (node: MapNodeState | null, screenX: number, screenY: number) => void;
  }) {
    super({ key: 'WatershedScene' });
    this.sim = deps.sim;
    this.onNodeClick = deps.onNodeClick;
    this.onCrisisClick = deps.onCrisisClick;
    this.onHoverNode = deps.onHoverNode;
  }

  init(): void {
    this.nodeVisuals.clear();
    this.smogPuffs = [];
    this.fishPool = [];
    this.fishSpawnTimer = 0;
    this.smokeSpawnTimer = 0;
    this.animTime = 0;
  }

  preload(): void {
    this.load.image('watershed_bg', 'assets/backgrounds/watershed_clean.png');
    this.load.image('factory', 'assets/sprites/factory.png');
    this.load.image('treatment_plant', 'assets/sprites/treatment_plant.png');
    this.load.image('highway_node', 'assets/sprites/highway_node.png');
    this.load.image('farmland_node', 'assets/sprites/farmland_node.png');
    this.load.image('town_node', 'assets/sprites/town_node.png');
    this.load.image('river_fish', 'assets/sprites/river_fish.png');
    this.load.image('pipeline_rupture', 'assets/sprites/pipeline_rupture.png');
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#23332b');

    // 1. Watershed map background (2048x1024)
    this.bgImage = this.add.image(MAP_WIDTH / 2, MAP_HEIGHT / 2, 'watershed_bg');
    this.bgImage.setDepth(0);

    // 2. Dynamic murky river overlay (fades away as River Clarity rises)
    this.murkyRiverGfx = this.add.graphics();
    this.murkyRiverGfx.setDepth(2);

    // 3. Clean river shimmer ripples (brightens as River Clarity rises)
    this.rippleGfx = this.add.graphics();
    this.rippleGfx.setDepth(3);

    // 4. Create interactive map nodes
    for (const node of this.sim.state.nodes) {
      this.createNodeVisual(node);
    }

    // 5. Pipeline Rupture Crisis Marker (hidden until active)
    this.createCrisisVisual();

    // 6. Dynamic amber-ochre 1970s smog atmosphere veil (fades to clear skies as Air Quality rises)
    this.smogOverlay = this.add.rectangle(
      MAP_WIDTH / 2,
      MAP_HEIGHT / 2,
      MAP_WIDTH,
      MAP_HEIGHT,
      0xc77b28,
      0.34
    );
    this.smogOverlay.setDepth(40);

    // 7. Wire simulation events
    const onState = () => this.syncFromState();
    const onFeedback = (ev: SimFeedbackEvent) => this.spawnFloatingText(ev);
    this.sim.on('stateChanged', onState);
    this.sim.on('feedback', onFeedback);
    this.simListeners.push(
      () => this.sim.off('stateChanged', onState),
      () => this.sim.off('feedback', onFeedback)
    );

    // 8. Responsive camera fit on create & resize
    this.fitCamera(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.fitCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
      for (const unsub of this.simListeners) unsub();
      this.simListeners = [];
    });

    this.syncFromState();
    this.game.events.emit('watershedReady');
  }

  private fitCamera(viewW: number, viewH: number): void {
    const cam = this.cameras.main;
    if (!cam || viewW <= 0 || viewH <= 0) return;
    // Reserve exact vertical room for top gauge bar and bottom policy dock
    const topReserve = viewH < 450 ? 48 : 66;
    const bottomReserve = viewH < 450 ? 60 : 88;
    const availH = Math.max(160, viewH - topReserve - bottomReserve);
    const zoomX = viewW / MAP_WIDTH;
    const zoomY = availH / MAP_HEIGHT;
    const zoom = Math.min(zoomX, zoomY);
    cam.setZoom(zoom);
    // Offset camera vertically so the map sits centered between top bar and bottom dock
    const verticalOffsetWorld = (bottomReserve - topReserve) / (2 * zoom);
    cam.centerOn(MAP_WIDTH / 2, MAP_HEIGHT / 2 + verticalOffsetWorld);
  }

  private getSpriteKeyForNode(node: MapNodeState): string {
    if (node.type === 'factory') return 'factory';
    if (node.type === 'highway') return 'highway_node';
    if (node.type === 'farmland') return 'farmland_node';
    if (node.type === 'treatment_pad') return 'treatment_plant';
    return 'town_node';
  }

  private createNodeVisual(node: MapNodeState): void {
    const x = node.nx * MAP_WIDTH;
    const y = node.ny * MAP_HEIGHT;

    const container = this.add.container(x, y);
    container.setDepth(10 + Math.round(node.ny * 10));

    // Selection / eligibility halo underneath sprite
    const halo = this.add.circle(0, 12, 86, 0xe6b43c, 0.0);
    halo.setStrokeStyle(5, 0x1d2a24, 0);
    container.add(halo);

    const key = this.getSpriteKeyForNode(node);
    const baseScale =
      node.type === 'factory'
        ? 0.78
        : node.type === 'town'
          ? 0.84
          : node.type === 'farmland'
            ? 0.76
            : node.type === 'highway'
              ? 0.72
              : 0.70;

    const sprite = this.add.image(0, 0, key);
    sprite.setScale(baseScale);
    container.add(sprite);

    // Compact status tag underneath node
    const badgeBg = this.add.rectangle(0, 74, 152, 26, 0xf6efe0, 0.95);
    badgeBg.setStrokeStyle(2.5, 0x1d2a24, 1);
    const badgeText = this.add
      .text(0, 74, node.name.split(' ')[0].toUpperCase(), {
        fontFamily: 'PosterMono, monospace',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#1d2a24',
      })
      .setOrigin(0.5);
    container.add([badgeBg, badgeText]);

    // Pulsing violation alert badge (above factories)
    const alertGroup = this.add.container(0, -96);
    const alertBg = this.add.rectangle(0, 0, 134, 30, 0xc84b31, 1);
    alertBg.setStrokeStyle(3, 0x1d2a24, 1);
    const alertTxt = this.add
      .text(0, 0, '! VIOLATION !', {
        fontFamily: 'PosterDisplay, sans-serif',
        fontSize: '16px',
        color: '#f6efe0',
      })
      .setOrigin(0.5);
    alertGroup.add([alertBg, alertTxt]);
    alertGroup.setVisible(false);
    container.add(alertGroup);

    // Interactive hit area
    const hitZone = this.add.zone(0, 0, 175, 165).setInteractive({ useHandCursor: true });
    container.add(hitZone);

    hitZone.on('pointerover', (pointer: Phaser.Input.Pointer) => {
      const current = this.sim.getNode(node.id);
      if (!current) return;
      sprite.setScale(baseScale * 1.07);
      this.onHoverNode(current, pointer.x, pointer.y);
    });
    hitZone.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const current = this.sim.getNode(node.id);
      if (current) this.onHoverNode(current, pointer.x, pointer.y);
    });
    hitZone.on('pointerout', () => {
      sprite.setScale(baseScale);
      this.onHoverNode(null, 0, 0);
    });
    hitZone.on('pointerdown', () => {
      const current = this.sim.getNode(node.id);
      if (current) this.onNodeClick(current);
    });

    this.nodeVisuals.set(node.id, {
      nodeId: node.id,
      container,
      sprite,
      halo,
      badgeBg,
      badgeText,
      alertGroup,
      baseScale,
    });
  }

  private createCrisisVisual(): void {
    this.crisisContainer = this.add.container(0, 0);
    this.crisisContainer.setDepth(35);
    this.crisisContainer.setVisible(false);

    this.crisisHalo = this.add.circle(0, 0, 88, 0xc84b31, 0.35);
    this.crisisHalo.setStrokeStyle(5, 0xe6b43c, 1);

    const pipeSprite = this.add.image(0, 0, 'pipeline_rupture').setScale(0.68);

    const tagBg = this.add.rectangle(0, -82, 164, 32, 0xb83227, 1);
    tagBg.setStrokeStyle(3, 0x1d2a24, 1);
    const tagTxt = this.add
      .text(0, -82, 'RUPTURE! CLICK', {
        fontFamily: 'PosterDisplay, sans-serif',
        fontSize: '17px',
        color: '#f6efe0',
      })
      .setOrigin(0.5);

    const hitZone = this.add.zone(0, 0, 180, 180).setInteractive({ useHandCursor: true });
    hitZone.on('pointerdown', () => this.onCrisisClick());

    this.crisisContainer.add([this.crisisHalo, pipeSprite, tagBg, tagTxt, hitZone]);
  }

  private isNodeEligibleForTool(node: MapNodeState, tool: PolicyTool): boolean {
    if (!tool) return false;
    if (tool === 'catalytic') return node.type === 'highway' && node.level < node.maxLevel;
    if (tool === 'wastewater') return node.type === 'treatment_pad' && node.level < node.maxLevel;
    if (tool === 'ddt') return node.type === 'farmland' && node.level < node.maxLevel;
    return false;
  }

  private syncFromState(): void {
    const st = this.sim.state;

    // 1. Update node visuals
    for (const node of st.nodes) {
      const vis = this.nodeVisuals.get(node.id);
      if (!vis) continue;

      const eligible = this.isNodeEligibleForTool(node, st.selectedTool);

      if (node.type === 'treatment_pad') {
        if (node.level === 0) {
          vis.sprite.setAlpha(0.45);
          vis.sprite.setTint(0xd9c7a3);
          vis.badgeText.setText('BUILD PAD');
          vis.badgeBg.setFillStyle(0xeadcc0, 0.96);
        } else {
          vis.sprite.setAlpha(1);
          vis.sprite.clearTint();
          vis.badgeText.setText('TREATMENT ON');
          vis.badgeBg.setFillStyle(0xcbead7, 0.96);
        }
      } else if (node.type === 'factory') {
        vis.alertGroup.setVisible(node.factoryStatus === 'violating');
        if (node.factoryStatus === 'shutdown') {
          vis.sprite.setTint(0x7c8580);
          vis.sprite.setAlpha(0.75);
          vis.badgeText.setText('SHUT DOWN');
          vis.badgeBg.setFillStyle(0xd5d8d6, 0.95);
        } else if (node.factoryStatus === 'clean') {
          vis.sprite.clearTint();
          vis.sprite.setAlpha(1);
          vis.badgeText.setText('CLEAN TECH');
          vis.badgeBg.setFillStyle(0xcbead7, 0.96);
        } else if (node.factoryStatus === 'retrofitting') {
          vis.sprite.setTint(0xe8f5e9);
          vis.sprite.setAlpha(1);
          vis.badgeText.setText(`RETROFIT (${node.statusTimerQuarters}Q)`);
          vis.badgeBg.setFillStyle(0xf8e1a6, 0.96);
        } else if (node.factoryStatus === 'fined') {
          vis.sprite.clearTint();
          vis.sprite.setAlpha(1);
          vis.badgeText.setText(`FINED (${node.statusTimerQuarters}Q)`);
          vis.badgeBg.setFillStyle(0xf8e1a6, 0.96);
        } else if (node.factoryStatus === 'violating') {
          vis.sprite.setTint(0xffc9be);
          vis.sprite.setAlpha(1);
          vis.badgeText.setText('VIOLATING!');
          vis.badgeBg.setFillStyle(0xf6c4bc, 0.98);
        } else {
          vis.sprite.clearTint();
          vis.sprite.setAlpha(1);
          vis.badgeText.setText(node.name.split(' ')[0].toUpperCase());
          vis.badgeBg.setFillStyle(0xf6efe0, 0.95);
        }
      } else if (node.type === 'highway') {
        if (node.level === 0) {
          vis.badgeText.setText('LEADED HWY');
          vis.badgeBg.setFillStyle(0xf8e1a6, 0.95);
        } else if (node.level === 1) {
          vis.badgeText.setText('UNLEADED I');
          vis.badgeBg.setFillStyle(0xd3eaf2, 0.96);
        } else {
          vis.badgeText.setText('CATALYTIC II');
          vis.badgeBg.setFillStyle(0xcbead7, 0.96);
        }
      } else if (node.type === 'farmland') {
        if (node.level === 0) {
          vis.badgeText.setText('DDT RUNOFF');
          vis.badgeBg.setFillStyle(0xf8e1a6, 0.95);
        } else {
          vis.badgeText.setText('DDT BANNED');
          vis.badgeBg.setFillStyle(0xcbead7, 0.96);
        }
      } else if (node.type === 'town') {
        vis.badgeText.setText(node.id === 'town_central' ? 'CLEARVIEW' : 'HARBOR TOWN');
        vis.badgeBg.setFillStyle(0xf6efe0, 0.92);
      }

      // Highlight eligible nodes when a policy tool is selected
      if (eligible) {
        vis.halo.setFillStyle(0xe6b43c, 0.36);
        vis.halo.setStrokeStyle(5, 0x2e7d5b, 1);
      } else if (node.type === 'factory' && node.factoryStatus === 'violating') {
        vis.halo.setFillStyle(0xc84b31, 0.30);
        vis.halo.setStrokeStyle(5, 0xc84b31, 1);
      } else if (node.type === 'treatment_pad' && node.level === 0) {
        vis.halo.setFillStyle(0x247ba0, 0.14);
        vis.halo.setStrokeStyle(3, 0x247ba0, 0.75);
      } else {
        vis.halo.setFillStyle(0xe6b43c, 0);
        vis.halo.setStrokeStyle(0, 0x1d2a24, 0);
      }
    }

    // 2. Update pipeline rupture crisis marker
    if (st.activeCrisis) {
      this.crisisContainer.setVisible(true);
      this.crisisContainer.setPosition(
        st.activeCrisis.site.nx * MAP_WIDTH,
        st.activeCrisis.site.ny * MAP_HEIGHT
      );
    } else {
      this.crisisContainer.setVisible(false);
    }

    // 3. Dynamic amber smog veil based on Air Quality (34% -> ~0.34 alpha, 85%+ -> 0.0)
    const smogFactor = Phaser.Math.Clamp((86 - st.airQuality) / 68, 0, 1);
    this.smogOverlay.setAlpha(smogFactor * 0.36);

    // 4. Redraw murky brown-green river tint based on River Clarity
    this.drawMurkyRiver(st.riverClarity, Boolean(st.activeCrisis));
  }

  private drawMurkyRiver(clarity: number, hasCrisis: boolean): void {
    this.murkyRiverGfx.clear();
    const murkiness = Phaser.Math.Clamp((84 - clarity) / 68, 0, 1);
    const alpha = Math.min(0.32, murkiness * 0.24 + (hasCrisis ? 0.09 : 0));
    if (alpha <= 0.015) return;

    const color = hasCrisis ? 0x5c4223 : 0x6b6a2c;
    this.murkyRiverGfx.fillStyle(color, alpha);
    for (let i = 0; i < RIVER_WAYPOINTS.length - 1; i++) {
      const a = RIVER_WAYPOINTS[i];
      const b = RIVER_WAYPOINTS[i + 1];
      const steps = 6;
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        const x = Phaser.Math.Linear(a.nx, b.nx, t) * MAP_WIDTH;
        const y = Phaser.Math.Linear(a.ny, b.ny, t) * MAP_HEIGHT;
        const r = Phaser.Math.Linear(a.width, b.width, t) * 0.42;
        this.murkyRiverGfx.fillCircle(x, y, r);
      }
    }
  }

  private spawnFloatingText(ev: SimFeedbackEvent): void {
    const x = ev.nx * MAP_WIDTH;
    const y = ev.ny * MAP_HEIGHT - 55;
    const txt = this.add
      .text(x, y, ev.text, {
        fontFamily: 'PosterDisplay, sans-serif',
        fontSize: '26px',
        color: '#f6efe0',
        stroke: '#1d2a24',
        strokeThickness: 6,
        backgroundColor: ev.color,
        padding: { x: 8, y: 4 },
      })
      .setOrigin(0.5)
      .setDepth(50);

    this.tweens.add({
      targets: txt,
      y: y - 56,
      alpha: 0,
      duration: 1450,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(0.1, delta / 1000);
    this.animTime += dt;

    // Step simulation
    this.sim.step(dt);

    const st = this.sim.state;

    // Animate violation bounce & crisis halo pulse
    for (const node of st.nodes) {
      const vis = this.nodeVisuals.get(node.id);
      if (!vis) continue;
      if (node.type === 'factory' && node.factoryStatus === 'violating') {
        vis.alertGroup.y = -98 + Math.sin(this.animTime * 7) * 6;
      }
      if (this.isNodeEligibleForTool(node, st.selectedTool)) {
        const pulse = 1 + Math.sin(this.animTime * 6) * 0.06;
        vis.halo.setScale(pulse);
      } else {
        vis.halo.setScale(1);
      }
    }

    if (st.activeCrisis) {
      const pulse = 1 + Math.sin(this.animTime * 8) * 0.14;
      this.crisisHalo.setScale(pulse);
    }

    // Draw subtle sparkling river ripples when clarity > 45%
    this.rippleGfx.clear();
    if (st.riverClarity > 42) {
      const sparkleAlpha = Phaser.Math.Clamp((st.riverClarity - 42) / 48, 0, 0.7);
      this.rippleGfx.lineStyle(3, 0xe8f8ff, sparkleAlpha);
      for (let i = 1; i < RIVER_WAYPOINTS.length - 1; i += 2) {
        const wp = RIVER_WAYPOINTS[i];
        const rx = wp.nx * MAP_WIDTH + Math.sin(this.animTime * 2 + i) * 14;
        const ry = wp.ny * MAP_HEIGHT + Math.cos(this.animTime * 1.5 + i) * 6;
        this.rippleGfx.beginPath();
        this.rippleGfx.moveTo(rx - 14, ry);
        this.rippleGfx.lineTo(rx + 14, ry);
        this.rippleGfx.strokePath();
      }
    }

    // Spawn factory smog / highway exhaust / oil slick particles
    this.smokeSpawnTimer += dt;
    if (this.smokeSpawnTimer >= 0.34 && this.smogPuffs.length < 36) {
      this.smokeSpawnTimer = 0;
      for (const node of st.nodes) {
        if (node.type === 'factory' && node.factoryStatus !== 'shutdown') {
          const isClean = node.factoryStatus === 'clean';
          if (isClean && Math.random() > 0.35) continue;
          this.spawnSmokePuff(
            node.nx * MAP_WIDTH - 24 + (Math.random() - 0.5) * 18,
            node.ny * MAP_HEIGHT - 64,
            isClean
          );
        } else if (node.type === 'highway' && node.level < 2 && Math.random() < 0.45) {
          this.spawnSmokePuff(
            node.nx * MAP_WIDTH + (Math.random() - 0.5) * 32,
            node.ny * MAP_HEIGHT - 16,
            false
          );
        }
      }
      if (st.activeCrisis) {
        this.spawnSmokePuff(
          st.activeCrisis.site.nx * MAP_WIDTH,
          st.activeCrisis.site.ny * MAP_HEIGHT + 12,
          false,
          0x4a2f15
        );
      }
    }

    // Update smoke puffs
    for (let i = this.smogPuffs.length - 1; i >= 0; i--) {
      const p = this.smogPuffs[i];
      p.age += dt;
      if (p.age >= p.life) {
        p.gfx.destroy();
        this.smogPuffs.splice(i, 1);
        continue;
      }
      const t = p.age / p.life;
      p.gfx.x = p.originX + p.vx * p.age;
      p.gfx.y = p.originY + p.vy * p.age;
      p.gfx.setScale(0.7 + t * 1.6);
      p.gfx.setAlpha((1 - t) * (p.isSteam ? 0.38 : 0.56));
    }

    // Spawn leaping silver river fish as River Clarity climbs above 50%
    if (st.riverClarity >= 50 && !st.activeCrisis) {
      this.fishSpawnTimer += dt;
      const interval = Phaser.Math.Linear(3.2, 0.9, Phaser.Math.Clamp((st.riverClarity - 50) / 40, 0, 1));
      if (this.fishSpawnTimer >= interval && this.fishPool.length < 4) {
        this.fishSpawnTimer = 0;
        this.spawnLeapingFish();
      }
    }

    // Animate leaping fish along parabolic water jump arc
    for (let i = this.fishPool.length - 1; i >= 0; i--) {
      const f = this.fishPool[i];
      f.age += dt;
      if (f.age >= f.duration) {
        f.sprite.destroy();
        this.fishPool.splice(i, 1);
        continue;
      }
      const t = f.age / f.duration;
      const arc = Math.sin(t * Math.PI);
      f.sprite.x = f.startX + f.dir * (t - 0.5) * 70;
      f.sprite.y = f.startY - arc * 48;
      f.sprite.setRotation(f.dir * ((t - 0.5) * 1.1));
      f.sprite.setAlpha(Math.sin(t * Math.PI));
    }
  }

  private spawnSmokePuff(x: number, y: number, isSteam: boolean, overrideColor?: number): void {
    const color = overrideColor ?? (isSteam ? 0xf6efe0 : 0x5c4a35);
    const gfx = this.add.circle(x, y, 12, color, 0.5);
    gfx.setDepth(28);
    this.smogPuffs.push({
      gfx,
      originX: x,
      originY: y,
      age: 0,
      life: 2.1 + Math.random() * 0.9,
      vx: 18 + Math.random() * 14,
      vy: -(24 + Math.random() * 16),
      isSteam,
    });
  }

  private spawnLeapingFish(): void {
    const wp = RIVER_WAYPOINTS[2 + Math.floor(Math.random() * (RIVER_WAYPOINTS.length - 3))];
    const x = wp.nx * MAP_WIDTH + (Math.random() - 0.5) * 30;
    const y = wp.ny * MAP_HEIGHT + (Math.random() - 0.5) * 16;
    const dir = Math.random() < 0.5 ? 1 : -1;
    const sprite = this.add.image(x, y, 'river_fish').setScale(0.24).setDepth(25);
    sprite.setFlipX(dir < 0);
    this.fishPool.push({
      sprite,
      startX: x,
      startY: y,
      age: 0,
      duration: 1.05,
      dir,
    });
  }
}
