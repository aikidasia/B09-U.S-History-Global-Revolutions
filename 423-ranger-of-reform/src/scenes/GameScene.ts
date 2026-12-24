import Phaser from 'phaser';
import { GameAudio } from '../audio';
import { CIVIC_CASES, FOOD_CASES, FORESTRY_CASES } from '../data/cases';
import {
  ActiveTask,
  CivicCase,
  FoodCase,
  ForestryCase,
  GameScreen,
  GameSnapshot,
  PillarMetrics,
  TaskKind,
} from '../types';
import { HudOverlay } from '../ui/HudOverlay';
import { AnimKey } from './BootScene';

interface AnimMeta {
  origin: [number, number];
  textureSize: [number, number];
  cycleSeconds?: number;
  strideHeights?: number;
}

interface TaskVisual {
  task: ActiveTask;
  sprite: Phaser.GameObjects.Sprite;
  ring: Phaser.GameObjects.Arc;
  barBg: Phaser.GameObjects.Rectangle;
  barFill: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
}

interface FallingHazard {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  phase: 'warn' | 'roll' | 'done';
  timer: number;
  warningCircle: Phaser.GameObjects.Arc;
  logSprite?: Phaser.GameObjects.Image;
  hitPlayer: boolean;
}

interface BaronNpc {
  sprite: Phaser.GameObjects.Sprite;
  homeX: number;
  homeY: number;
  targetX: number;
  targetY: number;
  waitTimer: number;
  anim: 'baron_idle' | 'baron_walk';
}

interface WayfinderItem {
  container: Phaser.GameObjects.Container;
  bg: Phaser.GameObjects.Arc;
  label: Phaser.GameObjects.Text;
}

const WORLD_W = 1920;
const WORLD_H = 1280;
const PLAYER_SPEED = 275;
const REFORMS_TARGET = 10;

const FOOD_SPOTS: Array<{ x: number; y: number }> = [
  { x: 350, y: 455 },
  { x: 465, y: 505 },
  { x: 335, y: 785 },
  { x: 485, y: 825 },
];

const FORESTRY_SPOTS: Array<{ x: number; y: number }> = [
  { x: 1185, y: 270 },
  { x: 1470, y: 315 },
  { x: 1625, y: 540 },
  { x: 1320, y: 635 },
  { x: 1585, y: 820 },
];

const CIVIC_SPOTS: Array<{ x: number; y: number }> = [
  { x: 865, y: 1035 },
  { x: 1025, y: 1060 },
];

const TIMBER_LANES: Array<{ x: number; y: number }> = [
  { x: 1250, y: 420 },
  { x: 1450, y: 470 },
  { x: 1520, y: 675 },
  { x: 1340, y: 760 },
];

export class GameScene extends Phaser.Scene {
  private audio!: GameAudio;
  private hud!: HudOverlay;

  private screen: GameScreen = 'title';
  private paused = false;
  private score = 0;
  private reformsCompleted = 0;
  private correctDecisions = 0;
  private mistakes = 0;
  private victory = false;
  private endReason = '';
  private metrics: PillarMetrics = { health: 78, forestry: 78, civic: 78, trust: 84 };

  private animMeta = new Map<string, AnimMeta>();

  private player!: Phaser.Physics.Arcade.Sprite;
  private playerAnim: AnimKey = 'ranger_idle';
  private playerActionLock = 0;
  private playerStunTimer = 0;
  private playerBodyW = 24;
  private playerBodyH = 26;
  private footstepTimer = 0;

  private moveTarget: { x: number; y: number } | null = null;
  private moveMarker!: Phaser.GameObjects.Arc;
  private moveMarkerAlpha = 0;

  private keys!: {
    w: Phaser.Input.Keyboard.Key;
    a: Phaser.Input.Keyboard.Key;
    s: Phaser.Input.Keyboard.Key;
    d: Phaser.Input.Keyboard.Key;
    up: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
    e: Phaser.Input.Keyboard.Key;
    space: Phaser.Input.Keyboard.Key;
  };

  private obstacles!: Phaser.Physics.Arcade.StaticGroup;
  private tasks = new Map<string, TaskVisual>();
  private nearestTask: TaskVisual | null = null;
  private taskCounter = 0;
  private spawnTimer = 0;
  private hazardTimer = 4.2;
  private passiveDrainTimer = 0;

  private hazards: FallingHazard[] = [];
  private barons: BaronNpc[] = [];
  private runoffSlicks: Phaser.GameObjects.Ellipse[] = [];
  private wayfinders: WayfinderItem[] = [];

