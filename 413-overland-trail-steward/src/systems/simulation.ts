import EventEmitter from 'eventemitter3';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import {
  CARGO_ITEMS,
  DEFAULT_CARGO,
  DEPARTURE_OPTIONS,
  HARD_WINTER_DAY,
  MAX_WAGON_CAPACITY_LB,
  OCTOBER_SNOW_DAY,
  STARTING_BUDGET,
  TERRITORIES,
  TOTAL_TRAIL_MILES,
  TRAIL_MILESTONES,
  calculateManifestCost,
  calculatePayloadWeight,
  formatDayOfYear,
  getElevationAtMile,
  getRegionAtMile,
  getSeasonBand,
  getTerritoryAtMile,
  type MilestoneTrigger,
} from '../data/trailData';
import type {
  ActiveEncounter,
  CargoManifest,
  DepartureWindowId,
  FinalReport,
  PaceMode,
  RationMode,
  SavedLedger,
  TrailState,
  WeatherType,
} from '../types';
import type { SfxKey } from './audio';

export interface SimEvents {
  stateChanged: (state: TrailState) => void;
  toast: (message: string) => void;
  sfx: (key: SfxKey) => void;
  ledgerLoaded: (ledger: SavedLedger) => void;
}

const DEFAULT_LEDGER: SavedLedger = {
  schemaVersion: 1,
  bestScore: 0,
  expeditionsCompleted: 0,
  bestGrade: '—',
};

const LEDGER_KEY = 'overland_steward_ledger_v1';

export class TrailSimulation extends EventEmitter<SimEvents> {
  public state: TrailState;
  public ledger: SavedLedger = { ...DEFAULT_LEDGER };

  private triggeredMilestones = new Set<string>();
  private dayAccumulator = 0;
  private eventCooldownDays = 4;
  private creakCooldown = 0;
  private rngSeed = 184605;

  constructor() {
    super();
    this.state = this.createInitialState('title');
    void this.hydrateLedger();
  }

  private nextRand(): number {
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 4294967296;
  }

  private async hydrateLedger(): Promise<void> {
    try {
      const raw = await loadState<Partial<SavedLedger>>(LEDGER_KEY, DEFAULT_LEDGER);
      if (raw && typeof raw === 'object') {
        this.ledger = {
          schemaVersion: 1,
          bestScore: Number.isFinite(raw.bestScore) ? Number(raw.bestScore) : 0,
          expeditionsCompleted: Number.isFinite(raw.expeditionsCompleted)
            ? Number(raw.expeditionsCompleted)
            : 0,
          bestGrade: typeof raw.bestGrade === 'string' ? raw.bestGrade : '—',
        };
        this.emit('ledgerLoaded', this.ledger);
      }
    } catch {
      // Ignore storage errors
    }
  }

  private createInitialState(screen: TrailState['screen']): TrailState {
    const cargo: CargoManifest = { ...DEFAULT_CARGO };
    const departure: DepartureWindowId = 'mid_spring';
    const depOpt = DEPARTURE_OPTIONS.find((d) => d.id === departure)!;
    const dayOfYear = depOpt.startDayOfYear;
    const region = getRegionAtMile(0);
    const territory = getTerritoryAtMile(0);
    const payloadWeight = calculatePayloadWeight(cargo);
    const cost = calculateManifestCost(cargo);

    return {
      screen,
      score: 0,
      lives: 1,
      player: {
        miles: 0,
        elevation: getElevationAtMile(0),
        health: 100,
        morale: 92,
        wagonCondition: 100,
      },
      dayOfYear,
      daysElapsed: 0,
      dateLabel: formatDayOfYear(dayOfYear),
      season: getSeasonBand(dayOfYear),
      weather: 'Clear Prairie',
      region,
      territory,
      departureWindow: departure,
      pace: 'steady',
      rations: 'filling',
      cargo,
      payloadWeight,
      maxCapacity: MAX_WAGON_CAPACITY_LB,
      budgetRemaining: STARTING_BUDGET - cost,
      overlayEnabled: false,
      cargoDrawerOpen: false,
      paused: false,
      fragilePatch: false,
      riverApproaching: false,
      bisonNearby: false,
      settlementNearby: false,
      landmarkNearby: false,
      impact: {
        treatyRespect: 85,
        bisonDisruption: 8,
        grazingFootprint: 10,
        loggedTerritories: [],
        diplomaticAlliances: 0,
      },
      activeEncounter: null,
      report: null,
      lastToast: '',
    };
  }

