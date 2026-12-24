import Phaser from 'phaser';
import { Simulation } from './simulation';
import { ClubId, DrawerTab, GameState } from './types';

interface HotspotBadge {
  container: Phaser.GameObjects.Container;
  bg: Phaser.GameObjects.Graphics;
  label: Phaser.GameObjects.Text;
  sub: Phaser.GameObjects.Text;
}

export class ChamberScene extends Phaser.Scene {
  private sim!: Simulation;
  private onOpenTab!: (tab: DrawerTab, focusClub?: ClubId) => void;
  private onReady?: () => void;

  private bg!: Phaser.GameObjects.Image;
  private deskSprite!: Phaser.GameObjects.Image;
  private lawmakerSprite!: Phaser.GameObjects.Image;
  private borderMapSprite!: Phaser.GameObjects.Image;
  private clubSprites!: Record<ClubId, Phaser.GameObjects.Image>;
  private highlightRings!: Record<string, Phaser.GameObjects.Graphics>;
  private badges!: Record<string, HotspotBadge>;
  private terrorVignette!: Phaser.GameObjects.Graphics;
  private meterGlow!: Phaser.GameObjects.Graphics;
  private sealSprite!: Phaser.GameObjects.Image;

  private worldW = 2048;
  private worldH = 1024;
  private elapsed = 0;