  private foodDeck: FoodCase[] = [];
  private forestryDeck: ForestryCase[] = [];
  private civicDeck: CivicCase[] = [];

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'GameScene' });
  }

  public init(): void {
    this.screen = 'title';
    this.paused = false;
    this.score = 0;
    this.reformsCompleted = 0;
    this.correctDecisions = 0;
    this.mistakes = 0;
    this.victory = false;
    this.endReason = '';
    this.metrics = { health: 78, forestry: 78, civic: 78, trust: 84 };
    this.playerAnim = 'ranger_idle';
    this.playerActionLock = 0;
    this.playerStunTimer = 0;
    this.footstepTimer = 0;
    this.moveTarget = null;
    this.moveMarkerAlpha = 0;
    this.tasks.clear();
    this.nearestTask = null;
    this.taskCounter = 0;
    this.spawnTimer = 0;
    this.hazardTimer = 4.5;
    this.passiveDrainTimer = 0;
    this.hazards = [];
    this.barons = [];
    this.runoffSlicks = [];
    this.wayfinders = [];
  }

  public create(): void {
    this.audio = this.registry.get('audio') as GameAudio;
    this.hud = this.registry.get('hud') as HudOverlay;

    this.loadAnimMetadata();
    this.resetCaseDecks();
    this.buildWorld();
    this.buildPlayer();
    this.buildBarons();
    this.buildWayfinders();
    this.setupInputs();
    this.setupCameraAndResize();

    // Register callbacks on HUD
    this.registry.set('activeScene', this);
    this.hud.setReady(true);
    this.hud.syncMuteLabel(this.audio.isMuted());
    this.hud.renderState(this.getSnapshot());

    // Expose deterministic window.game handle
    window.game = {
      state: this.getSnapshot(),
      sim: (seconds: number) => this.simStep(seconds),
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      startNewRun: () => this.startPlay(),
    };

    // Spawn 1 initial preview task in each district so the live world behind title looks alive
    this.spawnTaskOfKind('food');
    this.spawnTaskOfKind('forestry');
    this.spawnTaskOfKind('civic');

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
    });
  }

  private loadAnimMetadata(): void {
    const keys: AnimKey[] = [
      'ranger_idle',
      'ranger_run',
      'ranger_stamp',
      'ranger_hurt',
      'baron_idle',
      'baron_walk',
    ];
    for (const k of keys) {
      const json = this.cache.json.get(`${k}__anims`);
      const origin: [number, number] =
        Array.isArray(json?.origin) && json.origin.length === 2 ? [json.origin[0], json.origin[1]] : [0.5, 0.92];
      const textureSize: [number, number] =
        Array.isArray(json?.textureSize) && json.textureSize.length === 2
          ? [json.textureSize[0], json.textureSize[1]]
          : [128, 128];
      this.animMeta.set(k, {
        origin,
        textureSize,
        cycleSeconds: typeof json?.cycleSeconds === 'number' ? json.cycleSeconds : undefined,
        strideHeights: typeof json?.strideHeights === 'number' ? json.strideHeights : undefined,
      });
    }
  }

  private resetCaseDecks(): void {
    this.foodDeck = Phaser.Utils.Array.Shuffle([...FOOD_CASES]);
    this.forestryDeck = Phaser.Utils.Array.Shuffle([...FORESTRY_CASES]);
    this.civicDeck = Phaser.Utils.Array.Shuffle([...CIVIC_CASES]);
  }

  private buildWorld(): void {
    this.physics.world.setBounds(48, 48, WORLD_W - 96, WORLD_H - 96);

    // Seamless ground TileSprite
    const ground = this.add.tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 'bg_terrain');
    ground.setDepth(-100);

    // River & trails graphics
    const g = this.add.graphics();
    g.setDepth(-90);

    // Sunlit winding mountain river separating West Factory from East Watershed
    const riverPoints = [
      { x: 880, y: 0 },
      { x: 920, y: 180 },
      { x: 1020, y: 360 },
      { x: 1060, y: 540 },
      { x: 1010, y: 700 },
      { x: 1120, y: 860 },
      { x: 1260, y: 1060 },
      { x: 1360, y: 1280 },
    ];

    // Riverbank warm sand border
    g.lineStyle(112, 0xc7a774, 0.85);
    g.beginPath();
    g.moveTo(riverPoints[0].x, riverPoints[0].y);
    for (let i = 1; i < riverPoints.length; i++) g.lineTo(riverPoints[i].x, riverPoints[i].y);
    g.strokePath();

    // River main turquoise water
    g.lineStyle(84, 0x3b8ea5, 0.95);
    g.beginPath();
    g.moveTo(riverPoints[0].x, riverPoints[0].y);
    for (let i = 1; i < riverPoints.length; i++) g.lineTo(riverPoints[i].x, riverPoints[i].y);
    g.strokePath();

    // River sunlit center highlight
    g.lineStyle(22, 0x76c0cf, 0.55);
    g.beginPath();
    g.moveTo(riverPoints[0].x - 6, riverPoints[0].y);
    for (let i = 1; i < riverPoints.length; i++) g.lineTo(riverPoints[i].x - 6, riverPoints[i].y);
    g.strokePath();

    // Cobblestone road in Factory & Town Hall district
    g.fillStyle(0xb99d77, 0.82);
    g.fillRoundedRect(220, 440, 460, 450, 26);
    g.fillRoundedRect(640, 820, 520, 310, 28);

    // Dirt trails connecting districts
    g.lineStyle(54, 0xc9ab7b, 0.9);
    g.beginPath();
    g.moveTo(500, 620);
    g.lineTo(1320, 560);
    g.lineTo(1560, 460);
    g.strokePath();

    g.beginPath();
    g.moveTo(860, 610);
    g.lineTo(860, 960);
    g.strokePath();

    g.beginPath();
    g.moveTo(1320, 560);
    g.lineTo(1540, 820);
    g.strokePath();

    // Wooden footbridges over the river
    this.drawBridge(g, 1020, 575, 136, 68);
    this.drawBridge(g, 1085, 845, 136, 64);

    // Static collision group for buildings & pine clusters
    this.obstacles = this.physics.add.staticGroup();

    // Factory buildings (West District)
    this.addBuildingObstacle(250, 340, 'factory_building', 0.62, 165, 95);
    this.addBuildingObstacle(240, 675, 'factory_building', 0.58, 155, 90);

    // Town Hall (South-Central Civic Square)
    this.addBuildingObstacle(920, 915, 'town_hall', 0.64, 210, 105);

    // Pine tree groves framing the National Park valley
    const pineCoords: Array<[number, number, number]> = [
      [140, 140, 0.42],
      [480, 170, 0.44],
      [740, 165, 0.40],
      [1135, 145, 0.45],
      [1390, 165, 0.46],
      [1720, 180, 0.48],
      [1780, 415, 0.46],
      [1775, 695, 0.48],
      [1740, 995, 0.46],
      [1520, 1090, 0.44],
      [135, 1060, 0.44],
      [460, 1110, 0.42],
      [1265, 340, 0.36],
      [1495, 595, 0.38],
    ];
    for (const [px, py, sc] of pineCoords) {
      this.addTreeObstacle(px, py, sc);
    }

    // Vintage trailhead district signs
    this.addDistrictSign(420, 245, 'FACTORY & APOTHECARY', '#942e1b');
    this.addDistrictSign(1430, 210, 'WATERSHED & TIMBERLANDS', '#226b3a');
    this.addDistrictSign(920, 1140, 'TOWN HALL SQUARE', '#265985');

    // Click-to-move ground reticle
    this.moveMarker = this.add.circle(0, 0, 14, 0xf6df9d, 0.35);
    this.moveMarker.setStrokeStyle(2.5, 0x1b3628, 0.85);
    this.moveMarker.setDepth(-50);
    this.moveMarker.setVisible(false);
  }

  private drawBridge(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number, h: number): void {
    g.fillStyle(0x7c5332, 1);
    g.fillRoundedRect(x - w / 2, y - h / 2, w, h, 6);
    g.lineStyle(3, 0x3b2514, 1);
    g.strokeRoundedRect(x - w / 2, y - h / 2, w, h, 6);
    g.lineStyle(2, 0x52341d, 0.8);
    for (let px = x - w / 2 + 14; px < x + w / 2; px += 14) {
      g.beginPath();
      g.moveTo(px, y - h / 2 + 3);
      g.lineTo(px, y + h / 2 - 3);
      g.strokePath();
    }
  }

  private addBuildingObstacle(
    x: number,
    y: number,
    key: string,
    scale: number,
    hitW: number,
    hitH: number
  ): void {
    const img = this.add.image(x, y, key);
    img.setOrigin(0.5, 0.82);
    img.setScale(scale);
    img.setDepth(y);

    // Invisible static collider aligned to footprint base
    const zone = this.add.rectangle(x, y - hitH * 0.25, hitW, hitH, 0x000000, 0);
    this.physics.add.existing(zone, true);
    this.obstacles.add(zone);
  }

  private addTreeObstacle(x: number, y: number, scale: number): void {
    const img = this.add.image(x, y, 'pine_tree');
    img.setOrigin(0.5, 0.9);
    img.setScale(scale);
    img.setDepth(y);

    const trunk = this.add.rectangle(x, y - 10, 44, 24, 0x000000, 0);
    this.physics.add.existing(trunk, true);
    this.obstacles.add(trunk);
  }

  private addDistrictSign(x: number, y: number, label: string, accentHex: string): void {
    const container = this.add.container(x, y);
    container.setDepth(-40);
    const bg = this.add.rectangle(0, 0, label.length * 9.5 + 28, 30, 0xf6edd9, 0.92);
    bg.setStrokeStyle(2.5, Phaser.Display.Color.HexStringToColor(accentHex).color);
    const txt = this.add
      .text(0, 0, label, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#1b3628',
      })
      .setOrigin(0.5);
    container.add([bg, txt]);
  }

  private buildPlayer(): void {
    this.player = this.physics.add.sprite(740, 620, 'ranger_idle__f000');
    this.player.setCollideWorldBounds(true);
    this.player.setScale(1);
    this.applyAnimToSprite(this.player, 'ranger_idle', true);
    this.syncPlayerHitbox('ranger_idle');

    this.player.on('animationstart', (anim: Phaser.Animations.Animation) => {
      this.syncPlayerHitbox(anim.key);
    });
    this.player.on('animationupdate', (anim: Phaser.Animations.Animation) => {
      this.syncPlayerHitbox(anim.key);
    });

    this.physics.add.collider(this.player, this.obstacles);
  }

  private applyAnimToSprite(sprite: Phaser.GameObjects.Sprite, key: AnimKey, force = false): void {
    const meta = this.animMeta.get(key);
    if (meta) {
      sprite.setOrigin(meta.origin[0], meta.origin[1]);
    }
    if (force || sprite.anims.currentAnim?.key !== key) {
      sprite.play(key);
    }
  }

  private syncPlayerHitbox(animKey: string): void {
    const body = this.player.body as Phaser.Physics.Arcade.Body | null;
    if (!body) return;
    const meta = this.animMeta.get(animKey);
    const frameW = this.player.frame?.width || meta?.textureSize[0] || 128;
    const frameH = this.player.frame?.height || meta?.textureSize[1] || 128;
    const originY = meta?.origin[1] ?? 0.92;
    body.setSize(this.playerBodyW, this.playerBodyH, false);
    body.setOffset((frameW - this.playerBodyW) / 2, originY * frameH - this.playerBodyH);
  }

  private buildBarons(): void {
    const spots = [
      { x: 760, y: 1020 },
      { x: 1120, y: 1005 },
    ];
    for (const s of spots) {
      const sprite = this.add.sprite(s.x, s.y, 'baron_idle__f000');
      sprite.setScale(1);
      this.applyAnimToSprite(sprite, 'baron_idle', true);
      sprite.setDepth(s.y);
      this.barons.push({
        sprite,
        homeX: s.x,
        homeY: s.y,
        targetX: s.x,
        targetY: s.y,
        waitTimer: 1.5,
        anim: 'baron_idle',
      });
    }
  }

  private buildWayfinders(): void {
    // Pool of 6 edge-of-screen brass compass pointers for off-screen tasks
    for (let i = 0; i < 6; i++) {
      const container = this.add.container(0, 0);
      container.setDepth(900);
      const bg = this.add.circle(0, 0, 18, 0xf6edd9, 0.94);
      bg.setStrokeStyle(3, 0x1b3628);
      const label = this.add
        .text(0, 0, '!', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#1b3628',
        })
        .setOrigin(0.5);
      container.add([bg, label]);
      container.setScrollFactor(0, 0, true);
      container.setVisible(false);
      this.wayfinders.push({ container, bg, label });
    }
  }

  private setupInputs(): void {
    const kb = this.input.keyboard;
    if (kb) {
      this.keys = {
        w: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        a: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        s: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        d: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        down: kb.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
        left: kb.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: kb.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        e: kb.addKey(Phaser.Input.Keyboard.KeyCodes.E),
        space: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
      };
    }

    // Click / tap-to-move or tap-station-to-inspect
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.screen !== 'playing' || this.paused || this.hud.isModalOpen()) return;
      this.audio.unlockAndStartBgm();

      const worldX = pointer.worldX;
      const worldY = pointer.worldY;

      // Check if user tapped directly near an active task
      for (const tv of this.tasks.values()) {
        if (Phaser.Math.Distance.Between(worldX, worldY, tv.task.x, tv.task.y) <= 58) {
          if (Phaser.Math.Distance.Between(this.player.x, this.player.y, tv.task.x, tv.task.y) <= 105) {
            this.openInspection(tv);
            return;
          }
          this.moveTarget = { x: tv.task.x, y: tv.task.y };
          this.showMoveReticle(tv.task.x, tv.task.y);
          return;
        }
      }

      this.moveTarget = {
        x: Phaser.Math.Clamp(worldX, 70, WORLD_W - 70),
        y: Phaser.Math.Clamp(worldY, 70, WORLD_H - 70),
      };
      this.showMoveReticle(this.moveTarget.x, this.moveTarget.y);
    });
  }

  private showMoveReticle(x: number, y: number): void {
    this.moveMarker.setPosition(x, y);
    this.moveMarker.setVisible(true);
    this.moveMarkerAlpha = 0.85;
  }

  private setupCameraAndResize(): void {
    const cam = this.cameras.main;
    cam.setBounds(0, 0, WORLD_W, WORLD_H);
    cam.startFollow(this.player, true, 0.12, 0.12);

    const applyLayout = (w: number, h: number) => {
      const minDim = Math.min(w, h);
      const zoom = minDim < 440 ? 0.78 : minDim < 620 ? 0.9 : 1.0;
      cam.setZoom(zoom);
    };

    applyLayout(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      applyLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);
  }

  // ===== PUBLIC CONTROLS CALLED BY HUD =====
  public startPlay(): void {
    this.audio.unlockAndStartBgm();
    this.audio.play('paper', { volume: 0.65 });
    this.screen = 'playing';
    this.paused = false;
    this.hud.renderState(this.getSnapshot());
    this.hud.showToast('Patrol active! Inspect crates, survey forests, and enact civic charters.', false, 4000);
    this.syncWindowState();
  }

  public restartRun(): void {
    this.audio.unlockAndStartBgm();
    this.audio.play('paper', { volume: 0.6 });
    this.scene.restart();
    // After restart, immediately enter playing state once created
    this.events.once(Phaser.Scenes.Events.CREATE, () => {
      this.startPlay();
    });
  }

  public interactNearest(): void {
    if (this.screen !== 'playing' || this.paused || this.hud.isModalOpen()) return;
    if (this.nearestTask) {
      this.openInspection(this.nearestTask);
    }
  }

  public handleModalChoice(taskUid: string, choice: string): void {
    const tv = this.tasks.get(taskUid);
    if (!tv || tv.task.resolved) {
      this.hud.hideModal();
      return;
    }

    tv.task.resolved = true;
    this.audio.play('stamp', { volume: 0.85 });

    let isCorrect = false;
    let stampText = 'APPROVED';
    let stampRed = false;
    let explanation = '';

    if (tv.task.kind === 'food') {
      const c = tv.task.caseData as FoodCase;
      isCorrect = choice === c.correctAction;
      stampText = choice === 'condemn' ? 'CONDEMNED' : 'APPROVED';
      stampRed = choice === 'condemn';
      explanation = c.explanation;
    } else if (tv.task.kind === 'forestry') {
      const c = tv.task.caseData as ForestryCase;
      isCorrect = choice === c.correctAction;
      stampText = choice === 'watershed' ? 'PROTECTED' : 'TIMBER ZONE';
      stampRed = !isCorrect;
      explanation = c.explanation;
    } else {
      const c = tv.task.caseData as CivicCase;
      isCorrect = choice === c.correctAction;
      stampText = choice.toUpperCase();
      stampRed = !isCorrect;
      explanation = c.explanation;
    }

    // Play stamp animation on Ranger
    this.playerActionLock = 0.45;
    this.playerAnim = 'ranger_stamp';
    this.applyAnimToSprite(this.player, 'ranger_stamp', true);
    this.player.anims.timeScale = 1;

    this.hud.showStampAndClose(stampText, stampRed, () => {
      this.applyResolution(tv, isCorrect, explanation);
    });
  }

  public handleModalClosed(): void {
    this.audio.play('paper', { volume: 0.4 });
  }

  private applyResolution(tv: TaskVisual, isCorrect: boolean, explanation: string): void {
    const { x, y, kind } = tv.task;

    if (isCorrect) {
      this.correctDecisions += 1;
      this.reformsCompleted += 1;
      this.score += 150;
      this.metrics.trust = Math.min(100, this.metrics.trust + 8);
      if (kind === 'food') this.metrics.health = Math.min(100, this.metrics.health + 14);
      if (kind === 'forestry') {
        this.metrics.forestry = Math.min(100, this.metrics.forestry + 14);
        this.clearOneRunoff();
      }
      if (kind === 'civic') this.metrics.civic = Math.min(100, this.metrics.civic + 14);

      this.audio.play('success', { volume: 0.72 });
      this.spawnConfetti(x, y);
      this.spawnFloatingText(x, y - 48, '+150 REFORM!', '#226b3a');
      this.hud.showToast(`Correct! ${explanation}`, false, 3600);
    } else {
      this.mistakes += 1;
      this.score = Math.max(0, this.score - 40);
      this.metrics.trust = Math.max(0, this.metrics.trust - 14);
      if (kind === 'food') this.metrics.health = Math.max(0, this.metrics.health - 16);
      if (kind === 'forestry') {
        this.metrics.forestry = Math.max(0, this.metrics.forestry - 16);
        this.spawnRunoffSlick();
      }
      if (kind === 'civic') this.metrics.civic = Math.max(0, this.metrics.civic - 16);

      this.audio.play('error', { volume: 0.75 });
      this.cameras.main.shake(180, 0.006);
      this.spawnFloatingText(x, y - 48, 'OUTCRY!', '#a9261d');
      this.hud.showToast(`Misstep! ${explanation}`, true, 4200);
    }

    this.removeTaskVisual(tv.task.uid);
    this.checkWinLoss();
    this.hud.renderState(this.getSnapshot());
    this.syncWindowState();
  }

  // ===== MAIN UPDATE LOOP =====
  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.05);
    if (this.paused) return;

    this.stepSimulation(dt);
  }

  public simStep(seconds: number): void {
    const steps = Math.max(1, Math.ceil(seconds / (1 / 60)));
    const dt = seconds / steps;
    for (let i = 0; i < steps; i++) {
      this.stepSimulation(dt);
    }
  }

  private stepSimulation(dt: number): void {
    this.updateBarons(dt);

    if (this.screen !== 'playing') {
      this.syncWindowState();
      return;
    }

    const modalOpen = this.hud.isModalOpen();

    if (!modalOpen) {
      this.updatePlayer(dt);
      this.updateTasks(dt);
      this.updateHazards(dt);
      this.updatePassiveBalance(dt);
      this.updateWayfinders();
    } else {
      (this.player.body as Phaser.Physics.Arcade.Body).setVelocity(0, 0);
    }

    if (this.moveMarker.visible) {
      this.moveMarkerAlpha = Math.max(0, this.moveMarkerAlpha - dt * 1.4);
      this.moveMarker.setAlpha(this.moveMarkerAlpha);
      if (this.moveMarkerAlpha <= 0.02) this.moveMarker.setVisible(false);
    }

    this.hud.renderState(this.getSnapshot());
    this.syncWindowState();
  }

  private updatePlayer(dt: number): void {
    const body = this.player.body as Phaser.Physics.Arcade.Body;

    if (this.playerStunTimer > 0) {
      this.playerStunTimer = Math.max(0, this.playerStunTimer - dt);
      body.setVelocity(body.velocity.x * 0.88, body.velocity.y * 0.88);
      this.player.setDepth(this.player.y);
      return;
    }

    if (this.playerActionLock > 0) {
      this.playerActionLock = Math.max(0, this.playerActionLock - dt);
      body.setVelocity(0, 0);
      this.player.setDepth(this.player.y);
      return;
    }

    let vx = 0;
    let vy = 0;

    if (this.keys) {
      if (this.keys.a.isDown || this.keys.left.isDown) vx -= 1;
      if (this.keys.d.isDown || this.keys.right.isDown) vx += 1;
      if (this.keys.w.isDown || this.keys.up.isDown) vy -= 1;
      if (this.keys.s.isDown || this.keys.down.isDown) vy += 1;

      if (Phaser.Input.Keyboard.JustDown(this.keys.e) || Phaser.Input.Keyboard.JustDown(this.keys.space)) {
        if (this.nearestTask) {
          this.openInspection(this.nearestTask);
          return;
        }
      }
    }

    // Hardware gamepad support
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (pad) {
      if (Math.abs(pad.axes[0] || 0) > 0.2) vx = pad.axes[0];
      if (Math.abs(pad.axes[1] || 0) > 0.2) vy = pad.axes[1];
      if (pad.buttons[0]?.pressed && this.nearestTask) {
        this.openInspection(this.nearestTask);
        return;
      }
    }

    // Cancel click-to-move if keyboard/gamepad moves
    if (vx !== 0 || vy !== 0) {
      this.moveTarget = null;
    } else if (this.moveTarget) {
      const dx = this.moveTarget.x - this.player.x;
      const dy = this.moveTarget.y - this.player.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 14) {
        this.moveTarget = null;
      } else {
        vx = dx / dist;
        vy = dy / dist;
      }
    }

    const mag = Math.hypot(vx, vy);
    if (mag > 0.01) {
      const nx = vx / Math.max(1, mag);
      const ny = vy / Math.max(1, mag);
      body.setVelocity(nx * PLAYER_SPEED, ny * PLAYER_SPEED);

      if (nx < -0.1) this.player.setFlipX(true);
      else if (nx > 0.1) this.player.setFlipX(false);

      if (this.playerAnim !== 'ranger_run') {
        this.playerAnim = 'ranger_run';
        this.applyAnimToSprite(this.player, 'ranger_run', true);
      }

      // Sync gait playback rate to movement speed
      const meta = this.animMeta.get('ranger_run');
      const cycleSec = meta?.cycleSeconds ?? 0.65;
      const stride = meta?.strideHeights ?? 1.6;
      const rate = Phaser.Math.Clamp((PLAYER_SPEED * cycleSec) / (stride * 86), 0.75, 1.85);
      this.player.anims.timeScale = rate;

      this.footstepTimer -= dt;
      if (this.footstepTimer <= 0) {
        this.footstepTimer = 0.32;
        this.audio.play('step', { volume: 0.22, jitter: 0.12 });
      }
    } else {
      body.setVelocity(0, 0);
      if (this.playerAnim !== 'ranger_idle') {
        this.playerAnim = 'ranger_idle';
        this.applyAnimToSprite(this.player, 'ranger_idle', true);
        this.player.anims.timeScale = 1;
      }
    }

    this.player.setDepth(this.player.y);

    // Check nearest interactive task
    let best: TaskVisual | null = null;
    let bestDist = 98;
    for (const tv of this.tasks.values()) {
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, tv.task.x, tv.task.y);
      if (d < bestDist) {
        bestDist = d;
        best = tv;
      }
    }
    this.nearestTask = best;

    if (best) {
      const label =
        best.task.kind === 'food'
          ? 'Inspect Factory Batch (E)'
          : best.task.kind === 'forestry'
            ? 'Survey Forest Plot (E)'
            : 'Review Civic Charter (E)';
      this.hud.setInteractPrompt(label);
    } else {
      this.hud.setInteractPrompt(null);
    }
  }

  private openInspection(tv: TaskVisual): void {
    this.moveTarget = null;
    this.audio.play('paper', { volume: 0.65 });
    this.hud.openTaskModal(tv.task);
  }

  private updateTasks(dt: number): void {
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0 && this.tasks.size < 4) {
      const kinds: TaskKind[] = ['food', 'forestry', 'civic'];
      // Prefer a kind that doesn't currently have an active task
      const activeKinds = new Set(Array.from(this.tasks.values()).map((t) => t.task.kind));
      const missing = kinds.filter((k) => !activeKinds.has(k));
      const pick = missing.length > 0 ? Phaser.Utils.Array.GetRandom(missing) : Phaser.Utils.Array.GetRandom(kinds);
      this.spawnTaskOfKind(pick);
      this.spawnTimer = 6.2;
    }

    const expired: TaskVisual[] = [];
    for (const tv of this.tasks.values()) {
      tv.task.timeRemaining -= dt;
      const ratio = Phaser.Math.Clamp(tv.task.timeRemaining / tv.task.maxTime, 0, 1);
      tv.barFill.width = Math.max(0, 56 * ratio);
      tv.barFill.fillColor = ratio < 0.3 ? 0xb83227 : ratio < 0.55 ? 0xd9a043 : 0x2c7a4b;

      const pulse = 1 + Math.sin(this.time.now * 0.006) * 0.08;
      tv.ring.setScale(pulse);

      if (tv.task.timeRemaining <= 0) {
        expired.push(tv);
      }
    }

    for (const tv of expired) {
      this.handleTaskExpired(tv);
    }
  }

  private handleTaskExpired(tv: TaskVisual): void {
    const kind = tv.task.kind;
    this.audio.play('alert', { volume: 0.72 });
    this.cameras.main.shake(160, 0.005);

    if (kind === 'food') {
      this.metrics.health = Math.max(0, this.metrics.health - 15);
      this.metrics.trust = Math.max(0, this.metrics.trust - 10);
      this.hud.showToast('ALERT! Uninspected factory batch shipped—Public Health dropped!', true, 3800);
    } else if (kind === 'forestry') {
      this.metrics.forestry = Math.max(0, this.metrics.forestry - 15);
      this.metrics.trust = Math.max(0, this.metrics.trust - 10);
      this.spawnRunoffSlick();
      this.hud.showToast('ALERT! Unzoned timber plot triggered river runoff!', true, 3800);
    } else {
      this.metrics.civic = Math.max(0, this.metrics.civic - 15);
      this.metrics.trust = Math.max(0, this.metrics.trust - 12);
      this.hud.showToast('ALERT! Industrial baron lawsuit stalled Town Hall reform!', true, 3800);
    }

    this.removeTaskVisual(tv.task.uid);
    this.checkWinLoss();
  }

  private spawnTaskOfKind(kind: TaskKind): void {
    const spots = kind === 'food' ? FOOD_SPOTS : kind === 'forestry' ? FORESTRY_SPOTS : CIVIC_SPOTS;
    // Find a spot not currently occupied
    const occupied = Array.from(this.tasks.values()).map((t) => `${t.task.x},${t.task.y}`);
    const free = spots.filter((s) => !occupied.includes(`${s.x},${s.y}`));
    if (free.length === 0) return;

    const spot = Phaser.Utils.Array.GetRandom(free);
    const caseData = this.drawCase(kind);
    const maxTime = 42;
    const uid = `task_${++this.taskCounter}`;

    const task: ActiveTask = {
      uid,
      kind,
      x: spot.x,
      y: spot.y,
      caseData,
      timeRemaining: maxTime,
      maxTime,
      resolved: false,
    };

    const texKey = kind === 'food' ? 'crate_batch' : kind === 'forestry' ? 'forest_plot' : 'charter_podium';
    const ringColor = kind === 'food' ? 0xc84b2c : kind === 'forestry' ? 0x2c7a4b : 0x265985;
    const tagText = kind === 'food' ? 'FOOD' : kind === 'forestry' ? 'PARK' : 'CIVIC';

    const ring = this.add.circle(spot.x, spot.y + 8, 36, ringColor, 0.22);
    ring.setStrokeStyle(3, ringColor, 0.9);
    ring.setDepth(spot.y - 20);

    const sprite = this.add.sprite(spot.x, spot.y, texKey);
    sprite.setScale(kind === 'food' ? 0.26 : 0.28);
    sprite.setOrigin(0.5, 0.72);
    sprite.setDepth(spot.y);

    const barBg = this.add.rectangle(spot.x, spot.y - 46, 60, 8, 0x221c15, 0.85);
    barBg.setDepth(spot.y + 5);
    const barFill = this.add.rectangle(spot.x - 28, spot.y - 46, 56, 5, 0x2c7a4b, 1).setOrigin(0, 0.5);
    barFill.setDepth(spot.y + 6);

    const badgeText = this.add
      .text(spot.x, spot.y - 60, tagText, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#f6edd9',
        backgroundColor: '#1b3628',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5);
    badgeText.setDepth(spot.y + 7);

    this.tasks.set(uid, { task, sprite, ring, barBg, barFill, badgeText });
  }

  private drawCase(kind: TaskKind): FoodCase | ForestryCase | CivicCase {
    if (kind === 'food') {
      if (this.foodDeck.length === 0) this.foodDeck = Phaser.Utils.Array.Shuffle([...FOOD_CASES]);
      return this.foodDeck.pop()!;
    }
    if (kind === 'forestry') {
      if (this.forestryDeck.length === 0) this.forestryDeck = Phaser.Utils.Array.Shuffle([...FORESTRY_CASES]);
      return this.forestryDeck.pop()!;
    }
    if (this.civicDeck.length === 0) this.civicDeck = Phaser.Utils.Array.Shuffle([...CIVIC_CASES]);
    return this.civicDeck.pop()!;
  }

  private removeTaskVisual(uid: string): void {
    const tv = this.tasks.get(uid);
    if (!tv) return;
    tv.sprite.destroy();
    tv.ring.destroy();
    tv.barBg.destroy();
    tv.barFill.destroy();
    tv.badgeText.destroy();
    this.tasks.delete(uid);
    if (this.nearestTask?.task.uid === uid) {
      this.nearestTask = null;
      this.hud.setInteractPrompt(null);
    }
  }

  // ===== FALLING TIMBER HAZARDS (EAST TIMBERLANDS) =====
  private updateHazards(dt: number): void {
    this.hazardTimer -= dt;
    if (this.hazardTimer <= 0 && this.hazards.length < 2) {
      this.hazardTimer = 5.4;
      const lane = Phaser.Utils.Array.GetRandom(TIMBER_LANES);
      const warn = this.add.circle(lane.x, lane.y, 44, 0xd9a043, 0.28);
      warn.setStrokeStyle(3, 0xb83227, 0.9);
      warn.setDepth(lane.y - 30);
      this.hazards.push({
        x: lane.x,
        y: lane.y - 260,
        targetX: lane.x,
        targetY: lane.y,
        phase: 'warn',
        timer: 1.15,
        warningCircle: warn,
        hitPlayer: false,
      });
    }

    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];
      if (h.phase === 'warn') {
        h.timer -= dt;
        const pulse = 0.85 + Math.sin(this.time.now * 0.02) * 0.15;
        h.warningCircle.setScale(pulse);
        if (h.timer <= 0) {
          h.phase = 'roll';
          h.timer = 1.4;
          h.logSprite = this.add.image(h.targetX, h.targetY - 180, 'falling_log');
          h.logSprite.setScale(0.28);
          h.logSprite.setDepth(h.targetY + 10);
          this.audio.play('timber', { volume: 0.6 });
        }
      } else if (h.phase === 'roll') {
        h.timer -= dt;
        if (h.logSprite) {
          if (h.logSprite.y < h.targetY) {
            h.logSprite.y = Math.min(h.targetY, h.logSprite.y + 580 * dt);
          } else {
            // Roll slightly downhill to the left
            h.logSprite.x -= 95 * dt;
            h.logSprite.rotation -= 2.4 * dt;
          }
          h.logSprite.setDepth(h.logSprite.y);

          if (
            !h.hitPlayer &&
            this.playerStunTimer <= 0 &&
            Phaser.Math.Distance.Between(this.player.x, this.player.y, h.logSprite.x, h.logSprite.y) < 46
          ) {
            h.hitPlayer = true;
            this.onPlayerHitByTimber(h.logSprite.x, h.logSprite.y);
          }
        }

        if (h.timer <= 0) {
          h.warningCircle.destroy();
          h.logSprite?.destroy();
          this.hazards.splice(i, 1);
        }
      }
    }
  }

  private onPlayerHitByTimber(hx: number, hy: number): void {
    this.playerStunTimer = 0.6;
    this.playerAnim = 'ranger_hurt';
    this.applyAnimToSprite(this.player, 'ranger_hurt', true);
    this.player.anims.timeScale = 1;

    const dx = this.player.x - hx;
    const dy = this.player.y - hy;
    const mag = Math.max(1, Math.hypot(dx, dy));
    (this.player.body as Phaser.Physics.Arcade.Body).setVelocity((dx / mag) * 210, (dy / mag) * 210);

    this.audio.play('timber', { volume: 0.85 });
    this.cameras.main.shake(200, 0.008);
    this.metrics.trust = Math.max(0, this.metrics.trust - 5);
    this.spawnFloatingText(this.player.x, this.player.y - 54, 'TIMBER!', '#a9261d');
    this.hud.showToast('Watch out for falling timber on wilderness trails!', true, 2400);
    this.checkWinLoss();
  }

  // ===== INDUSTRIAL BARON PATROL NPCs =====
  private updateBarons(dt: number): void {
    for (const b of this.barons) {
      if (b.waitTimer > 0) {
        b.waitTimer -= dt;
        if (b.anim !== 'baron_idle') {
          b.anim = 'baron_idle';
          this.applyAnimToSprite(b.sprite, 'baron_idle', true);
        }
        if (b.waitTimer <= 0) {
          b.targetX = b.homeX + Phaser.Math.Between(-110, 110);
          b.targetY = b.homeY + Phaser.Math.Between(-50, 55);
        }
      } else {
        const dx = b.targetX - b.sprite.x;
        const dy = b.targetY - b.sprite.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 10) {
          b.waitTimer = Phaser.Math.FloatBetween(1.4, 2.8);
        } else {
          const speed = 78;
          b.sprite.x += (dx / dist) * speed * dt;
          b.sprite.y += (dy / dist) * speed * dt;
          b.sprite.setFlipX(dx < -1);
          b.sprite.setDepth(b.sprite.y);
          if (b.anim !== 'baron_walk') {
            b.anim = 'baron_walk';
            this.applyAnimToSprite(b.sprite, 'baron_walk', true);
          }
        }
      }
    }
  }

  private spawnRunoffSlick(): void {
    if (this.runoffSlicks.length >= 6) return;
    const ry = Phaser.Math.Between(240, 960);
    const rx = 1010 + Phaser.Math.Between(-24, 24);
    const slick = this.add.ellipse(rx, ry, 58, 28, 0x6f5328, 0.65);
    slick.setDepth(-85);
    this.runoffSlicks.push(slick);
  }

  private clearOneRunoff(): void {
    const slick = this.runoffSlicks.pop();
    slick?.destroy();
  }

  private updatePassiveBalance(dt: number): void {
    this.passiveDrainTimer += dt;
    if (this.passiveDrainTimer >= 1.0) {
      this.passiveDrainTimer -= 1.0;
      // Gentle pressure if any pillar is low
      const lowPillars = [this.metrics.health, this.metrics.forestry, this.metrics.civic].filter((v) => v < 35).length;
      if (lowPillars > 0) {
        this.metrics.trust = Math.max(0, this.metrics.trust - lowPillars * 1.4);
        this.checkWinLoss();
      }
    }
  }

  private updateWayfinders(): void {
    const cam = this.cameras.main;
    const view = cam.worldView;
    const w = this.scale.width;
    const h = this.scale.height;
    const padX = 42;
    const padTop = 94;
    const padBottom = 74;

    let idx = 0;
    for (const tv of this.tasks.values()) {
      if (idx >= this.wayfinders.length) break;
      const inView =
        tv.task.x >= view.x + 28 &&
        tv.task.x <= view.right - 28 &&
        tv.task.y >= view.y + 28 &&
        tv.task.y <= view.bottom - 28;

      if (inView) continue;

      const wf = this.wayfinders[idx++];
      const cx = view.centerX;
      const cy = view.centerY;
      const angle = Math.atan2(tv.task.y - cy, tv.task.x - cx);
      const halfW = w / 2 - padX;
      const halfH = (h - padTop - padBottom) / 2;

      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const tx = Math.abs(cos) > 0.001 ? halfW / Math.abs(cos) : 9999;
      const ty = Math.abs(sin) > 0.001 ? halfH / Math.abs(sin) : 9999;
      const t = Math.min(tx, ty);

      const sx = w / 2 + cos * t;
      const sy = padTop + halfH + sin * t;

      const strokeCol = tv.task.kind === 'food' ? 0xb84228 : tv.task.kind === 'forestry' ? 0x226b3a : 0x265985;
      const glyph = tv.task.kind === 'food' ? 'F' : tv.task.kind === 'forestry' ? 'P' : 'C';

      wf.container.setPosition(sx, sy);
      wf.bg.setStrokeStyle(3, strokeCol);
      wf.label.setText(glyph);
      wf.container.setVisible(true);
    }

    for (let i = idx; i < this.wayfinders.length; i++) {
      this.wayfinders[i].container.setVisible(false);
    }
  }

  private spawnConfetti(x: number, y: number): void {
    const colors = [0x2c7a4b, 0xd9a043, 0xb84228, 0xf6edd9, 0x265985];
    for (let i = 0; i < 18; i++) {
      const rect = this.add.rectangle(x, y - 20, 8, 5, colors[i % colors.length]);
      rect.setDepth(1000);
      const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
      const dist = Phaser.Math.FloatBetween(36, 98);
      this.tweens.add({
        targets: rect,
        x: x + Math.cos(angle) * dist,
        y: y - 20 + Math.sin(angle) * dist - 18,
        angle: Phaser.Math.Between(-240, 240),
        alpha: 0,
        duration: Phaser.Math.Between(520, 820),
        ease: 'Cubic.easeOut',
        onComplete: () => rect.destroy(),
      });
    }
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string): void {
    const t = this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color,
        stroke: '#f6edd9',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(1001);

    this.tweens.add({
      targets: t,
      y: y - 42,
      alpha: 0,
      duration: 950,
      ease: 'Cubic.easeOut',
      onComplete: () => t.destroy(),
    });
  }

  private checkWinLoss(): void {
    if (this.screen !== 'playing') return;

    if (this.reformsCompleted >= REFORMS_TARGET) {
      this.screen = 'gameover';
      this.victory = true;
      this.endReason = '';
      this.audio.play('victory', { volume: 0.85 });
      this.hud.setInteractPrompt(null);
      this.hud.renderState(this.getSnapshot());
      return;
    }

    if (this.metrics.trust <= 0) {
      this.triggerLoss('Public Trust collapsed—voters petitioned for an Electoral Recall!');
    } else if (this.metrics.health <= 0) {
      this.triggerLoss('Unchecked adulterated food & medicines sparked a Public Health crisis!');
    } else if (this.metrics.forestry <= 0) {
      this.triggerLoss('Industrial runoff and reckless clear-cutting devastated the valley watershed!');
    } else if (this.metrics.civic <= 0) {
      this.triggerLoss('Industrial barons defeated civic reforms and forced your office into recall!');
    }
  }

  private triggerLoss(reason: string): void {
    this.screen = 'gameover';
    this.victory = false;
    this.endReason = reason;
    this.audio.play('error', { volume: 0.85 });
    this.hud.setInteractPrompt(null);
    this.hud.renderState(this.getSnapshot());
  }

  public getSnapshot(): GameSnapshot {
    return {
      screen: this.screen,
      score: this.score,
      reformsCompleted: this.reformsCompleted,
      reformsTarget: REFORMS_TARGET,
      correctDecisions: this.correctDecisions,
      mistakes: this.mistakes,
      victory: this.victory,
      endReason: this.endReason,
      metrics: { ...this.metrics },
      activeTaskCount: this.tasks.size,
      modalOpen: this.hud ? this.hud.isModalOpen() : false,
      lives: Math.max(0, Math.ceil(this.metrics.trust / 25)),
      player: {
        x: Math.round(this.player?.x ?? 0),
        y: Math.round(this.player?.y ?? 0),
        stunned: this.playerStunTimer > 0,
      },
    };
  }

  private syncWindowState(): void {
    if (window.game) {
      window.game.state = this.getSnapshot();
    }
  }
}
