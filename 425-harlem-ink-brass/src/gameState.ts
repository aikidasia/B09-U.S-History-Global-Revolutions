import EventEmitter from 'eventemitter3';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import {
  ARTIST_POOL,
  BLOCK_REASONS,
  CITY_NODES,
  COLLAB_TITLES,
  INITIAL_CORRIDORS,
  INITIAL_MILESTONES,
  ROUTE_DEFINITIONS,
  makePairKey,
} from './data';
import type {
  Artist,
  CityNode,
  CollaborationRecord,
  GameScreen,
  GameSnapshot,
  Milestone,
  PersistedRecords,
  RailCorridor,
  WeeklyProjection,
} from './types';

const RECORDS_KEY = 'harlem_ink_brass_records_v1';
const DEFAULT_RECORDS: PersistedRecords = {
  bestImpact: 0,
  fastestWinWeeks: null,
  victories: 0,
};

export interface GameEvents {
  stateChanged: () => void;
  toast: (message: string) => void;
  mapCallout: (cityId: string, text: string, color: string) => void;
  trainArrived: (originCityId: string) => void;
  screenChanged: (screen: GameScreen) => void;
  citySelected: (city: CityNode | null) => void;
  corridorSelected: (corridor: RailCorridor | null) => void;
}

export class HarlemGameState extends EventEmitter<GameEvents> {
  screen: GameScreen = 'title';
  week = 1;
  publicInterest = 68;
  culturalImpact = 10;
  influence = 75;
  essays = 2;
  jazz = 2;
  activeRouteOption: 'eastern' | 'midwest' = 'eastern';

  corridors: RailCorridor[] = [];
  roster: Artist[] = [];
  terminalArrivals: Artist[] = [];
  collaborations: CollaborationRecord[] = [];
  milestones: Milestone[] = [];
  records: PersistedRecords = { ...DEFAULT_RECORDS };

  selectedCityId: string | null = null;
  selectedCorridorId: string | null = null;
  selectedCollabIds: string[] = [];

  private nextPoolCursor = 0;

  constructor() {
    super();
    this.resetRun('title');
  }

  async loadRecords(): Promise<void> {
    const saved = await loadState<PersistedRecords>(RECORDS_KEY, DEFAULT_RECORDS);
    this.records = {
      bestImpact: Number.isFinite(saved?.bestImpact) ? saved.bestImpact : 0,
      fastestWinWeeks: typeof saved?.fastestWinWeeks === 'number' ? saved.fastestWinWeeks : null,
      victories: Number.isFinite(saved?.victories) ? saved.victories : 0,
    };
    this.emit('stateChanged');
  }

  private persistRecords(): void {
    const bestImpact = Math.max(this.records.bestImpact, Math.round(this.culturalImpact));
    let fastestWinWeeks = this.records.fastestWinWeeks;
    let victories = this.records.victories;
    if (this.screen === 'victory') {
      victories += 1;
      fastestWinWeeks = fastestWinWeeks === null ? this.week : Math.min(fastestWinWeeks, this.week);
    }
    this.records = { bestImpact, fastestWinWeeks, victories };
    void saveState(RECORDS_KEY, this.records);
  }

  resetRun(targetScreen: GameScreen = 'playing'): void {
    this.screen = targetScreen;
    this.week = 1;
    this.publicInterest = 68;
    this.culturalImpact = 10;
    this.influence = 75;
    this.essays = 2;
    this.jazz = 2;
    this.activeRouteOption = 'eastern';
    this.selectedCityId = null;
    this.selectedCorridorId = null;
    this.selectedCollabIds = [];

    this.corridors = INITIAL_CORRIDORS.map((c) => ({ ...c, blocked: false, blockReason: undefined }));
    this.milestones = INITIAL_MILESTONES.map((m) => ({ ...m, unlocked: false }));
    this.collaborations = [];

    // Starter roster: 1 Musician + 1 Poet so players can experiment immediately
    this.roster = [
      { ...ARTIST_POOL[0], cooldownWeeks: 0 },
      { ...ARTIST_POOL[1], cooldownWeeks: 0 },
    ];
    this.nextPoolCursor = 2;
    this.terminalArrivals = [];
    this.spawnTerminalArrivals();

    // Start Week 1 with 1 Southern rail transit block on the Eastern Seaboard
    const initialBlock = this.corridors.find((c) => c.id === 'car-dc');
    if (initialBlock) {
      initialBlock.blocked = true;
      initialBlock.blockReason = BLOCK_REASONS[0];
    }

    this.emit('screenChanged', this.screen);
    this.emit('stateChanged');
  }

