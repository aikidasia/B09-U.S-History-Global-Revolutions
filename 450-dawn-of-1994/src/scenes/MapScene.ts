import Phaser from 'phaser';
import { ACTIONS, FLASHPOINT_TEMPLATES, REGIONS } from '../data/content';
import type { ActionType, RegionId, SimStateSnapshot } from '../types';
import type { DeployEvent, Simulation } from '../systems/Simulation';

interface RegionVisual {
  id: RegionId;
  container: Phaser.GameObjects.Container;
  baseRing: Phaser.GameObjects.Arc;
  safeHalo: Phaser.GameObjects.Arc;
  fpPulse: Phaser.GameObjects.Arc;
  fpArcGfx: Phaser.GameObjects.Graphics;
  hitZone: Phaser.GameObjects.Arc;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  statusText: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private sim!: Simulation;
  private onRegionClick!: (regionId: RegionId) => void;
  private onReadyCallback?: () => void;

  private mapImage?: Phaser.GameObjects.Image;
  private networkGfx?: Phaser.GameObjects.Graphics;
  private motes: { obj: Phaser.GameObjects.Arc; vx: number; vy: number; phase: number }[] = [];
  private regionVisuals = new Map<RegionId, RegionVisual>();
  private focusedRegion: RegionId | null = null;
  private selectedAction: ActionType | null = null;
  private latestSnapshot: SimStateSnapshot | null = null;
  private pulseTime = 0;

  private mapBounds = { x: 0, y: 0, w: 1280, h: 720 };

  constructor() {
    super({ key: 'MapScene' });
  }

  bindSimulation(
    sim: Simulation,
    onRegionClick: (regionId: RegionId) => void,
    onReady?: () => void,
  ): void {
    this.sim = sim;
    this.onRegionClick = onRegionClick;
    this.onReadyCallback = onReady;
  }

  setSelection(action: ActionType | null, focusedRegion: RegionId | null): void {
    this.selectedAction = action;
    this.focusedRegion = focusedRegion;
    this.refreshVisuals();
  }

  preload(): void {
    this.load.image('map_sa', 'assets/backgrounds/map_south_africa.png');
    for (const act of ACTIONS) {
      this.load.image(act.textureKey, act.iconPath);
    }
  }

