import EventEmitter from 'eventemitter3';
import {
  findEdgeBetween,
  getOutgoingEdges,
  getStationDef,
  MAX_NIGHTS,
  NIGHT_SCENARIOS,
  ROUTE_EDGES,
  TOTAL_TRAVELERS,
  WAYSTATIONS
} from './mapData';
import type { SfxKind } from './audio';
import type {
  ActivePatrol,
  DawnEventLog,
  FerryWindow,
  FloatingCallout,
  GameStateSnapshot,
  LanternSignal,
  NightScenario,
  PhaseState,
  ScreenState,
  TravelerGroup,
  WaystationState
} from './types';

export interface SimulationEvents {
  change: () => void;
  sfx: (kind: SfxKind) => void;
  callout: (c: FloatingCallout) => void;
  dawn: () => void;
  gameover: (victory: boolean) => void;
}

export class RelaySimulation extends EventEmitter<SimulationEvents> {
  public screen: ScreenState = 'title';
  public phase: PhaseState = 'dusk';
  public night = 1;
  public secrecy = 100;
  public supplies = 4;
  public decoysRemaining = 2;
  public score = 0;
  public selectedStationId: string | null = null;
  public victory = false;
  public endReason = '';
  public fastPace = false;
  public paused = false;

  public nightElapsed = 0;
  public readonly nightDuration = 6.5;

  public stations: Record<string, WaystationState> = {};
  public groups: TravelerGroup[] = [];
  public patrols: ActivePatrol[] = [];
  public fogEdgeIds: Set<string> = new Set();
  public decoysOnEdges: Set<string> = new Set();
  public dawnEvents: DawnEventLog[] = [];

  private nextCalloutId = 1;
  private hasEverPlottedRoute = false;

  constructor() {
    super();
    this.initFreshState();
  }

  public initFreshState(): void {
    this.screen = 'title';
    this.phase = 'dusk';
    this.night = 1;
    this.secrecy = 100;
    this.supplies = 4;
    this.decoysRemaining = 2;
    this.score = 0;
    this.selectedStationId = 'south_creek';
    this.victory = false;
    this.endReason = '';
    this.fastPace = false;
    this.paused = false;
    this.nightElapsed = 0;
    this.groups = [];
    this.patrols = [];
    this.fogEdgeIds.clear();
    this.decoysOnEdges.clear();
    this.dawnEvents = [];
    this.hasEverPlottedRoute = false;

    this.stations = {};
    for (const def of WAYSTATIONS) {
      this.stations[def.id] = {
        id: def.id,
        lantern: 'amber',
        laundry: 'quilt_safe',
        ferryWindow: def.defaultFerryWindow ?? 'early',
        flooded: false,
        bookDropAvailable: Boolean(def.hasBookDrop),
        backupShelterActive: false,
        backupShelterUsed: false,
        extraCapacity: 0
      };
    }

    this.loadNightScenario(1);
    this.emit('change');
  }

  public startNewCampaign(): void {
    this.initFreshState();
    this.screen = 'playing';
    this.selectedStationId = 'south_creek';
    this.emit('sfx', 'rustle');
    this.emit('change');
  }

  public getScenario(nightNum = this.night): NightScenario {
    return NIGHT_SCENARIOS[Math.min(nightNum - 1, NIGHT_SCENARIOS.length - 1)];
  }