  startGame(): void {
    this.resetRun('playing');
    this.emit('toast', 'Edition #1 open — check Southern rail blocks & arriving trains!');
  }

  get maxSlots(): number {
    if (this.roster.length >= 6) return 6;
    if (this.roster.length >= 4) return 5;
    return 4;
  }

  getCityById(id: string): CityNode | undefined {
    return CITY_NODES.find((c) => c.id === id);
  }

  getCorridorById(id: string): RailCorridor | undefined {
    return this.corridors.find((c) => c.id === id);
  }

  selectCity(cityId: string | null): void {
    this.selectedCityId = cityId;
    this.selectedCorridorId = null;
    const city = cityId ? this.getCityById(cityId) ?? null : null;
    this.emit('citySelected', city);
    this.emit('stateChanged');
  }

  selectCorridor(corridorId: string | null): void {
    this.selectedCorridorId = corridorId;
    this.selectedCityId = null;
    const corr = corridorId ? this.getCorridorById(corridorId) ?? null : null;
    this.emit('corridorSelected', corr);
    this.emit('stateChanged');
  }

  adjustSchedule(kind: 'essays' | 'jazz', delta: number): boolean {
    if (this.screen !== 'playing') return false;
    const total = this.essays + this.jazz;
    if (delta > 0 && total >= this.maxSlots) return false;
    if (kind === 'essays') {
      const next = this.essays + delta;
      if (next < 0 || next > this.maxSlots) return false;
      this.essays = next;
    } else {
      const next = this.jazz + delta;
      if (next < 0 || next > this.maxSlots) return false;
      this.jazz = next;
    }
    this.emit('stateChanged');
    return true;
  }

  toggleShipmentRoute(): void {
    if (this.screen !== 'playing') return;
    this.activeRouteOption = this.activeRouteOption === 'eastern' ? 'midwest' : 'eastern';
    const routeName = this.activeRouteOption === 'eastern' ? 'Seaboard Corridor' : 'Midwest Corridor';
    this.emit('toast', `Manuscripts rerouted via ${routeName}`);
    this.emit('mapCallout', 'harlem', `REROUTED: ${this.activeRouteOption.toUpperCase()}`, '#F5CE78');
    this.emit('stateChanged');
  }

  clearBlockade(corridorId: string): boolean {
    if (this.screen !== 'playing') return false;
    const corr = this.corridors.find((c) => c.id === corridorId);
    if (!corr || !corr.blocked) return false;
    const cost = 15;
    if (this.influence < cost) {
      this.emit('toast', 'Need $15 Influence to clear this rail blockade.');
      return false;
    }
    this.influence -= cost;
    corr.blocked = false;
    corr.blockReason = undefined;
    this.emit('toast', `Cleared transit block on ${corr.name}!`);
    this.emit('mapCallout', corr.to, 'LINE CLEARED!', '#7EE0A6');
    this.emit('stateChanged');
    return true;
  }

