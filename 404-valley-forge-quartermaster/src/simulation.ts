import EventEmitter from 'eventemitter3';
import {
  DEPOTS,
  ENVOY_COOLDOWN,
  ENVOY_COST,
  ENVOY_END_POS,
  ENVOY_START_POS,
  ENVOY_TRAVEL_TIME,
  PATROLS,
  SANITATION_COOLDOWN,
  SANITATION_COST,
  SECONDS_PER_DAY,
  VALLEY_FORGE_POS,
  WAGON_BASE_SPEED,
  WINTER_TOTAL_DAYS,
  formatWinterDate,
} from './config';
import type {
  DepotId,
  DuelEvent,
  EnvoyShipEntity,
  GameStateSnapshot,
  PatrolEntity,
  RationsMode,
  RouteMode,
  ScreenMode,
  Vec2,
  WagonEntity,
} from './types';

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export class CampaignSimulation extends EventEmitter {
  public screen: ScreenMode = 'title';
  public victory = false;
  public endReason = '';
  public paused = false;

  public score = 0;
  public day = 0;
  public troops = 11000;
  public morale = 72;
  public rations = 65;
  public sanitation = 70;
  public drill = 25;
  public fatigue = 15;
  public alliance = 18; // Saratoga turning point baseline

  public rationsMode: RationsMode = 'standard';
  public drillActive = false;
  public disciplineBreakdown = false;
  public grumbling = false;

  public selectedWagonId: number | null = null;
  public depotRoutes: Record<DepotId, RouteMode> = {
    lancaster: 'direct',
    reading: 'detour',
    york: 'detour',
  };
  public depotCooldowns: Record<DepotId, number> = {
    lancaster: 0,
    reading: 0,
    york: 0,
  };
  public sanitationCooldown = 0;
  public envoyCooldown = 0;

  public wagons: WagonEntity[] = [];
  public patrols: PatrolEntity[] = [];
  public envoys: EnvoyShipEntity[] = [];
  public duels: DuelEvent[] = [];

  public convoysDelivered = 0;
  public convoysIntercepted = 0;
  public envoysCompleted = 0;

  private nextEntityId = 1;
  private duelCooldown = 0;
  private grumbleToastCooldown = 0;
  private drillDrumTimer = 0;

  constructor() {
    super();
    this.reset('title');
  }

  public reset(targetScreen: ScreenMode = 'playing'): void {
    this.screen = targetScreen;
    this.victory = false;
    this.endReason = '';
    this.paused = false;

    this.score = 0;
    this.day = 0;
    this.troops = 11000;
    this.morale = 72;
    this.rations = 65;
    this.sanitation = 70;
    this.drill = 25;
    this.fatigue = 15;
    this.alliance = 18;

    this.rationsMode = 'standard';
    this.drillActive = false;
    this.disciplineBreakdown = false;
    this.grumbling = false;

    this.selectedWagonId = null;
    this.depotRoutes = {
      lancaster: 'direct',
      reading: 'detour',
      york: 'detour',
    };
    this.depotCooldowns = {
      lancaster: 0,
      reading: 0,
      york: 0,
    };
    this.sanitationCooldown = 0;
    this.envoyCooldown = 0;

    this.wagons = [];
    this.envoys = [];
    this.duels = [];
    this.convoysDelivered = 0;
    this.convoysIntercepted = 0;
    this.envoysCompleted = 0;
    this.duelCooldown = 2.0;
    this.grumbleToastCooldown = 0;
    this.drillDrumTimer = 0;

    this.patrols = PATROLS.map((cfg) => ({
      id: cfg.id,
      name: cfg.name,
      x: cfg.waypoints[0].x,
      y: cfg.waypoints[0].y,
      angle: 0,
      speed: cfg.speed,
      detectRadius: cfg.detectRadius,
      waypoints: cfg.waypoints.map((p) => ({ ...p })),
      waypointIndex: 1 % cfg.waypoints.length,
    }));

    this.emit('state:reset');
  }

  public start(): void {
    this.reset('playing');
    this.emit('toast', 'Winter 1777: Route supply wagons around British patrols and prepare envoys for Paris!');
  }

  public setPaused(p: boolean): void {
    if (this.screen !== 'playing') return;
    this.paused = p;
    this.emit('pause:changed', p);
  }

  public toggleDepotRoute(depotId: DepotId): void {
    this.depotRoutes[depotId] = this.depotRoutes[depotId] === 'direct' ? 'detour' : 'direct';
    const label = this.depotRoutes[depotId] === 'direct' ? 'Direct Road (Fast, Risky)' : 'Ridge Detour (Safer)';
    const cfg = DEPOTS.find((d) => d.id === depotId);
    this.emit('route:toggled', depotId, this.depotRoutes[depotId]);
    if (cfg) {
      this.emit('toast', `${cfg.shortName} route set to ${label}.`);
    }
  }

  public dispatchDepot(depotId: DepotId): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    if (this.depotCooldowns[depotId] > 0) return false;
    const cfg = DEPOTS.find((d) => d.id === depotId);
    if (!cfg) return false;

    const mode = this.depotRoutes[depotId];
    const pts = (mode === 'direct' ? cfg.directWaypoints : cfg.detourWaypoints).map((p) => ({ ...p }));
    const wagon: WagonEntity = {
      id: this.nextEntityId++,
      depotId,
      routeMode: mode,
      x: cfg.pos.x,
      y: cfg.pos.y,
      angle: Math.atan2(pts[0].y - cfg.pos.y, pts[0].x - cfg.pos.x),
      speed: mode === 'direct' ? WAGON_BASE_SPEED : WAGON_BASE_SPEED * 0.86,
      waypoints: pts,
      waypointIndex: 0,
      customDetour: false,
      cargoLabel: cfg.cargoLabel,
    };

    this.wagons.push(wagon);
    this.depotCooldowns[depotId] = cfg.cooldownSec;
    this.emit('wagon:dispatched', wagon);
    return true;
  }

  public selectWagon(wagonId: number | null): void {
    this.selectedWagonId = wagonId;
    this.emit('wagon:selected', wagonId);
  }

  public setWagonCustomWaypoint(wagonId: number, target: Vec2): boolean {
    const wagon = this.wagons.find((w) => w.id === wagonId);
    if (!wagon) return false;
    const clamped: Vec2 = {
      x: clamp(target.x, 70, 1180),
      y: clamp(target.y, 65, 580),
    };
    wagon.waypoints = [clamped, { ...VALLEY_FORGE_POS }];
    wagon.waypointIndex = 0;
    wagon.customDetour = true;
    this.selectedWagonId = null;
    this.emit('wagon:rerouted', wagon, clamped);
    this.emit('toast', 'Convoy rerouted to custom waypoint!');
    return true;
  }

  public cycleRationsMode(): void {
    if (this.screen !== 'playing' || this.paused) return;
    const order: RationsMode[] = ['half', 'standard', 'boost'];
    const idx = order.indexOf(this.rationsMode);
    this.rationsMode = order[(idx + 1) % order.length];
    const desc =
      this.rationsMode === 'half'
        ? 'Half Rations: Saves supplies, lowers morale.'
        : this.rationsMode === 'standard'
          ? 'Standard Rations: Balanced winter upkeep.'
          : 'Boosted Rations: Restores morale & quells mutinous grumbling!';
    this.emit('rations:changed', this.rationsMode);
    this.emit('toast', desc);
  }

  public orderSanitationSweep(): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    if (this.sanitationCooldown > 0 || this.rations < SANITATION_COST) return false;
    this.rations = clamp(this.rations - SANITATION_COST, 0, 100);
    this.sanitation = clamp(this.sanitation + 24, 0, 100);
    this.morale = clamp(this.morale + 3, 0, 100);
    this.sanitationCooldown = SANITATION_COOLDOWN;
    this.score += 35;
    this.emit('camp:sanitation');
    this.emit('toast', 'Sanitation sweep ordered! Winter fever abates (+24% Sanitation).');
    return true;
  }

  public toggleDrill(): void {
    if (this.screen !== 'playing' || this.paused) return;
    this.drillActive = !this.drillActive;
    this.emit('camp:drill_toggle', this.drillActive);
    if (this.drillActive) {
      this.emit('toast', "Baron von Steuben's drill begun! Watch camp fatigue and morale.");
    } else {
      this.emit('toast', 'Drill paused — troops resting to recover fatigue.');
    }
  }

  public getExpectedEnvoyGain(): number {
    // Saratoga turning point baseline + cohesion/morale + Von Steuben drill readiness
    const saratogaBase = 11;
    const moraleFactor = (this.morale / 100) * 12;
    const drillFactor = (this.drill / 100) * 15;
    const penalty = this.disciplineBreakdown ? 0.55 : 1.0;
    return Math.round((saratogaBase + moraleFactor + drillFactor) * penalty);
  }

  public sendParisEnvoy(): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    if (this.envoyCooldown > 0 || this.rations < ENVOY_COST) return false;
    this.rations = clamp(this.rations - ENVOY_COST, 0, 100);
    this.envoyCooldown = ENVOY_COOLDOWN;

    const expectedGain = this.getExpectedEnvoyGain();
    const envoy: EnvoyShipEntity = {
      id: this.nextEntityId++,
      x: ENVOY_START_POS.x,
      y: ENVOY_START_POS.y,
      progress: 0,
      startPos: { ...ENVOY_START_POS },
      endPos: { ...ENVOY_END_POS },
      expectedGain,
    };
    this.envoys.push(envoy);
    this.emit('envoy:sent', envoy);
    this.emit('toast', `Diplomatic envoy dispatched to Paris! Projected Alliance gain: +${expectedGain}%.`);
    return true;
  }

  public step(rawDt: number): void {
    const dt = Math.min(Math.max(rawDt, 0), 0.1);
    if (dt <= 0) return;

    // Even on title screen, let patrols gently roam for live animated backdrop!
    this.updatePatrols(dt, this.screen === 'playing' ? 1.0 : 0.65);

    if (this.screen !== 'playing' || this.paused) return;

    // 1. Cooldowns & Calendar
    this.day += dt / SECONDS_PER_DAY;
    for (const id of ['lancaster', 'reading', 'york'] as DepotId[]) {
      this.depotCooldowns[id] = Math.max(0, this.depotCooldowns[id] - dt);
    }
    this.sanitationCooldown = Math.max(0, this.sanitationCooldown - dt);
    this.envoyCooldown = Math.max(0, this.envoyCooldown - dt);
    this.grumbleToastCooldown = Math.max(0, this.grumbleToastCooldown - dt);

    // 2. Camp Rations, Sanitation, Fatigue, Drill & Discipline
    const rationsDrain =
      this.rationsMode === 'half' ? 0.95 : this.rationsMode === 'standard' ? 1.85 : 3.25;
    const drillExtraRations = this.drillActive ? 0.65 : 0;
    this.rations = clamp(this.rations - (rationsDrain + drillExtraRations) * dt, 0, 100);

    // Sanitation steadily degrades in winter camp
    this.sanitation = clamp(this.sanitation - 1.35 * dt, 0, 100);

    // Morale & Fatigue effects
    let moraleDelta = 0;
    if (this.rations <= 2) {
      moraleDelta -= 4.2;
      this.troops = Math.max(0, this.troops - 48 * dt);
    } else if (this.rationsMode === 'half') {
      moraleDelta -= 1.35;
    } else if (this.rationsMode === 'boost') {
      moraleDelta += 2.35;
    } else {
      moraleDelta -= 0.18;
    }

    if (this.sanitation < 40) {
      const severity = (40 - this.sanitation) / 40;
      moraleDelta -= 1.8 * severity;
      this.troops = Math.max(0, this.troops - (24 + 55 * severity) * dt);
    }

    // Discipline breakdown triggers when morale < 45 or fatigue > 70 during drill
    const shouldBreakDown =
      this.morale < 44 || (this.drillActive && this.fatigue > 72) || (this.grumbling && this.rationsMode !== 'boost' && this.morale < 56);

    if (shouldBreakDown && !this.disciplineBreakdown) {
      this.disciplineBreakdown = true;
      this.grumbling = true;
      this.emit('camp:breakdown', true);
      if (this.grumbleToastCooldown <= 0) {
        this.emit('toast', 'Discipline breaking down! Troops grumbling & dueling — Boost Rations!');
        this.grumbleToastCooldown = 8;
      }
    } else if (this.disciplineBreakdown && this.morale >= 54 && this.fatigue < 62) {
      this.disciplineBreakdown = false;
      this.grumbling = false;
      this.emit('camp:breakdown', false);
      this.emit('toast', 'Order restored in Valley Forge camp!');
    }

    if (this.rationsMode === 'boost' && this.grumbling && this.rations > 8) {
      moraleDelta += 1.6;
      if (this.morale >= 48) {
        this.grumbling = false;
      }
    }

    if (this.drillActive) {
      const trainingRate = this.disciplineBreakdown ? 0.65 : 2.6;
      const fatigueRate = this.disciplineBreakdown ? 4.4 : 2.5;
      this.drill = clamp(this.drill + trainingRate * dt, 0, 100);
      this.fatigue = clamp(this.fatigue + fatigueRate * dt, 0, 100);
      if (!this.disciplineBreakdown) {
        moraleDelta += 0.35;
      } else {
        moraleDelta -= 0.8;
      }
      this.drillDrumTimer -= dt;
      if (this.drillDrumTimer <= 0) {
        this.drillDrumTimer = 4.2;
        this.emit('camp:drill_pulse');
      }
    } else {
      this.fatigue = clamp(this.fatigue - 3.6 * dt, 0, 100);
    }

    this.morale = clamp(this.morale + moraleDelta * dt, 0, 100);

    // Impromptu target-practice duels when discipline is broken
    this.updateDuels(dt);

    // 3. Move Supply Wagons & Check Interceptions / Arrivals
    this.updateWagons(dt);

    // 4. Move Diplomatic Envoys to Paris
    this.updateEnvoys(dt);

    // 5. Passive score for holding the line
    this.score += dt * (this.morale > 55 ? 2.2 : 0.8);

    // 6. Check Victory / Defeat
    if (this.alliance >= 100) {
      this.finishGame(
        true,
        'France has signed the Treaty of Alliance! French warships and funds now sail for Yorktown.'
      );
      return;
    }
    if (this.morale <= 0) {
      this.finishGame(
        false,
        'Army morale collapsed in the snows of Valley Forge before French aid could be secured.'
      );
      return;
    }
    if (this.troops <= 1500) {
      this.finishGame(
        false,
        'Winter sickness and starvation depleted the Continental ranks beyond recovery.'
      );
      return;
    }
    if (this.day >= WINTER_TOTAL_DAYS) {
      if (this.alliance >= 80) {
        this.finishGame(
          true,
          'Spring arrives at Valley Forge! Your disciplined army marches out with French support toward Yorktown.'
        );
      } else {
        this.finishGame(
          false,
          'Spring arrived before the Franco-American alliance was sealed in Paris.'
        );
      }
    }
  }

  private updatePatrols(dt: number, speedMult: number): void {
    // Late winter patrols move slightly faster
    const winterEscalation = 1 + Math.min(0.28, (this.day / WINTER_TOTAL_DAYS) * 0.28);
    for (const p of this.patrols) {
      const target = p.waypoints[p.waypointIndex];
      const dx = target.x - p.x;
      const dy = target.y - p.y;
      const dist = Math.hypot(dx, dy);
      const stepDist = p.speed * speedMult * winterEscalation * dt;
      if (dist <= stepDist || dist < 2) {
        p.x = target.x;
        p.y = target.y;
        p.waypointIndex = (p.waypointIndex + 1) % p.waypoints.length;
      } else {
        p.angle = Math.atan2(dy, dx);
        p.x += (dx / dist) * stepDist;
        p.y += (dy / dist) * stepDist;
      }
    }
  }

  private updateWagons(dt: number): void {
    const remaining: WagonEntity[] = [];
    for (const w of this.wagons) {
      const target = w.waypoints[w.waypointIndex];
      if (!target) continue;

      const dx = target.x - w.x;
      const dy = target.y - w.y;
      const dist = Math.hypot(dx, dy);
      const stepDist = w.speed * dt;
      if (dist <= stepDist || dist < 4) {
        w.x = target.x;
        w.y = target.y;
        w.waypointIndex++;
      } else {
        w.angle = Math.atan2(dy, dx);
        w.x += (dx / dist) * stepDist;
        w.y += (dy / dist) * stepDist;
      }

      // Check British patrol interception!
      let intercepted = false;
      for (const p of this.patrols) {
        if (Math.hypot(w.x - p.x, w.y - p.y) <= p.detectRadius) {
          intercepted = true;
          break;
        }
      }

      if (intercepted) {
        this.convoysIntercepted++;
        // Severe troop morale drop & instant resource reserve plunge!
        this.morale = clamp(this.morale - 14, 0, 100);
        this.rations = clamp(this.rations - 12, 0, 100);
        if (this.selectedWagonId === w.id) this.selectedWagonId = null;
        this.emit('wagon:intercepted', w);
        this.emit(
          'toast',
          `CONVOY INTERCEPTED! British patrol seized ${w.cargoLabel} (-14% Morale, -12 Rations)!`
        );
        continue;
      }

      // Check arrival at Valley Forge
      if (w.waypointIndex >= w.waypoints.length) {
        this.convoysDelivered++;
        const cfg = DEPOTS.find((d) => d.id === w.depotId);
        if (cfg) {
          this.rations = clamp(this.rations + cfg.rewards.rations, 0, 100);
          this.morale = clamp(this.morale + cfg.rewards.morale, 0, 100);
          this.sanitation = clamp(this.sanitation + cfg.rewards.sanitation, 0, 100);
          this.drill = clamp(this.drill + cfg.rewards.drill, 0, 100);
        }
        this.score += 90;
        if (this.selectedWagonId === w.id) this.selectedWagonId = null;
        this.emit('wagon:arrived', w, cfg);
        continue;
      }

      remaining.push(w);
    }
    this.wagons = remaining;
  }

  private updateEnvoys(dt: number): void {
    const active: EnvoyShipEntity[] = [];
    for (const e of this.envoys) {
      e.progress += dt / ENVOY_TRAVEL_TIME;
      const t = clamp(e.progress, 0, 1);
      e.x = e.startPos.x + (e.endPos.x - e.startPos.x) * t;
      e.y = e.startPos.y + (e.endPos.y - e.startPos.y) * t + Math.sin(t * Math.PI) * -14;

      if (e.progress >= 1) {
        this.envoysCompleted++;
        const gain = e.expectedGain;
        this.alliance = clamp(this.alliance + gain, 0, 100);
        // French financial & supply aid arrives with successful envoys!
        const aidRations = Math.round(8 + gain * 0.35);
        this.rations = clamp(this.rations + aidRations, 0, 100);
        this.morale = clamp(this.morale + 5, 0, 100);
        this.score += 180 + gain * 6;
        this.emit('envoy:resolved', e, gain, aidRations);
        this.emit(
          'toast',
          `Paris Envoy succeeded! +${gain}% French Alliance & +${aidRations} Rations in French aid!`
        );
      } else {
        active.push(e);
      }
    }
    this.envoys = active;
  }

  private updateDuels(dt: number): void {
    for (const d of this.duels) {
      d.timer -= dt;
    }
    this.duels = this.duels.filter((d) => d.timer > 0);

    if (this.disciplineBreakdown) {
      this.duelCooldown -= dt;
      if (this.duelCooldown <= 0) {
        this.duelCooldown = 2.8;
        const angle = (this.nextEntityId * 1.7) % (Math.PI * 2);
        const duel: DuelEvent = {
          id: this.nextEntityId++,
          x: VALLEY_FORGE_POS.x + Math.cos(angle) * 52,
          y: VALLEY_FORGE_POS.y + Math.sin(angle) * 44,
          timer: 1.8,
        };
        this.duels.push(duel);
        this.emit('camp:duel', duel);
      }
    }
  }

  private finishGame(victory: boolean, reason: string): void {
    this.screen = 'gameover';
    this.victory = victory;
    this.endReason = reason;
    if (victory) {
      this.score += Math.round(this.morale * 8 + this.drill * 6 + this.troops * 0.08);
    }
    this.emit('game:over', victory, reason);
  }

  public getSnapshot(): GameStateSnapshot {
    return {
      screen: this.screen,
      victory: this.victory,
      endReason: this.endReason,
      paused: this.paused,
      score: Math.round(this.score),
      lives: Math.max(0, Math.ceil(this.morale / 25)),
      day: Math.floor(this.day),
      maxDays: WINTER_TOTAL_DAYS,
      dateLabel: formatWinterDate(this.day),
      troops: Math.round(this.troops),
      morale: Math.round(this.morale),
      rations: Math.round(this.rations),
      sanitation: Math.round(this.sanitation),
      drill: Math.round(this.drill),
      fatigue: Math.round(this.fatigue),
      alliance: Math.round(this.alliance),
      rationsMode: this.rationsMode,
      drillActive: this.drillActive,
      disciplineBreakdown: this.disciplineBreakdown,
      grumbling: this.grumbling,
      selectedWagonId: this.selectedWagonId,
      depotRoutes: { ...this.depotRoutes },
      depotCooldowns: { ...this.depotCooldowns },
      sanitationCooldown: Number(this.sanitationCooldown.toFixed(1)),
      envoyCooldown: Number(this.envoyCooldown.toFixed(1)),
      convoysDelivered: this.convoysDelivered,
      convoysIntercepted: this.convoysIntercepted,
      envoysCompleted: this.envoysCompleted,
      player: {
        x: VALLEY_FORGE_POS.x,
        y: VALLEY_FORGE_POS.y,
        wagons: this.wagons.length,
      },
    };
  }
}