  private boundStateChange?: (state: GameState) => void;
  private boundDecreePassed?: () => void;
  private boundResize?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'ChamberScene' });
  }

  public configure(
    sim: Simulation,
    onOpenTab: (tab: DrawerTab, focusClub?: ClubId) => void,
    onReady?: () => void
  ): void {
    this.sim = sim;
    this.onOpenTab = onOpenTab;
    this.onReady = onReady;
  }

  public preload(): void {
    this.load.image('chamber_bg', 'assets/backgrounds/assembly_chamber.png');
    this.load.image('drafting_desk', 'assets/sprites/drafting_desk.png');
    this.load.image('lawmaker', 'assets/sprites/lawmaker.png');
    this.load.image('club_jacobin', 'assets/sprites/club_jacobin.png');
    this.load.image('club_moderate', 'assets/sprites/club_moderate.png');
    this.load.image('club_feuillant', 'assets/sprites/club_feuillant.png');
    this.load.image('border_map', 'assets/sprites/border_map.png');
    this.load.image('wax_seal', 'assets/sprites/wax_seal.png');
  }

  public create(): void {
    this.elapsed = 0;
    this.highlightRings = {};
    this.badges = {};

    // Chamber background anchored at world center (1024, 512)
    this.bg = this.add.image(this.worldW / 2, this.worldH / 2, 'chamber_bg').setDepth(0);

    // Subtle metric gold gleam beneath the drafting desk once Metric Reform is enacted
    this.meterGlow = this.add.graphics().setDepth(2).setAlpha(0);

    // Interactive central Drafting Desk + Lawmaker on the central marble medallion
    const deskX = 1024;
    const deskY = 472;
    this.deskSprite = this.add
      .image(deskX, deskY, 'drafting_desk')
      .setScale(0.72)
      .setDepth(5)
      .setInteractive({ useHandCursor: true });

    this.lawmakerSprite = this.add
      .image(deskX, deskY + 132, 'lawmaker')
      .setScale(0.76)
      .setDepth(6)
      .setInteractive({ useHandCursor: true });

    // War-council border map table on the upper-right marble floor
    const mapX = 1520;
    const mapY = 230;
    this.borderMapSprite = this.add
      .image(mapX, mapY, 'border_map')
      .setScale(0.64)
      .setDepth(5)
      .setInteractive({ useHandCursor: true });

    // Three Rival Political Club Benches placed harmoniously around the hemicycle
    const jacobinSprite = this.add
      .image(568, 558, 'club_jacobin')
      .setScale(0.84)
      .setDepth(5)
      .setInteractive({ useHandCursor: true });

    const moderateSprite = this.add
      .image(1024, 772, 'club_moderate')
      .setScale(0.82)
      .setDepth(5)
      .setInteractive({ useHandCursor: true });

    const feuillantSprite = this.add
      .image(1480, 558, 'club_feuillant')
      .setScale(0.84)
      .setDepth(5)
      .setInteractive({ useHandCursor: true });

    this.clubSprites = {
      jacobin: jacobinSprite,
      moderate: moderateSprite,
      feuillant: feuillantSprite,
    };

    // Highlight rings (depth 4)
    this.createRing('desk', deskX, deskY + 25, 195, 145, 0xd9a756);
    this.createRing('borders', mapX, mapY, 148, 106, 0xc77d1a);
    this.createRing('jacobin', 568, 558, 118, 190, 0xc92a3e);
    this.createRing('moderate', 1024, 772, 192, 98, 0x2b6cb0);
    this.createRing('feuillant', 1480, 558, 118, 190, 0xd9a756);

    // Diegetic parchment labels in world space
    this.badges['desk'] = this.createBadge(deskX, deskY - 122, 'DRAFTING DESK', 'Decrees & Metric Bar');
    this.badges['borders'] = this.createBadge(mapX, mapY - 92, 'FRONTIER MAP', 'Borders: 74');
    this.badges['jacobin'] = this.createBadge(568, 378, 'RADICAL JACOBINS', 'Alignment 54%');
    this.badges['moderate'] = this.createBadge(1024, 874, 'MODERATES', 'Alignment 66%');
    this.badges['feuillant'] = this.createBadge(1480, 378, 'FEUILLANTS', 'Alignment 52%');

    // Bind pointer interactions
    const bindClickable = (
      obj: Phaser.GameObjects.Image,
      ringKey: string,
      tab: DrawerTab,
      clubId?: ClubId
    ) => {
      obj.on('pointerover', () => {
        this.highlightRings[ringKey]?.setAlpha(0.95);
        this.tweens.add({ targets: obj, scale: obj.scale * 1.04, duration: 110, ease: 'Sine.easeOut' });
      });
      obj.on('pointerout', () => {
        this.updateVisualState(this.sim.state);
        const baseScale = this.getBaseScale(ringKey);
        this.tweens.add({ targets: obj, scale: baseScale, duration: 110, ease: 'Sine.easeOut' });
      });
      obj.on('pointerdown', () => {
        if (this.sim.state.screen !== 'playing') return;
        this.onOpenTab(tab, clubId);
      });
    };

    bindClickable(this.deskSprite, 'desk', 'decrees');
    bindClickable(this.lawmakerSprite, 'desk', 'decrees');
    bindClickable(this.borderMapSprite, 'borders', 'borders');
    bindClickable(jacobinSprite, 'jacobin', 'clubs', 'jacobin');
    bindClickable(moderateSprite, 'moderate', 'clubs', 'moderate');
    bindClickable(feuillantSprite, 'feuillant', 'clubs', 'feuillant');

    // Wax seal stamp sprite (hidden until a decree passes)
    this.sealSprite = this.add
      .image(deskX, deskY - 12, 'wax_seal')
      .setDepth(30)
      .setAlpha(0)
      .setScale(1.8);

    // Reign of Terror crimson atmospheric vignette (camera-space)
    this.terrorVignette = this.add.graphics().setScrollFactor(0).setDepth(25).setAlpha(0);

    // Responsive camera framing
    this.updateCameraLayout(this.scale.width, this.scale.height);
    this.boundResize = (size: Phaser.Structs.Size) => {
      this.updateCameraLayout(size.width, size.height);
    };
    this.scale.on('resize', this.boundResize);

    // Subscribe to simulation events
    this.boundStateChange = (state: GameState) => this.updateVisualState(state);
    this.boundDecreePassed = () => this.playWaxSealStamp();
    this.sim.on('state:changed', this.boundStateChange);
    this.sim.on('decree:passed', this.boundDecreePassed);

    this.events.once('shutdown', () => {
      if (this.boundResize) this.scale.off('resize', this.boundResize);
      if (this.boundStateChange) this.sim.off('state:changed', this.boundStateChange);
      if (this.boundDecreePassed) this.sim.off('decree:passed', this.boundDecreePassed);
    });

    this.updateVisualState(this.sim.state);
    this.onReady?.();
  }

  private getBaseScale(key: string): number {
    switch (key) {
      case 'desk':
        return 0.72;
      case 'borders':
        return 0.68;
      case 'moderate':
        return 0.84;
      default:
        return 0.86;
    }
  }

  private createRing(
    key: string,
    x: number,
    y: number,
    rx: number,
    ry: number,
    color: number
  ): void {
    const g = this.add.graphics().setDepth(4);
    g.lineStyle(5, color, 0.95);
    g.strokeEllipse(x, y, rx * 2, ry * 2);
    g.fillStyle(color, 0.12);
    g.fillEllipse(x, y, rx * 2, ry * 2);
    g.setAlpha(0.28);
    this.highlightRings[key] = g;
  }

  private createBadge(x: number, y: number, title: string, subtitle: string): HotspotBadge {
    const container = this.add.container(x, y).setDepth(14);
    const bg = this.add.graphics();
    const label = this.add
      .text(0, -10, title, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#f4ebd8',
        align: 'center',
      })
      .setOrigin(0.5);

    const sub = this.add
      .text(0, 12, subtitle, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#e5b96b',
        align: 'center',
      })
      .setOrigin(0.5);

    const w = Math.max(label.width, sub.width) + 28;
    const h = 54;
    bg.fillStyle(0x14213d, 0.92);
    bg.fillRoundedRect(-w / 2, -h / 2, w, h, 8);
    bg.lineStyle(2.5, 0xb8863b, 1);
    bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 8);

    container.add([bg, label, sub]);
    return { container, bg, label, sub };
  }

  private redrawBadge(badge: HotspotBadge, subText: string, alertColor?: number): void {
    badge.sub.setText(subText);
    const w = Math.max(badge.label.width, badge.sub.width) + 28;
    const h = 54;
    badge.bg.clear();
    badge.bg.fillStyle(alertColor ?? 0x14213d, 0.94);
    badge.bg.fillRoundedRect(-w / 2, -h / 2, w, h, 8);
    badge.bg.lineStyle(2.5, alertColor ? 0xffd080 : 0xb8863b, 1);
    badge.bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 8);
    badge.sub.setColor(alertColor ? '#fff5dc' : '#e5b96b');
  }

  private updateCameraLayout(viewW: number, viewH: number): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const coverZoom = Math.max(viewW / this.worldW, viewH / this.worldH);
    const fitInteractiveZoom = Math.min(Math.max(320, viewW) / 1620, Math.max(240, viewH - 96) / 920);
    const zoom = Math.max(coverZoom, Math.min(1.15, fitInteractiveZoom));
    cam.setZoom(zoom);
    cam.centerOn(1024, 512);

    // Redraw camera-space Terror vignette
    this.terrorVignette.clear();
    const border = Math.min(viewW, viewH) * 0.08;
    this.terrorVignette.lineStyle(border, 0x9b1b30, 0.65);
    this.terrorVignette.strokeRect(0, 0, viewW, viewH);
  }

  private updateVisualState(state: GameState): void {
    if (!this.badges || !this.highlightRings) return;

    // Desk badge
    const deskSub = state.activeDebate
      ? 'BILL STALLED!'
      : state.metricLevel > 0
      ? `Bronze Meter Mk.${state.metricLevel}`
      : `Reforms ${state.player.enactedReforms}/${state.player.totalReforms}`;
    this.redrawBadge(this.badges['desk'], deskSub, state.activeDebate ? 0x9b4d12 : undefined);
    this.highlightRings['desk'].setAlpha(state.activeDebate ? 0.92 : 0.35);

    // Borders badge
    const maxThreat = Math.max(...state.frontiers.map((f) => f.threat));
    this.redrawBadge(
      this.badges['borders'],
      `Security ${state.borders} • Max Threat ${maxThreat}%`,
      state.borders <= 35 || maxThreat >= 60 ? 0x9b1b30 : undefined
    );
    this.highlightRings['borders'].setAlpha(state.borders <= 35 ? 0.9 : 0.3);

    // Political clubs badges & agitation rings
    for (const id of ['jacobin', 'moderate', 'feuillant'] as ClubId[]) {
      const club = state.clubs[id];
      const debating = state.activeDebate?.clubId === id;
      this.redrawBadge(
        this.badges[id],
        debating ? 'STALLING BILL!' : `Alignment ${club.alignment}%`,
        debating ? 0xa61c2e : undefined
      );
      this.highlightRings[id].setAlpha(debating ? 0.95 : 0.25);
    }

    // Gleaming bronze meter aura on the desk when Metric Reform enacted
    this.meterGlow.clear();
    if (state.metricLevel > 0) {
      this.meterGlow.fillStyle(0xe5b96b, 0.22);
      this.meterGlow.fillEllipse(1024, 472, 390, 240);
      this.meterGlow.setAlpha(0.75);
    } else {
      this.meterGlow.setAlpha(0);
    }

    // Terror vignette intensity
    if (state.terrorSpiral) {
      this.terrorVignette.setAlpha(0.75);
    } else if (state.liberties < 42) {
      this.terrorVignette.setAlpha(0.32);
    } else {
      this.terrorVignette.setAlpha(0);
    }
  }

  private playWaxSealStamp(): void {
    this.tweens.killTweensOf(this.sealSprite);
    this.sealSprite.setPosition(1024, 456).setAlpha(1).setScale(2.3).setAngle(-12);

    this.tweens.add({
      targets: this.sealSprite,
      scale: 0.78,
      angle: 0,
      duration: 210,
      ease: 'Cubic.easeIn',
      onComplete: () => {
        this.cameras.main.shake(220, 0.008);
        this.spawnSealParticles(1024, 456);
        this.tweens.add({
          targets: this.sealSprite,
          scale: 0.86,
          duration: 140,
          yoyo: true,
          ease: 'Back.easeOut',
          onComplete: () => {
            this.tweens.add({
              targets: this.sealSprite,
              alpha: 0,
              delay: 950,
              duration: 450,
            });
          },
        });
      },
    });
  }

  private spawnSealParticles(x: number, y: number): void {
    const colors = [0xb32034, 0xd9a756, 0xf4ebd8];
    for (let i = 0; i < 18; i++) {
      const ang = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.25;
      const dist = 60 + Math.random() * 90;
      const dot = this.add
        .circle(x, y, 4 + Math.random() * 4, colors[i % colors.length], 0.95)
        .setDepth(29);
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(ang) * dist,
        y: y + Math.sin(ang) * dist,
        alpha: 0,
        scale: 0.2,
        duration: 520 + Math.random() * 240,
        ease: 'Cubic.easeOut',
        onComplete: () => dot.destroy(),
      });
    }
  }

  public update(_time: number, delta: number): void {
    this.elapsed += delta * 0.001;
    // Gentle living assembly motion (lawmaker drafting & debating club agitation)
    if (this.lawmakerSprite) {
      this.lawmakerSprite.setAngle(Math.sin(this.elapsed * 2.2) * 1.4);
    }
    const activeDebate = this.sim?.state.activeDebate;
    if (activeDebate && this.clubSprites?.[activeDebate.clubId]) {
      const sp = this.clubSprites[activeDebate.clubId];
      sp.setAngle(Math.sin(this.elapsed * 9.5) * 2.2);
      const ring = this.highlightRings[activeDebate.clubId];
      if (ring) ring.setAlpha(0.55 + Math.abs(Math.sin(this.elapsed * 5.2)) * 0.45);
    } else if (this.clubSprites) {
      for (const id of ['jacobin', 'moderate', 'feuillant'] as ClubId[]) {
        this.clubSprites[id].setAngle(0);
      }
    }
    if (this.sim?.state.metricLevel && this.meterGlow) {
      this.meterGlow.setAlpha(0.45 + Math.sin(this.elapsed * 2.6) * 0.25);
    }
  }
}