  public openOutfitting(): void {
    this.triggeredMilestones.clear();
    this.dayAccumulator = 0;
    this.eventCooldownDays = 4;
    this.state = this.createInitialState('outfitting');
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public applyBalancedPreset(): void {
    this.state.cargo = { ...DEFAULT_CARGO };
    this.recomputeCargoTotals();
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public adjustCargo(key: keyof CargoManifest, deltaSteps: number): void {
    if (this.state.screen !== 'outfitting') return;
    const def = CARGO_ITEMS.find((i) => i.key === key);
    if (!def) return;
    const nextVal = Math.max(def.min, Math.min(def.max, this.state.cargo[key] + deltaSteps * def.step));
    const trialCargo: CargoManifest = { ...this.state.cargo, [key]: nextVal };
    const trialWeight = calculatePayloadWeight(trialCargo);
    const trialCost = calculateManifestCost(trialCargo);

    if (deltaSteps > 0 && trialWeight > MAX_WAGON_CAPACITY_LB) {
      this.pushToast('Wagon at maximum 2,000 lb capacity!');
      return;
    }
    if (deltaSteps > 0 && trialCost > STARTING_BUDGET) {
      this.pushToast('Not enough outfitting funds remaining.');
      return;
    }

    this.state.cargo = trialCargo;
    this.recomputeCargoTotals();
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public setDepartureWindow(id: DepartureWindowId): void {
    if (this.state.screen !== 'outfitting') return;
    const opt = DEPARTURE_OPTIONS.find((d) => d.id === id);
    if (!opt) return;
    this.state.departureWindow = id;
    this.state.dayOfYear = opt.startDayOfYear;
    this.state.dateLabel = formatDayOfYear(opt.startDayOfYear);
    this.state.season = getSeasonBand(opt.startDayOfYear);
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public departTrail(): void {
    this.triggeredMilestones.clear();
    this.dayAccumulator = 0;
    this.eventCooldownDays = 5;
    this.state.screen = 'playing';
    this.state.paused = false;
    this.state.activeEncounter = null;
    this.state.report = null;
    this.recomputeCargoTotals();
    this.updateWeatherForDay();
    this.emit('sfx', 'creak');
    this.pushToast(`Departed Independence on ${this.state.dateLabel}. Clear the passes before October!`);
    this.emit('stateChanged', this.state);
  }

  public startQuickJourney(): void {
    this.state = this.createInitialState('outfitting');
    this.departTrail();
  }

  public setPace(pace: PaceMode): void {
    if (this.state.screen !== 'playing') return;
    this.state.pace = pace;
    this.emit('sfx', pace === 'halt' ? 'camp' : 'click');
    const msg =
      pace === 'steady'
        ? 'Pace set to Steady: balanced miles and low wagon strain.'
        : pace === 'grueling'
          ? 'Pace set to Grueling: faster miles, higher axle wear & grazing impact.'
          : 'Caravan halted to rest and recover health & morale.';
    this.pushToast(msg);
    this.emit('stateChanged', this.state);
  }

  public setRations(rations: RationMode): void {
    if (this.state.screen !== 'playing') return;
    this.state.rations = rations;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public setOverlay(enabled: boolean): void {
    this.state.overlayEnabled = enabled;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public toggleOverlay(): void {
    this.setOverlay(!this.state.overlayEnabled);
  }

  public toggleCargoDrawer(): void {
    this.state.cargoDrawerOpen = !this.state.cargoDrawerOpen;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public logCurrentTerritory(): void {
    if (this.state.screen !== 'playing') return;
    const t = this.state.territory;
    if (this.state.impact.loggedTerritories.includes(t.id)) {
      this.pushToast(`${t.name} is already recorded in your survey journal.`);
      return;
    }
    this.state.impact.loggedTerritories.push(t.id);
    this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 5);
    this.state.score += 120;
    this.emit('sfx', 'diplomacy');
    this.pushToast(`Survey logged: ${t.name} (${this.state.impact.loggedTerritories.length}/${TERRITORIES.length})`);
    this.emit('stateChanged', this.state);
  }

  public actionScavenge(): void {
    if (this.state.screen !== 'playing' || this.state.activeEncounter) return;
    this.advanceDays(1);
    const r = this.nextRand();
    const flourFound = 20 + Math.round(r * 25);
    const waterFound = this.state.region.id === 'high_plains' ? 6 : 12;
    const herbsFound = r > 0.45 ? 1 : 0;

    this.state.cargo.flour += flourFound;
    this.state.cargo.water = Math.min(140, this.state.cargo.water + waterFound);
    this.state.cargo.herbs += herbsFound;
    this.state.impact.grazingFootprint = Math.min(100, this.state.impact.grazingFootprint + 3);
    this.recomputeCargoTotals();
    this.emit('sfx', 'camp');
    this.pushToast(
      `Scavenged +${flourFound} lb provisions, +${waterFound} gal water${herbsFound ? ', +1 herb bundle' : ''} (1 day).`,
    );
    this.emit('stateChanged', this.state);
  }

  public actionBrewMedicine(): void {
    if (this.state.screen !== 'playing' || this.state.activeEncounter) return;
    if (this.state.cargo.herbs <= 0) {
      this.pushToast('No medicinal herbs left. Scavenge or barter for trail plants.');
      return;
    }
    this.state.cargo.herbs -= 1;
    this.state.player.health = Math.min(100, this.state.player.health + 22);
    this.state.player.morale = Math.min(100, this.state.player.morale + 10);
    this.recomputeCargoTotals();
    this.emit('sfx', 'camp');
    this.pushToast('Brewed natural trail medicine: +22% Health, +10% Morale.');
    this.emit('stateChanged', this.state);
  }

  public actionQuickRepair(): void {
    if (this.state.screen !== 'playing' || this.state.activeEncounter) return;
    if (this.state.player.wagonCondition >= 96 && !this.state.fragilePatch) {
      this.pushToast('Wagon wheels and axles are already in sturdy condition.');
      return;
    }
    if (this.state.cargo.axles > 0) {
      this.state.cargo.axles -= 1;
      this.state.player.wagonCondition = Math.min(100, this.state.player.wagonCondition + 38);
      this.state.fragilePatch = false;
      this.advanceDays(1);
      this.recomputeCargoTotals();
      this.emit('sfx', 'repair');
      this.pushToast('Thorough repair complete: +38% Wagon Condition (-1 Spare Axle, 1 day).');
    } else {
      this.state.player.wagonCondition = Math.min(82, this.state.player.wagonCondition + 16);
      this.state.fragilePatch = true;
      this.emit('sfx', 'repair');
      this.pushToast('Applied makeshift timber patch (+16% Wagon, fragile).');
    }
    this.emit('stateChanged', this.state);
  }

  public actionQuickBarter(): void {
    if (this.state.screen !== 'playing' || this.state.activeEncounter) return;
    if (this.state.cargo.tradeGoods <= 0) {
      this.pushToast('No trade goods left to barter.');
      return;
    }
    this.state.cargo.tradeGoods -= 1;
    this.state.cargo.flour += 75;
    this.state.cargo.water = Math.min(140, this.state.cargo.water + 15);
    this.state.cargo.herbs += 1;
    this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 4);
    this.recomputeCargoTotals();
    this.emit('sfx', 'diplomacy');
    this.pushToast('Bartered 1 Trade Crate for +75 lb flour, +15 gal water & +1 herb bundle.');
    this.emit('stateChanged', this.state);
  }

  public pause(): void {
    this.state.paused = true;
    this.emit('stateChanged', this.state);
  }

  public resume(): void {
    this.state.paused = false;
    this.emit('stateChanged', this.state);
  }

  /**
   * Advances simulation deterministically by `dtSeconds`.
   * 1 real second ≈ 0.85 trail days at Steady pace (smooth, engaging cadence).
   */
  public step(dtSeconds: number): void {
    if (
      this.state.screen !== 'playing' ||
      this.state.paused ||
      this.state.activeEncounter ||
      dtSeconds <= 0
    ) {
      return;
    }

    const clampedDt = Math.min(dtSeconds, 0.25);
    const daysPerSecond = 0.85;
    const deltaDays = clampedDt * daysPerSecond;
    this.dayAccumulator += deltaDays;
    this.creakCooldown = Math.max(0, this.creakCooldown - clampedDt);

    // Compute continuous mile progress while moving
    if (this.state.pace !== 'halt') {
      const weightRatio = this.state.payloadWeight / MAX_WAGON_CAPACITY_LB;
      const weightFactor = 1.12 - weightRatio * 0.26; // lighter wagons move faster
      const paceMilesPerDay = this.state.pace === 'grueling' ? 22.5 : 15.5;
      const weatherFactor =
        this.state.weather === 'October Snow'
          ? 0.55
          : this.state.weather === 'Spring Rain' || this.state.weather === 'Dust Squall'
            ? 0.82
            : 1.0;
      const wagonFactor = 0.65 + (this.state.player.wagonCondition / 100) * 0.35;

      const milesDelta = paceMilesPerDay * weightFactor * weatherFactor * wagonFactor * deltaDays;
      this.state.player.miles = Math.min(TOTAL_TRAIL_MILES, this.state.player.miles + milesDelta);
      this.state.player.elevation = getElevationAtMile(this.state.player.miles);
      this.state.region = getRegionAtMile(this.state.player.miles);
      this.state.territory = getTerritoryAtMile(this.state.player.miles);

      // Visual proximity indicators for Phaser scene props
      this.updateWorldProximity();

      if (this.creakCooldown <= 0 && this.nextRand() < 0.08) {
        this.emit('sfx', 'creak');
        this.creakCooldown = 6.5;
      }
    }

    // Process full trail days
    while (this.dayAccumulator >= 1.0) {
      this.dayAccumulator -= 1.0;
      this.processSingleTrailDay();
      if (this.state.screen !== 'playing' || this.state.activeEncounter) {
        break;
      }
    }

    // Check milestones
    if (this.state.screen === 'playing' && !this.state.activeEncounter) {
      this.checkMilestones();
    }

    // Check victory
    if (this.state.screen === 'playing' && this.state.player.miles >= TOTAL_TRAIL_MILES) {
      this.finishExpedition(true, 'Your wagon train descended into the lush Oregon Valley!');
      return;
    }

    this.state.score = this.computeLiveScore();
    this.emit('stateChanged', this.state);
  }

  private updateWorldProximity(): void {
    const m = this.state.player.miles;
    this.state.riverApproaching = TRAIL_MILESTONES.some(
      (ms) => ms.type === 'river' && Math.abs(ms.mile - m) < 35,
    );
    this.state.settlementNearby = TRAIL_MILESTONES.some(
      (ms) => ms.type === 'diplomacy' && Math.abs(ms.mile - m) < 42,
    );
    this.state.landmarkNearby = Math.abs(585 - m) < 55 || Math.abs(1140 - m) < 50;
    this.state.bisonNearby = this.state.territory.bisonDensity >= 0.45;
  }

  private advanceDays(days: number): void {
    for (let i = 0; i < days; i++) {
      this.state.dayOfYear += 1;
      this.state.daysElapsed += 1;
      this.state.dateLabel = formatDayOfYear(this.state.dayOfYear);
      this.state.season = getSeasonBand(this.state.dayOfYear);
    }
    this.updateWeatherForDay();
  }

  private processSingleTrailDay(): void {
    this.state.dayOfYear += 1;
    this.state.daysElapsed += 1;
    this.state.dateLabel = formatDayOfYear(this.state.dayOfYear);
    this.state.season = getSeasonBand(this.state.dayOfYear);
    this.updateWeatherForDay();

    // Daily rations consumption
    const flourUse =
      this.state.rations === 'filling' ? 5.2 : this.state.rations === 'meager' ? 3.4 : 2.1;
    const waterUse =
      (this.state.weather === 'Summer Heat' || this.state.weather === 'Dust Squall' ? 1.55 : 1.0) *
      (this.state.pace === 'grueling' ? 1.25 : 1.0);

    this.state.cargo.flour = Math.max(0, +(this.state.cargo.flour - flourUse).toFixed(1));
    this.state.cargo.water = Math.max(0, +(this.state.cargo.water - waterUse).toFixed(1));
    // Natural river/rain water refill in Prairie/River Valleys/Oregon
    if (
      this.state.weather === 'Spring Rain' ||
      this.state.region.id === 'river_valleys' ||
      this.state.region.id === 'oregon_valley'
    ) {
      this.state.cargo.water = Math.min(120, +(this.state.cargo.water + 0.65).toFixed(1));
    }
    this.recomputeCargoTotals();

    // Health, morale, wagon wear
    let healthDelta = 0;
    let moraleDelta = 0;
    let wagonWear = 0;

    if (this.state.pace === 'halt') {
      healthDelta += 5.5;
      moraleDelta += 4.5;
    } else if (this.state.pace === 'grueling') {
      healthDelta -= 2.4;
      moraleDelta -= 2.0;
      wagonWear += this.state.fragilePatch ? 4.2 : 2.3;
      this.state.impact.grazingFootprint = Math.min(100, this.state.impact.grazingFootprint + 0.65);
      if (this.state.territory.bisonDensity > 0.5) {
        this.state.impact.bisonDisruption = Math.min(100, this.state.impact.bisonDisruption + 0.75);
      }
    } else {
      wagonWear += this.state.fragilePatch ? 2.4 : 1.05;
      this.state.impact.grazingFootprint = Math.min(100, this.state.impact.grazingFootprint + 0.25);
      if (this.state.territory.bisonDensity > 0.6) {
        this.state.impact.bisonDisruption = Math.min(100, this.state.impact.bisonDisruption + 0.25);
      }
    }

    if (this.state.rations === 'filling' && this.state.cargo.flour > 0) {
      healthDelta += 1.0;
      moraleDelta += 0.6;
    } else if (this.state.rations === 'bare') {
      healthDelta -= 2.2;
      moraleDelta -= 2.0;
    } else if (this.state.rations === 'meager') {
      moraleDelta -= 0.4;
    }

    if (this.state.cargo.flour <= 0) {
      healthDelta -= 5.5;
      moraleDelta -= 4.0;
    }
    if (this.state.cargo.water <= 0) {
      healthDelta -= 6.5;
      moraleDelta -= 4.5;
    }
    if (this.state.weather === 'October Snow') {
      healthDelta -= 3.2;
      moraleDelta -= 2.4;
      wagonWear += 1.2;
    }

    this.state.player.health = Math.max(0, Math.min(100, +(this.state.player.health + healthDelta).toFixed(1)));
    this.state.player.morale = Math.max(0, Math.min(100, +(this.state.player.morale + moraleDelta).toFixed(1)));
    this.state.player.wagonCondition = Math.max(
      0,
      Math.min(100, +(this.state.player.wagonCondition - wagonWear).toFixed(1)),
    );

    // Check defeat conditions
    if (this.state.player.health <= 0) {
      this.finishExpedition(false, 'Exhaustion and dwindling provisions overwhelmed the wagon party.');
      return;
    }
    if (this.state.player.wagonCondition <= 0) {
      this.finishExpedition(false, 'The wagon frame collapsed beyond repair on the open trail.');
      return;
    }
    if (this.state.dayOfYear >= HARD_WINTER_DAY && this.state.player.miles < 1760) {
      this.finishExpedition(
        false,
        'Heavy October snows sealed the Mountain Passes before your wagon train could descend.',
      );
      return;
    }

    // Dynamic random trail events (hazards, shortages, storms)
    this.eventCooldownDays -= 1;
    if (this.eventCooldownDays <= 0 && this.state.pace !== 'halt' && this.state.player.miles > 60 && this.state.player.miles < 1940) {
      const roll = this.nextRand();
      if (this.state.cargo.flour < 85 && roll < 0.4) {
        this.triggerLowSupplyEncounter();
        this.eventCooldownDays = 14;
      } else if (roll < 0.16) {
        this.triggerGearHazardEncounter();
        this.eventCooldownDays = 16;
      } else if (this.state.player.health < 68 && roll < 0.34) {
        this.triggerIllnessEncounter();
        this.eventCooldownDays = 15;
      }
    }
  }

  private updateWeatherForDay(): void {
    const s = this.state.season;
    const r = this.nextRand();
    if (s === 'october_snow') {
      this.state.weather =
        this.state.player.elevation > 4000 || this.state.dayOfYear > OCTOBER_SNOW_DAY + 6
          ? 'October Snow'
          : 'Autumn Chill';
    } else if (s === 'autumn') {
      this.state.weather = r < 0.6 ? 'Autumn Chill' : 'Clear Prairie';
    } else if (s === 'summer') {
      if (this.state.region.id === 'high_plains' && r < 0.38) {
        this.state.weather = 'Dust Squall';
      } else {
        this.state.weather = r < 0.65 ? 'Summer Heat' : 'Clear Prairie';
      }
    } else {
      this.state.weather = r < 0.45 ? 'Spring Rain' : 'Clear Prairie';
    }
  }

  private checkMilestones(): void {
    for (const ms of TRAIL_MILESTONES) {
      if (!this.triggeredMilestones.has(ms.id) && this.state.player.miles >= ms.mile) {
        this.triggeredMilestones.add(ms.id);
        this.openMilestoneEncounter(ms);
        return;
      }
    }
  }

  private openMilestoneEncounter(ms: MilestoneTrigger): void {
    if (ms.type === 'river') {
      const dep = DEPARTURE_OPTIONS.find((d) => d.id === this.state.departureWindow)!;
      const depth = +(
        (ms.riverDepth ?? 4.2) +
        (this.state.season === 'spring' ? 0.6 : 0) +
        dep.riverRiskBonus * 2
      ).toFixed(1);
      const weightPct = Math.round((this.state.payloadWeight / MAX_WAGON_CAPACITY_LB) * 100);
      const fordRisk = Math.min(82, Math.max(12, Math.round(depth * 9 + weightPct * 0.35 - 22)));

      this.emit('sfx', 'splash');
      this.state.activeEncounter = {
        id: ms.id,
        category: 'river',
        title: ms.name,
        body: `${ms.description} Current depth: ${depth} ft. Your payload is ${this.state.payloadWeight} lb (${weightPct}% capacity).`,
        riverWaterDepth: depth,
        choices: [
          {
            id: 'river_ford',
            label: 'Ford the River',
            description: `Drive oxen straight across the shoal. Est. swamping risk: ${fordRisk}%.`,
            costBadge: 'Fast • Risky',
          },
          {
            id: 'river_caulk',
            label: 'Caulk Wagon & Float',
            description: 'Pitch-seal the wagon bed and float across safely using timber & time.',
            costBadge: '2 Days • -20 lb Flour',
          },
          {
            id: 'river_ferry',
            label: 'Hire Local Ferry / Wait for Low Water',
            description:
              this.state.cargo.tradeGoods > 0
                ? 'Trade 1 crate with river ferrymen for a dry, safe crossing.'
                : 'Wait 3 days for runoff to subside before crossing.',
            costBadge: this.state.cargo.tradeGoods > 0 ? '-1 Trade Crate • Safe' : '3 Days • Safe',
          },
        ],
      };
    } else if (ms.type === 'diplomacy') {
      this.emit('sfx', 'diplomacy');
      this.state.activeEncounter = {
        id: ms.id,
        category: 'diplomacy',
        title: ms.name,
        body: ms.description,
        territoryId: ms.territoryId,
        choices: [
          {
            id: 'dip_trade',
            label: 'Negotiate & Trade Goods',
            description: 'Honor treaty boundaries, offer trade crates, and receive grazing etiquette guidance.',
            costBadge: '-1 Trade Crate • +Treaty',
            disabled: this.state.cargo.tradeGoods < 1,
            disabledReason: 'Needs 1 Trade Crate',
          },
          {
            id: 'dip_share',
            label: 'Share Surplus Provisions for Guidance',
            description: 'Share flour to build goodwill; local guides mark safer river bends and forage.',
            costBadge: '-45 lb Flour • +Allies',
            disabled: this.state.cargo.flour < 45,
            disabledReason: 'Needs 45 lb Flour',
          },
          {
            id: 'dip_independent',
            label: 'Forge an Independent Path',
            description: 'Skirt around settlements over rougher terrain to avoid disturbance, costing time & axle wear.',
            costBadge: '2 Days • -10% Wagon',
          },
        ],
      };
    } else {
      // Landmark & Bison corridor
      this.emit('sfx', 'diplomacy');
      this.state.activeEncounter = {
        id: ms.id,
        category: 'ecology',
        title: ms.name,
        body: ms.description,
        territoryId: ms.territoryId,
        choices: [
          {
            id: 'eco_wait_bison',
            label: 'Halt & Let Bison Herd Cross',
            description: 'Wait 1 day while logging migration patterns in your Steward journal.',
            costBadge: '1 Day • -Bison Impact',
          },
          {
            id: 'eco_wide_berth',
            label: 'Take Wide Northern Detour',
            description: 'Keep distance from the herd along gravelly ridges.',
            costBadge: '1 Day • -8% Wagon',
          },
          {
            id: 'eco_push_through',
            label: 'Push Straight Through Corridor',
            description: 'Save time on the trail, but scatter the herd and damage prairie forage.',
            costBadge: 'Fast • High Eco Impact',
          },
        ],
      };
    }
    this.emit('stateChanged', this.state);
  }

  private triggerGearHazardEncounter(): void {
    this.emit('sfx', 'hazard');
    this.state.activeEncounter = {
      id: `hazard_${this.state.daysElapsed}`,
      category: 'hazard',
      title: 'Cracked Wagon Axle & Loose Tire',
      body: 'Deep rutted washes and boulder ledges have split a rear axle beam. How will your party handle the breakdown?',
      choices: [
        {
          id: 'haz_thorough',
          label: 'Thorough Repair',
          description: 'Spend extra time fitting a fresh spare axle for full strength.',
          costBadge: '2 Days • -1 Spare Axle',
          disabled: this.state.cargo.axles < 1,
          disabledReason: 'No Spare Axles',
        },
        {
          id: 'haz_makeshift',
          label: 'Makeshift Patch',
          description: 'Lash green timber splints with rawhide—fast, but fragile on steep terrain.',
          costBadge: 'Fast • Fragile',
        },
      ],
    };
  }

  private triggerLowSupplyEncounter(): void {
    this.emit('sfx', 'hazard');
    this.state.activeEncounter = {
      id: `supply_${this.state.daysElapsed}`,
      category: 'survival',
      title: 'Low Trail Provisions',
      body: 'Flour sacks are running dangerously thin ahead of the next valley stretch. Choose how to sustain the train.',
      choices: [
        {
          id: 'sup_scavenge',
          label: 'Scavenge Along the Trail',
          description: 'Spend a day gathering edible roots, berries, and stream water.',
          costBadge: '1 Day • +55 lb Flour',
        },
        {
          id: 'sup_barter',
          label: 'Barter with Local Traders',
          description: 'Exchange a crate of trade goods for hearty dried provisions and herbs.',
          costBadge: '-1 Trade Crate • +110 lb',
          disabled: this.state.cargo.tradeGoods < 1,
          disabledReason: 'No Trade Goods',
        },
        {
          id: 'sup_ration',
          label: 'Tighten to Bare Rations',
          description: 'Conserve remaining stores without losing travel days, though morale will dip.',
          costBadge: 'Fast • -Morale',
        },
      ],
    };
  }

  private triggerIllnessEncounter(): void {
    this.emit('sfx', 'hazard');
    this.state.activeEncounter = {
      id: `health_${this.state.daysElapsed}`,
      category: 'survival',
      title: 'Trail Fever & Exhaustion',
      body: 'Long dust-filled stretches and chill nights have worn down the wagon party.',
      choices: [
        {
          id: 'hlth_brew',
          label: 'Brew Natural Trail Medicine',
          description: 'Prepare willow-bark and sage infusions from gathered herbs.',
          costBadge: '-1 Herb Bundle • +25% Health',
          disabled: this.state.cargo.herbs < 1,
          disabledReason: 'No Herbs',
        },
        {
          id: 'hlth_rest',
          label: 'Halt & Rest for 2 Days',
          description: 'Make camp near fresh water to restore health and lift spirits.',
          costBadge: '2 Days • +20% Health/Morale',
        },
      ],
    };
  }

  public resolveEncounter(choiceId: string): void {
    const enc = this.state.activeEncounter;
    if (!enc) return;

    let msg = '';

    switch (choiceId) {
      case 'river_ford': {
        const weightRatio = this.state.payloadWeight / MAX_WAGON_CAPACITY_LB;
        const risk = Math.min(0.8, ((enc.riverWaterDepth ?? 4) * 0.08 + weightRatio * 0.35) - 0.18);
        if (this.nextRand() < risk) {
          const lostFlour = Math.min(this.state.cargo.flour, 65);
          this.state.cargo.flour = Math.max(0, this.state.cargo.flour - lostFlour);
          this.state.player.wagonCondition = Math.max(15, this.state.player.wagonCondition - 16);
          this.state.player.morale = Math.max(10, this.state.player.morale - 10);
          this.emit('sfx', 'hazard');
          msg = `Strong currents swamped the rear wheels! Lost ${lostFlour} lb flour & -16% Wagon.`;
        } else {
          this.emit('sfx', 'splash');
          this.state.score += 75;
          msg = 'Skilled driving! Your oxen forded the river cleanly without losing cargo.';
        }
        break;
      }
      case 'river_caulk': {
        this.advanceDays(2);
        this.state.cargo.flour = Math.max(0, this.state.cargo.flour - 20);
        this.emit('sfx', 'splash');
        this.state.score += 60;
        msg = 'Caulked wagon floated safely across the channel (2 days).';
        break;
      }
      case 'river_ferry': {
        if (this.state.cargo.tradeGoods > 0) {
          this.state.cargo.tradeGoods -= 1;
          this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 4);
          this.emit('sfx', 'diplomacy');
          msg = 'Hired local ferrymen for a dry crossing (-1 Trade Crate).';
        } else {
          this.advanceDays(3);
          this.emit('sfx', 'splash');
          msg = 'Waited 3 days for runoff to drop and crossed safely.';
        }
        this.state.score += 60;
        break;
      }
      case 'dip_trade': {
        this.state.cargo.tradeGoods = Math.max(0, this.state.cargo.tradeGoods - 1);
        this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 12);
        this.state.impact.grazingFootprint = Math.max(0, this.state.impact.grazingFootprint - 6);
        this.state.impact.diplomaticAlliances += 1;
        this.state.player.morale = Math.min(100, this.state.player.morale + 10);
        this.state.cargo.herbs += 1;
        if (enc.territoryId && !this.state.impact.loggedTerritories.includes(enc.territoryId)) {
          this.state.impact.loggedTerritories.push(enc.territoryId);
        }
        this.emit('sfx', 'diplomacy');
        this.state.score += 150;
        msg = 'Respectful trade honored treaty boundaries (+Treaty Respect, +1 Herbs, +Morale).';
        break;
      }
      case 'dip_share': {
        this.state.cargo.flour = Math.max(0, this.state.cargo.flour - 45);
        this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 10);
        this.state.impact.bisonDisruption = Math.max(0, this.state.impact.bisonDisruption - 6);
        this.state.impact.diplomaticAlliances += 1;
        this.state.player.miles = Math.min(TOTAL_TRAIL_MILES - 5, this.state.player.miles + 35);
        this.emit('sfx', 'diplomacy');
        this.state.score += 140;
        msg = 'Local guides shared a safer low-grade cutoff (+35 mi, +Treaty Respect)!';
        break;
      }
      case 'dip_independent': {
        this.advanceDays(2);
        this.state.player.wagonCondition = Math.max(10, this.state.player.wagonCondition - 10);
        this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 3);
        this.emit('sfx', 'creak');
        msg = 'Skirted settlements over rocky ridges (2 days, -10% Wagon, settlements undisturbed).';
        break;
      }
      case 'eco_wait_bison': {
        this.advanceDays(1);
        this.state.impact.bisonDisruption = Math.max(0, this.state.impact.bisonDisruption - 10);
        this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 8);
        this.state.player.morale = Math.min(100, this.state.player.morale + 8);
        this.emit('sfx', 'diplomacy');
        this.state.score += 140;
        msg = 'Halted peacefully as the bison herd passed (-Bison Disruption, +Morale).';
        break;
      }
      case 'eco_wide_berth': {
        this.advanceDays(1);
        this.state.player.wagonCondition = Math.max(10, this.state.player.wagonCondition - 8);
        this.state.impact.bisonDisruption = Math.max(0, this.state.impact.bisonDisruption - 4);
        this.emit('sfx', 'creak');
        msg = 'Took the northern ridge detour around the herd (1 day, -8% Wagon).';
        break;
      }
      case 'eco_push_through': {
        this.state.impact.bisonDisruption = Math.min(100, this.state.impact.bisonDisruption + 18);
        this.state.impact.grazingFootprint = Math.min(100, this.state.impact.grazingFootprint + 12);
        this.state.impact.treatyRespect = Math.max(0, this.state.impact.treatyRespect - 10);
        this.emit('sfx', 'hazard');
        msg = 'Pushed through the corridor; the herd scattered across the valley (+Bison Impact).';
        break;
      }
      case 'haz_thorough': {
        this.advanceDays(2);
        this.state.cargo.axles = Math.max(0, this.state.cargo.axles - 1);
        this.state.player.wagonCondition = Math.min(100, this.state.player.wagonCondition + 28);
        this.state.fragilePatch = false;
        this.emit('sfx', 'repair');
        msg = 'Fitted a sturdy spare axle (2 days, Wagon restored).';
        break;
      }
      case 'haz_makeshift': {
        this.state.player.wagonCondition = Math.max(20, this.state.player.wagonCondition - 12);
        this.state.fragilePatch = true;
        this.emit('sfx', 'repair');
        msg = 'Lashed a quick makeshift splint—watch for faster wagon wear!';
        break;
      }
      case 'sup_scavenge': {
        this.advanceDays(1);
        this.state.cargo.flour += 55;
        this.state.cargo.water = Math.min(130, this.state.cargo.water + 12);
        this.emit('sfx', 'camp');
        msg = 'Foraged +55 lb trail provisions & +12 gal water (1 day).';
        break;
      }
      case 'sup_barter': {
        this.state.cargo.tradeGoods = Math.max(0, this.state.cargo.tradeGoods - 1);
        this.state.cargo.flour += 110;
        this.state.cargo.herbs += 1;
        this.emit('sfx', 'diplomacy');
        msg = 'Bartered 1 crate for +110 lb provisions & +1 herb bundle.';
        break;
      }
      case 'sup_ration': {
        this.state.rations = 'bare';
        this.state.player.morale = Math.max(10, this.state.player.morale - 8);
        this.emit('sfx', 'click');
        msg = 'Switched to Bare rations to stretch remaining flour.';
        break;
      }
      case 'hlth_brew': {
        this.state.cargo.herbs = Math.max(0, this.state.cargo.herbs - 1);
        this.state.player.health = Math.min(100, this.state.player.health + 25);
        this.state.player.morale = Math.min(100, this.state.player.morale + 10);
        this.emit('sfx', 'camp');
        msg = 'Herbal remedy eased the fever (+25% Health, +10% Morale).';
        break;
      }
      case 'hlth_rest': {
        this.advanceDays(2);
        this.state.player.health = Math.min(100, this.state.player.health + 20);
        this.state.player.morale = Math.min(100, this.state.player.morale + 18);
        this.emit('sfx', 'camp');
        msg = 'Two days of camp rest restored party strength (+20% Health, +18% Morale).';
        break;
      }
    }

    this.recomputeCargoTotals();
    this.state.activeEncounter = null;
    this.state.score = this.computeLiveScore();
    if (msg) this.pushToast(msg);
    this.emit('stateChanged', this.state);
  }

