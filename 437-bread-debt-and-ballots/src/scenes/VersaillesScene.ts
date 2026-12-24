import Phaser from 'phaser';
import type { EstatesSimulation } from '../sim/simulation';
import type { EstateId, GameSnapshot } from '../types';

interface EstateVisual {
  id: EstateId;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  halo: Phaser.GameObjects.Ellipse;
  plateBg: Phaser.GameObjects.Rectangle;
  plateBorder: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  subText: Phaser.GameObjects.Text;
  baseX: number;
  baseY: number;
}

export class VersaillesScene extends Phaser.Scene {
  private sim!: EstatesSimulation;
  private hallBg!: Phaser.GameObjects.Image;
  private worldContainer!: Phaser.GameObjects.Container;
  private estateVisuals: Partial<Record<EstateId, EstateVisual>> = {};
  private crownZone!: Phaser.GameObjects.Container;
  private crownHalo!: Phaser.GameObjects.Ellipse;
  private crownLabel!: Phaser.GameObjects.Text;
  private communeContainer!: Phaser.GameObjects.Container;
  private communeLabel!: Phaser.GameObjects.Text;
  private dustMotes: { obj: Phaser.GameObjects.Arc; speed: number; phase: number; baseX: number }[] = [];
  private unrestOverlay!: Phaser.GameObjects.Rectangle;
  private animTime = 0;