  create(): void {
    this.regionVisuals.clear();
    this.motes = [];
    this.pulseTime = 0;

    // 1. Background South Africa editorial map
    this.mapImage = this.add.image(0, 0, 'map_sa').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Subtle regional network lines
    this.networkGfx = this.add.graphics().setDepth(2);

    // 3. Sunlit dust/warmth motes drifting softly over the map
    for (let i = 0; i < 22; i++) {
      const m = this.add
        .circle(
          Phaser.Math.Between(0, this.scale.width),
          Phaser.Math.Between(0, this.scale.height),
          Phaser.Math.FloatBetween(1.4, 3.0),
          0xffe39a,
          Phaser.Math.FloatBetween(0.18, 0.42),
        )
        .setDepth(3);
      this.motes.push({
        obj: m,
        vx: Phaser.Math.FloatBetween(4, 12),
        vy: Phaser.Math.FloatBetween(-6, -1.5),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // 4. Create 6 interactive South African regions
    for (const reg of REGIONS) {
      const container = this.add.container(0, 0).setDepth(10);

      const safeHalo = this.add
        .circle(0, 0, 44, 0x5b9a72, 0.2)
        .setStrokeStyle(2.5, 0x8ad6a6, 0.85)
        .setVisible(false);

      const fpPulse = this.add
        .circle(0, 0, 34, 0xd95338, 0.25)
        .setStrokeStyle(3, 0xf27a4e, 0.9)
        .setVisible(false);

      const fpArcGfx = this.add.graphics();

      const baseRing = this.add
        .circle(0, 0, 14, 0x18223d, 0.92)
        .setStrokeStyle(2.5, 0xf2c45a, 0.95);

      const innerDot = this.add.circle(0, 0, 5, 0xffe18c, 1);

      const labelText = this.add
        .text(0, 26, reg.name, {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#f7eedb',
        })
        .setOrigin(0.5, 0.5);

      const padX = 10;
      const labelBg = this.add
        .rectangle(0, 26, labelText.width + padX * 2, 22, 0x151c33, 0.88)
        .setStrokeStyle(1, 0xf2c45a, 0.55);

      const statusText = this.add
        .text(0, -32, '', {
          fontFamily: 'system-ui, -apple-system, sans-serif',
          fontSize: '11.5px',
          fontStyle: 'bold',
          color: '#ffe18c',
          backgroundColor: '#2b1822',
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0.5, 0.5)
        .setVisible(false);

      // Generous 48px+ tap target for mobile & desktop
      const hitZone = this.add
        .circle(0, 0, 38, 0xffffff, 0.001)
        .setInteractive({ useHandCursor: true });

      hitZone.on('pointerdown', () => {
        this.onRegionClick(reg.id);
      });

      hitZone.on('pointerover', () => {
        baseRing.setScale(1.18);
      });

      hitZone.on('pointerout', () => {
        baseRing.setScale(1);
      });

      container.add([
        safeHalo,
        fpPulse,
        fpArcGfx,
        baseRing,
        innerDot,
        labelBg,
        labelText,
        statusText,
        hitZone,
      ]);

      this.regionVisuals.set(reg.id, {
        id: reg.id,
        container,
        baseRing,
        safeHalo,
        fpPulse,
        fpArcGfx,
        hitZone,
        labelBg,
        labelText,
        statusText,
      });
    }

    // Bind simulation events cleanly and remove on shutdown
    const onState = (snap: SimStateSnapshot) => {
      this.latestSnapshot = snap;
      this.refreshVisuals();
    };
    const onDeploy = (ev: DeployEvent) => {
      this.playDeployAnimation(ev);
    };
    const onResolved = (ev: { regionId: RegionId; title: string }) => {
      this.playResolveBurst(ev.regionId);
    };

    this.sim.on('stateChanged', onState);
    this.sim.on('deployed', onDeploy);
    this.sim.on('flashpointResolved', onResolved);

    const onResize = () => this.layoutScene();
    this.scale.on('resize', onResize);

    this.events.once('shutdown', () => {
      this.sim.off('stateChanged', onState);
      this.sim.off('deployed', onDeploy);
      this.sim.off('flashpointResolved', onResolved);
      this.scale.off('resize', onResize);
    });

    this.latestSnapshot = this.sim.getSnapshot();
    this.layoutScene();
    this.refreshVisuals();

    this.onReadyCallback?.();
  }

  private layoutScene(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    if (!this.mapImage) return;

    // Cover viewport cleanly while keeping the landmass well-centered between top/bottom HUDs
    const texW = this.mapImage.width || 2048;
    const texH = this.mapImage.height || 1024;
    const scaleX = w / texW;
    const scaleY = h / texH;
    const coverScale = Math.max(scaleX, scaleY);

    const dispW = texW * coverScale;
    const dispH = texH * coverScale;
    this.mapImage.setPosition(w * 0.5, h * 0.5);
    this.mapImage.setDisplaySize(dispW, dispH);

    this.mapBounds = {
      x: w * 0.5 - dispW * 0.5,
      y: h * 0.5 - dispH * 0.5,
      w: dispW,
      h: dispH,
    };

    // Keep region nodes and their labels safely inside HUD margins
    const isShort = h < 480;
    const topSafe = isShort ? 82 : 98;
    const bottomSafe = isShort ? 106 : 124;
    const sideSafe = 68;
    const nodeScale = isShort ? 0.84 : 1;

    const positions = new Map<RegionId, { x: number; y: number }>();
    for (const reg of REGIONS) {
      const rawX = this.mapBounds.x + reg.nx * this.mapBounds.w;
      const rawY = this.mapBounds.y + reg.ny * this.mapBounds.h;
      const clampedX = Phaser.Math.Clamp(rawX, sideSafe, w - sideSafe);
      const clampedY = Phaser.Math.Clamp(rawY, topSafe, h - bottomSafe);
      positions.set(reg.id, { x: clampedX, y: clampedY });

      const vis = this.regionVisuals.get(reg.id);
      if (vis) {
        vis.container.setPosition(clampedX, clampedY);
        vis.container.setScale(nodeScale);
      }
    }

    // Draw subtle gold dashed/solid civic links between neighboring regions
    if (this.networkGfx) {
      this.networkGfx.clear();
      this.networkGfx.lineStyle(1.5, 0xf2c45a, 0.28);
      const drawn = new Set<string>();
      for (const reg of REGIONS) {
        const a = positions.get(reg.id);
        if (!a) continue;
        for (const nId of reg.neighbors) {
          const key = [reg.id, nId].sort().join(':');
          if (drawn.has(key)) continue;
          drawn.add(key);
          const b = positions.get(nId);
          if (!b) continue;
          this.networkGfx.beginPath();
          this.networkGfx.moveTo(a.x, a.y);
          this.networkGfx.lineTo(b.x, b.y);
          this.networkGfx.strokePath();
        }
      }
    }
  }

  private refreshVisuals(): void {
    const snap = this.latestSnapshot;
    if (!snap) return;

    for (const reg of REGIONS) {
      const vis = this.regionVisuals.get(reg.id);
      if (!vis) continue;

      const fp = snap.flashpoints.find((f) => f.regionId === reg.id);
      const sz = snap.safeZones.find((s) => s.regionId === reg.id);
      const isFocused = this.focusedRegion === reg.id;

      // Safe zone halo
      if (sz) {
        vis.safeHalo.setVisible(true);
        const col = sz.kind === 'observer' ? 0x5fb0c4 : 0x62b07e;
        vis.safeHalo.setFillStyle(col, 0.18);
        vis.safeHalo.setStrokeStyle(2.5, col, 0.85);
      } else {
        vis.safeHalo.setVisible(false);
      }

      // Flashpoint pulse & severity arc
      vis.fpArcGfx.clear();
      if (fp) {
        const tpl = FLASHPOINT_TEMPLATES[fp.kind];
        vis.fpPulse.setVisible(true);
        vis.fpPulse.setFillStyle(tpl.color, 0.26);
        vis.fpPulse.setStrokeStyle(2.5, tpl.color, 0.95);

        // Draw circular severity gauge around node
        const frac = Phaser.Math.Clamp(fp.severity / 100, 0.05, 1);
        vis.fpArcGfx.lineStyle(4.5, tpl.color, 1);
        vis.fpArcGfx.beginPath();
        vis.fpArcGfx.arc(
          0,
          0,
          22,
          -Math.PI / 2,
          -Math.PI / 2 + Math.PI * 2 * frac,
          false,
        );
        vis.fpArcGfx.strokePath();

        vis.statusText.setText(`${tpl.label} · ${Math.round(fp.severity)}%`);
        vis.statusText.setVisible(true);
      } else {
        vis.fpPulse.setVisible(false);
        vis.statusText.setVisible(false);
      }

      // Highlight ring if focused or action selected
      if (isFocused) {
        vis.baseRing.setStrokeStyle(3.5, 0xffe18c, 1);
        vis.labelBg.setStrokeStyle(2, 0xffe18c, 0.95);
      } else if (this.selectedAction && fp) {
        vis.baseRing.setStrokeStyle(3, 0xffd166, 0.95);
        vis.labelBg.setStrokeStyle(1.5, 0xf2c45a, 0.85);
      } else {
        vis.baseRing.setStrokeStyle(2.5, 0xf2c45a, 0.85);
        vis.labelBg.setStrokeStyle(1, 0xf2c45a, 0.5);
      }
    }
  }

  private playDeployAnimation(ev: DeployEvent): void {
    const targetVis = this.regionVisuals.get(ev.regionId);
    const hubVis = this.regionVisuals.get('witwatersrand');
    const act = ACTIONS.find((a) => a.id === ev.action);
    if (!targetVis || !act) return;

    const tx = targetVis.container.x;
    const ty = targetVis.container.y;
    const sx = hubVis ? hubVis.container.x : tx;
    const sy = hubVis ? hubVis.container.y : ty + 40;

    // Medallion token glides from talks hub to target region
    const token = this.add
      .image(sx, sy, act.textureKey)
      .setDisplaySize(44, 44)
      .setDepth(25);

    this.tweens.add({
      targets: token,
      x: tx,
      y: ty - 8,
      scaleX: token.scaleX * 1.15,
      scaleY: token.scaleY * 1.15,
      duration: 360,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        // Expanding golden ripple wave
        const ripple = this.add
          .circle(tx, ty, 16, 0xf2c45a, 0.08)
          .setStrokeStyle(3, 0xffe18c, 0.95)
          .setDepth(22);

        const maxRadius = ev.action === 'broadcast' ? 145 : 74;
        this.tweens.add({
          targets: ripple,
          radius: maxRadius,
          alpha: 0,
          duration: 620,
          ease: 'Quad.easeOut',
          onUpdate: () => {
            ripple.setScale(1 + (1 - ripple.alpha) * (maxRadius / 24));
          },
          onComplete: () => ripple.destroy(),
        });

        this.tweens.add({
          targets: token,
          alpha: 0,
          y: ty - 28,
          duration: 420,
          delay: 140,
          onComplete: () => token.destroy(),
        });

        // Floating editorial feedback text
        const toast = this.add
          .text(tx, ty - 42, ev.feedbackText, {
            fontFamily: '"Spectral", Georgia, serif',
            fontSize: '14px',
            fontStyle: 'bold',
            color: '#ffe18c',
            backgroundColor: '#151c33',
            padding: { x: 8, y: 3 },
          })
          .setOrigin(0.5, 0.5)
          .setDepth(28);

        this.tweens.add({
          targets: toast,
          y: ty - 76,
          alpha: 0,
          duration: 1350,
          ease: 'Quad.easeOut',
          onComplete: () => toast.destroy(),
        });
      },
    });
  }

  private playResolveBurst(regionId: RegionId): void {
    const vis = this.regionVisuals.get(regionId);
    if (!vis) return;
    const x = vis.container.x;
    const y = vis.container.y;

    for (let i = 0; i < 10; i++) {
      const angle = (Math.PI * 2 * i) / 10;
      const p = this.add.circle(x, y, 3.5, 0xffe18c, 1).setDepth(24);
      this.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * 52,
        y: y + Math.sin(angle) * 52,
        alpha: 0,
        duration: 540,
        ease: 'Cubic.easeOut',
        onComplete: () => p.destroy(),
      });
    }
  }

  update(_time: number, delta: number): void {
    const dtSec = Math.min(delta, 100) / 1000;
    this.pulseTime += dtSec;

    // Step simulation from Phaser's fixed/frame clock
    this.sim.step(dtSec);

    // Animate sunlit motes
    const w = this.scale.width;
    const h = this.scale.height;
    for (const m of this.motes) {
      m.obj.x += m.vx * dtSec;
      m.obj.y += m.vy * dtSec;
      m.obj.alpha = 0.2 + 0.18 * Math.sin(this.pulseTime * 1.4 + m.phase);
      if (m.obj.x > w + 10) m.obj.x = -10;
      if (m.obj.y < -10) m.obj.y = h + 10;
    }

    // Animate pulsing flashpoint rings
    const pulseScale = 1 + 0.14 * Math.sin(this.pulseTime * 5.2);
    for (const vis of this.regionVisuals.values()) {
      if (vis.fpPulse.visible) {
        vis.fpPulse.setScale(pulseScale);
      }
      if (vis.safeHalo.visible) {
        vis.safeHalo.setScale(1 + 0.04 * Math.sin(this.pulseTime * 2.5));
      }
    }
  }
}