  private loadNightScenario(nightNum: number): void {
    this.night = nightNum;
    this.phase = 'dusk';
    this.nightElapsed = 0;
    this.dawnEvents = [];
    this.decoysOnEdges.clear();

    const scenario = this.getScenario(nightNum);
    this.decoysRemaining = scenario.decoysGranted;

    this.fogEdgeIds = new Set(scenario.fogEdgeIds);
    this.patrols = scenario.patrols.map((p, idx) => ({
      ...p,
      distracted: false,
      sweepPhase: (idx * 0.37) % 1
    }));

    for (const st of Object.values(this.stations)) {
      st.flooded = scenario.floodedStationIds.includes(st.id);
      st.backupShelterActive = false;
      st.extraCapacity = 0;
      if (st.lantern === 'red') {
        st.lantern = 'amber';
      }
    }

    for (const arr of scenario.arrivals) {
      this.groups.push({
        id: arr.id,
        name: arr.name,
        size: arr.size,
        currentNodeId: arr.stationId,
        plannedTargetId: null,
        stamina: arr.stamina,
        maxStamina: 3,
        status: 'waiting',
        moveFromId: null,
        moveToId: null,
        moveEdgeId: null,
        moveProgress: 0,
        moveSpeed: 0.22,
        inFog: false,
        retreating: false,
        encounteredPatrol: false,
        stealthBonus: false,
        departureWindow: 'early'
      });
    }

    for (const g of this.groups) {
      if (g.status !== 'sanctuary') {
        g.status = 'waiting';
        g.plannedTargetId = null;
        g.moveFromId = null;
        g.moveToId = null;
        g.moveEdgeId = null;
        g.moveProgress = 0;
        g.retreating = false;
        g.encounteredPatrol = false;
      }
    }

    // Auto-select first station with waiting travelers
    const firstWaiting = this.groups.find((g) => g.status === 'waiting');
    if (firstWaiting) {
      this.selectedStationId = firstWaiting.currentNodeId;
    }
  }

  public getSanctuaryCount(): number {
    return this.groups
      .filter((g) => g.status === 'sanctuary')
      .reduce((acc, g) => acc + g.size, 0);
  }

  public getGroupsAtStation(stationId: string): TravelerGroup[] {
    return this.groups.filter(
      (g) => g.currentNodeId === stationId && g.status !== 'moving'
    );
  }

  public getStationOccupancy(stationId: string): number {
    return this.getGroupsAtStation(stationId).reduce((sum, g) => sum + g.size, 0);
  }

  public getEffectiveCapacity(stationId: string): number {
    const def = getStationDef(stationId);
    const st = this.stations[stationId];
    return def.capacity + (st?.extraCapacity ?? 0);
  }

  public getPlannedIncomingCount(stationId: string): number {
    return this.groups
      .filter((g) => g.status === 'waiting' && g.plannedTargetId === stationId)
      .reduce((sum, g) => sum + g.size, 0);
  }

  public getPatrolOnEdge(edgeId: string): ActivePatrol | undefined {
    return this.patrols.find((p) => p.edgeId === edgeId);
  }

  public selectStation(stationId: string | null): void {
    if (this.screen !== 'playing') return;

    // Quick-plot shortcut during dusk: if a station with waiting travelers is already selected
    // and the player taps a connected northward station, assign the route immediately!
    if (
      this.phase === 'dusk' &&
      stationId &&
      this.selectedStationId &&
      stationId !== this.selectedStationId
    ) {
      const edge = findEdgeBetween(this.selectedStationId, stationId);
      const waitingHere = this.getGroupsAtStation(this.selectedStationId).filter(
        (g) => g.status === 'waiting'
      );
      if (edge && waitingHere.length > 0) {
        const targetGroup =
          waitingHere.find((g) => g.plannedTargetId === null) ?? waitingHere[0];
        if (this.assignRoute(targetGroup.id, stationId)) {
          return;
        }
      }
    }

    this.selectedStationId = stationId;
    this.emit('sfx', 'rustle');
    this.emit('change');
  }