  computeWeeklyProjection(): WeeklyProjection {
    const activeIds = ROUTE_DEFINITIONS[this.activeRouteOption].corridors;
    const blockedCorridorsOnRoute = this.corridors.filter(
      (c) => activeIds.includes(c.id) && c.blocked
    );
    const routeClear = blockedCorridorsOnRoute.length === 0;

    const total = this.essays + this.jazz;
    const diff = Math.abs(this.essays - this.jazz);

    let balanceLabel = 'Harmonious';
    let balanceClass: 'status-good' | 'status-warn' | 'status-bad' = 'status-good';
    let interestDelta = 6;
    let impactMultiplier = 1.0;

    if (total === 0) {
      balanceLabel = 'Silent Week';
      balanceClass = 'status-bad';
      interestDelta = -18;
      impactMultiplier = 0;
    } else if (diff === 0) {
      balanceLabel = 'Harmonious';
      balanceClass = 'status-good';
      interestDelta = 7;
      impactMultiplier = 1.15;
    } else if (diff === 1) {
      balanceLabel = 'Balanced';
      balanceClass = 'status-good';
      interestDelta = 3;
      impactMultiplier = 1.0;
    } else if (diff === 2) {
      balanceLabel = 'Uneven Mix';
      balanceClass = 'status-warn';
      interestDelta = -8;
      impactMultiplier = 0.8;
    } else {
      balanceLabel = 'Lopsided!';
      balanceClass = 'status-bad';
      interestDelta = -16;
      impactMultiplier = 0.55;
    }

    // Roster contributions
    const essayBonus = this.roster.reduce((sum, a) => sum + a.essayBonus, 0);
    const jazzBonus = this.roster.reduce((sum, a) => sum + a.jazzBonus, 0);
    const rosterInfluence = this.roster.reduce((sum, a) => sum + a.influenceBonus, 0);

    const baseImpact =
      this.essays * 1.8 +
      this.jazz * 1.8 +
      (this.essays > 0 ? essayBonus * 0.35 : 0) +
      (this.jazz > 0 ? jazzBonus * 0.35 : 0);

    let impactDelta = Math.round(baseImpact * impactMultiplier);
    let influenceDelta = 14 + Math.round(rosterInfluence * 0.6) + this.jazz * 2;

    if (routeClear) {
      impactDelta += 4;
      influenceDelta += 8;
    } else {
      interestDelta -= 8;
      impactDelta = Math.max(1, Math.round(impactDelta * 0.6));
      influenceDelta -= 6;
    }

    return {
      balanceLabel,
      balanceClass,
      interestDelta,
      impactDelta,
      influenceDelta,
      routeClear,
      activeRoutePath: activeIds,
      blockedCorridorsOnRoute,
    };
  }

  recruitArtist(artistId: string): boolean {
    if (this.screen !== 'playing') return false;
    const idx = this.terminalArrivals.findIndex((a) => a.id === artistId);
    if (idx === -1) return false;
    const artist = this.terminalArrivals[idx];
    if (this.influence < artist.cost) {
      this.emit('toast', `Need $${artist.cost} Influence to recruit ${artist.name}.`);
      return false;
    }
    this.influence -= artist.cost;
    this.terminalArrivals.splice(idx, 1);
    this.roster.push({ ...artist, cooldownWeeks: 0 });
    this.emit('toast', `${artist.name} (${artist.discipline}) joined The Harlem Beacon!`);
    this.emit('mapCallout', 'harlem', `+ ${artist.name.toUpperCase()}`, '#F5CE78');
    this.emit('stateChanged');
    return true;
  }

  toggleCollabArtist(artistId: string): void {
    if (this.screen !== 'playing') return;
    const artist = this.roster.find((a) => a.id === artistId);
    if (!artist || artist.cooldownWeeks > 0) return;

    const existingIdx = this.selectedCollabIds.indexOf(artistId);
    if (existingIdx !== -1) {
      this.selectedCollabIds.splice(existingIdx, 1);
      this.emit('stateChanged');
      return;
    }

    if (this.selectedCollabIds.length >= 2) {
      this.selectedCollabIds.shift();
    }
    this.selectedCollabIds.push(artistId);
    this.emit('stateChanged');
  }

