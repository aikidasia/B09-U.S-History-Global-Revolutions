import Phaser from 'phaser';
import { bus } from '../events';
import { getPlaqueCondition } from '../sim/simulation';
import type { CountyId, CountyState, FloatingFeedback, GameSnapshot } from '../types';

const MAP_W = 2048;
const MAP_H = 1024;

interface CountyNodeVisual {
  id: CountyId;
  x: number;
  y: number;
  container: Phaser.GameObjects.Container;
  selectRing: Phaser.GameObjects.Graphics;
  alertRing: Phaser.GameObjects.Graphics;
  schoolSprite: Phaser.GameObjects.Image;
  courtSprite: Phaser.GameObjects.Image;
  farmSprite: Phaser.GameObjects.Image;
  plaqueSprite: Phaser.GameObjects.Sprite;
  plaqueNumeral: Phaser.GameObjects.Text;
  nameplateBg: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  statText: Phaser.GameObjects.Text;
  alertBadge: Phaser.GameObjects.Container;
  alertBadgeText: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private mapImage!: Phaser.GameObjects.Image;
  private countyNodes = new Map<CountyId, CountyNodeVisual>();
  private officerSprite!: Phaser.GameObjects.Image;
  private officerShadow!: Phaser.GameObjects.Ellipse;
  private officerTarget = new Phaser.Math.Vector2(358, 236);
  private officerWalking = false;
  private walkBobPhase = 0;
  private latestSnapshot: GameSnapshot | null = null;
  private onCountyClicked: ((id: CountyId) => void) | null = null;
  private getInitialSnapshot: (() => GameSnapshot) | null = null;
  private dustTimer = 0;
  private ambientTime = 0;

  private boundOnResize?: (gameSize: Phaser.Structs.Size) => void;
  private boundOnState?: (snapshot: GameSnapshot) => void;
  private boundOnFeedback?: (fb: FloatingFeedback) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public configure(
    getSnapshot: () => GameSnapshot,
    onSelect: (id: CountyId) => void
  ): void {
    this.getInitialSnapshot = getSnapshot;
    this.onCountyClicked = onSelect;
  }