  public assignRoute(groupId: string, targetStationId: string | null): boolean {
    if (this.screen !== 'playing' || this.phase !== 'dusk') return false;
    const group = this.groups.find((g) => g.id === groupId);
    if (!group || group.status !== 'waiting') return false;

    if (targetStationId === null) {
      group.plannedTargetId = null;
      this.emit('sfx', 'lantern');
      this.emit('change');
      return true;
    }

    const edge = findEdgeBetween(group.currentNodeId, targetStationId);
    if (!edge) return false;

    const originSt = this.stations[group.currentNodeId];
    if (originSt.flooded && edge.isRiverCrossing) {
      const def = getStationDef(group.currentNodeId);
      this.pushCallout(def.nx, def.ny - 0.05, 'River Flooded — Reroute!', '#ffb8b1');
      this.emit('sfx', 'patrol');
      return false;
    }

    if (group.stamina <= 0) {
      const def = getStationDef(group.currentNodeId);
      this.pushCallout(def.nx, def.ny - 0.05, 'Exhausted — Share Supplies!', '#ffd98a');
      this.emit('sfx', 'patrol');
      return false;
    }

    // Setting a route switches a Blue (Hold) lantern back to Amber (Proceed)
    if (originSt.lantern === 'blue') {
      originSt.lantern = 'amber';
    }

    group.plannedTargetId = targetStationId;
    this.hasEverPlottedRoute = true;
    this.emit('sfx', edge.isRiverCrossing ? 'ferry' : 'lantern');
    this.emit('change');
    return true;
  }

  public setLanternSignal(stationId: string, signal: LanternSignal): void {
    if (this.screen !== 'playing' || this.phase !== 'dusk') return;
    const st = this.stations[stationId];
    if (!st) return;
    st.lantern = signal;
    if (signal === 'blue') {
      // Hold signal keeps groups at this station sheltered tonight
      for (const g of this.getGroupsAtStation(stationId)) {
        if (g.status === 'waiting') g.plannedTargetId = null;
      }
    }
    this.emit('sfx', 'lantern');
    this.emit('change');
  }

  public toggleLaundrySignal(stationId: string): void {
    if (this.screen !== 'playing' || this.phase !== 'dusk') return;
    const def = getStationDef(stationId);
    const st = this.stations[stationId];
    if (!def.hasLaundry || !st) return;
    st.laundry = st.laundry === 'quilt_safe' ? 'coat_warn' : 'quilt_safe';
    this.emit('sfx', 'rustle');
    this.emit('change');
  }

  public setFerryWindow(stationId: string, window: FerryWindow): void {
    if (this.screen !== 'playing' || this.phase !== 'dusk') return;
    const def = getStationDef(stationId);
    const st = this.stations[stationId];
    if (def.type !== 'ferry' || !st) return;
    st.ferryWindow = window;
    this.emit('sfx', 'ferry');
    this.emit('change');
  }