  canHostCollaboration(): { valid: boolean; reason?: string; pairTitle?: string } {
    if (this.selectedCollabIds.length !== 2) {
      return { valid: false, reason: 'Select 2 artists from different disciplines.' };
    }
    const a = this.roster.find((r) => r.id === this.selectedCollabIds[0]);
    const b = this.roster.find((r) => r.id === this.selectedCollabIds[1]);
    if (!a || !b) return { valid: false, reason: 'Invalid selection.' };
    if (a.cooldownWeeks > 0 || b.cooldownWeeks > 0) {
      return { valid: false, reason: 'Selected artist is resting until next week.' };
    }
    if (a.discipline === b.discipline) {
      return { valid: false, reason: 'Choose two DIFFERENT disciplines for a cross-genre collaboration!' };
    }
    const key = makePairKey(a.discipline, b.discipline);
    const meta = COLLAB_TITLES[key];
    return { valid: true, pairTitle: meta ? meta.title : 'Harlem Cross-Genre Gala' };
  }

  hostCollaboration(): CollaborationRecord | null {
    if (this.screen !== 'playing') return null;
    const check = this.canHostCollaboration();
    if (!check.valid) {
      if (check.reason) this.emit('toast', check.reason);
      return null;
    }

    const a = this.roster.find((r) => r.id === this.selectedCollabIds[0])!;
    const b = this.roster.find((r) => r.id === this.selectedCollabIds[1])!;
    const key = makePairKey(a.discipline, b.discipline);
    const meta = COLLAB_TITLES[key] ?? {
      title: 'Harlem Cross-Genre Showcase',
      subtitle: 'A landmark evening of art and civic spirit.',
    };

    const impactGain = 12 + Math.round((a.impactBonus + b.impactBonus) * 0.5);
    this.culturalImpact = Math.min(100, this.culturalImpact + impactGain);
    this.publicInterest = Math.min(100, this.publicInterest + 10);
    this.influence += 12;

    a.cooldownWeeks = 2;
    b.cooldownWeeks = 2;
    this.selectedCollabIds = [];

    const record: CollaborationRecord = {
      id: `collab-${this.collaborations.length + 1}`,
      title: meta.title,
      week: this.week,
      artists: [a.name, b.name],
      disciplines: [a.discipline, b.discipline],
      impactGain,
    };
    this.collaborations.push(record);

    const milestone = this.milestones.find((m) => m.pairKey === key && !m.unlocked);
    if (milestone) {
      milestone.unlocked = true;
      this.culturalImpact = Math.min(100, this.culturalImpact + 4);
      this.emit('toast', `Milestone Unlocked: "${milestone.title}" (+${impactGain + 4}% Impact)!`);
    } else {
      this.emit('toast', `Hosted "${meta.title}" (+${impactGain}% Impact, +10% Interest)!`);
    }

    this.emit('mapCallout', 'harlem', `${meta.title.toUpperCase()} +${impactGain}%`, '#F5CE78');
    this.checkEndConditions();
    this.emit('stateChanged');
    return record;
  }

  publishWeek(): WeeklyProjection | null {
    if (this.screen !== 'playing') return null;
    const proj = this.computeWeeklyProjection();

    this.publicInterest = Math.max(0, Math.min(100, this.publicInterest + proj.interestDelta));
    this.culturalImpact = Math.max(0, Math.min(100, this.culturalImpact + proj.impactDelta));
    this.influence = Math.max(0, this.influence + proj.influenceDelta);

    // Tick artist cooldowns
    for (const artist of this.roster) {
      if (artist.cooldownWeeks > 0) artist.cooldownWeeks -= 1;
    }

    if (proj.routeClear) {
      this.emit('mapCallout', 'harlem', `EDITION #${this.week} ON TIME (+${proj.impactDelta}%)`, '#7EE0A6');
    } else {
      this.emit('mapCallout', 'harlem', `RAIL DELAY! (${proj.interestDelta}% INTEREST)`, '#FF7B6B');
    }

    if (this.checkEndConditions()) {
      this.emit('stateChanged');
      return proj;
    }

    // Advance to next week
    this.week += 1;
    this.rollNextWeekBlocks();
    this.spawnTerminalArrivals();

    // Ensure essays + jazz stay within maxSlots
    while (this.essays + this.jazz > this.maxSlots) {
      if (this.essays >= this.jazz && this.essays > 0) this.essays -= 1;
      else if (this.jazz > 0) this.jazz -= 1;
    }

    const origin = this.terminalArrivals[0]?.originCityId ?? 'mississippi';
    this.emit('trainArrived', origin);
    this.emit(
      'toast',
      proj.routeClear
        ? `Week ${this.week}: New train at Harlem Terminal! Shipments delivered on time.`
        : `Week ${this.week}: Southern rail block delayed prints! Reroute or clear blocks.`
    );
    this.emit('stateChanged');
    return proj;
  }

