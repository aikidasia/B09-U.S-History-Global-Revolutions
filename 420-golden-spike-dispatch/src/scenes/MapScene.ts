import Phaser from 'phaser';
import {
  BONUS_EVENT_TEMPLATES,
  CP_INITIAL_GRANITE,
  CP_MOUNTAIN_SEGMENTS,
  CP_STATIONS,
  CP_SWITCH_SEGMENT,
  CP_WAYPOINTS,
  createInitialDials,
  GAME_BALANCE,
  PROMONTORY_POS,
  UP_STATIONS,
  UP_SWITCH_SEGMENT,
  UP_WAYPOINTS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../config';
import {
  BonusEvent,
  GameStateSnapshot,
  LineId,
  ScreenMode,
  TimeZoneDial,
  ToolId,
  TrackSegment,
  TrainEntity,
  Vec2,
} from '../types';
import { GameAudio } from '../audio';

export interface SceneHooks {
  audio: GameAudio;
  onSyncUI: (state: GameStateSnapshot, dials: TimeZoneDial[], cooldowns: { cp: number; up: number }) => void;
  onAlert: (msg: string, variant?: 'info' | 'danger' | 'bonus', durationMs?: number) => void;
  onGameEnded: (victory: boolean, score: number, elapsedSec: number) => void;
}

interface FloatingCallout {
  text: Phaser.GameObjects.Text;
  age: number;
  maxAge: number;
}

interface SteamPuff {
  circle: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
}

export class MapScene extends Phaser.Scene {
  private hooks!: SceneHooks;

  // Simulation state
  private screenMode: ScreenMode = 'title';
  private score = 0;
  private morale = GAME_BALANCE.initialMorale;
  private elapsedSec = 0;
  private cpSupply = GAME_BALANCE.initialSupply;
  private upSupply = GAME_BALANCE.initialSupply;
  private dynamite = GAME_BALANCE.initialDynamite;
  private timber = GAME_BALANCE.initialTimber;
  private activeTool: ToolId = 'auto';
  private cpSwitchOpen = true;
  private upSwitchOpen = true;
  private dialsOpen = false;
  private dials: TimeZoneDial[] = createInitialDials();
  private cpCooldown = 0;
  private upCooldown = 0;
  private blizzardTimer = 0;
  private nextAvalancheTimer = 11;
  private nextGaugeTimer = 15;
  private nextBonusTimer = 18;
  private nextTimetableWarnTimer = 24;
  private nextTrainId = 1;
  private nextBonusId = 1;
  private uiSyncAccum = 0;

  private segments: TrackSegment[] = [];
  private trains: TrainEntity[] = [];
  private activeBonus: BonusEvent | null = null;
  private pointerWorld: Vec2 = { x: PROMONTORY_POS.x, y: PROMONTORY_POS.y };

  // Display objects
  private mapBg!: Phaser.GameObjects.Image;
  private trackGfx!: Phaser.GameObjects.Graphics;
  private overlayGfx!: Phaser.GameObjects.Graphics;
  private segmentSprites: Map<string, { rock?: Phaser.GameObjects.Image; snow?: Phaser.GameObjects.Image; shed?: Phaser.GameObjects.Image }> = new Map();
  private trainSprites: Map<number, Phaser.GameObjects.Image> = new Map();
  private cpSwitchBadge!: Phaser.GameObjects.Container;
  private upSwitchBadge!: Phaser.GameObjects.Container;
  private cpSwitchLabel!: Phaser.GameObjects.Text;
  private upSwitchLabel!: Phaser.GameObjects.Text;
  private cpSwitchBg!: Phaser.GameObjects.Arc;
  private upSwitchBg!: Phaser.GameObjects.Arc;
  private bonusBannerContainer!: Phaser.GameObjects.Container;
  private bonusBannerText!: Phaser.GameObjects.Text;
  private bonusTimerText!: Phaser.GameObjects.Text;

  private callouts: FloatingCallout[] = [];
  private puffs: SteamPuff[] = [];
  private snowFlakes: Array<{ x: number; y: number; vx: number; vy: number; r: number }> = [];
  private steamEmitAccum = 0;

  private onResizeBound?: () => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public setHooks(hooks: SceneHooks): void {
    this.hooks = hooks;
  }

  public preload(): void {
    this.load.image('transcontinental_map', 'assets/backgrounds/transcontinental_map.png');
    this.load.image('loco_cp', 'assets/sprites/loco_cp.png');
    this.load.image('loco_up', 'assets/sprites/loco_up.png');
    this.load.image('depot', 'assets/sprites/depot.png');
    this.load.image('granite_rock', 'assets/sprites/granite_rock.png');
    this.load.image('snowdrift', 'assets/sprites/snowdrift.png');
    this.load.image('snowshed', 'assets/sprites/snowshed.png');
    this.load.image('promontory_arch', 'assets/sprites/promontory_arch.png');
  }

  public create(): void {
    // Reset collections on create/restart
    this.segmentSprites.clear();
    this.trainSprites.clear();
    this.callouts = [];
    this.puffs = [];
    this.snowFlakes = [];

    // Background map fitted to logical 1280x720 world
    this.mapBg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'transcontinental_map');
    this.mapBg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
    this.mapBg.setDepth(0);

    // Subtle vintage vignette border graphics
    const frameGfx = this.add.graphics().setDepth(1);
    frameGfx.lineStyle(4, 0x8c6520, 0.55);
    frameGfx.strokeRect(8, 8, WORLD_WIDTH - 16, WORLD_HEIGHT - 16);

    // Track & overlay graphics layers
    this.trackGfx = this.add.graphics().setDepth(3);
    this.overlayGfx = this.add.graphics().setDepth(16);

    // Region cartographic labels (subtle vintage ink on map)
    this.createMapLabel(112, 468, 'SACRAMENTO', '#fff3d6');
    this.createMapLabel(344, 244, 'SIERRA NEVADA', '#eef6ff');
    this.createMapLabel(640, 272, 'PROMONTORY SUMMIT', '#ffe599');
    this.createMapLabel(960, 266, 'GREAT PLAINS', '#fff3d6');
    this.createMapLabel(1168, 468, 'OMAHA', '#fff3d6');

    // Depots (clickable to dispatch supply trains!)
    const cpDepot = this.add.image(CP_WAYPOINTS[0].x, CP_WAYPOINTS[0].y, 'depot').setDepth(6);
    cpDepot.setScale(0.36);
    cpDepot.setInteractive({ useHandCursor: true });
    cpDepot.on('pointerdown', () => {
      if (this.screenMode === 'playing') this.dispatchTrain('cp');
    });

    const upDepot = this.add.image(UP_WAYPOINTS[0].x, UP_WAYPOINTS[0].y, 'depot').setDepth(6);
    upDepot.setScale(0.36).setFlipX(true);
    upDepot.setInteractive({ useHandCursor: true });
    upDepot.on('pointerdown', () => {
      if (this.screenMode === 'playing') this.dispatchTrain('up');
    });

    // Promontory Summit Golden Spike Pavilion
    const promontory = this.add.image(PROMONTORY_POS.x, PROMONTORY_POS.y, 'promontory_arch').setDepth(6);
    promontory.setScale(0.42);

    // Siding Switches (clickable to hold/release supply trains for pacing)
    this.createSwitchControls();

    // Bonus Event floating map banner
    this.bonusBannerContainer = this.add.container(0, 0).setDepth(22).setVisible(false);
    const bBg = this.add.rectangle(0, 0, 178, 40, 0x3b230d, 0.94).setStrokeStyle(2, 0xf2cb6e);
    this.bonusBannerText = this.add.text(0, -8, '', {
      fontFamily: 'Spectral, serif',
      fontSize: '12px',
      fontStyle: 'bold',
      color: '#fef08a',
    }).setOrigin(0.5);
    this.bonusTimerText = this.add.text(0, 9, '', {
      fontFamily: 'SpaceMono, monospace',
      fontSize: '11px',
      color: '#ffffff',
    }).setOrigin(0.5);
    this.bonusBannerContainer.add([bBg, this.bonusBannerText, this.bonusTimerText]);

    // Initialize snow particles pool for Sierra blizzards
    for (let i = 0; i < 42; i++) {
      this.snowFlakes.push({
        x: Phaser.Math.Between(140, 520),
        y: Phaser.Math.Between(180, 520),
        vx: Phaser.Math.FloatBetween(-28, -10),
        vy: Phaser.Math.FloatBetween(35, 70),
        r: Phaser.Math.FloatBetween(1.8, 3.6),
      });
    }

    // Build initial simulation state
    this.resetSimulation('title');

    // Map click/tap handler for obstacles, gauges, and snowsheds
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      this.pointerWorld.x = pointer.worldX;
      this.pointerWorld.y = pointer.worldY;
    });

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.pointerWorld.x = pointer.worldX;
      this.pointerWorld.y = pointer.worldY;
      if (this.screenMode !== 'playing' || this.dialsOpen) return;
      this.handleMapClick(pointer.worldX, pointer.worldY);
    });

    // Responsive camera framing
    this.updateCameraLayout();
    this.onResizeBound = () => this.updateCameraLayout();
    this.scale.on('resize', this.onResizeBound);
    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
    });
  }

  private createMapLabel(x: number, y: number, text: string, color: string): void {
    this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color,
        stroke: '#24140a',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(5);
  }

  private createSwitchControls(): void {
    const cpPt = CP_WAYPOINTS[CP_SWITCH_SEGMENT];
    this.cpSwitchBg = this.add.circle(0, 0, 17, 0x1e6b3a, 0.95).setStrokeStyle(2.5, 0xf2cb6e);
    this.cpSwitchLabel = this.add
      .text(0, 0, 'GO', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '11px',
        color: '#ffffff',
      })
      .setOrigin(0.5);
    const cpCap = this.add
      .text(0, 24, 'CP Switch', {
        fontFamily: 'Spectral, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fff4d2',
        stroke: '#201107',
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    this.cpSwitchBadge = this.add.container(cpPt.x, cpPt.y + 44, [this.cpSwitchBg, this.cpSwitchLabel, cpCap]).setDepth(18);
    this.cpSwitchBg.setInteractive({ useHandCursor: true }).on('pointerdown', (_p: unknown, _x: unknown, _y: unknown, event: Phaser.Types.Input.EventData) => {
      event.stopPropagation();
      if (this.screenMode !== 'playing') return;
      this.cpSwitchOpen = !this.cpSwitchOpen;
      this.updateSwitchVisuals();
      this.hooks.audio.playSfx('ui');
      this.spawnCallout(cpPt.x, cpPt.y + 18, this.cpSwitchOpen ? 'CP Siding: GO' : 'CP Siding: HOLD', this.cpSwitchOpen ? '#86efac' : '#fde047');
    });

    const upPt = UP_WAYPOINTS[UP_SWITCH_SEGMENT];
    this.upSwitchBg = this.add.circle(0, 0, 17, 0x1e6b3a, 0.95).setStrokeStyle(2.5, 0xf2cb6e);
    this.upSwitchLabel = this.add
      .text(0, 0, 'GO', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '11px',
        color: '#ffffff',
      })
      .setOrigin(0.5);
    const upCap = this.add
      .text(0, 24, 'UP Switch', {
        fontFamily: 'Spectral, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fff4d2',
        stroke: '#201107',
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    this.upSwitchBadge = this.add.container(upPt.x, upPt.y + 44, [this.upSwitchBg, this.upSwitchLabel, upCap]).setDepth(18);
    this.upSwitchBg.setInteractive({ useHandCursor: true }).on('pointerdown', (_p: unknown, _x: unknown, _y: unknown, event: Phaser.Types.Input.EventData) => {
      event.stopPropagation();
      if (this.screenMode !== 'playing') return;
      this.upSwitchOpen = !this.upSwitchOpen;
      this.updateSwitchVisuals();
      this.hooks.audio.playSfx('ui');
      this.spawnCallout(upPt.x, upPt.y + 18, this.upSwitchOpen ? 'UP Siding: GO' : 'UP Siding: HOLD', this.upSwitchOpen ? '#86efac' : '#fde047');
    });
  }

  private updateSwitchVisuals(): void {
    this.cpSwitchBg.setFillStyle(this.cpSwitchOpen ? 0x1e6b3a : 0xb45309, 0.95);
    this.cpSwitchLabel.setText(this.cpSwitchOpen ? 'GO' : 'HOLD');
    this.upSwitchBg.setFillStyle(this.upSwitchOpen ? 0x1e6b3a : 0xb45309, 0.95);
    this.upSwitchLabel.setText(this.upSwitchOpen ? 'GO' : 'HOLD');
  }

  private updateCameraLayout(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Fit 1280x720 world cleanly inside viewport while preserving full corridor visibility
    const scaleX = vw / WORLD_WIDTH;
    const scaleY = vh / WORLD_HEIGHT;
    const zoom = Math.max(scaleX, scaleY) * 0.96;
    const fitZoom = Math.min(scaleX, scaleY);
    // Blend so we don't crop depots horizontally on narrow screens, nor leave huge letterboxes
    const chosenZoom = vw / vh > 1.55 ? Math.max(fitZoom, Math.min(zoom, scaleX * 1.02)) : fitZoom;

    cam.setZoom(chosenZoom);
    cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2);
  }

  public resetSimulation(mode: ScreenMode): void {
    // Clear existing sprites
    for (const pair of this.segmentSprites.values()) {
      pair.rock?.destroy();
      pair.snow?.destroy();
      pair.shed?.destroy();
    }
    this.segmentSprites.clear();

    for (const sp of this.trainSprites.values()) {
      sp.destroy();
    }
    this.trainSprites.clear();

    for (const c of this.callouts) c.text.destroy();
    this.callouts = [];
    for (const p of this.puffs) p.circle.destroy();
    this.puffs = [];

    this.screenMode = mode;
    this.score = 0;
    this.morale = GAME_BALANCE.initialMorale;
    this.elapsedSec = 0;
    this.cpSupply = GAME_BALANCE.initialSupply;
    this.upSupply = GAME_BALANCE.initialSupply;
    this.dynamite = GAME_BALANCE.initialDynamite;
    this.timber = GAME_BALANCE.initialTimber;
    this.activeTool = 'auto';
    this.cpSwitchOpen = true;
    this.upSwitchOpen = true;
    this.dialsOpen = false;
    this.dials = createInitialDials();
    this.cpCooldown = 0;
    this.upCooldown = 0;
    this.blizzardTimer = 0;
    this.nextAvalancheTimer = 11;
    this.nextGaugeTimer = 15;
    this.nextBonusTimer = 17;
    this.nextTimetableWarnTimer = 26;
    this.trains = [];
    this.activeBonus = null;
    this.bonusBannerContainer?.setVisible(false);

    this.segments = [];
    this.buildLineSegments('cp', CP_WAYPOINTS);
    this.buildLineSegments('up', UP_WAYPOINTS);

    // Give each side 1 built starter segment so player can immediately dispatch supply trains!
    const cpFirst = this.getSegment('cp', 0);
    const upFirst = this.getSegment('up', 0);
    if (cpFirst) {
      cpFirst.built = true;
      cpFirst.buildProgress = 1;
    }
    if (upFirst) {
      upFirst.built = true;
      upFirst.buildProgress = 1;
    }

    this.syncSegmentSprites();
    this.updateSwitchVisuals();
    this.redrawWorld();
    this.emitUISync();
  }

  private buildLineSegments(line: LineId, pts: Vec2[]): void {
    const stations = line === 'cp' ? CP_STATIONS : UP_STATIONS;
    for (let i = 0; i < pts.length - 1; i++) {
      const start = pts[i];
      const end = pts[i + 1];
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const seg: TrackSegment = {
        id: `${line}_${i}`,
        line,
        index: i,
        start,
        end,
        mid: { x: (start.x + end.x) * 0.5, y: (start.y + end.y) * 0.5 },
        angle: Math.atan2(dy, dx),
        length: Math.hypot(dx, dy),
        isMountain: line === 'cp' && CP_MOUNTAIN_SEGMENTS.has(i),
        built: false,
        buildProgress: 0,
        hasGranite: line === 'cp' && CP_INITIAL_GRANITE.has(i),
        blastingTimer: 0,
        hasSnow: false,
        shovelingTimer: 0,
        hasSnowshed: false,
        badGauge: false,
        stationName: stations[i],
      };
      this.segments.push(seg);
    }
  }

  private getSegment(line: LineId, index: number): TrackSegment | undefined {
    return this.segments.find((s) => s.line === line && s.index === index);
  }

  private getBuiltCount(line: LineId): number {
    return this.segments.filter((s) => s.line === line && s.built).length;
  }

  private syncSegmentSprites(): void {
    for (const seg of this.segments) {
      let entry = this.segmentSprites.get(seg.id);
      if (!entry) {
        entry = {};
        this.segmentSprites.set(seg.id, entry);
      }

      // Granite rockface
      if (seg.hasGranite) {
        if (!entry.rock) {
          entry.rock = this.add.image(seg.mid.x, seg.mid.y, 'granite_rock').setDepth(9).setScale(0.24);
        }
        entry.rock.setVisible(true);
      } else if (entry.rock) {
        entry.rock.setVisible(false);
      }

      // Snowdrift
      if (seg.hasSnow) {
        if (!entry.snow) {
          entry.snow = this.add.image(seg.mid.x, seg.mid.y, 'snowdrift').setDepth(11).setScale(0.24);
        }
        entry.snow.setVisible(true);
      } else if (entry.snow) {
        entry.snow.setVisible(false);
      }

      // Timber snowshed
      if (seg.hasSnowshed) {
        if (!entry.shed) {
          entry.shed = this.add.image(seg.mid.x, seg.mid.y, 'snowshed').setDepth(8).setScale(0.25).setRotation(seg.angle);
        }
        entry.shed.setVisible(true);
      } else if (entry.shed) {
        entry.shed.setVisible(false);
      }
    }
  }

  public startGame(): void {
    this.hooks.audio.unlockAndStartBgm();
    this.hooks.audio.playSfx('whistle', { volume: 0.7 });
    this.resetSimulation('playing');
    this.hooks.onAlert('Survey underway! Click granite to blast, and send supply trains to both crews.', 'info', 5200);
  }

  public restartGame(): void {
    this.hooks.audio.unlockAndStartBgm();
    this.hooks.audio.playSfx('whistle', { volume: 0.7 });
    this.resetSimulation('playing');
    this.hooks.onAlert('New survey launched! Link Sacramento & Omaha and unify the 4 time zones.', 'info', 4800);
  }

  public togglePause(): void {
    if (this.screenMode === 'playing') {
      this.screenMode = 'paused';
      this.hooks.audio.playSfx('ui');
      this.emitUISync();
    } else if (this.screenMode === 'paused') {
      this.screenMode = 'playing';
      this.hooks.audio.playSfx('ui');
      this.emitUISync();
    }
  }

  public selectTool(tool: ToolId): void {
    this.activeTool = this.activeTool === tool ? 'auto' : tool;
    this.hooks.audio.playSfx('ui');
    if (this.activeTool === 'snowshed') {
      this.hooks.onAlert('Snowshed Tool active: Click any built Sierra mountain segment (2 Timber).', 'info', 3400);
    }
    this.emitUISync();
  }

  public setDialsOpen(open: boolean): void {
    if (this.screenMode !== 'playing' && this.screenMode !== 'paused') return;
    this.dialsOpen = open;
    this.hooks.audio.playSfx('dial');
    this.emitUISync();
  }

  public adjustDial(id: TimeZoneDial['id'], deltaMinutes: number): void {
    const dial = this.dials.find((d) => d.id === id);
    if (!dial || dial.locked) return;
    dial.currentMinutes = ((dial.currentMinutes + deltaMinutes) % 1440 + 1440) % 1440;
    this.hooks.audio.playSfx('dial');
    this.checkDialLock(dial);
    this.emitUISync();
  }

  public snapDial(id: TimeZoneDial['id']): void {
    const dial = this.dials.find((d) => d.id === id);
    if (!dial || dial.locked) return;
    dial.currentMinutes = dial.targetMinutes;
    this.hooks.audio.playSfx('dial');
    this.checkDialLock(dial);
    this.emitUISync();
  }

  public alignAllDials(): void {
    for (const d of this.dials) {
      if (!d.locked) {
        d.currentMinutes = d.targetMinutes;
        this.checkDialLock(d);
      }
    }
    this.emitUISync();
  }

  private checkDialLock(dial: TimeZoneDial): void {
    if (dial.currentMinutes === dial.targetMinutes && !dial.locked) {
      dial.locked = true;
      this.score += 75;
      this.hooks.audio.playSfx('bonus', { volume: 0.7 });
      const allLocked = this.dials.every((d) => d.locked);
      if (allLocked) {
        this.score += 200;
        this.morale = Math.min(100, this.morale + 15);
        this.hooks.audio.playSfx('golden_spike', { volume: 0.85 });
        this.hooks.onAlert('All 4 National Time Zones Unified! +25% train speed & safe timetables!', 'bonus', 5500);
        this.checkVictory();
      }
    }
  }

  public dispatchTrain(line: LineId): boolean {
    if (this.screenMode !== 'playing') return false;
    if (line === 'cp' && this.cpCooldown > 0) return false;
    if (line === 'up' && this.upCooldown > 0) return false;
    if (this.getBuiltCount(line) === 0) return false;

    const startPt = line === 'cp' ? CP_WAYPOINTS[0] : UP_WAYPOINTS[0];
    const nextPt = line === 'cp' ? CP_WAYPOINTS[1] : UP_WAYPOINTS[1];
    const train: TrainEntity = {
      id: this.nextTrainId++,
      line,
      progress: 0.05,
      speed: GAME_BALANCE.trainSpeedSegPerSec,
      state: 'running',
      stallTimer: 0,
      delivered: false,
      x: startPt.x,
      y: startPt.y,
      angle: Math.atan2(nextPt.y - startPt.y, nextPt.x - startPt.x),
    };
    this.trains.push(train);

    const spriteKey = line === 'cp' ? 'loco_cp' : 'loco_up';
    const sp = this.add.image(train.x, train.y, spriteKey).setDepth(13).setScale(0.24);
    this.trainSprites.set(train.id, sp);

    if (line === 'cp') this.cpCooldown = GAME_BALANCE.supplyTrainCooldownSec;
    else this.upCooldown = GAME_BALANCE.supplyTrainCooldownSec;

    this.hooks.audio.playSfx('whistle', { volume: 0.65 });
    this.spawnCallout(startPt.x, startPt.y - 34, line === 'cp' ? 'CP Supply Dispatched!' : 'UP Supply Dispatched!', '#fde68a');
    this.emitUISync();
    return true;
  }

  private handleMapClick(wx: number, wy: number): void {
    // Find nearest segment within tap radius
    let nearest: TrackSegment | null = null;
    let bestDist = 48;
    for (const seg of this.segments) {
      const d = Phaser.Math.Distance.Between(wx, wy, seg.mid.x, seg.mid.y);
      if (d < bestDist) {
        bestDist = d;
        nearest = seg;
      }
    }
    if (!nearest) return;

    // 1. Snowshed placement if snowshed tool explicitly selected
    if (this.activeTool === 'snowshed') {
      if (nearest.isMountain && nearest.built && !nearest.hasSnowshed && !nearest.hasSnow) {
        if (this.timber >= GAME_BALANCE.snowshedTimberCost) {
          this.timber -= GAME_BALANCE.snowshedTimberCost;
          nearest.hasSnowshed = true;
          this.score += 45;
          this.hooks.audio.playSfx('hammer');
          this.syncSegmentSprites();
          this.spawnCallout(nearest.mid.x, nearest.mid.y - 24, 'Timber Snowshed Built! +45', '#a7f3d0');
          this.emitUISync();
        } else {
          this.hooks.onAlert('Need 2 Timber! Send a Union Pacific supply train for more timber.', 'danger', 3200);
        }
        return;
      }
    }

    // 2. Smart-click or matching tool for Granite Blasting
    if (nearest.hasGranite && nearest.blastingTimer <= 0 && (this.activeTool === 'auto' || this.activeTool === 'dynamite')) {
      if (this.dynamite >= GAME_BALANCE.dynamiteCost) {
        this.dynamite -= GAME_BALANCE.dynamiteCost;
        nearest.blastingTimer = GAME_BALANCE.blastingDurationSec;
        this.hooks.audio.playSfx('ui');
        this.spawnCallout(nearest.mid.x, nearest.mid.y - 24, 'Fuse Lit!', '#fb923c');
        this.emitUISync();
      } else {
        this.hooks.onAlert('Out of Dynamite! Send a Central Pacific supply train to restock.', 'danger', 3200);
      }
      return;
    }

    // 3. Smart-click or matching tool for Avalanche Snowdrift clearance
    if (nearest.hasSnow && nearest.shovelingTimer <= 0 && (this.activeTool === 'auto' || this.activeTool === 'shovel')) {
      nearest.shovelingTimer = GAME_BALANCE.shovelingDurationSec;
      this.hooks.audio.playSfx('shovel');
      this.spawnCallout(nearest.mid.x, nearest.mid.y - 24, 'Clearing Snow...', '#bae6fd');
      this.emitUISync();
      return;
    }

    // 4. Smart-click or matching tool for Rail-Gauge Standardization
    if (nearest.badGauge && (this.activeTool === 'auto' || this.activeTool === 'gauge')) {
      nearest.badGauge = false;
      this.score += 35;
      this.hooks.audio.playSfx('wrench');
      this.spawnCallout(nearest.mid.x, nearest.mid.y - 24, '4\'8.5" Standard Gauge! +35', '#86efac');
      this.emitUISync();
      return;
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    if (this.screenMode === 'playing') {
      this.stepSimulation(dt);
    } else {
      // Gentle idle animations on title/victory
      this.updateVisualEffects(dt);
      this.redrawWorld();
    }
  }

  public stepSimulation(dt: number): void {
    if (this.screenMode !== 'playing') return;

    this.elapsedSec += dt;
    this.cpCooldown = Math.max(0, this.cpCooldown - dt);
    this.upCooldown = Math.max(0, this.upCooldown - dt);

    // 1. Advance active dynamite fuses & snow shoveling
    for (const seg of this.segments) {
      if (seg.blastingTimer > 0) {
        seg.blastingTimer -= dt;
        if (seg.blastingTimer <= 0) {
          seg.blastingTimer = 0;
          seg.hasGranite = false;
          this.score += 50;
          this.hooks.audio.playSfx('dynamite');
          this.cameras.main?.shake(220, 0.008);
          this.spawnExplosionParticles(seg.mid.x, seg.mid.y, 0xf97316);
          this.spawnCallout(seg.mid.x, seg.mid.y - 26, 'Granite Blasted! +50', '#fdba74');
          this.syncSegmentSprites();
        }
      }

      if (seg.shovelingTimer > 0) {
        seg.shovelingTimer -= dt;
        if (seg.shovelingTimer <= 0) {
          seg.shovelingTimer = 0;
          seg.hasSnow = false;
          this.score += 25;
          this.spawnExplosionParticles(seg.mid.x, seg.mid.y, 0xe0f2fe);
          this.spawnCallout(seg.mid.x, seg.mid.y - 24, 'Track Cleared! +25', '#bae6fd');
          this.syncSegmentSprites();
        }
      }
    }

    // 2. Crew track construction on both lines
    this.advanceCrew('cp', dt);
    this.advanceCrew('up', dt);

    // 3. Supply trains movement & pacing
    this.updateTrains(dt);

    // 4. Periodic Sierra Nevada Avalanches / Blizzards
    if (this.blizzardTimer > 0) {
      this.blizzardTimer = Math.max(0, this.blizzardTimer - dt);
    }
    this.nextAvalancheTimer -= dt;
    if (this.nextAvalancheTimer <= 0) {
      this.nextAvalancheTimer = GAME_BALANCE.avalancheIntervalSec;
      this.triggerAvalanche();
    }

    // 5. Periodic Rail-Gauge Standardization issues
    this.nextGaugeTimer -= dt;
    if (this.nextGaugeTimer <= 0) {
      this.nextGaugeTimer = GAME_BALANCE.gaugeIssueIntervalSec;
      this.triggerGaugeIssue();
    }

    // 6. Periodic Station Bonus Events
    if (this.activeBonus) {
      this.activeBonus.timeRemaining -= dt;
      if (this.activeBonus.timeRemaining <= 0) {
        this.activeBonus = null;
        this.bonusBannerContainer.setVisible(false);
      } else {
        this.bonusTimerText.setText(`${Math.ceil(this.activeBonus.timeRemaining)}s — Send Train!`);
      }
    } else {
      this.nextBonusTimer -= dt;
      if (this.nextBonusTimer <= 0) {
        this.nextBonusTimer = GAME_BALANCE.bonusEventIntervalSec;
        this.triggerBonusEvent();
      }
    }

    // 7. Chaotic Sun-Time Timetable Warning (until all 4 zones unified)
    const allUnified = this.dials.every((d) => d.locked);
    if (!allUnified && this.getBuiltCount('cp') + this.getBuiltCount('up') >= 8) {
      this.nextTimetableWarnTimer -= dt;
      if (this.nextTimetableWarnTimer <= 0) {
        this.nextTimetableWarnTimer = GAME_BALANCE.timetableWarningIntervalSec;
        this.morale = Math.max(0, this.morale - 6);
        this.hooks.onAlert('Timetable Conflict! Open Brass Time-Zone Dials [T] to unify sun-times! (-6 Morale)', 'danger', 5000);
      }
    }

    // 8. Check Loss / Victory
    if (this.morale <= 0) {
      this.screenMode = 'gameover';
      this.dialsOpen = false;
      this.hooks.onGameEnded(false, this.score, this.elapsedSec);
      this.emitUISync();
      return;
    }

    this.checkVictory();

    // 9. Visual updates
    this.updateVisualEffects(dt);
    this.redrawWorld();

    this.uiSyncAccum += dt;
    if (this.uiSyncAccum >= 0.12) {
      this.uiSyncAccum = 0;
      this.emitUISync();
    }
  }

  private advanceCrew(line: LineId, dt: number): void {
    const nextSeg = this.segments.find((s) => s.line === line && !s.built);
    if (!nextSeg) return;

    // Granite blocks Central Pacific crew until blasted
    if (nextSeg.hasGranite) return;

    const supply = line === 'cp' ? this.cpSupply : this.upSupply;
    if (supply <= 1) return;

    // Lay track!
    const rate = GAME_BALANCE.crewBuildRatePerSec * (line === 'up' ? 1.08 : 1.0);
    nextSeg.buildProgress += rate * dt;
    const drain = GAME_BALANCE.crewSupplyDrainPerSec * dt;
    if (line === 'cp') this.cpSupply = Math.max(0, this.cpSupply - drain);
    else this.upSupply = Math.max(0, this.upSupply - drain);

    if (nextSeg.buildProgress >= 1) {
      nextSeg.buildProgress = 1;
      nextSeg.built = true;
      this.score += 60;
      this.hooks.audio.playSfx('hammer', { volume: 0.65 });
      const tag = line === 'cp' ? 'CP Track Laid! +60' : 'UP Track Laid! +60';
      this.spawnCallout(nextSeg.mid.x, nextSeg.mid.y - 20, tag, '#fde68a');
      this.emitUISync();
    }
  }

  private updateTrains(dt: number): void {
    const speedMult = this.dials.every((d) => d.locked) ? GAME_BALANCE.unifiedSpeedMultiplier : 1.0;

    for (let i = this.trains.length - 1; i >= 0; i--) {
      const tr = this.trains[i];
      const builtCount = this.getBuiltCount(tr.line);
      const switchSeg = tr.line === 'cp' ? CP_SWITCH_SEGMENT : UP_SWITCH_SEGMENT;
      const switchOpen = tr.line === 'cp' ? this.cpSwitchOpen : this.upSwitchOpen;

      const segIdx = Math.min(Math.floor(tr.progress), Math.max(0, builtCount - 1));
      const curSeg = this.getSegment(tr.line, segIdx);

      // Check siding hold switch (only on outbound trip)
      if (!tr.delivered && !switchOpen && tr.progress >= switchSeg - 0.18 && tr.progress <= switchSeg + 0.12) {
        tr.state = 'holding';
      } else if (curSeg && (curSeg.hasSnow || curSeg.badGauge)) {
        // Stalled on snowdrift or crooked gauge!
        if (tr.state !== 'stalled') {
          tr.state = 'stalled';
          tr.stallTimer = 0;
          this.hooks.onAlert(
            curSeg.hasSnow ? 'Supply train stalled by avalanche! Click snowdrift to clear!' : 'Train stalled on crooked gauge! Click to standardize!',
            'danger',
            4000,
          );
        }
        tr.stallTimer += dt;
        if (tr.stallTimer >= 3.2) {
          tr.stallTimer = 0;
          this.morale = Math.max(0, this.morale - 7);
          this.spawnCallout(tr.x, tr.y - 22, 'Train Stalled! -7 Morale', '#fca5a5');
        }
      } else {
        tr.state = tr.delivered ? 'returning' : 'running';
      }

      if (tr.state === 'running') {
        tr.progress += tr.speed * speedMult * dt;

        // Check active bonus event delivery!
        if (
          this.activeBonus &&
          !this.activeBonus.completed &&
          this.activeBonus.line === tr.line &&
          Math.abs(tr.progress - (this.activeBonus.segmentIndex + 0.5)) < 0.45
        ) {
          this.activeBonus.completed = true;
          this.morale = Math.min(100, this.morale + 12);
          this.score += 175;
          this.dynamite += 1;
          this.timber += 2;
          this.hooks.audio.playSfx('bonus');
          this.spawnCallout(tr.x, tr.y - 28, `${this.activeBonus.title} +175!`, '#fef08a');
          this.hooks.onAlert(`${this.activeBonus.title} completed at ${this.activeBonus.stationName}! +12 Morale, +2 Timber, +1 Dynamite`, 'bonus', 4500);
          this.activeBonus = null;
          this.bonusBannerContainer.setVisible(false);
        }

        // Reached frontier crew camp -> deliver supplies!
        if (tr.progress >= builtCount - 0.05) {
          tr.progress = Math.max(0.05, builtCount - 0.05);
          tr.delivered = true;
          tr.state = 'returning';
          if (tr.line === 'cp') {
            this.cpSupply = Math.min(100, this.cpSupply + 46);
            this.dynamite = Math.min(12, this.dynamite + 1);
            this.timber = Math.min(14, this.timber + 1);
          } else {
            this.upSupply = Math.min(100, this.upSupply + 46);
            this.timber = Math.min(14, this.timber + 2);
          }
          this.morale = Math.min(100, this.morale + 3);
          this.score += 40;
          this.hooks.audio.playSfx('bonus', { volume: 0.5 });
          this.spawnCallout(tr.x, tr.y - 26, 'Supplies Delivered! +40', '#86efac');
        }
      } else if (tr.state === 'returning') {
        tr.progress -= tr.speed * speedMult * 1.15 * dt;
        if (tr.progress <= 0.05) {
          this.trainSprites.get(tr.id)?.destroy();
          this.trainSprites.delete(tr.id);
          this.trains.splice(i, 1);
          continue;
        }
      }

      // Compute world position & orientation along waypoints
      const pts = tr.line === 'cp' ? CP_WAYPOINTS : UP_WAYPOINTS;
      const idx = Math.max(0, Math.min(pts.length - 2, Math.floor(tr.progress)));
      const frac = Phaser.Math.Clamp(tr.progress - idx, 0, 1);
      const a = pts[idx];
      const b = pts[idx + 1];
      tr.x = Phaser.Math.Linear(a.x, b.x, frac);
      tr.y = Phaser.Math.Linear(a.y, b.y, frac);
      tr.angle = Math.atan2(b.y - a.y, b.x - a.x);

      const sp = this.trainSprites.get(tr.id);
      if (sp) {
        sp.setPosition(tr.x, tr.y);
        // loco_cp faces right (0 rad); loco_up faces left (PI rad)
        const baseRot = tr.line === 'cp' ? tr.angle : tr.angle - Math.PI;
        sp.setRotation(tr.delivered ? baseRot + Math.PI : baseRot);
        if (tr.state === 'stalled') {
          sp.setTint(0xff9999);
        } else if (tr.state === 'holding') {
          sp.setTint(0xfde047);
        } else {
          sp.clearTint();
        }
      }
    }
  }

  private triggerAvalanche(): void {
    const candidates = this.segments.filter((s) => s.isMountain && s.built && !s.hasSnow);
    if (candidates.length === 0) return;

    const target = candidates[Math.floor(Math.random() * candidates.length)];
    this.blizzardTimer = 5.5;
    this.hooks.audio.playSfx('avalanche', { volume: 0.75 });
    this.cameras.main?.shake(260, 0.006);

    if (target.hasSnowshed) {
      // Deflected harmlessly!
      this.score += 35;
      this.spawnExplosionParticles(target.mid.x, target.mid.y, 0xe0f2fe);
      this.spawnCallout(target.mid.x, target.mid.y - 26, 'Snowshed Deflected Avalanche! +35', '#a7f3d0');
      this.hooks.onAlert('Sierra Blizzard! Your Timber Snowshed deflected the avalanche harmlessly! (+35)', 'bonus', 4200);
    } else {
      target.hasSnow = true;
      this.syncSegmentSprites();
      this.spawnExplosionParticles(target.mid.x, target.mid.y, 0xffffff);
      this.hooks.onAlert('Avalanche in the Sierra Nevada! Click the snowdrift to clear tracks!', 'danger', 4500);
    }
  }

  private triggerGaugeIssue(): void {
    const candidates = this.segments.filter((s) => s.built && s.index > 0 && !s.badGauge && !s.hasSnow);
    if (candidates.length === 0) return;
    const target = candidates[Math.floor(Math.random() * candidates.length)];
    target.badGauge = true;
    this.hooks.audio.playSfx('ui');
    this.hooks.onAlert('Mismatched rail gauge reported! Click the amber segment to standardize to 4\' 8.5".', 'danger', 4400);
  }

  private triggerBonusEvent(): void {
    const candidates = this.segments.filter((s) => s.built && s.stationName && !s.hasSnow);
    if (candidates.length === 0) return;
    const seg = candidates[Math.floor(Math.random() * candidates.length)];
    const tpl = BONUS_EVENT_TEMPLATES[Math.floor(Math.random() * BONUS_EVENT_TEMPLATES.length)];
    this.activeBonus = {
      id: this.nextBonusId++,
      line: seg.line,
      segmentIndex: seg.index,
      title: tpl.title,
      stationName: seg.stationName!,
      timeRemaining: 18,
      maxTime: 18,
      completed: false,
    };
    this.bonusBannerContainer.setPosition(seg.mid.x, seg.mid.y - 46).setVisible(true);
    this.bonusBannerText.setText(`${tpl.title}`);
    this.bonusTimerText.setText(`18s — Send ${seg.line.toUpperCase()} Train!`);
    this.hooks.audio.playSfx('bonus', { volume: 0.65 });
    this.hooks.onAlert(`${tpl.title} at ${seg.stationName}! Send a ${seg.line === 'cp' ? 'Central Pacific' : 'Union Pacific'} train on time!`, 'bonus', 5000);
  }

  private checkVictory(): void {
    if (this.screenMode !== 'playing') return;
    const cpDone = this.getBuiltCount('cp') >= 10;
    const upDone = this.getBuiltCount('up') >= 10;
    const zonesDone = this.dials.every((d) => d.locked);

    if (cpDone && upDone && !zonesDone) {
      // Gently prompt player to finish the time-zone unification!
      if (!this.dialsOpen) {
        this.hooks.onAlert('Rails joined at Promontory Summit! Unify all 4 Time Zones [T] to drive the Golden Spike!', 'bonus', 5000);
      }
      return;
    }

    if (cpDone && upDone && zonesDone) {
      this.screenMode = 'victory';
      this.dialsOpen = false;
      this.score += 500 + Math.round(this.morale * 5);
      this.hooks.audio.playSfx('golden_spike', { volume: 1.0 });
      this.spawnExplosionParticles(PROMONTORY_POS.x, PROMONTORY_POS.y, 0xfacc15);
      this.spawnExplosionParticles(PROMONTORY_POS.x, PROMONTORY_POS.y, 0xfef08a);
      this.hooks.onGameEnded(true, this.score, this.elapsedSec);
      this.emitUISync();
    }
  }

  private spawnCallout(x: number, y: number, msg: string, color: string): void {
    const t = this.add
      .text(x, y, msg, {
        fontFamily: 'Spectral, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color,
        stroke: '#1e1007',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(24);
    this.callouts.push({ text: t, age: 0, maxAge: 1.45 });
  }

  private spawnExplosionParticles(x: number, y: number, color: number): void {
    for (let i = 0; i < 16; i++) {
      const ang = (Math.PI * 2 * i) / 16 + Phaser.Math.FloatBetween(-0.2, 0.2);
      const spd = Phaser.Math.FloatBetween(35, 110);
      const c = this.add.circle(x, y, Phaser.Math.FloatBetween(3, 6.5), color, 0.95).setDepth(20);
      this.puffs.push({
        circle: c,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        age: 0,
        maxAge: Phaser.Math.FloatBetween(0.45, 0.8),
      });
    }
  }

  private updateVisualEffects(dt: number): void {
    // Emit locomotive steam puffs
    this.steamEmitAccum += dt;
    if (this.steamEmitAccum >= 0.16) {
      this.steamEmitAccum = 0;
      for (const tr of this.trains) {
        if (tr.state === 'running' || tr.state === 'returning') {
          const c = this.add.circle(tr.x, tr.y - 4, 4.5, 0xf5f5f4, 0.65).setDepth(14);
          this.puffs.push({
            circle: c,
            vx: Phaser.Math.FloatBetween(-8, 8),
            vy: Phaser.Math.FloatBetween(-24, -14),
            age: 0,
            maxAge: 0.75,
          });
        }
      }
    }

    for (let i = this.puffs.length - 1; i >= 0; i--) {
      const p = this.puffs[i];
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.circle.destroy();
        this.puffs.splice(i, 1);
        continue;
      }
      p.circle.x += p.vx * dt;
      p.circle.y += p.vy * dt;
      const frac = p.age / p.maxAge;
      p.circle.setAlpha(0.75 * (1 - frac));
      p.circle.setScale(1 + frac * 1.1);
    }

    for (let i = this.callouts.length - 1; i >= 0; i--) {
      const c = this.callouts[i];
      c.age += dt;
      if (c.age >= c.maxAge) {
        c.text.destroy();
        this.callouts.splice(i, 1);
        continue;
      }
      c.text.y -= 24 * dt;
      c.text.setAlpha(1 - c.age / c.maxAge);
    }

    // Update blizzard snow flakes
    if (this.blizzardTimer > 0) {
      for (const f of this.snowFlakes) {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        if (f.y > 530) f.y = 175;
        if (f.x < 130) f.x = 530;
      }
    }
  }

  private redrawWorld(): void {
    this.trackGfx.clear();
    this.overlayGfx.clear();

    const pulse = 0.5 + 0.5 * Math.sin(this.time.now * 0.008);

    for (const seg of this.segments) {
      const dx = seg.end.x - seg.start.x;
      const dy = seg.end.y - seg.start.y;
      const len = seg.length;
      const nx = -dy / len;
      const ny = dx / len;

      if (!seg.built) {
        // Surveyed blueprint dashed route
        const steps = 6;
        this.trackGfx.lineStyle(3, seg.line === 'cp' ? 0xb83227 : 0x255a94, 0.42);
        for (let k = 0; k < steps; k += 2) {
          const t0 = k / steps;
          const t1 = Math.min(1, (k + 1) / steps);
          this.trackGfx.lineBetween(
            seg.start.x + dx * t0,
            seg.start.y + dy * t0,
            seg.start.x + dx * t1,
            seg.start.y + dy * t1,
          );
        }

        // Partial build progress bar on frontier segment
        if (seg.buildProgress > 0.01) {
          const px = seg.start.x + dx * seg.buildProgress;
          const py = seg.start.y + dy * seg.buildProgress;
          this.trackGfx.lineStyle(7, 0x5c381f, 0.9);
          this.trackGfx.lineBetween(seg.start.x, seg.start.y, px, py);
          this.trackGfx.lineStyle(2.5, 0xf2cb6e, 0.95);
          this.trackGfx.lineBetween(seg.start.x, seg.start.y, px, py);
        }
      } else {
        // Built railroad track: gravel ballast, wooden ties, twin steel rails
        this.trackGfx.lineStyle(13, 0x4a3828, 0.55);
        this.trackGfx.lineBetween(seg.start.x, seg.start.y, seg.end.x, seg.end.y);

        // Wooden ties
        const tieCount = Math.max(4, Math.floor(len / 9));
        this.trackGfx.lineStyle(2.5, 0x3b2313, 0.95);
        for (let t = 1; t < tieCount; t++) {
          const f = t / tieCount;
          const tx = seg.start.x + dx * f;
          const ty = seg.start.y + dy * f;
          this.trackGfx.lineBetween(tx - nx * 6.5, ty - ny * 6.5, tx + nx * 6.5, ty + ny * 6.5);
        }

        // Steel rails (crooked amber-red if badGauge!)
        const railColor = seg.badGauge ? (pulse > 0.5 ? 0xef4444 : 0xf59e0b) : 0xdbeafe;
        const railSpread = seg.badGauge ? 5.2 : 3.2;
        this.trackGfx.lineStyle(2, railColor, 0.95);
        this.trackGfx.lineBetween(
          seg.start.x + nx * railSpread,
          seg.start.y + ny * railSpread,
          seg.end.x + nx * (seg.badGauge ? 2.0 : railSpread),
          seg.end.y + ny * (seg.badGauge ? 2.0 : railSpread),
        );
        this.trackGfx.lineBetween(
          seg.start.x - nx * railSpread,
          seg.start.y - ny * railSpread,
          seg.end.x - nx * (seg.badGauge ? 6.2 : railSpread),
          seg.end.y - ny * (seg.badGauge ? 6.2 : railSpread),
        );
      }

      // Station marker dot
      if (seg.stationName) {
        this.trackGfx.fillStyle(0xf2cb6e, 0.95);
        this.trackGfx.fillCircle(seg.mid.x, seg.mid.y - 16, 4.5);
        this.trackGfx.lineStyle(1.5, 0x2a1810, 1);
        this.trackGfx.strokeCircle(seg.mid.x, seg.mid.y - 16, 4.5);
      }

      // Interactive obstacle / tool callout rings on overlayGfx
      if (seg.hasGranite) {
        this.overlayGfx.lineStyle(2.5, seg.blastingTimer > 0 ? 0xf97316 : 0xfacc15, 0.55 + pulse * 0.45);
        this.overlayGfx.strokeCircle(seg.mid.x, seg.mid.y, 24 + pulse * 4);
      } else if (seg.hasSnow) {
        this.overlayGfx.lineStyle(2.5, 0x38bdf8, 0.6 + pulse * 0.4);
        this.overlayGfx.strokeCircle(seg.mid.x, seg.mid.y, 24 + pulse * 4);
      } else if (seg.badGauge) {
        this.overlayGfx.lineStyle(3, 0xef4444, 0.65 + pulse * 0.35);
        this.overlayGfx.strokeCircle(seg.mid.x, seg.mid.y, 22 + pulse * 4);
      } else if (this.activeTool === 'snowshed' && seg.isMountain && seg.built && !seg.hasSnowshed) {
        // Highlight eligible Sierra segments for snowshed construction
        this.overlayGfx.lineStyle(2.5, 0x4ade80, 0.65 + pulse * 0.35);
        this.overlayGfx.strokeCircle(seg.mid.x, seg.mid.y, 22);
      }
    }

    // Active Crew Camp lantern beacons at the frontier of each line
    for (const line of ['cp', 'up'] as LineId[]) {
      const frontier = this.segments.find((s) => s.line === line && !s.built);
      if (frontier) {
        const cx = frontier.start.x + (frontier.end.x - frontier.start.x) * frontier.buildProgress;
        const cy = frontier.start.y + (frontier.end.y - frontier.start.y) * frontier.buildProgress;
        const color = line === 'cp' ? 0xf87171 : 0x60a5fa;
        this.overlayGfx.fillStyle(color, 0.85);
        this.overlayGfx.fillCircle(cx, cy, 7 + pulse * 2.5);
        this.overlayGfx.lineStyle(2, 0xffffff, 0.9);
        this.overlayGfx.strokeCircle(cx, cy, 7 + pulse * 2.5);
      }
    }

    // Blizzard snowfall overlay over Sierra Nevada
    if (this.blizzardTimer > 0) {
      const alpha = Math.min(1, this.blizzardTimer / 1.5);
      this.overlayGfx.fillStyle(0xe0f2fe, 0.16 * alpha);
      this.overlayGfx.fillRect(140, 175, 390, 355);
      this.overlayGfx.fillStyle(0xffffff, 0.8 * alpha);
      for (const f of this.snowFlakes) {
        this.overlayGfx.fillCircle(f.x, f.y, f.r);
      }
    }
  }

  public getStateSnapshot(): GameStateSnapshot {
    const unifiedZones = this.dials.filter((d) => d.locked).length;
    return {
      screen: this.screenMode,
      score: this.score,
      lives: Math.max(0, Math.ceil(this.morale / 25)),
      morale: Math.round(this.morale),
      elapsedSec: Math.round(this.elapsedSec * 10) / 10,
      cpBuilt: this.getBuiltCount('cp'),
      upBuilt: this.getBuiltCount('up'),
      totalSegmentsPerLine: 10,
      cpSupply: Math.round(this.cpSupply),
      upSupply: Math.round(this.upSupply),
      dynamite: this.dynamite,
      timber: this.timber,
      activeTool: this.activeTool,
      cpSwitchOpen: this.cpSwitchOpen,
      upSwitchOpen: this.upSwitchOpen,
      unifiedZones,
      allZonesUnified: unifiedZones === 4,
      dialsOpen: this.dialsOpen,
      blizzardActive: this.blizzardTimer > 0,
      activeTrains: this.trains.length,
      activeBonus: this.activeBonus ? this.activeBonus.title : null,
      player: {
        x: Math.round(this.pointerWorld.x),
        y: Math.round(this.pointerWorld.y),
        tool: this.activeTool,
      },
    };
  }

  private emitUISync(): void {
    if (!this.hooks) return;
    this.hooks.onSyncUI(this.getStateSnapshot(), this.dials, {
      cp: this.cpCooldown,
      up: this.upCooldown,
    });
  }
}
