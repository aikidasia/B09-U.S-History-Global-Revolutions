import Phaser from 'phaser';
import { HALL_HEIGHT, HALL_WIDTH, LANDMARKS } from '../data/conventionData';
import { ConstitutionSim } from '../sim/constitutionSim';
import { ModalType, StateDelegation } from '../types';

interface AnimMeta {
  origin: [number, number];
  cycleSeconds?: number;
  strideHeights?: number;
}

interface DeskVisual {
  stateId: string;
  desk: Phaser.GameObjects.Image;
  delegate: Phaser.GameObjects.Sprite;
  candleHalo: Phaser.GameObjects.Arc;
  badgeBg: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
  statusBarFill: Phaser.GameObjects.Rectangle;
  tensionRing: Phaser.GameObjects.Arc;
}

export interface HallSceneCallbacks {
  sim: ConstitutionSim;
  onStateChanged: () => void;
  onOpenModal: (modal: ModalType) => void;
  onPlaySfx: (
    key: 'gavel' | 'quill' | 'recess_bell' | 'murmur' | 'fanfare' | 'warning' | 'click'
  ) => void;
  onFirstGesture: () => void;
  onSceneReady: () => void;
  isModalOpen: () => boolean;
}

export class HallScene extends Phaser.Scene {
  private cb!: HallSceneCallbacks;

  private mediator!: Phaser.GameObjects.Sprite;
  private mediatorShadow!: Phaser.GameObjects.Ellipse;
  private lobbyistSprite!: Phaser.GameObjects.Sprite;
  private lobbyistShadow!: Phaser.GameObjects.Ellipse;
  private lobbyistLabel!: Phaser.GameObjects.Text;

  private desks: Map<string, DeskVisual> = new Map();
  private ambientCandles: Phaser.GameObjects.Arc[] = [];
  private interactPrompt!: Phaser.GameObjects.Container;
  private interactPromptText!: Phaser.GameObjects.Text;

