import Phaser from 'phaser';
import { FACTION_META, TERRAIN_DEFENSE_BONUS } from '../data/campaignData';
import { CampaignSimulation } from '../systems/simulation';
import { BattleResult, CampaignState, FactionId, RegionState } from '../types';

interface RegionNodeVisual {
  id: string;
  container: Phaser.GameObjects.Container;
  ring: Phaser.GameObjects.Arc;
  shieldRing: Phaser.GameObjects.Arc;
  backdrop: Phaser.GameObjects.Arc;
  emblem: Phaser.GameObjects.Image;
  cropBadge: Phaser.GameObjects.Image;
  garrisonBg: Phaser.GameObjects.Arc;
  garrisonText: Phaser.GameObjects.Text;
  namePlate: Phaser.GameObjects.Text;
  terrainTag: Phaser.GameObjects.Text;
}

interface SeaGlint {
  sprite: Phaser.GameObjects.Arc;
  baseX: number;
  baseY: number;
  phase: number;
  speed: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: CampaignSimulation;
  private onSceneReady?: () => void;

  private mapImage!: Phaser.GameObjects.Image;
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private pulseGraphics!: Phaser.GameObjects.Graphics;
  private nodes: Record<string, RegionNodeVisual> = {};
  private glints: SeaGlint[] = [];

  private mapBounds = { x: 0, y: 0, width: 1280, height: 640 };
  private elapsed = 0;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindSimulation(sim: CampaignSimulation, onReady?: () => void): void {
    this.sim = sim;
    this.onSceneReady = onReady;
  }

  public preload(): void {
    this.load.image('map_bg', 'assets/backgrounds/saint_domingue_map.png');
    this.load.image('token_liberation', 'assets/sprites/token_liberation.png');
    this.load.image('token_france', 'assets/sprites/token_france.png');
    this.load.image('token_spain', 'assets/sprites/token_spain.png');
    this.load.image('token_britain', 'assets/sprites/token_britain.png');
    this.load.image('icon_crops', 'assets/sprites/icon_crops.png');
  }