  public deployDecoy(edgeId: string): boolean {
    if (this.screen !== 'playing' || this.phase !== 'dusk') return false;
    if (this.decoysRemaining <= 0) return false;
    const patrol = this.patrols.find((p) => p.edgeId === edgeId && !p.distracted);
    if (!patrol) return false;

    patrol.distracted = true;
    this.decoysOnEdges.add(edgeId);
    this.decoysRemaining -= 1;

    const edge = ROUTE_EDGES.find((e) => e.id === edgeId);
    if (edge) {
      const a = getStationDef(edge.from);
      const b = getStationDef(edge.to);
      this.pushCallout((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, 'Decoy Sent!', '#ffd98a');
    }
    this.emit('sfx', 'decoy');
    this.emit('change');
    return true;
  }

  public shareSupplies(groupId: string): boolean {
    if (this.screen !== 'playing' || this.phase !== 'dusk') return false;
    if (this.supplies <= 0) return false;
    const group = this.groups.find((g) => g.id === groupId);
    if (!group || group.stamina >= group.maxStamina) return false;

    this.supplies -= 1;
    group.stamina = Math.min(group.maxStamina, group.stamina + 2);
    const def = getStationDef(group.currentNodeId);
    this.pushCallout(def.nx, def.ny - 0.05, '+2 Stamina', '#c2ebd0');
    this.emit('sfx', 'supply');
    this.emit('change');
    return true;
  }

  public activateBackupShelter(stationId: string): boolean {
    if (this.screen !== 'playing' || this.phase !== 'dusk') return false;
    const def = getStationDef(stationId);
    const st = this.stations[stationId];
    if (!def.hasBackupShelter || !st || st.backupShelterUsed || this.supplies <= 0) {
      return false;
    }

    this.supplies -= 1;
    st.backupShelterActive = true;
    st.backupShelterUsed = true;
    st.extraCapacity = 3;
    this.pushCallout(def.nx, def.ny - 0.05, 'Backup Shelter Open (+3 Cap)', '#c2ebd0');
    this.emit('sfx', 'supply');
    this.emit('change');
    return true;
  }

  public toggleFastPace(): void {
    this.fastPace = !this.fastPace;
    this.emit('change');
  }

  public beginNightWatch(): void {
    if (this.screen !== 'playing' || this.phase !== 'dusk') return;

    this.phase = 'night';
    this.nightElapsed = 0;
    this.dawnEvents = [];

    let movingCount = 0;

    for (const g of this.groups) {
      if (g.status !== 'waiting') continue;
      const originSt = this.stations[g.currentNodeId];

      if (g.plannedTargetId && originSt.lantern !== 'blue') {
        const edge = findEdgeBetween(g.currentNodeId, g.plannedTargetId);
        if (edge) {
          g.status = 'moving';
          g.moveFromId = g.currentNodeId;
          g.moveToId = g.plannedTargetId;
          g.moveEdgeId = edge.id;
          g.moveProgress = 0;
          g.inFog = this.fogEdgeIds.has(edge.id);
          g.moveSpeed = g.inFog ? 0.175 : 0.235;
          g.retreating = false;
          g.encounteredPatrol = false;
          g.stealthBonus = originSt.laundry === 'coat_warn';
          g.departureWindow = originSt.ferryWindow;
          g.stamina = Math.max(0, g.stamina - 1);
          movingCount += 1;
          continue;
        }
      }

      // Holding / resting at station
      g.status = 'sheltered';
      if (originSt.lantern === 'blue' || g.stamina < g.maxStamina) {
        g.stamina = Math.min(g.maxStamina, g.stamina + 1);
      }
    }

    if (movingCount === 0) {
      this.dawnEvents.push({
        kind: 'shelter',
        text: 'All groups held quietly under cover through the watch.'
      });
    }

    this.emit('sfx', 'ferry');
    this.emit('change');
  }

  public step(dt: number): void {
    if (this.screen !== 'playing' || this.paused) return;
    if (this.phase !== 'night') return;

    const scaledDt = Math.min(dt, 0.1) * (this.fastPace ? 2 : 1);
    this.nightElapsed += scaledDt;

    for (const p of this.patrols) {
      p.sweepPhase = (p.sweepPhase + scaledDt * 0.35) % 1;
    }

    let anyMoving = false;

    for (const g of this.groups) {
      if (g.status !== 'moving' || !g.moveFromId || !g.moveToId || !g.moveEdgeId) {
        continue;
      }
      anyMoving = true;

      if (!g.retreating) {
        g.moveProgress += scaledDt * g.moveSpeed;

        // Mid-route patrol check
        if (!g.encounteredPatrol && g.moveProgress >= 0.46) {
          const patrol = this.patrols.find(
            (p) => p.edgeId === g.moveEdgeId && !p.distracted
          );
          if (patrol) {
            g.encounteredPatrol = true;
            const fromDef = getStationDef(g.moveFromId);
            const toDef = getStationDef(g.moveToId);
            const midX = (fromDef.nx + toDef.nx) / 2;
            const midY = (fromDef.ny + toDef.ny) / 2;

            const timedPastFerry =
              fromDef.type === 'ferry' &&
              patrol.window !== 'all' &&
              patrol.window !== g.departureWindow;

            if (g.inFog) {
              this.pushCallout(midX, midY - 0.03, 'Hidden in Fog', '#bfe0fa');
              this.dawnEvents.push({
                kind: 'fog',
                text: `${g.name} slipped unseen past ${patrol.label} beneath thick fog.`
              });
            } else if (timedPastFerry) {
              this.pushCallout(midX, midY - 0.03, 'Timed Past Patrol', '#c2ebd0');
              this.dawnEvents.push({
                kind: 'info',
                text: `${g.name} crossed on the ${g.departureWindow} ferry window, avoiding ${patrol.label}.`
              });
            } else if (g.stealthBonus) {
              this.secrecy = Math.max(0, this.secrecy - 5);
              this.pushCallout(midX, midY - 0.03, 'Washline Warning (-5%)', '#ffd98a');
              this.dawnEvents.push({
                kind: 'patrol',
                text: `Coded laundry warned ${g.name} of ${patrol.label}; they slipped past (-5% Secrecy).`
              });
            } else {
              this.secrecy = Math.max(0, this.secrecy - 20);
              g.retreating = true;
              this.pushCallout(midX, midY - 0.04, 'Patrol Alert! Retreating', '#ffb8b1');
              this.emit('sfx', 'patrol');
              this.dawnEvents.push({
                kind: 'patrol',
                text: `${g.name} met ${patrol.label} and retreated safely to ${fromDef.name} (-20% Secrecy).`
              });
            }
          }
        }

        if (g.moveProgress >= 1) {
          this.completeArrival(g);
        }
      } else {
        // Retreating back to origin
        g.moveProgress -= scaledDt * (g.moveSpeed * 1.2);
        if (g.moveProgress <= 0) {
          g.moveProgress = 0;
          g.status = 'sheltered';
          g.plannedTargetId = null;
          g.moveFromId = null;
          g.moveToId = null;
          g.moveEdgeId = null;
        }
      }
    }

    if (!anyMoving && this.nightElapsed >= 1.2) {
      this.finishNight();
    } else if (this.nightElapsed >= this.nightDuration && !anyMoving) {
      this.finishNight();
    }
  }

  private completeArrival(g: TravelerGroup): void {
    const destId = g.moveToId!;
    const destDef = getStationDef(destId);
    const destSt = this.stations[destId];

    g.currentNodeId = destId;
    g.plannedTargetId = null;
    g.moveFromId = null;
    g.moveToId = null;
    g.moveEdgeId = null;
    g.moveProgress = 0;

    if (destDef.type === 'sanctuary') {
      g.status = 'sanctuary';
      this.score += g.size * 150;
      this.pushCallout(destDef.nx, destDef.ny - 0.05, `${g.name}: Sanctuary!`, '#ffd98a');
      this.emit('sfx', 'sanctuary');
      this.dawnEvents.push({
        kind: 'sanctuary',
        text: `${g.name} (${g.size}) reached ${destDef.name} safely!`
      });
      return;
    }

    g.status = 'sheltered';
    this.score += g.size * 35;

    // Church Hidden Book Drop
    if (destDef.type === 'church' && destSt.bookDropAvailable) {
      destSt.bookDropAvailable = false;
      this.supplies += 2;
      g.stamina = Math.min(g.maxStamina, g.stamina + 1);
      this.pushCallout(destDef.nx, destDef.ny - 0.05, '+2 Book-Drop Supplies', '#c2ebd0');
      this.emit('sfx', 'supply');
      this.dawnEvents.push({
        kind: 'supply',
        text: `${g.name} retrieved the hidden book drop at ${destDef.name} (+2 Supplies).`
      });
    } else {
      this.dawnEvents.push({
        kind: 'info',
        text: `${g.name} arrived safely at ${destDef.name}.`
      });
    }

    // Check waystation capacity (unless Red shutter diverted to backup shelter)
    const occ = this.getStationOccupancy(destId);
    const cap = this.getEffectiveCapacity(destId);
    if (occ > cap) {
      if (destSt.lantern === 'red' && destDef.hasBackupShelter) {
        this.pushCallout(destDef.nx, destDef.ny - 0.06, 'Diverted to Backup Shelter', '#bfe0fa');
      } else {
        this.secrecy = Math.max(0, this.secrecy - 10);
        this.pushCallout(destDef.nx, destDef.ny - 0.06, 'Over Capacity (-10%)', '#ffb8b1');
        this.emit('sfx', 'patrol');
        this.dawnEvents.push({
          kind: 'shelter',
          text: `${destDef.name} exceeded shelter capacity (${occ}/${cap}), raising suspicion (-10% Secrecy).`
        });
      }
    }
  }

  private finishNight(): void {
    const sanctuaryCount = this.getSanctuaryCount();

    if (this.secrecy <= 0) {
      this.screen = 'gameover';
      this.victory = false;
      this.endReason =
        'Patrol alerts compromised the network secrecy. Regroup at dusk and coordinate decoys and fog cover.';
      this.emit('gameover', false);
      this.emit('change');
      return;
    }

    if (sanctuaryCount >= TOTAL_TRAVELERS) {
      this.screen = 'gameover';
      this.victory = true;
      this.score += this.secrecy * 5 + this.supplies * 40 + (MAX_NIGHTS - this.night) * 120;
      this.endReason = `All ${TOTAL_TRAVELERS} travelers reached northern and Canadian sanctuaries safely in ${this.night} nights with ${this.secrecy}% secrecy preserved.`;
      this.emit('sfx', 'sanctuary');
      this.emit('gameover', true);
      this.emit('change');
      return;
    }

    if (this.night >= MAX_NIGHTS) {
      this.screen = 'gameover';
      this.victory = false;
      this.endReason = `Dawn broke after Night ${MAX_NIGHTS} with ${TOTAL_TRAVELERS - sanctuaryCount} traveler(s) still south of the border. Plan northward routes each night to reach sanctuary in time.`;
      this.emit('gameover', false);
      this.emit('change');
      return;
    }

    this.phase = 'dawn';
    this.emit('dawn');
    this.emit('change');
  }

  public advanceToNextDusk(): void {
    if (this.screen !== 'playing' || this.phase !== 'dawn') return;
    this.loadNightScenario(this.night + 1);
    this.emit('sfx', 'rustle');
    this.emit('change');
  }

  public getNight1GuideText(): string | null {
    if (this.screen !== 'playing' || this.night !== 1 || this.phase !== 'dusk') {
      return null;
    }
    const waiting = this.groups.filter((g) => g.status === 'waiting');
    const plotted = waiting.filter((g) => g.plannedTargetId !== null);

    if (!this.hasEverPlottedRoute && plotted.length === 0) {
      return 'Step 1: Cedar Creek is selected. Tap Old Oak Chapel (in fog) or Bramble Mill to plot tonight’s northward route.';
    }
    if (plotted.length < waiting.length) {
      const nextGroup = waiting.find((g) => g.plannedTargetId === null);
      const stName = nextGroup ? getStationDef(nextGroup.currentNodeId).name : 'Pine Hollow';
      return `Step 2: Tap ${stName} to plot a route for ${nextGroup?.name ?? 'the second group'} (or place a Decoy on the patrolled road).`;
    }
    return 'Step 3: Routes plotted! Tap Begin Night Watch to guide travelers north under the stars.';
  }

  public getSnapshot(): GameStateSnapshot {
    const sel = this.selectedStationId ? getStationDef(this.selectedStationId) : WAYSTATIONS[0];
    return {
      screen: this.screen,
      phase: this.phase,
      night: this.night,
      maxNights: MAX_NIGHTS,
      score: this.score,
      lives: Math.max(0, Math.ceil(this.secrecy / 20)),
      secrecy: this.secrecy,
      supplies: this.supplies,
      decoysRemaining: this.decoysRemaining,
      sanctuaryCount: this.getSanctuaryCount(),
      totalTravelers: TOTAL_TRAVELERS,
      selectedStationId: this.selectedStationId,
      victory: this.victory,
      endReason: this.endReason,
      nightElapsed: this.nightElapsed,
      nightDuration: this.nightDuration,
      fastPace: this.fastPace,
      player: { x: sel.nx, y: sel.ny }
    };
  }

  public getOutgoingForStation(stationId: string) {
    return getOutgoingEdges(stationId);
  }

  private pushCallout(nx: number, ny: number, text: string, color: string): void {
    this.emit('callout', {
      id: this.nextCalloutId++,
      nx,
      ny,
      text,
      color,
      createdAt: performance.now()
    });
  }
}