  private computeLiveScore(): number {
    const milesPts = Math.round(this.state.player.miles * 0.5);
    const treatyPts = Math.round(this.state.impact.treatyRespect * 4);
    const ecoPts = Math.round(
      (100 - this.state.impact.bisonDisruption) * 2.5 +
        (100 - this.state.impact.grazingFootprint) * 2,
    );
    const surveyPts = this.state.impact.loggedTerritories.length * 120;
    return milesPts + treatyPts + ecoPts + surveyPts;
  }

  private finishExpedition(won: boolean, reason: string): void {
    this.state.screen = 'gameover';
    this.state.activeEncounter = null;
    this.state.lives = won ? 1 : 0;

    const survivalScore = Math.round(
      (this.state.player.health + this.state.player.morale + this.state.player.wagonCondition) / 3,
    );
    const ecoBalance = Math.round(
      (this.state.impact.treatyRespect +
        (100 - this.state.impact.bisonDisruption) +
        (100 - this.state.impact.grazingFootprint)) /
        3,
    );
    const surveyBonus = Math.round(
      (this.state.impact.loggedTerritories.length / TERRITORIES.length) * 15,
    );
    const stewardshipScore = Math.min(100, ecoBalance + surveyBonus);
    const totalScore = this.computeLiveScore() + (won ? 500 : 0);
    this.state.score = totalScore;

    const grade = !won
      ? 'Incomplete'
      : stewardshipScore >= 85
        ? 'A — Model Steward'
        : stewardshipScore >= 70
          ? 'B — Thoughtful Surveyor'
          : stewardshipScore >= 55
            ? 'C — Strained Passage'
            : 'D — Heavy Footprint';

    const reflection =
      stewardshipScore >= 75
        ? 'Your survey ledger demonstrates that pacing, diplomatic trade, and respecting bison corridors reduced harm across Indigenous homelands while clearing the mountain passes.'
        : 'Rapid migration across the 1840s trails placed severe pressure on bison herds, river timber, and sovereign Indigenous territories. Future runs can balance speed with respectful treaties and field surveys.';

    const report: FinalReport = {
      won,
      headline: won ? 'Oregon Valley Reached!' : 'Expedition Halted Short of Oregon',
      reason,
      arrivalDate: this.state.dateLabel,
      milesTraveled: Math.round(this.state.player.miles),
      daysElapsed: this.state.daysElapsed,
      survivalScore,
      stewardshipScore,
      totalScore,
      grade,
      reflection,
    };

    this.state.report = report;
    this.emit('sfx', won ? 'victory' : 'hazard');
    void this.persistLedger(won, totalScore, grade);
    this.emit('stateChanged', this.state);
  }

  private async persistLedger(won: boolean, score: number, grade: string): Promise<void> {
    const next: SavedLedger = {
      schemaVersion: 1,
      bestScore: Math.max(this.ledger.bestScore, score),
      expeditionsCompleted: this.ledger.expeditionsCompleted + (won ? 1 : 0),
      bestGrade:
        won && (this.ledger.bestGrade === '—' || grade < this.ledger.bestGrade)
          ? grade
          : this.ledger.bestGrade,
    };
    this.ledger = next;
    try {
      await saveState(LEDGER_KEY, next);
      this.emit('ledgerLoaded', next);
    } catch {
      // Non-fatal
    }
  }

  private recomputeCargoTotals(): void {
    this.state.payloadWeight = calculatePayloadWeight(this.state.cargo);
    this.state.budgetRemaining = STARTING_BUDGET - calculateManifestCost(this.state.cargo);
  }

  private pushToast(message: string): void {
    this.state.lastToast = message;
    this.emit('toast', message);
  }
}