  public create(): void {
    this.nodes = {};
    this.glints = [];
    this.elapsed = 0;

    // 1. Background cartographic map
    this.mapImage = this.add.image(0, 0, 'map_bg').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Subtle animated ocean shimmer glints over the Caribbean sea corners
    const seaPoints = [
      [0.14, 0.22], [0.22, 0.16], [0.09, 0.44], [0.26, 0.56],
      [0.34, 0.72], [0.42, 0.85], [0.89, 0.86], [0.92, 0.24],
    ];
    for (let i = 0; i < seaPoints.length; i++) {
      const [nx, ny] = seaPoints[i];
      const dot = this.add.circle(0, 0, 3.5, 0xfdf5dc, 0.35).setDepth(1);
      this.glints.push({ sprite: dot, baseX: nx, baseY: ny, phase: i * 0.9, speed: 1.4 + (i % 3) * 0.3 });
    }

    // 3. Route & selection pulse graphics layers
    this.routeGraphics = this.add.graphics().setDepth(2);
    this.pulseGraphics = this.add.graphics().setDepth(3);

    // 4. Create interactive region nodes
    for (const region of Object.values(this.sim.state.regions)) {
      this.createRegionNode(region);
    }

    // 5. Subscribe to simulation events (cleaned up on shutdown)
    const onState = (st: CampaignState) => this.syncFromState(st);
    const onMarch = (fromId: string, toId: string, faction: FactionId) =>
      this.playMarchAnimation(fromId, toId, faction);
    const onBattle = (res: BattleResult) => this.playBattleFeedback(res);
    const onCrops = (regionId: string) => this.playSparkleBurst(regionId, 0x6ce09e, '+12 Food/yr');
    const onFortify = (regionId: string) => this.playSparkleBurst(regionId, 0xe7c26d, '+25% Fortified');
    const onIndependence = () => this.playVictoryCelebration();

    this.sim.on('stateChanged', onState);
    this.sim.on('troopsMarched', onMarch);
    this.sim.on('battleResolved', onBattle);
    this.sim.on('cropsDiversified', onCrops);
    this.sim.on('regionFortified', onFortify);
    this.sim.on('independenceProclaimed', onIndependence);

    // 6. Responsive layout
    this.layoutMap(this.scale.width, this.scale.height);
    this.syncFromState(this.sim.state);

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutMap(gameSize.width, gameSize.height);
      this.syncFromState(this.sim.state);
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) this.scale.off('resize', this.resizeHandler);
      this.sim.off('stateChanged', onState);
      this.sim.off('troopsMarched', onMarch);
      this.sim.off('battleResolved', onBattle);
      this.sim.off('cropsDiversified', onCrops);
      this.sim.off('regionFortified', onFortify);
      this.sim.off('independenceProclaimed', onIndependence);
    });

    if (this.onSceneReady) {
      this.onSceneReady();
    }
  }

  private createRegionNode(region: RegionState): void {
    const container = this.add.container(0, 0).setDepth(5);

    const ring = this.add.circle(0, 0, 32, 0xe7c26d, 0).setStrokeStyle(3, 0xe7c26d, 0);
    const shieldRing = this.add.circle(0, 0, 27, 0x000000, 0).setStrokeStyle(2.5, 0xf7e3a1, 0);
    const backdrop = this.add.circle(0, 0, 24, 0x1a120b, 0.92).setStrokeStyle(2, 0xc49a45, 0.9);
    const emblem = this.add.image(0, 0, FACTION_META[region.owner].textureKey).setDisplaySize(44, 44);

    // Miniature crop badge (top-left of node when diversified)
    const cropBadge = this.add
      .image(-20, -18, 'icon_crops')
      .setDisplaySize(22, 22)
      .setVisible(region.cropLevel > 0);

    // Garrison strength pill (bottom-right of medallion)
    const garrisonBg = this.add.circle(19, 16, 12, 0x1f150d, 0.96).setStrokeStyle(1.8, 0xe7c26d, 1);
    const garrisonText = this.add
      .text(19, 16, String(region.garrison), {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#fff6de',
      })
      .setOrigin(0.5);

    // Crisp name plate beneath medallion
    const namePlate = this.add
      .text(0, 33, region.name, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#fff6e0',
        backgroundColor: 'rgba(24, 16, 10, 0.86)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5, 0);

    const defPct = Math.round(TERRAIN_DEFENSE_BONUS[region.terrain] * 100);
    const terrainIcon = region.terrain === 'mountain' ? '▲' : region.terrain === 'port' ? '⚓' : '✿';
    const terrainTag = this.add
      .text(0, -34, `${terrainIcon} +${defPct}%`, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: region.terrain === 'mountain' ? '#9cf5c5' : '#f2d99b',
        backgroundColor: 'rgba(22, 16, 11, 0.82)',
        padding: { x: 4, y: 1 },
      })
      .setOrigin(0.5, 1);

    container.add([ring, shieldRing, backdrop, emblem, cropBadge, garrisonBg, garrisonText, namePlate, terrainTag]);

    // Generous hit area for both mouse and touch
    const hitZone = this.add.circle(0, 0, 34, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
    container.add(hitZone);

    hitZone.on('pointerdown', () => {
      this.sim.selectRegion(region.id);
    });

    hitZone.on('pointerover', () => {
      this.tweens.add({ targets: emblem, scale: (44 / 256) * 1.12, duration: 110, ease: 'Quad.easeOut' });
    });

    hitZone.on('pointerout', () => {
      this.tweens.add({ targets: emblem, scale: 44 / 256, duration: 110, ease: 'Quad.easeOut' });
    });

    this.nodes[region.id] = {
      id: region.id,
      container,
      ring,
      shieldRing,
      backdrop,
      emblem,
      cropBadge,
      garrisonBg,
      garrisonText,
      namePlate,
      terrainTag,
    };
  }

  private mapToWorld(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapBounds.x + nx * this.mapBounds.width,
      y: this.mapBounds.y + ny * this.mapBounds.height,
    };
  }

  private layoutMap(viewW: number, viewH: number): void {
    const texW = 2048;
    const texH = 1024;
    // Cover the viewport cleanly while keeping all 9 island nodes comfortably visible inside safe HUD margins
    const coverScale = Math.max(viewW / texW, viewH / texH);
    const containScale = Math.min(viewW / texW, viewH / texH);
    // Blend so map fills screen without cropping out the island nodes (nx 0.32..0.79, ny 0.21..0.78)
    const scale = Math.min(coverScale, containScale * 1.16);
    const dispW = texW * scale;
    const dispH = texH * scale;

    this.mapImage.setPosition(viewW * 0.5, viewH * 0.5).setDisplaySize(dispW, dispH);

    this.mapBounds = {
      x: viewW * 0.5 - dispW * 0.5,
      y: viewH * 0.5 - dispH * 0.5,
      width: dispW,
      height: dispH,
    };

    const nodeScale = Phaser.Math.Clamp(Math.min(viewW, viewH) / 720, 0.72, 1.08);
    for (const region of Object.values(this.sim.state.regions)) {
      const node = this.nodes[region.id];
      if (!node) continue;
      const pos = this.mapToWorld(region.nx, region.ny);
      node.container.setPosition(pos.x, pos.y).setScale(nodeScale);
    }

    for (const g of this.glints) {
      const p = this.mapToWorld(g.baseX, g.baseY);
      g.sprite.setPosition(p.x, p.y);
    }

    this.drawRoutes(this.sim.state);
  }

  private syncFromState(st: CampaignState): void {
    if (!this.routeGraphics) return;

    const marchSrc = st.marchSourceId ? st.regions[st.marchSourceId] : null;

    for (const region of Object.values(st.regions)) {
      const node = this.nodes[region.id];
      if (!node) continue;

      const meta = FACTION_META[region.owner];
      node.emblem.setTexture(meta.textureKey).setDisplaySize(44, 44);
      node.garrisonText.setText(String(region.garrison));
      node.garrisonBg.setFillStyle(region.owner === 'liberation' ? 0x164a32 : 0x2a1813, 0.96);
      node.cropBadge.setVisible(region.cropLevel > 0);
      node.shieldRing.setStrokeStyle(2.5, 0xf7e3a1, region.fortified ? 0.95 : 0);

      const isSelected = st.selectedRegionId === region.id;
      const isMarchTarget = Boolean(marchSrc && marchSrc.neighbors.includes(region.id));

      if (isMarchTarget) {
        const targetColor = region.owner === 'liberation' ? 0x6ce09e : 0xff6b5c;
        node.ring.setStrokeStyle(4, targetColor, 0.95).setFillStyle(targetColor, 0.18);
      } else if (isSelected) {
        node.ring.setStrokeStyle(3.5, 0xf5d27a, 0.95).setFillStyle(0xf5d27a, 0.14);
      } else {
        node.ring.setStrokeStyle(2, 0xe7c26d, 0).setFillStyle(0xe7c26d, 0);
      }
    }

    this.drawRoutes(st);
  }

  private drawRoutes(st: CampaignState): void {
    this.routeGraphics.clear();
    const drawn = new Set<string>();
    const marchSrc = st.marchSourceId ? st.regions[st.marchSourceId] : null;

    for (const region of Object.values(st.regions)) {
      const p1 = this.mapToWorld(region.nx, region.ny);
      for (const nId of region.neighbors) {
        const pairKey = [region.id, nId].sort().join('--');
        if (drawn.has(pairKey)) continue;
        drawn.add(pairKey);

        const other = st.regions[nId];
        if (!other) continue;
        const p2 = this.mapToWorld(other.nx, other.ny);

        const isActiveRoute =
          marchSrc &&
          ((marchSrc.id === region.id && marchSrc.neighbors.includes(nId)) ||
            (marchSrc.id === nId && marchSrc.neighbors.includes(region.id)));

        if (isActiveRoute) {
          const target = marchSrc.id === region.id ? other : region;
          const color = target.owner === 'liberation' ? 0x6ce09e : 0xff6b5c;
          this.routeGraphics.lineStyle(4, color, 0.9);
          this.routeGraphics.lineBetween(p1.x, p1.y, p2.x, p2.y);
        } else {
          // Hand-inked cartographic dotted/dashed trail
          this.routeGraphics.lineStyle(2.5, 0x2d1f12, 0.55);
          this.drawDashedLine(p1.x, p1.y, p2.x, p2.y, 8, 6);
        }
      }
    }
  }

  private drawDashedLine(x1: number, y1: number, x2: number, y2: number, dash: number, gap: number): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist <= 0) return;
    const step = dash + gap;
    const ux = dx / dist;
    const uy = dy / dist;
    for (let d = 0; d < dist; d += step) {
      const end = Math.min(d + dash, dist);
      this.routeGraphics.lineBetween(x1 + ux * d, y1 + uy * d, x1 + ux * end, y1 + uy * end);
    }
  }

  private playMarchAnimation(fromId: string, toId: string, faction: FactionId): void {
    const from = this.sim.state.regions[fromId];
    const to = this.sim.state.regions[toId];
    if (!from || !to) return;

    const p1 = this.mapToWorld(from.nx, from.ny);
    const p2 = this.mapToWorld(to.nx, to.ny);
    const token = this.add
      .image(p1.x, p1.y, FACTION_META[faction].textureKey)
      .setDisplaySize(32, 32)
      .setDepth(12);

    this.tweens.add({
      targets: token,
      x: p2.x,
      y: p2.y,
      duration: 420,
      ease: 'Cubic.easeInOut',
      onComplete: () => token.destroy(),
    });
  }

  private playBattleFeedback(res: BattleResult): void {
    const target = this.sim.state.regions[res.toId];
    if (!target) return;
    const pos = this.mapToWorld(target.nx, target.ny);

    const color = res.ambushTriggered ? 0x6ce09e : res.attacker === 'liberation' && res.attackerWon ? 0xf5d27a : 0xff6b5c;
    const wave = this.add.circle(pos.x, pos.y, 16, color, 0.35).setStrokeStyle(3, color, 1).setDepth(11);
    this.tweens.add({
      targets: wave,
      radius: 56,
      alpha: 0,
      duration: 520,
      ease: 'Quad.easeOut',
      onComplete: () => wave.destroy(),
    });

    const label = res.ambushTriggered
      ? 'MOUNTAIN AMBUSH!'
      : res.attacker === 'liberation' && res.attackerWon
        ? 'LIBERATED!'
        : res.attackerWon
          ? 'SEIZED!'
          : 'HELD!';
    this.spawnFloatingText(pos.x, pos.y - 26, label, res.ambushTriggered ? '#8ff5be' : '#ffe394');
  }

  private playSparkleBurst(regionId: string, color: number, text: string): void {
    const reg = this.sim.state.regions[regionId];
    if (!reg) return;
    const pos = this.mapToWorld(reg.nx, reg.ny);
    const ring = this.add.circle(pos.x, pos.y, 18, color, 0.2).setStrokeStyle(3, color, 0.95).setDepth(11);
    this.tweens.add({
      targets: ring,
      radius: 48,
      alpha: 0,
      duration: 460,
      ease: 'Quad.easeOut',
      onComplete: () => ring.destroy(),
    });
    this.spawnFloatingText(pos.x, pos.y - 26, text, '#a8f7c9');
  }

  private playVictoryCelebration(): void {
    for (const region of Object.values(this.sim.state.regions)) {
      if (region.owner === 'liberation') {
        const pos = this.mapToWorld(region.nx, region.ny);
        const burst = this.add.circle(pos.x, pos.y, 14, 0xf7d87c, 0.4).setDepth(12);
        this.tweens.add({
          targets: burst,
          radius: 72,
          alpha: 0,
          duration: 900,
          ease: 'Cubic.easeOut',
          onComplete: () => burst.destroy(),
        });
      }
    }
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string): void {
    const t = this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color,
        stroke: '#1c120a',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(15);

    this.tweens.add({
      targets: t,
      y: y - 34,
      alpha: 0,
      duration: 1100,
      ease: 'Quad.easeOut',
      onComplete: () => t.destroy(),
    });
  }

  public update(_time: number, delta: number): void {
    this.elapsed += delta * 0.001;

    // Gentle Caribbean sea shimmer
    for (const g of this.glints) {
      const a = 0.16 + 0.24 * (0.5 + 0.5 * Math.sin(this.elapsed * g.speed + g.phase));
      g.sprite.setAlpha(a);
    }

    // Pulse selected or march-target region ring subtly
    this.pulseGraphics.clear();
    const selId = this.sim?.state?.selectedRegionId;
    if (selId && this.sim.state.screen === 'playing') {
      const reg = this.sim.state.regions[selId];
      if (reg) {
        const p = this.mapToWorld(reg.nx, reg.ny);
        const r = 34 + Math.sin(this.elapsed * 4.5) * 4;
        this.pulseGraphics.lineStyle(2, 0xf5d27a, 0.55);
        this.pulseGraphics.strokeCircle(p.x, p.y, r);
      }
    }
  }
}
