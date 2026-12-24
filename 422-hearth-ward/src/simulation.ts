import EventEmitter from 'eventemitter3';
import { CIVIC_EVENTS, getSeasonLabel, ROOM_CONFIGS, WARD_CONFIGS } from './data';
import {
  CivicEvent,
  CivicOutcomeContext,
  EarnedBadge,
  FloatingFeedback,
  GameSnapshot,
  RoomId,
  RoomState,
  ScreenState,
  WardState,
} from './types';

const WEEK_DURATION_SECONDS = 14;
const MAX_WEEKS = 12;

export interface SimEvents {
  state: (snap: GameSnapshot) => void;
  toast: (msg: string) => void;
  feedback: (fb: FloatingFeedback) => void;
  sfx: (key: 'bell' | 'stamp' | 'coin' | 'alert' | 'badge' | 'click') => void;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export class Simulation extends EventEmitter<SimEvents> {
  private screen: ScreenState = 'title';
  private week = 1;
  private endless = false;
  private weekTimer = 0;
  private paused = false;
  private speed: 1 | 2 = 1;

  private funds = 140;
  private staffTotal = 4;
  private tempStaffBusy = 0;
  private tempStaffTimers: number[] = [];
  private supplies = 5;
  private influence = 3;
  private neighborhoodHealth = 84;
  private score = 0;

  private selectedWardId = 'mulberry';
  private rooms: RoomState[] = [];
  private wards: WardState[] = [];
  private badges: EarnedBadge[] = [];
  private pendingEvent: CivicEvent | null = null;
  private triggeredEventIds = new Set<string>();

  private pennyCooldown = 0;
  private galaCooldown = 0;
  private grantCooldown = 0;
  private outbreakCheckTimer = 6;
  private seed = 1900;

  private victory = false;
  private gameOverReason = '';

  constructor() {
    super();
    this.resetData();
  }

  private nextRand(): number {
    // Deterministic LCG for reproducible playtesting
    this.seed = (this.seed * 1664525 + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }

  private resetData(): void {
    this.week = 1;
    this.endless = false;
    this.weekTimer = 0;
    this.paused = false;
    this.speed = 1;

    this.funds = 140;
    this.staffTotal = 4;
    this.tempStaffBusy = 0;
    this.tempStaffTimers = [];
    this.supplies = 5;
    this.influence = 3;
    this.neighborhoodHealth = 84;
    this.score = 0;

    this.selectedWardId = 'mulberry';
    this.badges = [];
    this.pendingEvent = null;
    this.triggeredEventIds.clear();

    this.pennyCooldown = 0;
    this.galaCooldown = 0;
    this.grantCooldown = 0;
    this.outbreakCheckTimer = 8;
    this.seed = 1900;
    this.victory = false;
    this.gameOverReason = '';

    this.rooms = ROOM_CONFIGS.map((cfg, idx) => ({
      id: cfg.id,
      name: cfg.name,
      shortDesc: cfg.shortDesc,
      level: 1,
      mode: idx < 2 ? 'active' : 'idle', // Night English + Nursery start open (2 staff used, 2 free)
      upgradeCost: cfg.upgradeCost,
      staffCost: cfg.staffCost,
    }));

    this.wards = WARD_CONFIGS.map((w) => {
      const risk = clamp(Math.round((100 - w.initialSanitation) * 0.55 + w.initialOvercrowding * 0.3), 10, 85);
      return {
        ...w,
        sanitation: w.initialSanitation,
        overcrowding: w.initialOvercrowding,
        outbreakRisk: risk,
        integration: w.initialIntegration,
        hasOutbreak: false,
        outbreakSeverity: 0,
        sanitationCooldown: 0,
      };
    });
  }

  public getStaffAssignedToRooms(): number {
    return this.rooms.reduce((sum, r) => sum + (r.mode !== 'idle' ? r.staffCost : 0), 0);
  }

  public getStaffAvailable(): number {
    return Math.max(0, this.staffTotal - this.getStaffAssignedToRooms() - this.tempStaffBusy);
  }

  public getSnapshot(): GameSnapshot {
    const activeOutbreaks = this.wards.filter((w) => w.hasOutbreak).length;
    const recoveryWardsCount = this.rooms.filter((r) => r.mode === 'recovery').length;
    return {
      screen: this.screen,
      week: this.week,
      maxWeeks: MAX_WEEKS,
      endless: this.endless,
      weekProgress: clamp(this.weekTimer / WEEK_DURATION_SECONDS, 0, 1),
      season: getSeasonLabel(this.week),
      paused: this.paused || this.pendingEvent !== null,
      speed: this.speed,
      funds: Math.round(this.funds),
      staffTotal: this.staffTotal,
      staffAvailable: this.getStaffAvailable(),
      supplies: this.supplies,
      influence: this.influence,
      neighborhoodHealth: Math.round(this.neighborhoodHealth),
      score: Math.round(this.score),
      lives: Math.max(0, Math.ceil(this.neighborhoodHealth / 20)),
      selectedWardId: this.selectedWardId,
      rooms: this.rooms.map((r) => ({ ...r })),
      wards: this.wards.map((w) => ({ ...w })),
      activeOutbreaks,
      recoveryWardsCount,
      badges: this.badges.map((b) => ({ ...b })),
      pendingEvent: this.pendingEvent,
      pennyCooldown: Math.ceil(this.pennyCooldown),
      galaCooldown: Math.ceil(this.galaCooldown),
      grantCooldown: Math.ceil(this.grantCooldown),
      victory: this.victory,
      gameOverReason: this.gameOverReason,
      player: {
        director: 'Director Margaret Hale',
        selectedWardId: this.selectedWardId,
        activeRooms: this.rooms.filter((r) => r.mode !== 'idle').length,
      },
    };
  }

  public emitState(): void {
    this.emit('state', this.getSnapshot());
  }

  public startGame(): void {
    this.resetData();
    this.screen = 'playing';
    this.emit('sfx', 'bell');
    this.emit('toast', 'Welcome, Director Margaret Hale! Hearth & Ward is open.');
    this.emitState();
  }

  public restartGame(): void {
    this.startGame();
  }

  public continueEndless(): void {
    if (this.screen !== 'gameover' || !this.victory) return;
    this.endless = true;
    this.screen = 'playing';
    this.paused = false;
    this.emit('sfx', 'bell');
    this.emit('toast', 'Endless term begun! Continue serving the district.');
    this.emitState();
  }

  public togglePause(): void {
    if (this.screen !== 'playing') return;
    this.paused = !this.paused;
    this.emit('sfx', 'click');
    this.emitState();
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emitState();
  }

  public toggleSpeed(): void {
    this.speed = this.speed === 1 ? 2 : 1;
    this.emit('sfx', 'click');
    this.emitState();
  }

  public selectWard(wardId: string): void {
    if (this.wards.some((w) => w.id === wardId)) {
      this.selectedWardId = wardId;
      this.emit('sfx', 'click');
      this.emitState();
    }
  }

  public toggleRoom(roomId: RoomId): boolean {
    if (this.screen !== 'playing') return false;
    const room = this.rooms.find((r) => r.id === roomId);
    if (!room) return false;

    if (room.mode === 'idle') {
      if (this.getStaffAvailable() < room.staffCost) {
        this.emit('toast', 'No available staff! Close another room or wait for field staff.');
        return false;
      }
      room.mode = 'active';
      this.emit('sfx', 'stamp');
      this.emit('feedback', { targetId: 'house', text: `${room.name} Open`, color: '#2a5d52' });
    } else {
      room.mode = 'idle';
      this.emit('sfx', 'click');
      this.emit('feedback', { targetId: 'house', text: `${room.name} Closed`, color: '#5a493a' });
    }
    this.emitState();
    return true;
  }

  public convertRoom(roomId: RoomId): boolean {
    if (this.screen !== 'playing') return false;
    const room = this.rooms.find((r) => r.id === roomId);
    if (!room) return false;

    if (room.mode === 'recovery') {
      room.mode = 'active';
      this.emit('sfx', 'stamp');
      this.emit('feedback', { targetId: 'house', text: `Restored ${room.name}`, color: '#2a5d52' });
      this.emitState();
      return true;
    }

    if (room.mode === 'idle') {
      if (this.getStaffAvailable() < room.staffCost) {
        this.emit('toast', 'Need 1 available staff to open an Emergency Recovery Ward.');
        return false;
      }
    }

    room.mode = 'recovery';
    this.emit('sfx', 'alert');
    this.emit('toast', `${room.name} converted into an Emergency Recovery Ward!`);
    this.emit('feedback', { targetId: 'house', text: 'Recovery Ward Active!', color: '#b22d2d' });
    this.emitState();
    return true;
  }

  public upgradeRoom(roomId: RoomId): boolean {
    if (this.screen !== 'playing') return false;
    const room = this.rooms.find((r) => r.id === roomId);
    if (!room || room.level >= 2) return false;
    if (this.funds < room.upgradeCost) {
      this.emit('toast', `Need $${room.upgradeCost} to upgrade ${room.name}.`);
      return false;
    }
    this.funds -= room.upgradeCost;
    room.level = 2;
    this.score += 55;
    this.emit('sfx', 'badge');
    this.emit('toast', `${room.name} upgraded to Level II!`);
    this.emit('feedback', { targetId: 'house', text: `Lv.II ${room.name}!`, color: '#b8822e' });
    this.emitState();
    return true;
  }

  public dispatchSanitation(wardId?: string): boolean {
    if (this.screen !== 'playing') return false;
    const ward = this.wards.find((w) => w.id === (wardId ?? this.selectedWardId));
    if (!ward) return false;

    if (this.supplies < 1) {
      this.emit('toast', 'Out of Sanitation Supplies! Order more in the Funding tab.');
      return false;
    }
    if (this.getStaffAvailable() < 1) {
      this.emit('toast', 'All staff are busy! Free a room or wait a moment.');
      return false;
    }

    this.supplies -= 1;
    this.tempStaffBusy += 1;
    this.tempStaffTimers.push(4.5);

    ward.sanitation = clamp(ward.sanitation + 18, 0, 100);
    ward.outbreakRisk = clamp(ward.outbreakRisk - 22, 5, 100);
    this.score += 25;

    if (ward.hasOutbreak) {
      ward.outbreakSeverity = Math.max(0, ward.outbreakSeverity - 45);
      if (ward.outbreakSeverity <= 0) {
        this.clearOutbreak(ward);
      } else {
        this.emit('feedback', { targetId: ward.id, text: 'Outbreak -45%', color: '#2a5d52' });
        this.emit('toast', `Sanitation team treated ${ward.name}.`);
      }
    } else {
      this.emit('feedback', { targetId: ward.id, text: '+18 Sanitation', color: '#2a5d52' });
      this.emit('toast', `Door-to-door sanitation completed in ${ward.name}.`);
    }

    this.emit('sfx', 'stamp');
    this.emitState();
    return true;
  }

  public dispatchHousingRelief(wardId?: string): boolean {
    if (this.screen !== 'playing') return false;
    const ward = this.wards.find((w) => w.id === (wardId ?? this.selectedWardId));
    if (!ward) return false;

    if (this.funds < 25) {
      this.emit('toast', 'Need $25 for Tenement Relief & Aid.');
      return false;
    }
    if (this.getStaffAvailable() < 1) {
      this.emit('toast', 'Need 1 available staff member.');
      return false;
    }

    this.funds -= 25;
    this.tempStaffBusy += 1;
    this.tempStaffTimers.push(4.5);

    ward.overcrowding = clamp(ward.overcrowding - 16, 10, 100);
    ward.integration = clamp(ward.integration + 12, 0, 100);
    ward.outbreakRisk = clamp(ward.outbreakRisk - 10, 5, 100);
    this.score += 35;

    this.emit('sfx', 'coin');
    this.emit('feedback', { targetId: ward.id, text: '-16 Crowding · +12 Integ', color: '#b8822e' });
    this.emit('toast', `Families in ${ward.name} received housing relief.`);
    this.emitState();
    return true;
  }

  public dispatchTriage(wardId?: string): boolean {
    if (this.screen !== 'playing') return false;
    const ward = this.wards.find((w) => w.id === (wardId ?? this.selectedWardId));
    if (!ward || !ward.hasOutbreak) return false;

    if (this.supplies < 2 || this.funds < 20) {
      this.emit('toast', 'Emergency Triage requires 2 Supplies and $20.');
      return false;
    }

    this.supplies -= 2;
    this.funds -= 20;
    this.clearOutbreak(ward);
    this.emit('sfx', 'badge');
    this.emitState();
    return true;
  }

  private clearOutbreak(ward: WardState): void {
    ward.hasOutbreak = false;
    ward.outbreakSeverity = 0;
    ward.outbreakRisk = clamp(ward.outbreakRisk - 30, 8, 65);
    ward.sanitation = clamp(ward.sanitation + 12, 0, 100);
    this.neighborhoodHealth = clamp(this.neighborhoodHealth + 6, 0, 100);
    this.score += 75;
    this.emit('feedback', { targetId: ward.id, text: 'Outbreak Cured! +75', color: '#2a5d52' });
    this.emit('toast', `Waterborne outbreak in ${ward.name} has been contained!`);
  }

  public buySupplies(): boolean {
    if (this.screen !== 'playing') return false;
    if (this.funds < 25) {
      this.emit('toast', 'Need $25 to order Sanitation Supplies.');
      return false;
    }
    this.funds -= 25;
    this.supplies += 3;
    this.emit('sfx', 'coin');
    this.emit('feedback', { targetId: 'house', text: '+3 Supplies', color: '#2a5d52' });
    this.emitState();
    return true;
  }

  public runFunding(kind: 'penny' | 'gala' | 'grant'): boolean {
    if (this.screen !== 'playing') return false;

    if (kind === 'penny') {
      if (this.pennyCooldown > 0) return false;
      this.funds += 35;
      this.neighborhoodHealth = clamp(this.neighborhoodHealth + 3, 0, 100);
      this.pennyCooldown = 14;
      this.emit('sfx', 'coin');
      this.emit('feedback', { targetId: 'house', text: '+$35 Penny Drive', color: '#b8822e' });
      this.emit('toast', 'Neighbors rallied for a Grassroots Penny Drive (+$35).');
      this.emitState();
      return true;
    }

    if (kind === 'gala') {
      if (this.galaCooldown > 0) return false;
      if (this.influence < 2) {
        this.emit('toast', 'Wealthy Patron Gala costs 2 Petitions / Influence.');
        return false;
      }
      this.influence -= 2;
      this.funds += 95;
      this.galaCooldown = 20;
      this.emit('sfx', 'coin');
      this.emit('feedback', { targetId: 'house', text: '+$95 Patron Gala', color: '#b8822e' });
      this.emit('toast', 'Patron Gala raised $95 for Hearth & Ward operations.');
      this.emitState();
      return true;
    }

    if (kind === 'grant') {
      if (this.grantCooldown > 0) return false;
      if (this.influence < 5) {
        this.emit('toast', 'Municipal Reform Grant requires at least 5 Petitions.');
        return false;
      }
      this.funds += 110;
      this.supplies += 2;
      this.grantCooldown = 26;
      this.score += 50;
      this.emit('sfx', 'badge');
      this.emit('feedback', { targetId: 'house', text: '+$110 Grant · +2 Sup', color: '#2a5d52' });
      this.emit('toast', 'Municipal Grant awarded! +$110 and +2 Sanitation Supplies.');
      this.emitState();
      return true;
    }

    return false;
  }

  public triggerOutbreak(wardId?: string): void {
    const candidates = this.wards.filter((w) => !w.hasOutbreak);
    if (candidates.length === 0) return;

    let target: WardState | undefined;
    if (wardId) {
      target = candidates.find((w) => w.id === wardId);
    }
    if (!target) {
      candidates.sort((a, b) => b.outbreakRisk - a.outbreakRisk);
      target = candidates[0];
    }
    if (!target) return;

    target.hasOutbreak = true;
    target.outbreakSeverity = 75;
    target.outbreakRisk = Math.max(target.outbreakRisk, 75);
    this.emit('sfx', 'alert');
    this.emit('feedback', { targetId: target.id, text: 'WATERBORNE OUTBREAK!', color: '#b22d2d' });
    this.emit(
      'toast',
      `Outbreak in ${target.name}! Convert a room to Recovery Ward & dispatch Sanitation!`
    );
    this.emitState();
  }

  public resolveEvent(choiceIndex: number): boolean {
    if (!this.pendingEvent) return false;
    const choice = this.pendingEvent.choices[choiceIndex];
    if (!choice) return false;

    if (this.influence < choice.influenceCost || this.funds < choice.fundsCost) {
      this.emit('toast', 'Insufficient resources for this choice.');
      return false;
    }

    this.influence -= choice.influenceCost;
    this.funds -= choice.fundsCost;

    const ctx: CivicOutcomeContext = {
      addFunds: (d) => {
        this.funds += d;
      },
      addInfluence: (d) => {
        this.influence = Math.max(0, this.influence + d);
      },
      addSupplies: (d) => {
        this.supplies = Math.max(0, this.supplies + d);
      },
      addHealth: (d) => {
        this.neighborhoodHealth = clamp(this.neighborhoodHealth + d, 0, 100);
      },
      addScore: (d) => {
        this.score = Math.max(0, this.score + d);
      },
      adjustAllWards: (sanDelta, crowdDelta, integDelta) => {
        for (const w of this.wards) {
          w.sanitation = clamp(w.sanitation + sanDelta, 5, 100);
          w.overcrowding = clamp(w.overcrowding + crowdDelta, 5, 100);
          w.integration = clamp(w.integration + integDelta, 0, 100);
          w.outbreakRisk = clamp(
            Math.round((100 - w.sanitation) * 0.55 + w.overcrowding * 0.35),
            5,
            100
          );
        }
      },
      awardBadge: (badgeId, label) => {
        if (!this.badges.some((b) => b.id === badgeId)) {
          this.badges.push({ id: badgeId, label });
          this.emit('sfx', 'badge');
        }
      },
    };

    const msg = choice.onChoose(ctx);
    this.pendingEvent = null;
    this.emit('sfx', 'stamp');
    this.emit('toast', msg);
    this.checkEndConditions();
    this.emitState();
    return true;
  }

  public step(dtSeconds: number): void {
    if (this.screen !== 'playing' || this.paused || this.pendingEvent !== null) return;
    const dt = Math.min(dtSeconds, 0.25) * this.speed;

    // Update cooldowns
    this.pennyCooldown = Math.max(0, this.pennyCooldown - dt);
    this.galaCooldown = Math.max(0, this.galaCooldown - dt);
    this.grantCooldown = Math.max(0, this.grantCooldown - dt);

    // Return temporary field staff
    if (this.tempStaffTimers.length > 0) {
      for (let i = this.tempStaffTimers.length - 1; i >= 0; i--) {
        this.tempStaffTimers[i] -= dt;
        if (this.tempStaffTimers[i] <= 0) {
          this.tempStaffTimers.splice(i, 1);
          this.tempStaffBusy = Math.max(0, this.tempStaffBusy - 1);
        }
      }
    }

    // Active outbreaks & Recovery Ward stabilization
    const recoveryPower = this.rooms
      .filter((r) => r.mode === 'recovery')
      .reduce((sum, r) => sum + (r.level === 2 ? 1.6 : 1.0), 0);

    const activeOutbreakWards = this.wards.filter((w) => w.hasOutbreak);
    if (activeOutbreakWards.length > 0) {
      // Recovery wards steadily reduce outbreak severity and protect neighborhood health
      const healthDrainPerSec = Math.max(0.25, activeOutbreakWards.length * 1.45 - recoveryPower * 0.95);
      this.neighborhoodHealth = clamp(this.neighborhoodHealth - healthDrainPerSec * dt, 0, 100);

      for (const w of activeOutbreakWards) {
        if (recoveryPower > 0) {
          w.outbreakSeverity -= recoveryPower * 4.8 * dt;
          if (w.outbreakSeverity <= 0) {
            this.clearOutbreak(w);
          }
        } else {
          w.outbreakSeverity = clamp(w.outbreakSeverity + 1.5 * dt, 0, 100);
        }
      }
    } else {
      // Gentle health recovery when baths are open and no outbreaks are raging
      const baths = this.rooms.find((r) => r.id === 'baths' && r.mode === 'active');
      if (baths) {
        this.neighborhoodHealth = clamp(
          this.neighborhoodHealth + (baths.level === 2 ? 0.65 : 0.4) * dt,
          0,
          100
        );
      }
    }

    // Periodic outbreak risk check
    this.outbreakCheckTimer -= dt;
    if (this.outbreakCheckTimer <= 0) {
      this.outbreakCheckTimer = 11;
      if (activeOutbreakWards.length < 2 && this.week >= 2) {
        const riskiest = [...this.wards]
          .filter((w) => !w.hasOutbreak)
          .sort((a, b) => b.outbreakRisk - a.outbreakRisk)[0];
        if (riskiest && riskiest.outbreakRisk >= 45) {
          const chance = (riskiest.outbreakRisk - 32) / 100;
          if (this.nextRand() < chance) {
            this.triggerOutbreak(riskiest.id);
          }
        }
      }
    }

    // Advance week timer
    this.weekTimer += dt;
    if (this.weekTimer >= WEEK_DURATION_SECONDS) {
      this.weekTimer -= WEEK_DURATION_SECONDS;
      this.advanceWeek();
    }

    this.checkEndConditions();
    this.emitState();
  }

  private advanceWeek(): void {
    this.week += 1;

    // Weekly Settlement House room yields & upkeep
    let weeklyFunds = -18; // base building upkeep
    let weeklyInfluence = 0;
    let weeklyIntegration = 0;
    let weeklySanitationBoost = 0;

    for (const r of this.rooms) {
      if (r.mode === 'idle') continue;
      const mult = r.level === 2 ? 1.55 : 1.0;

      if (r.mode === 'recovery') {
        weeklyFunds -= 8;
        continue;
      }

      if (r.id === 'english') {
        weeklyIntegration += Math.round(7 * mult);
        weeklyInfluence += r.level === 2 ? 2 : 1;
      } else if (r.id === 'nursery') {
        weeklyFunds += Math.round(24 * mult);
        weeklyIntegration += Math.round(5 * mult);
      } else if (r.id === 'baths') {
        weeklySanitationBoost += Math.round(8 * mult);
        this.neighborhoodHealth = clamp(this.neighborhoodHealth + Math.round(3 * mult), 0, 100);
      } else if (r.id === 'trades') {
        weeklyFunds += Math.round(26 * mult);
        weeklyIntegration += Math.round(10 * mult);
      }
    }

    this.funds += weeklyFunds;
    this.influence += weeklyInfluence;
    this.score += weeklyIntegration * 5;

    // Update each tenement ward weekly
    for (const w of this.wards) {
      // Natural urban pressure: slight overcrowding & sanitation wear each week
      w.overcrowding = clamp(w.overcrowding + 3, 10, 100);
      w.sanitation = clamp(w.sanitation - 4 + weeklySanitationBoost, 5, 100);
      w.integration = clamp(w.integration + Math.round(weeklyIntegration * 0.45), 0, 100);

      // Outbreak risk derives from low sanitation and high overcrowding
      const targetRisk = clamp(
        Math.round((100 - w.sanitation) * 0.58 + w.overcrowding * 0.34),
        5,
        98
      );
      w.outbreakRisk = Math.round(w.outbreakRisk * 0.4 + targetRisk * 0.6);
    }

    // Award a Milestone Service Badge if average integration reaches 60%+
    const avgInteg = this.wards.reduce((s, w) => s + w.integration, 0) / this.wards.length;
    if (avgInteg >= 60 && !this.badges.some((b) => b.id === 'beacon_ward')) {
      this.badges.push({ id: 'beacon_ward', label: 'Beacon of the Ward' });
      this.score += 150;
      this.emit('sfx', 'badge');
      this.emit('toast', 'Earned Service Badge: Beacon of the Ward (+150)!');
    }

    // Unlock a 5th staff member on Week 5 as volunteers join
    if (this.week === 5 && this.staffTotal < 5) {
      this.staffTotal = 5;
      this.emit('toast', 'A new community volunteer joined Hearth & Ward (+1 Staff)!');
      this.emit('sfx', 'badge');
    }

    // Guarantee at least one outbreak by Week 3 so the player experiences crisis triage
    if (this.week === 3 && this.wards.every((w) => !w.hasOutbreak)) {
      this.triggerOutbreak();
    }

    // Periodic Civic Reform / Nativist Bill events
    const eventSchedule: Record<number, string> = {
      3: 'nativist_port_bill',
      5: 'waterworks_ordinance',
      8: 'nativist_work_ban',
      10: 'tenement_inspection_charter',
    };
    const scheduledId = eventSchedule[this.week];
    if (scheduledId && !this.triggeredEventIds.has(scheduledId)) {
      const ev = CIVIC_EVENTS.find((e) => e.id === scheduledId);
      if (ev) {
        this.triggeredEventIds.add(scheduledId);
        this.pendingEvent = ev;
        this.emit('sfx', 'bell');
      }
    }

    // Check 12-week term victory
    if (!this.endless && this.week > MAX_WEEKS) {
      this.week = MAX_WEEKS;
      this.victory = true;
      this.screen = 'gameover';
      this.gameOverReason =
        'You guided Hearth & Ward Settlement House through a full year of urban growth, curbed waterborne outbreaks, and opened doors for newcomer families!';
      this.emit('sfx', 'badge');
    }
  }

  private checkEndConditions(): void {
    if (this.screen !== 'playing') return;

    if (this.neighborhoodHealth <= 0) {
      this.neighborhoodHealth = 0;
      this.victory = false;
      this.screen = 'gameover';
      this.gameOverReason =
        'Overwhelmed by unchecked tenement outbreaks, neighborhood health collapsed before municipal clinics could respond.';
      this.emit('sfx', 'alert');
    } else if (this.funds < -50) {
      this.victory = false;
      this.screen = 'gameover';
      this.gameOverReason =
        'Hearth & Ward exhausted its operating reserves and had to close its doors.';
      this.emit('sfx', 'alert');
    }
  }
}