  public preload(): void {
    this.load.image('county_map', 'assets/backgrounds/county_map.png');
    this.load.image('schoolhouse', 'assets/sprites/schoolhouse.png');
    this.load.image('courthouse', 'assets/sprites/courthouse.png');
    this.load.image('farmstead', 'assets/sprites/farmstead.png');
    this.load.image('officer', 'assets/sprites/officer.png');
    this.load.spritesheet('plaque_states', 'assets/sprites/plaque_states_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
  }

  public create(): void {
    this.countyNodes.clear();
    this.officerWalking = false;
    this.walkBobPhase = 0;
    this.dustTimer = 0;
    this.ambientTime = 0;
    this.cameras.main.setBackgroundColor('#d8c39e');

    this.mapImage = this.add.image(MAP_W / 2, MAP_H / 2, 'county_map').setDepth(0);

    // Build county visual clusters
    const snapshot = this.getInitialSnapshot ? this.getInitialSnapshot() : null;
    if (snapshot) {
      this.latestSnapshot = snapshot;
      for (const county of snapshot.counties) {
        this.createCountyNode(county);
      }
    }

    // Officer shadow & sprite
    const startCounty = snapshot?.counties.find((c) => c.id === snapshot.selectedCountyId) ?? snapshot?.counties[0];
    const startX = startCounty ? startCounty.mapX * MAP_W : MAP_W * 0.18;
    const startY = startCounty ? startCounty.mapY * MAP_H + 55 : MAP_H * 0.28;
    this.officerTarget.set(startX, startY);

    this.officerShadow = this.add.ellipse(startX, startY + 6, 46, 18, 0x2b1d12, 0.35).setDepth(35);
    this.officerSprite = this.add
      .image(startX, startY, 'officer')
      .setOrigin(0.5, 0.92)
      .setScale(0.46)
      .setDepth(36);

    // Apply initial state
    if (snapshot) {
      this.syncSnapshot(snapshot);
    }

    // Subscribe to events
    this.boundOnState = (snap: GameSnapshot) => {
      this.syncSnapshot(snap);
    };
    this.boundOnFeedback = (fb: FloatingFeedback) => {
      this.spawnFloatingFeedback(fb);
    };
    bus.on('state:changed', this.boundOnState);
    bus.on('feedback:spawn', this.boundOnFeedback);

    // Responsive camera layout
    this.boundOnResize = () => {
      this.updateCameraLayout();
    };
    this.scale.on('resize', this.boundOnResize);
    this.updateCameraLayout();

    // Clean up on shutdown
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this.boundOnResize) this.scale.off('resize', this.boundOnResize);
      if (this.boundOnState) bus.off('state:changed', this.boundOnState);
      if (this.boundOnFeedback) bus.off('feedback:spawn', this.boundOnFeedback);
    });
  }

  private createCountyNode(county: CountyState): void {
    const x = county.mapX * MAP_W;
    const y = county.mapY * MAP_H;
    const container = this.add.container(x, y).setDepth(10);

    // Selection highlight ring
    const selectRing = this.add.graphics();
    selectRing.lineStyle(5, 0xd4a438, 0.95);
    selectRing.fillStyle(0xf8e6b8, 0.18);
    selectRing.fillEllipse(0, 12, 310, 195);
    selectRing.strokeEllipse(0, 12, 310, 195);
    selectRing.setVisible(false);

    // Alert pulsing ring for Black Codes or Panic
    const alertRing = this.add.graphics();
    alertRing.lineStyle(5, 0xb83227, 0.9);
    alertRing.fillStyle(0xb83227, 0.14);
    alertRing.fillEllipse(0, 12, 336, 214);
    alertRing.strokeEllipse(0, 12, 336, 214);
    alertRing.setVisible(false);

    // Buildings in the clearing (three-quarter diorama arrangement)
    const schoolSprite = this.add.image(-74, -22, 'schoolhouse').setScale(0.46).setOrigin(0.5, 0.72);
    const courtSprite = this.add.image(66, -28, 'courthouse').setScale(0.49).setOrigin(0.5, 0.72);
    const farmSprite = this.add.image(4, 34, 'farmstead').setScale(0.44).setOrigin(0.5, 0.7);

    // Mounted Constitutional Amendment Plaque near the courthouse
    const plaqueSprite = this.add.sprite(122, -62, 'plaque_states', 0).setScale(0.28).setOrigin(0.5, 0.5);
    const plaqueNumeral = this.add
      .text(122, -62, '13th', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#2b1b0e',
        stroke: '#f5e1a4',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);

    // County Nameplate & compact stat strip
    const nameplateBg = this.add.graphics();
    nameplateBg.fillStyle(0x2d1f14, 0.88);
    nameplateBg.lineStyle(2, 0xc99c4a, 0.95);
    nameplateBg.fillRoundedRect(-126, 84, 252, 58, 8);
    nameplateBg.strokeRoundedRect(-126, 84, 252, 58, 8);

    const nameText = this.add
      .text(0, 99, county.name, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '21px',
        fontStyle: 'bold',
        color: '#f8ecd4',
      })
      .setOrigin(0.5, 0.5);

    const statText = this.add
      .text(0, 125, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        color: '#e5d1a8',
      })
      .setOrigin(0.5, 0.5);

    // Alert pill above clearing when Black Code or Panic hits
    const alertBadgeBg = this.add.graphics();
    alertBadgeBg.fillStyle(0x8e241c, 0.95);
    alertBadgeBg.lineStyle(2, 0xf5d6a7, 0.9);
    alertBadgeBg.fillRoundedRect(-96, -18, 192, 34, 17);
    alertBadgeBg.strokeRoundedRect(-96, -18, 192, 34, 17);

    const alertBadgeText = this.add
      .text(0, -1, 'BLACK CODE ACTIVE', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#fff6e5',
      })
      .setOrigin(0.5, 0.5);

    const alertBadge = this.add.container(0, -108, [alertBadgeBg, alertBadgeText]).setVisible(false);

    container.add([
      alertRing,
      selectRing,
      schoolSprite,
      courtSprite,
      farmSprite,
      plaqueSprite,
      plaqueNumeral,
      nameplateBg,
      nameText,
      statText,
      alertBadge,
    ]);

    // Forgiving interactive hit area over the entire county clearing
    const hitZone = this.add
      .zone(0, 10, 320, 250)
      .setInteractive({ useHandCursor: true });
    container.add(hitZone);

    hitZone.on('pointerdown', () => {
      bus.emit('audio:unlock');
      if (this.latestSnapshot?.screen === 'playing' && this.onCountyClicked) {
        this.onCountyClicked(county.id);
      }
    });

    hitZone.on('pointerover', () => {
      if (this.latestSnapshot?.screen === 'playing') {
        container.setScale(1.03);
      }
    });

    hitZone.on('pointerout', () => {
      container.setScale(1.0);
    });

    this.countyNodes.set(county.id, {
      id: county.id,
      x,
      y,
      container,
      selectRing,
      alertRing,
      schoolSprite,
      courtSprite,
      farmSprite,
      plaqueSprite,
      plaqueNumeral,
      nameplateBg,
      nameText,
      statText,
      alertBadge,
      alertBadgeText,
    });
  }

  private syncSnapshot(snapshot: GameSnapshot): void {
    this.latestSnapshot = snapshot;

    for (const county of snapshot.counties) {
      const node = this.countyNodes.get(county.id);
      if (!node) continue;

      const isSelected = snapshot.screen === 'playing' && snapshot.selectedCountyId === county.id;
      node.selectRing.setVisible(isSelected);

      const hasAlert = county.activeOrdinance !== null || county.panicAffected;
      node.alertRing.setVisible(hasAlert && snapshot.screen === 'playing');
      node.alertBadge.setVisible(hasAlert && snapshot.screen === 'playing');
      if (county.activeOrdinance) {
        node.alertBadgeText.setText('BLACK CODE · FILE INJUNCTION');
      } else if (county.panicAffected) {
        node.alertBadgeText.setText('BANK PANIC · DEBT SPIKE');
      }

      // Scale buildings subtly with investment tier
      node.schoolSprite.setScale(0.44 + (county.schoolLevel - 1) * 0.03);
      node.courtSprite.setScale(0.47 + (county.courtLevel - 1) * 0.03);
      node.farmSprite.setScale(0.42 + (county.creditLevel - 1) * 0.03);

      // Constitutional Amendment Plaque state (0 = gleaming, 1 = tarnished, 2 = cracked)
      const plaqueFrame = getPlaqueCondition(county.enforcement);
      node.plaqueSprite.setFrame(plaqueFrame);
      node.plaqueNumeral.setText(snapshot.amendmentLabel);
      node.plaqueNumeral.setColor(plaqueFrame === 0 ? '#2b1b0e' : plaqueFrame === 1 ? '#e2d7be' : '#d2b8a3');
      node.plaqueNumeral.setStroke(plaqueFrame === 0 ? '#f5e1a4' : '#241911', 3);

      // Compact readable stat line
      const volTag = county.volunteers > 0 ? ` · Vol ${county.volunteers}` : '';
      node.statText.setText(`Lit ${county.literacy}% · Vote ${county.voterTurnout}% · Debt ${county.debt}%${volTag}`);
    }

    // Move Bureau Officer toward selected county
    const targetCounty = snapshot.counties.find((c) => c.id === snapshot.selectedCountyId);
    if (targetCounty) {
      const tx = targetCounty.mapX * MAP_W - 18;
      const ty = targetCounty.mapY * MAP_H + 58;
      if (Phaser.Math.Distance.Between(this.officerTarget.x, this.officerTarget.y, tx, ty) > 6) {
        this.officerTarget.set(tx, ty);
        this.officerWalking = true;
      }
    }

    this.updateCameraLayout();
  }

  private spawnFloatingFeedback(fb: FloatingFeedback): void {
    const node = this.countyNodes.get(fb.countyId);
    if (!node) return;

    const palette: Record<FloatingFeedback['tone'], { bg: string; fg: string }> = {
      positive: { bg: '#264d2c', fg: '#f6f1dc' },
      legal: { bg: '#1f3a5c', fg: '#f6ebd0' },
      volunteer: { bg: '#6e4718', fg: '#fff4d6' },
      negative: { bg: '#8a231c', fg: '#ffece6' },
    };

    const colors = palette[fb.tone];
    const label = this.add
      .text(node.x, node.y - 78, fb.text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '22px',
        fontStyle: 'bold',
        color: colors.fg,
        backgroundColor: colors.bg,
        padding: { x: 12, y: 6 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(60);

    this.tweens.add({
      targets: label,
      y: node.y - 148,
      alpha: 0,
      duration: 1650,
      ease: 'Cubic.easeOut',
      onComplete: () => label.destroy(),
    });
  }

  private updateCameraLayout(): void {
    const cam = this.cameras?.main;
    if (!cam) return;

    const vw = this.scale.width;
    const vh = this.scale.height;
    const isPlaying = this.latestSnapshot?.screen === 'playing';

    // Reserve space for top HUD bar and right County Ledger drawer during gameplay
    const topHudPx = isPlaying ? (vh < 480 ? 52 : 70) : 0;
    const rightDrawerPx = isPlaying ? (vw >= 960 ? 320 : vw >= 720 ? 270 : 0) : 0;

    const availW = Math.max(320, vw - rightDrawerPx);
    const availH = Math.max(240, vh - topHudPx);

    // Fit entire 2048x1024 map inside available region with slight breathing room
    const zoomX = availW / MAP_W;
    const zoomY = availH / MAP_H;
    const zoom = isPlaying ? Math.min(zoomX, zoomY) * 0.99 : Math.max(zoomX, zoomY);

    cam.setZoom(zoom);

    // Shift camera center so the map centers cleanly in the unobstructed playfield
    const offsetXWorld = (rightDrawerPx / 2) / zoom;
    const offsetYWorld = (-topHudPx / 2) / zoom;

    cam.centerOn(MAP_W / 2 + offsetXWorld, MAP_H / 2 + offsetYWorld);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    this.ambientTime += dt;

    // Gentle pulse on alert rings
    const pulseAlpha = 0.55 + Math.sin(this.ambientTime * 4.2) * 0.35;
    for (const node of this.countyNodes.values()) {
      if (node.alertRing.visible) {
        node.alertRing.setAlpha(pulseAlpha);
      }
    }

    // Move officer smoothly between counties
    if (this.officerSprite && this.officerShadow) {
      const dx = this.officerTarget.x - this.officerSprite.x;
      const dy = this.officerTarget.y - this.officerSprite.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 4) {
        this.officerWalking = true;
        const speed = 560;
        const step = Math.min(dist, speed * dt);
        const nx = this.officerSprite.x + (dx / dist) * step;
        const ny = this.officerSprite.y + (dy / dist) * step;

        this.walkBobPhase += dt * 15;
        const bob = Math.abs(Math.sin(this.walkBobPhase)) * 8;

        this.officerSprite.setFlipX(dx < -2);
        this.officerSprite.setPosition(nx, ny - bob);
        this.officerShadow.setPosition(nx, ny + 6);

        // Soft road dust motes while traveling
        this.dustTimer += dt;
        if (this.dustTimer >= 0.09) {
          this.dustTimer = 0;
          const mote = this.add.circle(nx, ny + 4, 5, 0xe8d7b4, 0.6).setDepth(34);
          this.tweens.add({
            targets: mote,
            y: ny - 10,
            alpha: 0,
            scale: 1.8,
            duration: 420,
            onComplete: () => mote.destroy(),
          });
        }
      } else {
        this.officerWalking = false;
        const idleBob = Math.sin(this.ambientTime * 2.4) * 2;
        this.officerSprite.setPosition(this.officerTarget.x, this.officerTarget.y + idleBob);
        this.officerShadow.setPosition(this.officerTarget.x, this.officerTarget.y + 6);
      }
    }
  }
}