  private checkEndConditions(): boolean {
    if (this.culturalImpact >= 100) {
      this.screen = 'victory';
      this.persistRecords();
      this.emit('screenChanged', 'victory');
      return true;
    }
    if (this.publicInterest <= 0) {
      this.screen = 'gameover';
      this.persistRecords();
      this.emit('screenChanged', 'gameover');
      return true;
    }
    return false;
  }

  private rollNextWeekBlocks(): void {
    // Clear old blocks first, then trigger 1-2 fresh Southern rail transit blocks
    for (const c of this.corridors) {
      c.blocked = false;
      c.blockReason = undefined;
    }
    const southern = this.corridors.filter((c) => c.isSouthern);
    const numBlocks = this.week >= 4 ? 2 : 1;
    const picked = new Set<number>();

    // Deterministic-friendly variety based on week + roster
    for (let i = 0; i < numBlocks; i++) {
      const idx = (this.week * 3 + i * 2 + this.roster.length) % southern.length;
      if (!picked.has(idx)) {
        picked.add(idx);
        southern[idx].blocked = true;
        southern[idx].blockReason = BLOCK_REASONS[(this.week + i) % BLOCK_REASONS.length];
      }
    }

    // Guarantee at least one of eastern or midwest routes has an alternative path or only 1 block
    const easternBlocked = ROUTE_DEFINITIONS.eastern.corridors.some(
      (id) => this.corridors.find((c) => c.id === id)?.blocked
    );
    const midwestBlocked = ROUTE_DEFINITIONS.midwest.corridors.some(
      (id) => this.corridors.find((c) => c.id === id)?.blocked
    );
    if (easternBlocked && midwestBlocked && this.week < 6) {
      // Keep midwest open in early weeks so free rerouting is rewarding
      for (const id of ROUTE_DEFINITIONS.midwest.corridors) {
        const c = this.corridors.find((x) => x.id === id);
        if (c) {
          c.blocked = false;
          c.blockReason = undefined;
        }
      }
    }
  }

  private spawnTerminalArrivals(): void {
    const ownedIds = new Set(this.roster.map((a) => a.id));
    const available = ARTIST_POOL.filter((a) => !ownedIds.has(a.id));
    const chosen: Artist[] = [];

    for (let i = 0; i < 3 && available.length > 0; i++) {
      const idx = (this.nextPoolCursor + i) % available.length;
      const candidate = available[idx];
      if (!chosen.some((c) => c.id === candidate.id)) {
        chosen.push({ ...candidate, cooldownWeeks: 0 });
      }
    }
    this.nextPoolCursor = (this.nextPoolCursor + 2) % Math.max(1, ARTIST_POOL.length);
    this.terminalArrivals = chosen;
  }

  getSnapshot(): GameSnapshot {
    return {
      screen: this.screen,
      week: this.week,
      publicInterest: Math.round(this.publicInterest),
      culturalImpact: Math.round(this.culturalImpact),
      influence: Math.round(this.influence),
      essays: this.essays,
      jazz: this.jazz,
      maxSlots: this.maxSlots,
      activeRouteOption: this.activeRouteOption,
      rosterCount: this.roster.length,
      terminalCount: this.terminalArrivals.length,
      collabCount: this.collaborations.length,
      milestonesUnlocked: this.milestones.filter((m) => m.unlocked).length,
      score: Math.round(this.culturalImpact * 10 + this.collaborations.length * 50),
      lives: Math.max(0, Math.ceil(this.publicInterest / 20)),
      player: { x: 0.57, y: 0.38 },
    };
  }
}
