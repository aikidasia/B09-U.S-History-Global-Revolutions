import Phaser from 'phaser';
import { gameStore, WorldEffectPayload } from '../systems/gameStore';
import { StationId } from '../types';

interface StationNode {
  id: StationId;
  label: string;
  x: number;
  y: number;
  interactX: number;
  interactY: number;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Arc;
  badge: Phaser.GameObjects.Container;
  alertDot?: Phaser.GameObjects.Arc;
}

interface WorkerNpc {
  sprite: Phaser.GameObjects.Sprite;
  homeX: number;
  homeY: number;
  targetX: number;
  targetY: number;
  waitTimer: number;
  speed: number;
}

const WORLD_W = 1600;
const WORLD_H = 1040;

export class ShipyardScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Sprite;
  private playerShadow!: Phaser.GameObjects.Ellipse;
  private moveTarget: { x: number; y: number; openStation?: StationId } | null = null;
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd?: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
    E: Phaser.Input.Keyboard.Key;
  };
  private stations: StationNode[] = [];
  private workers: WorkerNpc[] = [];
  private visitorSprite: Phaser.GameObjects.Sprite | null = null;
  private visitorAlert: Phaser.GameObjects.Text | null = null;
  private militiaSprites: Phaser.GameObjects.Sprite[] = [];
  private martialOverlay!: Phaser.GameObjects.Rectangle;
  private promptText!: Phaser.GameObjects.Text;
  private nearestStation: StationNode | null = null;
  private playerAnimState: 'idle' | 'walk' = 'idle';
  private animOrigins = new Map<string, [number, number]>();
  private resizeHandler?: () => void;
  private worldEffectHandler?: (payload: WorldEffectPayload) => void;
  private visitorArrivedHandler?: () => void;
  private visitorClearedHandler?: () => void;
  private stateChangedHandler?: () => void;

  constructor() {
    super({ key: 'ShipyardScene' });
  }

  preload(): void {
    // Load seamless ground & landmark props
    this.load.image('shipyard_ground', 'assets/bg/shipyard_ground.png');
    this.load.image('gantry_crane', 'assets/props/gantry_crane.png');
    this.load.image('shipyard_gate', 'assets/props/shipyard_gate.png');
    this.load.image('demand_board', 'assets/props/demand_board.png');
    this.load.image('printing_press', 'assets/props/printing_press.png');
    this.load.image('canteen_hall', 'assets/props/canteen_hall.png');
    this.load.image('cargo_dock', 'assets/props/cargo_dock.png');

    // Fallback static character sprites
    this.load.image('negotiator_static', 'assets/negotiator_idle.png');
    this.load.image('worker_static', 'assets/worker_idle.png');
    this.load.image('visitor_static', 'assets/visitor_idle.png');
    this.load.image('militia_static', 'assets/militia_idle.png');

    // Load video-generated sprite animation packs
    const packs = [
      'negotiator_idle',
      'negotiator_walk',
      'worker_idle',
      'worker_walk',
      'visitor_idle',
      'visitor_walk',
      'militia_idle',
    ];
    for (const anim of packs) {
      this.load.pack(`${anim}_pack`, `assets/${anim}/pack.json`);
    }
  }

  create(): void {
    // Reset per-scene arrays on restart
    this.stations = [];
    this.workers = [];
    this.militiaSprites = [];
    this.visitorSprite = null;
    this.visitorAlert = null;
    this.moveTarget = null;
    this.nearestStation = null;
    this.playerAnimState = 'idle';

    // Cache animation origins from loaded animation.json manifests
    this.animOrigins.clear();
    for (const anim of [
      'negotiator_idle',
      'negotiator_walk',
      'worker_idle',
      'worker_walk',
      'visitor_idle',
      'visitor_walk',
      'militia_idle',
    ]) {
      const meta = this.cache.json.get(`${anim}__anims`) as { origin?: [number, number] } | undefined;
      this.animOrigins.set(anim, meta?.origin ?? [0.5, 0.9844]);
    }

    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);

    // 1. Seamless Shipyard Courtyard Ground
    const ground = this.add.tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 'shipyard_ground');
    ground.setDepth(0);

    // 2. Baltic Harbor Water strip along South-West & Courtyard Lane Markings
    this.drawShipyardGroundDetails();

    // 3. Towering Yellow Gantry Cranes (iconic Baltic skyline framing!)
    const crane1 = this.add.image(255, 195, 'gantry_crane').setScale(0.74).setDepth(180);
    const crane2 = this.add.image(1350, 210, 'gantry_crane').setScale(0.72).setFlipX(true).setDepth(180);
    this.tweens.add({
      targets: [crane1, crane2],
      angle: { from: -0.45, to: 0.45 },
      duration: 4200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // 4. Interactive Shipyard Stations
    this.createStation('gate', 'Gate #2 • Vet Visitors', 'shipyard_gate', 800, 220, 800, 320, 0.62);
    this.createStation('board', '21-Demand Board', 'demand_board', 800, 415, 800, 510, 0.44);
    this.createStation('press', 'Underground Press', 'printing_press', 370, 520, 455, 570, 0.60);
    this.createStation('canteen', 'Factory Canteen', 'canteen_hall', 1220, 515, 1140, 585, 0.64);
    this.createStation('dock', 'Harbor Cargo Dock', 'cargo_dock', 440, 835, 525, 765, 0.68);

    // 5. Animated Striking Workers around the shipyard
    const workerSpots = [
      { x: 675, y: 445 },
      { x: 925, y: 455 },
      { x: 1120, y: 635 },
      { x: 1275, y: 660 },
      { x: 520, y: 600 },
      { x: 750, y: 660 },
    ];
    for (const spot of workerSpots) {
      this.spawnWorkerNpc(spot.x, spot.y);
    }

    // 6. Militia Guards outside Gate #2 (visible during Martial Law)
    for (const mx of [655, 945]) {
      const guard = this.createAnimatedChar(mx, 175, 'militia_idle', 'militia_static');
      guard.setDepth(175).setVisible(false);
      this.militiaSprites.push(guard);
    }

    // 7. Player Negotiator
    this.playerShadow = this.add.ellipse(800, 585, 34, 13, 0x0f1215, 0.35).setDepth(584);
    this.player = this.createAnimatedChar(800, 585, 'negotiator_idle', 'negotiator_static');
    this.player.setDepth(585);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

    // 8. In-world proximity prompt
    this.promptText = this.add
      .text(0, 0, '[E] Interact', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '13px',
        color: '#efe6d5',
        backgroundColor: '#1e1b18',
        padding: { x: 8, y: 4 },
      })
      .setOrigin(0.5, 1)
      .setDepth(2000)
      .setVisible(false);

    // 9. Subtle Martial Law cold slate atmosphere tint
    this.martialOverlay = this.add
      .rectangle(0, 0, 4000, 4000, 0x162536, 0)
      .setScrollFactor(0)
      .setDepth(1500);

    // 10. Input: Keyboard + Tap/Click to Walk
    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.wasd = {
        W: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        A: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        S: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        D: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        E: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
      };
      this.wasd.E.on('down', () => {
        if (this.nearestStation && gameStore.getSnapshot().screen === 'playing' && !gameStore.getSnapshot().activeModal) {
          gameStore.openModal(this.nearestStation.id);
        }
      });
    }

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      const snap = gameStore.getSnapshot();
      if (snap.screen !== 'playing' || snap.activeModal) return;
      if (currentlyOver.length > 0) return; // Handled by station click
      const wp = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      this.moveTarget = {
        x: Phaser.Math.Clamp(wp.x, 110, WORLD_W - 110),
        y: Phaser.Math.Clamp(wp.y, 260, WORLD_H - 120),
      };
      this.spawnWalkRipple(this.moveTarget.x, this.moveTarget.y);
    });

    // 11. Subscribe to GameStore events
    this.worldEffectHandler = (payload: WorldEffectPayload) => this.handleWorldEffect(payload);
    this.visitorArrivedHandler = () => this.spawnVisitorAtGate();
    this.visitorClearedHandler = () => this.dismissVisitorAtGate();
    this.stateChangedHandler = () => this.syncAtmosphere();

    gameStore.on('worldEffect', this.worldEffectHandler);
    gameStore.on('visitorArrived', this.visitorArrivedHandler);
    gameStore.on('visitorCleared', this.visitorClearedHandler);
    gameStore.on('stateChanged', this.stateChangedHandler);

    // 12. Responsive camera zoom & layout
    this.resizeHandler = () => this.updateCameraLayout();
    this.scale.on('resize', this.resizeHandler);
    this.updateCameraLayout();

    this.events.once('shutdown', () => {
      if (this.resizeHandler) this.scale.off('resize', this.resizeHandler);
      if (this.worldEffectHandler) gameStore.off('worldEffect', this.worldEffectHandler);
      if (this.visitorArrivedHandler) gameStore.off('visitorArrived', this.visitorArrivedHandler);
      if (this.visitorClearedHandler) gameStore.off('visitorCleared', this.visitorClearedHandler);
      if (this.stateChangedHandler) gameStore.off('stateChanged', this.stateChangedHandler);
    });

    // Notify UI that Phaser scene and assets are ready!
    this.game.events.emit('shipyard-ready');
  }

  private drawShipyardGroundDetails(): void {
    const g = this.add.graphics().setDepth(5);

    // Baltic Harbor Water in South-West corner
    g.fillStyle(0x274156, 0.92);
    g.fillRect(0, 815, 760, 230);
    g.lineStyle(6, 0x3b4852, 1);
    g.lineBetween(0, 815, 760, 815);
    g.lineBetween(760, 815, 760, 1045);

    // Subtle harbor ripples
    g.lineStyle(2, 0x4f7591, 0.45);
    for (let i = 0; i < 8; i++) {
      g.lineBetween(60 + i * 85, 860 + (i % 3) * 45, 115 + i * 85, 860 + (i % 3) * 45);
    }

    // Courtyard central painted pathways connecting stations
    g.lineStyle(3, 0xdfa628, 0.28);
    g.strokeRoundedRect(290, 275, 1020, 480, 18);

    // Cross-courtyard subtle guide lines
    g.lineStyle(2, 0xefe6d5, 0.18);
    g.lineBetween(800, 300, 800, 720);
    g.lineBetween(430, 560, 1170, 560);

    // Outer perimeter brick/iron fence line along North road
    g.fillStyle(0x3a322d, 0.85);
    g.fillRect(0, 145, 680, 14);
    g.fillRect(920, 145, 680, 14);
  }

  private createAnimatedChar(
    x: number,
    y: number,
    animKey: string,
    fallbackKey: string,
  ): Phaser.GameObjects.Sprite {
    const hasAnim = this.anims.exists(animKey);
    const initialTex = hasAnim ? `${animKey}__f000` : fallbackKey;
    const sprite = this.add.sprite(x, y, initialTex);
    if (hasAnim) {
      const origin = this.animOrigins.get(animKey) ?? [0.5, 0.9844];
      sprite.setOrigin(origin[0], origin[1]);
      sprite.play(animKey);
    } else {
      sprite.setOrigin(0.5, 0.95);
    }
    return sprite;
  }

  private playCharAnim(sprite: Phaser.GameObjects.Sprite, animKey: string): void {
    if (!this.anims.exists(animKey)) return;
    if (sprite.anims.currentAnim?.key === animKey) return;
    const origin = this.animOrigins.get(animKey) ?? [0.5, 0.9844];
    sprite.setOrigin(origin[0], origin[1]);
    sprite.play(animKey);
  }

  private createStation(
    id: StationId,
    label: string,
    textureKey: string,
    x: number,
    y: number,
    interactX: number,
    interactY: number,
    scale: number,
  ): void {
    const ring = this.add
      .circle(interactX, interactY, 34, 0xdfa628, 0.15)
      .setStrokeStyle(2, 0xdfa628, 0.65)
      .setDepth(20);

    const sprite = this.add
      .image(x, y, textureKey)
      .setScale(scale)
      .setDepth(Math.round(y))
      .setInteractive({ useHandCursor: true });

    // Diegetic wooden/newsprint station plaque
    const labelText = this.add
      .text(0, 0, label, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '12px',
        color: '#1e1b18',
      })
      .setOrigin(0.5);

    const padW = labelText.width + 18;
    const padH = 24;
    const plate = this.add
      .rectangle(0, 0, padW, padH, 0xefe6d5, 0.94)
      .setStrokeStyle(2, 0x1e1b18);

    const badge = this.add.container(x, y + (textureKey === 'demand_board' ? 68 : 96), [plate, labelText]);
    badge.setDepth(1200);

    let alertDot: Phaser.GameObjects.Arc | undefined;
    if (id === 'gate') {
      alertDot = this.add.circle(padW / 2 - 2, -padH / 2 + 2, 7, 0xb82925).setStrokeStyle(2, 0xffffff).setVisible(false);
      badge.add(alertDot);
    }

    sprite.on('pointerdown', () => {
      const snap = gameStore.getSnapshot();
      if (snap.screen !== 'playing' || snap.activeModal) return;
      const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, interactX, interactY);
      if (dist < 130) {
        gameStore.openModal(id);
      } else {
        this.moveTarget = { x: interactX, y: interactY, openStation: id };
        this.spawnWalkRipple(interactX, interactY);
      }
    });

    sprite.on('pointerover', () => {
      ring.setFillStyle(0xdfa628, 0.34);
    });
    sprite.on('pointerout', () => {
      ring.setFillStyle(0xdfa628, 0.15);
    });

    this.stations.push({ id, label, x, y, interactX, interactY, sprite, ring, badge, alertDot });
  }

  private spawnWorkerNpc(x: number, y: number): void {
    const sprite = this.createAnimatedChar(x, y, 'worker_idle', 'worker_static');
    sprite.setDepth(Math.round(y));
    this.workers.push({
      sprite,
      homeX: x,
      homeY: y,
      targetX: x,
      targetY: y,
      waitTimer: 1.5 + Math.random() * 4,
      speed: 52 + Math.random() * 18,
    });
  }

  private spawnVisitorAtGate(): void {
    this.dismissVisitorAtGate();
    const gateStation = this.stations.find((s) => s.id === 'gate');
    if (gateStation?.alertDot) gateStation.alertDot.setVisible(true);

    const sprite = this.createAnimatedChar(800, 120, 'visitor_walk', 'visitor_static');
    sprite.setDepth(280);
    this.visitorSprite = sprite;

    this.tweens.add({
      targets: sprite,
      y: 295,
      x: 845,
      duration: 1800,
      ease: 'Sine.easeOut',
      onComplete: () => {
        if (!this.visitorSprite) return;
        this.playCharAnim(this.visitorSprite, 'visitor_idle');
        this.visitorAlert = this.add
          .text(845, 200, '!', {
            fontFamily: 'SpaceMono, monospace',
            fontSize: '18px',
            color: '#fff8ef',
            backgroundColor: '#b82925',
            padding: { x: 8, y: 2 },
          })
          .setOrigin(0.5)
          .setDepth(1300);
        this.tweens.add({
          targets: this.visitorAlert,
          y: 192,
          duration: 500,
          yoyo: true,
          repeat: -1,
        });
      },
    });
  }

  private dismissVisitorAtGate(): void {
    const gateStation = this.stations.find((s) => s.id === 'gate');
    if (gateStation?.alertDot) gateStation.alertDot.setVisible(false);
    if (this.visitorAlert) {
      this.visitorAlert.destroy();
      this.visitorAlert = null;
    }
    if (this.visitorSprite) {
      const departing = this.visitorSprite;
      this.visitorSprite = null;
      this.playCharAnim(departing, 'visitor_walk');
      this.tweens.add({
        targets: departing,
        y: 110,
        alpha: 0,
        duration: 900,
        onComplete: () => departing.destroy(),
      });
    }
  }

  private spawnWalkRipple(x: number, y: number): void {
    const c = this.add.circle(x, y, 8, 0xdfa628, 0.15).setStrokeStyle(2, 0xdfa628, 0.9).setDepth(30);
    this.tweens.add({
      targets: c,
      scale: 2.8,
      alpha: 0,
      duration: 360,
      onComplete: () => c.destroy(),
    });
  }

  private handleWorldEffect(payload: WorldEffectPayload): void {
    const station = payload.station ? this.stations.find((s) => s.id === payload.station) : undefined;
    const fx = station ? station.x : this.player.x;
    const fy = station ? station.y - 30 : this.player.y - 60;

    if (payload.text) {
      const color =
        payload.type === 'smuggle_fail' || payload.type === 'vet_bad' ? '#ff6b6b' : '#ffe082';
      const floater = this.add
        .text(fx, fy, payload.text, {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '15px',
          color,
          stroke: '#1e1b18',
          strokeThickness: 4,
        })
        .setOrigin(0.5)
        .setDepth(2100);
      this.tweens.add({
        targets: floater,
        y: fy - 48,
        alpha: 0,
        duration: 1350,
        ease: 'Cubic.easeOut',
        onComplete: () => floater.destroy(),
      });
    }

    // Visual burst particles (leaflets or musical notes)
    if (payload.type === 'print' || payload.type === 'concert' || payload.type === 'demand') {
      const count = payload.type === 'concert' ? 8 : 5;
      for (let i = 0; i < count; i++) {
        const sym = payload.type === 'concert' ? '♪' : payload.type === 'demand' ? '★' : '▤';
        const p = this.add
          .text(fx + Phaser.Math.Between(-30, 30), fy, sym, {
            fontSize: '18px',
            color: payload.type === 'demand' ? '#b82925' : '#efe6d5',
            stroke: '#1e1b18',
            strokeThickness: 3,
          })
          .setOrigin(0.5)
          .setDepth(2050);
        this.tweens.add({
          targets: p,
          x: p.x + Phaser.Math.Between(-55, 55),
          y: p.y - Phaser.Math.Between(45, 95),
          alpha: 0,
          duration: 900 + i * 90,
          onComplete: () => p.destroy(),
        });
      }
    }
  }

  private syncAtmosphere(): void {
    const snap = gameStore.getSnapshot();
    const isMartial = snap.era === 'martial_law';
    for (const guard of this.militiaSprites) {
      guard.setVisible(isMartial || snap.provocation >= 65);
    }
    const targetAlpha = isMartial ? 0.16 : snap.provocation > 75 ? 0.12 : 0;
    this.martialOverlay.setFillStyle(snap.provocation > 75 ? 0x5c1818 : 0x162536, targetAlpha);
  }

  public walkToStation(stationId: StationId): void {
    const st = this.stations.find((s) => s.id === stationId);
    if (!st) {
      gameStore.openModal(stationId);
      return;
    }
    const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, st.interactX, st.interactY);
    if (dist < 140) {
      gameStore.openModal(stationId);
    } else {
      this.moveTarget = { x: st.interactX, y: st.interactY, openStation: stationId };
      this.spawnWalkRipple(st.interactX, st.interactY);
    }
  }

  private updateCameraLayout(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    const zoom = Phaser.Math.Clamp(Math.min(w / 1080, h / 680), 0.72, 1.12);
    this.cameras.main.setZoom(zoom);
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    const snap = gameStore.getSnapshot();

    // Update simulation clock
    gameStore.tick(dt);

    // Update ambient shipyard workers
    this.updateWorkers(dt);

    if (snap.screen !== 'playing' || snap.activeModal) {
      this.setPlayerIdle();
      this.promptText.setVisible(false);
      return;
    }

    // Player movement (WASD / Arrows / Click-to-walk)
    const speed = 215;
    let vx = 0;
    let vy = 0;

    if (this.cursors?.left.isDown || this.wasd?.A.isDown) vx -= 1;
    if (this.cursors?.right.isDown || this.wasd?.D.isDown) vx += 1;
    if (this.cursors?.up.isDown || this.wasd?.W.isDown) vy -= 1;
    if (this.cursors?.down.isDown || this.wasd?.S.isDown) vy += 1;

    if (vx !== 0 || vy !== 0) {
      this.moveTarget = null;
      const len = Math.hypot(vx, vy);
      vx = (vx / len) * speed;
      vy = (vy / len) * speed;
    } else if (this.moveTarget) {
      const dx = this.moveTarget.x - this.player.x;
      const dy = this.moveTarget.y - this.player.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 12) {
        const stationToOpen = this.moveTarget.openStation;
        this.moveTarget = null;
        if (stationToOpen) {
          gameStore.openModal(stationToOpen);
        }
      } else {
        vx = (dx / dist) * speed;
        vy = (dy / dist) * speed;
      }
    }

    if (vx !== 0 || vy !== 0) {
      this.player.x = Phaser.Math.Clamp(this.player.x + vx * dt, 90, WORLD_W - 90);
      this.player.y = Phaser.Math.Clamp(this.player.y + vy * dt, 250, WORLD_H - 95);
      this.player.setDepth(Math.round(this.player.y));
      this.playerShadow.setPosition(this.player.x, this.player.y - 2).setDepth(Math.round(this.player.y) - 1);
      if (vx < -5) this.player.setFlipX(true);
      else if (vx > 5) this.player.setFlipX(false);

      if (this.playerAnimState !== 'walk') {
        this.playerAnimState = 'walk';
        this.playCharAnim(this.player, 'negotiator_walk');
      }
      gameStore.setPlayerPosition(this.player.x, this.player.y);
    } else {
      this.setPlayerIdle();
    }

    // Check nearest station for proximity prompt
    let closest: StationNode | null = null;
    let bestDist = 115;
    for (const st of this.stations) {
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, st.interactX, st.interactY);
      if (d < bestDist) {
        bestDist = d;
        closest = st;
      }
    }
    this.nearestStation = closest;
    if (closest) {
      this.promptText
        .setText(`[E] ${closest.label}`)
        .setPosition(closest.interactX, closest.interactY - 46)
        .setVisible(true);
    } else {
      this.promptText.setVisible(false);
    }
  }

  private setPlayerIdle(): void {
    if (this.playerAnimState !== 'idle') {
      this.playerAnimState = 'idle';
      this.playCharAnim(this.player, 'negotiator_idle');
    }
  }

  private updateWorkers(dt: number): void {
    for (const w of this.workers) {
      const dx = w.targetX - w.sprite.x;
      const dy = w.targetY - w.sprite.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 6) {
        w.sprite.x += (dx / dist) * w.speed * dt;
        w.sprite.y += (dy / dist) * w.speed * dt;
        w.sprite.setDepth(Math.round(w.sprite.y));
        if (dx < -2) w.sprite.setFlipX(true);
        else if (dx > 2) w.sprite.setFlipX(false);
        this.playCharAnim(w.sprite, 'worker_walk');
      } else {
        this.playCharAnim(w.sprite, 'worker_idle');
        w.waitTimer -= dt;
        if (w.waitTimer <= 0) {
          w.waitTimer = 2.5 + Math.random() * 4.5;
          w.targetX = Phaser.Math.Clamp(w.homeX + Phaser.Math.Between(-65, 65), 140, WORLD_W - 140);
          w.targetY = Phaser.Math.Clamp(w.homeY + Phaser.Math.Between(-35, 35), 290, 790);
        }
      }
    }
  }
}