  private onStateChangedBound!: (snap: GameSnapshot) => void;
  private onTruceEnvoyBound!: (snap: GameSnapshot) => void;
  private onVoteResolvedBound!: (payload: {
    proposalId: string;
    tally: { passed: boolean };
    snapshot: GameSnapshot;
  }) => void;
  private onResizeBound!: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'VersaillesScene' });
  }

  public init(data: { sim: EstatesSimulation }): void {
    this.sim = data.sim;
    this.estateVisuals = {};
    this.dustMotes = [];
    this.animTime = 0;
  }

  public preload(): void {
    if (!this.textures.exists('versailles_hall')) {
      this.load.image('versailles_hall', 'assets/backgrounds/versailles_hall.png');
    }
    if (!this.textures.exists('estate_clergy')) {
      this.load.image('estate_clergy', 'assets/sprites/estate_clergy.png');
    }
    if (!this.textures.exists('estate_nobility')) {
      this.load.image('estate_nobility', 'assets/sprites/estate_nobility.png');
    }
    if (!this.textures.exists('estate_commons')) {
      this.load.image('estate_commons', 'assets/sprites/estate_commons.png');
    }
    if (!this.textures.exists('envoy_delegate')) {
      this.load.image('envoy_delegate', 'assets/sprites/envoy_delegate.png');
    }
    if (!this.textures.exists('wax_seal')) {
      this.load.image('wax_seal', 'assets/sprites/wax_seal.png');
    }
    if (!this.textures.exists('cockade_emblem')) {
      this.load.image('cockade_emblem', 'assets/sprites/cockade_emblem.png');
    }
  }

  public create(): void {
    // World container designed around the 2048x1024 Versailles engraving coordinate space
    this.worldContainer = this.add.container(0, 0);

    this.hallBg = this.add.image(0, 0, 'versailles_hall').setOrigin(0.5, 0.5);
    this.worldContainer.add(this.hallBg);

    // Subtle crimson tension wash that intensifies when Paris unrest climbs
    this.unrestOverlay = this.add
      .rectangle(0, 0, 2048, 1024, 0x7c1d1d, 0)
      .setOrigin(0.5, 0.5);
    this.worldContainer.add(this.unrestOverlay);

    // Interactive Royal Dais marker at top center (matches the throne canopy in versailles_hall.png)
    this.crownZone = this.add.container(0, -190);
    this.crownHalo = this.add.ellipse(0, 15, 290, 120, 0xd4a84f, 0.22);
    this.crownHalo.setStrokeStyle(3, 0xb8862d, 0.75);
    const crownPlate = this.add.rectangle(0, 96, 260, 44, 0xf6eedc, 0.92);
    crownPlate.setStrokeStyle(2, 0x4b3621, 0.9);
    this.crownLabel = this.add
      .text(0, 96, 'ROYAL DAIS · THE CROWN', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#3a2414',
      })
      .setOrigin(0.5, 0.5);
    this.crownZone.add([this.crownHalo, crownPlate, this.crownLabel]);
    this.crownZone.setSize(280, 210);
    this.crownZone.setInteractive({ useHandCursor: true });
    this.crownZone.on('pointerdown', () => {
      this.sim.selectEstate('crown');
    });
    this.worldContainer.add(this.crownZone);

    // Create the Three Estates delegations positioned cleanly in the hall's wings & nave
    this.createEstateVisual('clergy', 'estate_clergy', -580, 145, 0.72, 0x8e2424);
    this.createEstateVisual('nobility', 'estate_nobility', 580, 145, 0.72, 0x1e3a5f);
    this.createEstateVisual('commons', 'estate_commons', 0, 225, 0.78, 0x2c2520);

    // Revolutionary Commune / Tennis Court breakaway corner (lower-left alcove)
    this.communeContainer = this.add.container(-710, 365);
    const communeBg = this.add.rectangle(0, 0, 320, 92, 0x3b1515, 0.92);
    communeBg.setStrokeStyle(3, 0xd4a84f, 0.95);
    const communeCockade = this.add.image(-122, 0, 'cockade_emblem').setScale(0.24);
    this.communeLabel = this.add
      .text(18, 0, 'REVOLUTIONARY COMMUNE\n0 Breakaway Deputies', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '17px',
        fontStyle: 'bold',
        color: '#f8ebd2',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);
    this.communeContainer.add([communeBg, communeCockade, this.communeLabel]);
    this.communeContainer.setVisible(false);
    this.worldContainer.add(this.communeContainer);

    // Warm gilded chandelier dust motes drifting softly in the hall
    for (let i = 0; i < 24; i++) {
      const bx = Phaser.Math.Between(-860, 860);
      const by = Phaser.Math.Between(-380, 380);
      const radius = Phaser.Math.FloatBetween(2.2, 4.8);
      const mote = this.add.circle(bx, by, radius, 0xf2d184, Phaser.Math.FloatBetween(0.18, 0.48));
      this.worldContainer.add(mote);
      this.dustMotes.push({
        obj: mote,
        speed: Phaser.Math.FloatBetween(8, 18),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
        baseX: bx,
      });
    }

    // Bind simulation events
    this.onStateChangedBound = (snap) => this.syncFromSnapshot(snap);
    this.onTruceEnvoyBound = () => this.playTruceEnvoyAnimation();
    this.onVoteResolvedBound = ({ tally }) => this.playVoteSealBurst(tally.passed);

    this.sim.on('stateChanged', this.onStateChangedBound);
    this.sim.on('truceEnvoyDispatched', this.onTruceEnvoyBound);
    this.sim.on('voteResolved', this.onVoteResolvedBound);

    // Responsive layout
    this.onResizeBound = () => this.layoutWorld();
    this.scale.on('resize', this.onResizeBound);
    this.layoutWorld();
    this.syncFromSnapshot(this.sim.getSnapshot());

    this.events.once('shutdown', () => {
      this.scale.off('resize', this.onResizeBound);
      this.sim.off('stateChanged', this.onStateChangedBound);
      this.sim.off('truceEnvoyDispatched', this.onTruceEnvoyBound);
      this.sim.off('voteResolved', this.onVoteResolvedBound);
    });
  }

  private createEstateVisual(
    id: EstateId,
    textureKey: string,
    x: number,
    y: number,
    scale: number,
    accentColor: number
  ): void {
    const container = this.add.container(x, y);

    const halo = this.add.ellipse(0, 128, 300, 82, accentColor, 0.24);
    halo.setStrokeStyle(3, accentColor, 0.8);

    const sprite = this.add.image(0, 0, textureKey).setScale(scale).setOrigin(0.5, 0.55);

    const plateBg = this.add.rectangle(0, 162, 310, 62, 0xf6eedc, 0.94);
    const plateBorder = this.add.rectangle(0, 162, 310, 62);
    plateBorder.setStrokeStyle(2.5, accentColor, 0.95);

    const labelText = this.add
      .text(0, 148, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#2b1c10',
      })
      .setOrigin(0.5, 0.5);

    const subText = this.add
      .text(0, 174, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '16px',
        color: '#4e3a28',
      })
      .setOrigin(0.5, 0.5);

    container.add([halo, sprite, plateBg, plateBorder, labelText, subText]);
    container.setSize(320, 360);
    container.setInteractive({ useHandCursor: true });
    container.on('pointerdown', () => {
      this.sim.selectEstate(id);
    });

    this.worldContainer.add(container);
    this.estateVisuals[id] = {
      id,
      container,
      sprite,
      halo,
      plateBg,
      plateBorder,
      labelText,
      subText,
      baseX: x,
      baseY: y,
    };
  }

  private layoutWorld(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    if (w <= 0 || h <= 0) return;

    const snap = this.sim.getSnapshot();
    const isPlaying = snap.screen === 'playing';

    // When playing, reserve the right-side council dock width so the hall centers cleanly in the left viewport
    const dockWidth = isPlaying ? Math.min(390, Math.max(290, w * 0.34)) : 0;
    const topBarHeight = isPlaying ? (h < 460 ? 54 : 68) : 0;

    const availW = Math.max(320, w - dockWidth);
    const availH = Math.max(240, h - topBarHeight);

    const coverScale = Math.max(availW / 2048, availH / 1024);
    const fitScale = Math.min(availW / 1680, availH / 940);

    // Fill the viewport edge-to-edge with the hall background, keeping delegations comfortably inside
    this.worldContainer.setScale(coverScale);
    this.worldContainer.setPosition(availW * 0.5, topBarHeight + availH * 0.5);

    const spreadRatio = isPlaying ? Math.min(1, fitScale / coverScale) : 1;
    const wingX = 560 * spreadRatio;
    if (this.estateVisuals.clergy) {
      this.estateVisuals.clergy.baseX = -wingX;
      this.estateVisuals.clergy.container.x = -wingX;
    }
    if (this.estateVisuals.nobility) {
      this.estateVisuals.nobility.baseX = wingX;
      this.estateVisuals.nobility.container.x = wingX;
    }
    if (this.communeContainer) {
      this.communeContainer.x = -wingX * 0.96;
    }
  }

  private syncFromSnapshot(snap: GameSnapshot): void {
    this.layoutWorld();

    // Update crimson unrest atmosphere
    const unrestIntensity = Math.max(0, (snap.unrest - 45) / 55);
    this.unrestOverlay.setFillStyle(0x7c1d1d, unrestIntensity * 0.22);

    // Update Royal Dais highlight
    const crownSelected = snap.selectedEstate === 'crown';
    this.crownHalo.setFillStyle(0xd4a84f, crownSelected ? 0.45 : 0.18);
    this.crownHalo.setStrokeStyle(crownSelected ? 5 : 2.5, 0xc9962b, crownSelected ? 1 : 0.65);

    // Update each Estate delegation
    (['clergy', 'nobility', 'commons'] as EstateId[]).forEach((id) => {
      const vis = this.estateVisuals[id];
      const st = snap.estates[id];
      if (!vis || !st) return;

      const selected = snap.selectedEstate === id;
      vis.halo.setAlpha(selected ? 0.48 : 0.2);
      vis.plateBg.setFillStyle(selected ? 0xfff8e7 : 0xf6eedc, selected ? 0.98 : 0.9);
      vis.plateBorder.lineWidth = selected ? 4 : 2.5;

      const roman = id === 'clergy' ? 'I.' : id === 'nobility' ? 'II.' : 'III.';
      const activeSeats = st.deputies - st.communeDeputies;
      vis.labelText.setText(`${roman} ${st.title.toUpperCase()} · ${activeSeats}`);

      const ruleNote =
        snap.votingRule === 'order' ? '1 Order Vote' : `${activeSeats} Head Votes`;
      vis.subText.setText(`Reform ${st.reformSupport}% · ${ruleNote}`);

      // Subtle visual shift when Third Estate deputies walk out to the Commune
      if (id === 'commons') {
        const shiftX = st.communeDeputies > 0 ? -Math.min(110, st.communeDeputies * 0.32) : 0;
        this.tweens.add({
          targets: vis.container,
          x: vis.baseX + shiftX,
          duration: 420,
          ease: 'Sine.easeOut',
        });
      }
    });

    // Revolutionary Commune / Tennis Court Oath visual marker
    const showCommune = snap.communeActive || snap.tennisCourtOath;
    this.communeContainer.setVisible(showCommune);
    if (showCommune) {
      const title = snap.tennisCourtOath ? 'TENNIS COURT OATH' : 'REVOLUTIONARY COMMUNE';
      this.communeLabel.setText(
        `${title}\n${snap.estates.commons.communeDeputies} Breakaway Deputies`
      );
    }
  }

  private playTruceEnvoyAnimation(): void {
    const envoy = this.add
      .image(0, 210, 'envoy_delegate')
      .setScale(0.55)
      .setOrigin(0.5, 0.7);
    this.worldContainer.add(envoy);

    // Golden olive/quill arc from Third Estate up to the Royal Dais and back
    this.tweens.add({
      targets: envoy,
      x: 110,
      y: -115,
      scale: 0.48,
      duration: 700,
      ease: 'Sine.easeInOut',
      yoyo: true,
      hold: 260,
      onComplete: () => {
        envoy.destroy();
      },
    });
  }

  private playVoteSealBurst(passed: boolean): void {
    const key = passed ? 'cockade_emblem' : 'wax_seal';
    const stamp = this.add.image(0, 15, key).setScale(1.25).setAlpha(0);
    this.worldContainer.add(stamp);

    this.tweens.add({
      targets: stamp,
      scale: 0.68,
      alpha: 0.95,
      duration: 240,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: stamp,
          alpha: 0,
          scale: 0.78,
          delay: 420,
          duration: 360,
          onComplete: () => stamp.destroy(),
        });
      },
    });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    this.animTime += dt;
    this.sim.step(dt);

    // Gentle living diorama bob for delegations
    (['clergy', 'nobility', 'commons'] as EstateId[]).forEach((id, idx) => {
      const vis = this.estateVisuals[id];
      if (!vis) return;
      vis.sprite.y = Math.sin(this.animTime * 1.4 + idx * 1.9) * 3.5;
    });

    // Drift golden candlelight dust motes
    for (const m of this.dustMotes) {
      m.obj.y -= m.speed * dt;
      m.obj.x = m.baseX + Math.sin(this.animTime * 0.9 + m.phase) * 18;
      if (m.obj.y < -420) {
        m.obj.y = 420;
      }
    }
  }
}