  private targetPoint: { x: number; y: number; action?: () => void } | null = null;
  private moveMarker!: Phaser.GameObjects.Arc;

  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd?: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
    E: Phaser.Input.Keyboard.Key;
    SPACE: Phaser.Input.Keyboard.Key;
  };

  private animMeta: Record<string, AnimMeta> = {};
  private currentMediatorAnim: 'mediator_idle' | 'mediator_walk' = 'mediator_idle';
  private currentLobbyistAnim: 'lobbyist_idle' | 'lobbyist_walk' = 'lobbyist_idle';
  private elapsed = 0;
  private uiSyncAccum = 0;
  private boundResizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'HallScene' });
  }

  public configure(callbacks: HallSceneCallbacks): void {
    this.cb = callbacks;
  }

  public preload(): void {
    this.load.image('hall_floor', 'assets/backgrounds/hall_floor.png');
    this.load.image('desk_mahogany', 'assets/sprites/desk_mahogany.png');
    this.load.image('podium_speaker', 'assets/sprites/podium_speaker.png');
    this.load.image('draft_table', 'assets/sprites/draft_table.png');

    // Load video-animated character frame packs
    this.load.pack('mediator_idle_pack', 'assets/mediator_idle/pack.json');
    this.load.pack('mediator_walk_pack', 'assets/mediator_walk/pack.json');
    this.load.pack('delegate_populous_idle_pack', 'assets/delegate_populous_idle/pack.json');
    this.load.pack('delegate_small_idle_pack', 'assets/delegate_small_idle/pack.json');
    this.load.pack('lobbyist_idle_pack', 'assets/lobbyist_idle/pack.json');
    this.load.pack('lobbyist_walk_pack', 'assets/lobbyist_walk/pack.json');
  }

  public create(): void {
    this.desks.clear();
    this.ambientCandles = [];
    this.targetPoint = null;
    this.elapsed = 0;
    this.uiSyncAccum = 0;

    // Parse animation origins & gait metadata from animation.json
    const animNames = [
      'mediator_idle',
      'mediator_walk',
      'delegate_populous_idle',
      'delegate_small_idle',
      'lobbyist_idle',
      'lobbyist_walk',
    ];
    for (const key of animNames) {
      const json = this.cache.json.get(`${key}__anims`) as
        | { origin?: [number, number]; cycleSeconds?: number; strideHeights?: number }
        | undefined;
      this.animMeta[key] = {
        origin: json?.origin ?? [0.5, 0.98],
        cycleSeconds: json?.cycleSeconds,
        strideHeights: json?.strideHeights,
      };
    }

    // 1. Background Hall Floor
    const bg = this.add.image(HALL_WIDTH / 2, HALL_HEIGHT / 2, 'hall_floor');
    bg.setDisplaySize(HALL_WIDTH, HALL_HEIGHT);
    bg.setDepth(0);

    // Subtle warm candlelight glow halos along wall sconces
    const sconcePositions = [
      [125, 515],
      [355, 345],
      [530, 215],
      [755, 115],
      [1300, 115],
      [1520, 215],
      [1700, 345],
      [1925, 515],
    ];
    for (const [sx, sy] of sconcePositions) {
      const halo = this.add.circle(sx, sy, 68, 0xffb84d, 0.13);
      halo.setBlendMode(Phaser.BlendModes.ADD);
      halo.setDepth(2000);
      this.ambientCandles.push(halo);
    }

    // 2. Speaker's Podium (on raised center dais)
    const podium = this.add.image(LANDMARKS.podium.x, LANDMARKS.podium.y, 'podium_speaker');
    podium.setScale(0.46);
    podium.setOrigin(0.5, 0.8);
    podium.setDepth(LANDMARKS.podium.y);
    podium.setInteractive({ useHandCursor: true });
    podium.on('pointerdown', () => this.walkToAndInteract(LANDMARKS.podium.x, LANDMARKS.podium.y + 68, () => {
      this.cb.onPlaySfx('gavel');
      this.cb.onOpenModal({ kind: 'podium' });
    }));

    this.createLandmarkLabel(LANDMARKS.podium.x, LANDMARKS.podium.y - 84, "Speaker's Podium (Roll Call)");

    // 3. Draft Committee Table (Center Aisle)
    const draftTable = this.add.image(LANDMARKS.draftTable.x, LANDMARKS.draftTable.y, 'draft_table');
    draftTable.setScale(0.52);
    draftTable.setOrigin(0.5, 0.65);
    draftTable.setDepth(LANDMARKS.draftTable.y);
    draftTable.setInteractive({ useHandCursor: true });
    draftTable.on('pointerdown', () =>
      this.walkToAndInteract(LANDMARKS.draftTable.x, LANDMARKS.draftTable.y - 78, () => {
        this.cb.onPlaySfx('quill');
        this.cb.onOpenModal({ kind: 'draft', tab: 'representation' });
      })
    );

    const draftCandle = this.add.circle(LANDMARKS.draftTable.x + 28, LANDMARKS.draftTable.y - 26, 70, 0xffc666, 0.16);
    draftCandle.setBlendMode(Phaser.BlendModes.ADD);
    draftCandle.setDepth(2000);
    this.ambientCandles.push(draftCandle);

    this.createLandmarkLabel(LANDMARKS.draftTable.x, LANDMARKS.draftTable.y + 62, 'Draft Committee Table');

    // 4. Twelve State Delegation Desks & Animated Delegates
    for (const st of this.cb.sim.states) {
      this.createStateDesk(st);
    }

    // 5. Walk destination ring
    this.moveMarker = this.add.circle(0, 0, 18, 0xe8be6b, 0.28);
    this.moveMarker.setStrokeStyle(2.5, 0xe8be6b, 0.9);
    this.moveMarker.setVisible(false);
    this.moveMarker.setDepth(15);

    // 6. Player Mediator (Animated)
    const startX = this.cb.sim.playerPos.x;
    const startY = this.cb.sim.playerPos.y;
    this.mediatorShadow = this.add.ellipse(startX, startY + 2, 46, 16, 0x160a04, 0.42);
    this.mediatorShadow.setDepth(startY - 1);

    this.mediator = this.add.sprite(startX, startY, 'mediator_idle__f000');
    this.applyAnimOrigin(this.mediator, 'mediator_idle');
    this.mediator.play('mediator_idle');
    this.mediator.setDepth(startY);

    // 7. Roaming Outside Lobbyist (Hidden until lobbyist crisis activates)
    this.lobbyistShadow = this.add.ellipse(LANDMARKS.entrance.x, LANDMARKS.entrance.y, 44, 16, 0x160a04, 0.4);
    this.lobbyistShadow.setVisible(false);

    this.lobbyistSprite = this.add.sprite(LANDMARKS.entrance.x, LANDMARKS.entrance.y, 'lobbyist_idle__f000');
    this.applyAnimOrigin(this.lobbyistSprite, 'lobbyist_idle');
    this.lobbyistSprite.play('lobbyist_idle');
    this.lobbyistSprite.setVisible(false);
    this.lobbyistSprite.setInteractive({ useHandCursor: true });
    this.lobbyistSprite.on('pointerdown', () => {
      if (this.cb.sim.activeCrisis?.type === 'lobbyist') {
        this.walkToAndInteract(this.lobbyistSprite.x, this.lobbyistSprite.y + 24, () => {
          this.cb.onPlaySfx('murmur');
        });
      }
    });

    this.lobbyistLabel = this.add.text(0, 0, 'OUTSIDE LOBBYIST', {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '13px',
      fontStyle: 'bold',
      color: '#ffd98a',
      backgroundColor: '#22130ce6',
      padding: { x: 7, y: 3 },
    });
    this.lobbyistLabel.setOrigin(0.5, 1);
    this.lobbyistLabel.setVisible(false);
    this.lobbyistLabel.setDepth(2100);

    // 8. Proximity Interact Prompt
    const promptBg = this.add.rectangle(0, 0, 220, 30, 0x22130c, 0.92).setStrokeStyle(1.5, 0xc99a45);
    this.interactPromptText = this.add
      .text(0, 0, 'Press E to Interact', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#f8ecd2',
      })
      .setOrigin(0.5);
    this.interactPrompt = this.add.container(0, 0, [promptBg, this.interactPromptText]);
    this.interactPrompt.setDepth(2200);
    this.interactPrompt.setVisible(false);

    // 9. Floor click-to-walk (for empty floor taps)
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      this.cb.onFirstGesture();
      if (this.cb.sim.screen !== 'playing' || this.cb.isModalOpen()) return;
      if (currentlyOver.length > 0) return;
      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const clampedX = Phaser.Math.Clamp(worldPt.x, 220, HALL_WIDTH - 220);
      const clampedY = Phaser.Math.Clamp(worldPt.y, 385, HALL_HEIGHT - 60);
      this.targetPoint = { x: clampedX, y: clampedY };
      this.moveMarker.setPosition(clampedX, clampedY);
      this.moveMarker.setVisible(true);
    });

    // 10. Keyboard Controls
    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.wasd = {
        W: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        A: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        S: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        D: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        E: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
        SPACE: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
      };
    }

    // 11. Responsive Camera Framing
    this.cameras.main.setBounds(0, 0, HALL_WIDTH, HALL_HEIGHT);
    this.applyCameraLayout(this.scale.width, this.scale.height);

    this.boundResizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.applyCameraLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.boundResizeHandler);

    this.events.once('shutdown', () => {
      if (this.boundResizeHandler) {
        this.scale.off('resize', this.boundResizeHandler);
        this.boundResizeHandler = undefined;
      }
    });

    this.cb.onSceneReady();
  }

  private createLandmarkLabel(x: number, y: number, label: string): void {
    const txt = this.add.text(x, y, label, {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '15px',
      fontStyle: 'bold',
      color: '#f8ecd2',
      backgroundColor: '#22130cd9',
      padding: { x: 9, y: 4 },
    });
    txt.setOrigin(0.5);
    txt.setDepth(1950);
  }

  private createStateDesk(st: StateDelegation): void {
    const desk = this.add.image(st.deskX, st.deskY, 'desk_mahogany');
    desk.setScale(0.46);
    desk.setOrigin(0.5, 0.72);
    desk.setDepth(st.deskY);
    desk.setInteractive({ useHandCursor: true });

    const animKey = st.bloc === 'populous' ? 'delegate_populous_idle' : 'delegate_small_idle';
    const delegate = this.add.sprite(st.deskX, st.deskY - 14, `${animKey}__f000`);
    this.applyAnimOrigin(delegate, animKey);
    delegate.play(animKey);
    delegate.setDepth(st.deskY - 6);
    // Offset initial frame slightly so delegates aren't synced identically
    delegate.anims.setProgress(Math.random());
    delegate.setInteractive({ useHandCursor: true });

    const onClickDesk = () => {
      const standX = st.bloc === 'populous' ? st.deskX + 78 : st.deskX - 78;
      const standY = st.deskY + 18;
      this.walkToAndInteract(standX, standY, () => {
        this.cb.onPlaySfx('click');
        this.cb.onOpenModal({ kind: 'caucus', stateId: st.id });
      });
    };
    desk.on('pointerdown', onClickDesk);
    delegate.on('pointerdown', onClickDesk);

    const candleHalo = this.add.circle(st.deskX + 16, st.deskY - 24, 46, 0xffbe55, 0.13);
    candleHalo.setBlendMode(Phaser.BlendModes.ADD);
    candleHalo.setDepth(1900);
    this.ambientCandles.push(candleHalo);

    // Tension / Crisis warning ring under desk
    const tensionRing = this.add.circle(st.deskX, st.deskY + 8, 56, 0xc53b3b, 0.0);
    tensionRing.setStrokeStyle(3.5, 0xe85a4f, 0.9);
    tensionRing.setVisible(false);
    tensionRing.setDepth(st.deskY - 20);

    // Crisp overhead nameplate + approval bar
    const badgeY = st.deskY - 122;
    const badgeBg = this.add.rectangle(st.deskX, badgeY, 108, 34, 0x22130c, 0.9);
    badgeBg.setStrokeStyle(1.5, st.bloc === 'populous' ? 0xc55b5b : 0x5ba373);
    badgeBg.setDepth(2020);

    const badgeText = this.add.text(st.deskX, badgeY - 6, `${st.abbr} ${Math.round(st.approval)}%`, {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#f8ecd2',
    });
    badgeText.setOrigin(0.5);
    badgeText.setDepth(2025);

    const barBg = this.add.rectangle(st.deskX, badgeY + 10, 90, 5, 0x453123, 1);
    barBg.setDepth(2022);
    const statusBarFill = this.add.rectangle(st.deskX - 45, badgeY + 10, 45, 5, 0x49a86e, 1);
    statusBarFill.setOrigin(0, 0.5);
    statusBarFill.setDepth(2024);

    this.desks.set(st.id, {
      stateId: st.id,
      desk,
      delegate,
      candleHalo,
      badgeBg,
      badgeText,
      statusBarFill,
      tensionRing,
    });
  }

  private applyAnimOrigin(sprite: Phaser.GameObjects.Sprite, animKey: string): void {
    const meta = this.animMeta[animKey];
    const [ox, oy] = meta?.origin ?? [0.5, 0.98];
    sprite.setOrigin(ox, oy);
    sprite.setScale(1);
  }

  private walkToAndInteract(x: number, y: number, action: () => void): void {
    this.cb.onFirstGesture();
    if (this.cb.sim.screen !== 'playing' || this.cb.isModalOpen()) return;
    this.targetPoint = { x, y, action };
    this.moveMarker.setPosition(x, y);
    this.moveMarker.setVisible(true);
  }

  private applyCameraLayout(viewW: number, viewH: number): void {
    const cam = this.cameras.main;
    if (!cam) return;
    // Frame the full Independence Hall comfortably while keeping characters readable on phones
    const fitZoomX = viewW / HALL_WIDTH;
    const fitZoomY = viewH / HALL_HEIGHT;
    const baseZoom = Math.max(fitZoomX, fitZoomY * 0.94);
    const zoom = Phaser.Math.Clamp(baseZoom, 0.42, 1.05);
    cam.setZoom(zoom);
    cam.centerOn(HALL_WIDTH / 2, HALL_HEIGHT * 0.54);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.elapsed += dt;

    // Flicker candlelight halos warmly even on title screen
    for (let i = 0; i < this.ambientCandles.length; i++) {
      const c = this.ambientCandles[i];
      const pulse = 0.11 + 0.045 * Math.sin(this.elapsed * 5.2 + i * 1.7);
      c.setAlpha(pulse);
    }

    if (this.cb.sim.screen !== 'playing') {
      this.interactPrompt.setVisible(false);
      return;
    }

    // Advance simulation
    const events = this.cb.sim.step(dt);
    if (events.walkoutState) {
      this.cb.onPlaySfx('warning');
      this.cameras.main.shake(220, 0.004);
      this.cb.onStateChanged();
    } else if (events.crisisSpawned) {
      this.cb.onPlaySfx('murmur');
      if (events.crisisSpawned.type === 'lobbyist') {
        this.lobbyistSprite.setPosition(LANDMARKS.entrance.x, LANDMARKS.entrance.y);
      }
      this.cb.onStateChanged();
    } else if (events.crisisExpired) {
      this.cb.onPlaySfx('warning');
      this.cb.onStateChanged();
    }

    // Handle mediator movement (when modal is closed)
    if (!this.cb.isModalOpen()) {
      this.updateMediatorMovement(dt);
      this.updateInteractPrompt();
    } else {
      this.setMediatorAnim('mediator_idle', 0);
      this.interactPrompt.setVisible(false);
    }

    // Update lobbyist visual
    this.updateLobbyistVisual(dt);

    // Sync desk visuals with delegation states
    this.syncDeskVisuals();

    // Periodic HUD sync (4Hz) so timers and smooth bars stay crisp without DOM thrashing
    this.uiSyncAccum += dt;
    if (this.uiSyncAccum >= 0.25) {
      this.uiSyncAccum = 0;
      this.cb.onStateChanged();
    }
  }

  private updateMediatorMovement(dt: number): void {
    const speed = 250;
    let vx = 0;
    let vy = 0;

    if (this.cursors?.left.isDown || this.wasd?.A.isDown) vx -= 1;
    if (this.cursors?.right.isDown || this.wasd?.D.isDown) vx += 1;
    if (this.cursors?.up.isDown || this.wasd?.W.isDown) vy -= 1;
    if (this.cursors?.down.isDown || this.wasd?.S.isDown) vy += 1;

    // Hardware gamepad support
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (pad) {
      if (Math.abs(pad.axes[0]) > 0.2) vx += pad.axes[0];
      if (Math.abs(pad.axes[1]) > 0.2) vy += pad.axes[1];
    }

    if (vx !== 0 || vy !== 0) {
      this.targetPoint = null;
      this.moveMarker.setVisible(false);
      const len = Math.hypot(vx, vy);
      vx = (vx / len) * speed;
      vy = (vy / len) * speed;
    } else if (this.targetPoint) {
      const dx = this.targetPoint.x - this.mediator.x;
      const dy = this.targetPoint.y - this.mediator.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= 16) {
        const action = this.targetPoint.action;
        this.targetPoint = null;
        this.moveMarker.setVisible(false);
        if (action) action();
      } else {
        vx = (dx / dist) * speed;
        vy = (dy / dist) * speed;
      }
    }

    const moving = Math.abs(vx) > 2 || Math.abs(vy) > 2;
    if (moving) {
      this.mediator.x = Phaser.Math.Clamp(this.mediator.x + vx * dt, 220, HALL_WIDTH - 220);
      this.mediator.y = Phaser.Math.Clamp(this.mediator.y + vy * dt, 385, HALL_HEIGHT - 56);
      this.mediator.setFlipX(vx < -8);
      this.setMediatorAnim('mediator_walk', Math.hypot(vx, vy));
    } else {
      this.setMediatorAnim('mediator_idle', 0);
    }

    this.mediator.setDepth(this.mediator.y);
    this.mediatorShadow.setPosition(this.mediator.x, this.mediator.y + 2);
    this.mediatorShadow.setDepth(this.mediator.y - 1);

    this.cb.sim.playerPos = {
      x: Math.round(this.mediator.x),
      y: Math.round(this.mediator.y),
      moving,
    };

    // Keyboard interact (E or Space)
    if (
      (this.wasd?.E && Phaser.Input.Keyboard.JustDown(this.wasd.E)) ||
      (this.wasd?.SPACE && Phaser.Input.Keyboard.JustDown(this.wasd.SPACE))
    ) {
      const nearest = this.findNearestInteractable();
      if (nearest) nearest.action();
    }
  }

  private setMediatorAnim(animKey: 'mediator_idle' | 'mediator_walk', speedPx: number): void {
    if (this.currentMediatorAnim !== animKey) {
      this.currentMediatorAnim = animKey;
      this.applyAnimOrigin(this.mediator, animKey);
      this.mediator.play(animKey);
    }
    if (animKey === 'mediator_walk') {
      const meta = this.animMeta.mediator_walk;
      const cycle = meta?.cycleSeconds ?? 0.8;
      const stride = meta?.strideHeights ?? 0.9;
      const rate = Phaser.Math.Clamp((speedPx * cycle) / (stride * 104), 0.7, 1.8);
      this.mediator.anims.timeScale = rate;
    } else {
      this.mediator.anims.timeScale = 1;
    }
  }

  private findNearestInteractable(): { label: string; x: number; y: number; action: () => void } | null {
    const px = this.mediator.x;
    const py = this.mediator.y;
    let best: { label: string; x: number; y: number; dist: number; action: () => void } | null =
      null;

    // Check Draft Table
    const dDraft = Phaser.Math.Distance.Between(px, py, LANDMARKS.draftTable.x, LANDMARKS.draftTable.y);
    if (dDraft < LANDMARKS.draftTable.interactRadius) {
      best = {
        label: 'Draft Committee Table',
        x: LANDMARKS.draftTable.x,
        y: LANDMARKS.draftTable.y - 90,
        dist: dDraft,
        action: () => {
          this.cb.onPlaySfx('quill');
          this.cb.onOpenModal({ kind: 'draft', tab: 'representation' });
        },
      };
    }

    // Check Podium
    const dPod = Phaser.Math.Distance.Between(px, py, LANDMARKS.podium.x, LANDMARKS.podium.y);
    if (dPod < LANDMARKS.podium.interactRadius && (!best || dPod < best.dist)) {
      best = {
        label: "Speaker's Podium",
        x: LANDMARKS.podium.x,
        y: LANDMARKS.podium.y - 115,
        dist: dPod,
        action: () => {
          this.cb.onPlaySfx('gavel');
          this.cb.onOpenModal({ kind: 'podium' });
        },
      };
    }

    // Check State Desks
    for (const st of this.cb.sim.states) {
      const dist = Phaser.Math.Distance.Between(px, py, st.deskX, st.deskY);
      if (dist < 135 && (!best || dist < best.dist)) {
        best = {
          label: `${st.name} Desk`,
          x: st.deskX,
          y: st.deskY - 154,
          dist,
          action: () => {
            this.cb.onPlaySfx('click');
            this.cb.onOpenModal({ kind: 'caucus', stateId: st.id });
          },
        };
      }
    }

    return best;
  }

  private updateInteractPrompt(): void {
    const nearest = this.findNearestInteractable();
    if (!nearest) {
      this.interactPrompt.setVisible(false);
      return;
    }
    const isTouch = window.matchMedia?.('(pointer: coarse)').matches;
    this.interactPromptText.setText(isTouch ? `Tap ${nearest.label}` : `[E] ${nearest.label}`);
    this.interactPrompt.setPosition(nearest.x, nearest.y);
    this.interactPrompt.setVisible(true);
  }

  private updateLobbyistVisual(dt: number): void {
    const crisis = this.cb.sim.activeCrisis;
    if (!crisis || crisis.type !== 'lobbyist') {
      this.lobbyistSprite.setVisible(false);
      this.lobbyistShadow.setVisible(false);
      this.lobbyistLabel.setVisible(false);
      return;
    }
    const target = this.cb.sim.states.find((s) => s.id === crisis.targetStateId);
    if (!target) return;

    this.lobbyistSprite.setVisible(true);
    this.lobbyistShadow.setVisible(true);
    this.lobbyistLabel.setVisible(true);

    const destX = target.bloc === 'populous' ? target.deskX + 86 : target.deskX - 86;
    const destY = target.deskY + 14;
    const dx = destX - this.lobbyistSprite.x;
    const dy = destY - this.lobbyistSprite.y;
    const dist = Math.hypot(dx, dy);

    if (dist > 14) {
      const speed = 115;
      this.lobbyistSprite.x += (dx / dist) * speed * dt;
      this.lobbyistSprite.y += (dy / dist) * speed * dt;
      this.lobbyistSprite.setFlipX(dx < -5);
      if (this.currentLobbyistAnim !== 'lobbyist_walk') {
        this.currentLobbyistAnim = 'lobbyist_walk';
        this.applyAnimOrigin(this.lobbyistSprite, 'lobbyist_walk');
        this.lobbyistSprite.play('lobbyist_walk');
      }
    } else if (this.currentLobbyistAnim !== 'lobbyist_idle') {
      this.currentLobbyistAnim = 'lobbyist_idle';
      this.applyAnimOrigin(this.lobbyistSprite, 'lobbyist_idle');
      this.lobbyistSprite.play('lobbyist_idle');
    }

    this.lobbyistSprite.setDepth(this.lobbyistSprite.y);
    this.lobbyistShadow.setPosition(this.lobbyistSprite.x, this.lobbyistSprite.y + 2);
    this.lobbyistShadow.setDepth(this.lobbyistSprite.y - 1);
    this.lobbyistLabel.setPosition(this.lobbyistSprite.x, this.lobbyistSprite.y - 108);
  }

  private syncDeskVisuals(): void {
    const crisis = this.cb.sim.activeCrisis;
    for (const st of this.cb.sim.states) {
      const vis = this.desks.get(st.id);
      if (!vis) continue;

      if (st.walkedOut) {
        vis.delegate.setVisible(false);
        vis.desk.setAlpha(0.55);
        vis.badgeText.setText(`${st.abbr} WALKED`);
        vis.badgeText.setColor('#ff9a92');
        vis.statusBarFill.setDisplaySize(0, 5);
        vis.tensionRing.setVisible(false);
        continue;
      }

      vis.delegate.setVisible(true);
      vis.desk.setAlpha(1);
      const pct = Math.round(st.approval);
      const supports = pct >= 62;
      vis.badgeText.setText(`${st.abbr} ${pct}%${supports ? ' ✓' : ''}`);
      vis.badgeText.setColor(supports ? '#8be8a8' : '#f8ecd2');
      vis.statusBarFill.setDisplaySize(Math.max(2, (pct / 100) * 90), 5);
      vis.statusBarFill.setFillStyle(supports ? 0x49a86e : pct >= 45 ? 0xd9a441 : 0xc53b3b);

      const isCrisisTarget = crisis?.targetStateId === st.id;
      const highTension = st.tension >= 65;
      if (isCrisisTarget || highTension) {
        vis.tensionRing.setVisible(true);
        const pulse = 0.45 + 0.45 * Math.sin(this.elapsed * 6.5);
        vis.tensionRing.setStrokeStyle(3.5, isCrisisTarget ? 0xf2c14e : 0xe85a4f, pulse);
        vis.tensionRing.setScale(0.96 + 0.08 * Math.sin(this.elapsed * 5));
      } else {
        vis.tensionRing.setVisible(false);
      }
    }
  }
}
