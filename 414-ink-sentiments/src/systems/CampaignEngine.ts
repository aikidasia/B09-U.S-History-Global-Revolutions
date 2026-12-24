import EventEmitter from 'eventemitter3';
import {
  buildCoalitionSplitEvent,
  buildFloorDebateEvent,
  buildGuestSpeakerEvent,
  buildSpontaneousDebate,
  createInitialRoutes,
  createInitialTowns,
  MOVEMENT_ORDER,
  MOVEMENTS
} from '../data/campaignData';
import {
  BillState,
  CampaignSnapshot,
  EventEffectContext,
  GazetteEvent,
  MovementId,
  ResourceType,
  RouteState,
  ScreenState,
  TownId,
  TownState,
  WeekResolutionPopup
} from '../types';

export interface EngineEvents {
  stateChanged: (snapshot: CampaignSnapshot) => void;
  weekResolved: (popups: WeekResolutionPopup[]) => void;
  sfx: (name: 'press_clack' | 'quill_rustle' | 'gavel_strike' | 'seal_stamp' | 'crowd_cheer' | 'crowd_murmur' | 'bell_chime' | 'storm_wind') => void;
}

const BILL_TARGET = 1000;
const MAX_WEEKS = 12;

export class CampaignEngine extends EventEmitter<EngineEvents> {
  private screen: ScreenState = 'title';
  private week = 1;
  private reputation = 68;
  private unity = 72;
  private score = 0;
  private victory = false;
  private endReason = '';
  private selectedTownId: TownId | null = 'seneca_falls';
  private selectedMovement: MovementId = 'suffrage';
  private resourcesMax: Record<ResourceType, number> = { press: 2, lecture: 2, petition: 2 };
  private resourcesLeft: Record<ResourceType, number> = { press: 2, lecture: 2, petition: 2 };
  private codedCouriersMax = 2;
  private towns: Record<TownId, TownState> = createInitialTowns();
  private routes: RouteState[] = createInitialRoutes();
  private bills: Record<MovementId, BillState> = this.createInitialBills();
  private eventQueue: GazetteEvent[] = [];
  private activeEvent: GazetteEvent | null = null;
  private tickerMessage =
    'Select any glowing town-hall pin to allocate Presses, Lectures, and Petitions. Pair movements to form Alliances!';
  private alliancesThisWeek = 0;
  private nextAssignSeq = 1;
  private rngSeed = 1848;

  private createInitialBills(): Record<MovementId, BillState> {
    return {
      abolition: { movement: 'abolition', signatures: 120, target: BILL_TARGET, passed: false, debatePending: false, speakerUnlocked: false },
      suffrage: { movement: 'suffrage', signatures: 120, target: BILL_TARGET, passed: false, debatePending: false, speakerUnlocked: false },
      schooling: { movement: 'schooling', signatures: 120, target: BILL_TARGET, passed: false, debatePending: false, speakerUnlocked: false }
    };
  }

  private rand(): number {
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 0xffffffff;
  }

  public startNewCampaign(): void {
    this.screen = 'playing';
    this.week = 1;
    this.reputation = 68;
    this.unity = 72;
    this.score = 0;
    this.victory = false;
    this.endReason = '';
    this.selectedTownId = 'seneca_falls';
    this.selectedMovement = 'suffrage';
    this.resourcesMax = { press: 2, lecture: 2, petition: 2 };
    this.resourcesLeft = { press: 2, lecture: 2, petition: 2 };
    this.codedCouriersMax = 2;
    this.towns = createInitialTowns();
    this.routes = createInitialRoutes();
    this.bills = this.createInitialBills();
    this.eventQueue = [];
    this.activeEvent = null;
    this.alliancesThisWeek = 0;
    this.rngSeed = 1848;
    this.tickerMessage =
      'Week 1 opens in Albany! Tap any town pin to allocate Printing Presses, Lecture Halls, and Petition Drives.';
    this.recomputeLiveAlliances();
    this.emit('sfx', 'bell_chime');
    this.emitState();
  }

  public getSnapshot(): CampaignSnapshot {
    const codedUsed = this.routes.filter((r) => r.codedCourier).length;
    const totalSignatures =
      this.bills.abolition.signatures + this.bills.suffrage.signatures + this.bills.schooling.signatures;
    return {
      screen: this.screen,
      week: this.week,
      maxWeeks: MAX_WEEKS,
      reputation: this.reputation,
      unity: this.unity,
      score: this.score,
      victory: this.victory,
      endReason: this.endReason,
      selectedTownId: this.selectedTownId,
      selectedMovement: this.selectedMovement,
      resourcesMax: { ...this.resourcesMax },
      resourcesLeft: { ...this.resourcesLeft },
      codedCouriersMax: this.codedCouriersMax,
      codedCouriersUsed: codedUsed,
      towns: this.towns,
      routes: this.routes,
      bills: this.bills,
      activeEvent: this.activeEvent,
      tickerMessage: this.tickerMessage,
      alliancesThisWeek: this.alliancesThisWeek,
      totalSignatures
    };
  }

  public selectTown(townId: TownId | null): void {
    if (this.screen !== 'playing') return;
    this.selectedTownId = townId;
    if (townId) {
      this.emit('sfx', 'quill_rustle');
    }
    this.emitState();
  }

  public selectMovement(mov: MovementId): void {
    this.selectedMovement = mov;
    this.emit('sfx', 'quill_rustle');
    this.emitState();
  }

  public allocateResource(townId: TownId, resource: ResourceType, movement?: MovementId): boolean {
    if (this.screen !== 'playing' || this.activeEvent) return false;
    if (this.resourcesLeft[resource] <= 0) return false;
    const town = this.towns[townId];
    if (!town) return false;
    const mov = movement ?? this.selectedMovement;

    this.resourcesLeft[resource] -= 1;
    town.assignments.push({
      id: `asg-${this.nextAssignSeq++}`,
      resource,
      movement: mov
    });

    const sfxMap: Record<ResourceType, 'press_clack' | 'gavel_strike' | 'quill_rustle'> = {
      press: 'press_clack',
      lecture: 'gavel_strike',
      petition: 'quill_rustle'
    };
    this.emit('sfx', sfxMap[resource]);

    const prevAlliances = this.alliancesThisWeek;
    this.recomputeLiveAlliances();
    if (this.alliancesThisWeek > prevAlliances) {
      this.emit('sfx', 'seal_stamp');
      this.tickerMessage = `Cross-Movement Alliance formed! Coordinating multiple causes amplifies petition signatures.`;
    } else {
      this.tickerMessage = `Assigned ${resource === 'press' ? 'Printing Press' : resource === 'lecture' ? 'Lecture Hall' : 'Petition Drive'} for ${MOVEMENTS[mov].shortName} in ${town.name}.`;
    }
    this.emitState();
    return true;
  }

  public recallAssignment(townId: TownId, assignmentId: string): boolean {
    if (this.screen !== 'playing' || this.activeEvent) return false;
    const town = this.towns[townId];
    if (!town) return false;
    const idx = town.assignments.findIndex((a) => a.id === assignmentId);
    if (idx === -1) return false;
    const [removed] = town.assignments.splice(idx, 1);
    this.resourcesLeft[removed.resource] += 1;
    this.recomputeLiveAlliances();
    this.emit('sfx', 'quill_rustle');
    this.emitState();
    return true;
  }

  public publishFieryEditorial(townId: TownId): boolean {
    if (this.screen !== 'playing' || this.activeEvent) return false;
    const town = this.towns[townId];
    if (!town || town.editorialPublished || this.resourcesLeft.press <= 0) return false;

    this.resourcesLeft.press -= 1;
    town.editorialPublished = true;
    const clearedPamphlet = town.rivalPamphletActive;
    town.rivalPamphletActive = false;
    town.opposition = Math.max(5, town.opposition - 22);
    this.changeReputation(clearedPamphlet ? 11 : 7);

    this.emit('sfx', 'press_clack');
    this.tickerMessage = clearedPamphlet
      ? `Fiery Editorial in ${town.name} crushed Rival Pamphlets! (+11 Reputation, -22 Opposition)`
      : `Fiery Editorial published in ${town.name}! Public support rallies (+7 Reputation, -22 Opposition).`;
    this.emitState();
    return true;
  }

  public toggleSafehouse(townId: TownId): void {
    if (this.screen !== 'playing' || this.activeEvent) return;
    const town = this.towns[townId];
    if (!town) return;
    town.safehouseActive = !town.safehouseActive;
    this.emit('sfx', 'seal_stamp');
    this.tickerMessage = town.safehouseActive
      ? `Secret Safehouse lit in ${town.name}: shields meetings from opposition disruption.`
      : `${town.name} meetings returned to open town halls for wider public reach.`;
    this.emitState();
  }

  public toggleCodedCourier(routeId: string): boolean {
    if (this.screen !== 'playing' || this.activeEvent) return false;
    const route = this.routes.find((r) => r.id === routeId);
    if (!route) return false;
    if (route.codedCourier) {
      route.codedCourier = false;
    } else {
      const used = this.routes.filter((r) => r.codedCourier).length;
      if (used >= this.codedCouriersMax) {
        this.tickerMessage = `All ${this.codedCouriersMax} Coded Courier lines are already active. Deactivate one to reassign.`;
        this.emitState();
        return false;
      }
      route.codedCourier = true;
    }
    this.recomputeLiveAlliances();
    this.emit('sfx', 'seal_stamp');
    this.tickerMessage = route.codedCourier
      ? `Coded Courier Route active on ${route.label}: bypasses weather delays & boosts coalition flow!`
      : `Coded Courier Route recalled from ${route.label}.`;
    this.emitState();
    return true;
  }

  private recomputeLiveAlliances(): void {
    let allianceCount = 0;

    for (const town of Object.values(this.towns)) {
      const uniqueMovs = new Set(town.assignments.map((a) => a.movement));
      town.localAllianceActive = uniqueMovs.size >= 2;
      if (town.localAllianceActive) allianceCount += 1;
    }

    for (const route of this.routes) {
      const fromMovs = new Set(this.towns[route.from].assignments.map((a) => a.movement));
      const toMovs = new Set(this.towns[route.to].assignments.map((a) => a.movement));
      let hasCross = false;
      for (const m1 of fromMovs) {
        for (const m2 of toMovs) {
          if (m1 !== m2) hasCross = true;
        }
      }
      route.allianceFlowActive = hasCross;
      if (hasCross) allianceCount += 1;
    }

    this.alliancesThisWeek = allianceCount;
  }

  public advanceWeek(): void {
    if (this.screen !== 'playing' || this.activeEvent) return;

    this.recomputeLiveAlliances();
    const popups: WeekResolutionPopup[] = [];
    let totalWeekSigs = 0;
    let disruptionHappened = false;

    // 1. Evaluate each town's weekly output
    for (const town of Object.values(this.towns)) {
      let townGain = 0;
      const connectedRoutes = this.routes.filter((r) => r.from === town.id || r.to === town.id);
      const activeCrossRoutes = connectedRoutes.filter((r) => r.allianceFlowActive);

      // Rival pamphlet drain if left unanswered
      if (town.rivalPamphletActive) {
        this.changeReputation(-6);
        popups.push({ townId: town.id, text: 'Rival Pamphlets -6 Rep', color: '#9c2b23' });
      }

      if (town.assignments.length > 0) {
        // Compute corridor multiplier
        let corridorBonus = 0;
        for (const r of activeCrossRoutes) {
          if (r.weatherDelayed && !r.codedCourier) {
            corridorBonus += 0.08;
          } else if (r.codedCourier) {
            corridorBonus += 0.28;
          } else {
            corridorBonus += 0.2;
          }
        }

        const localBonus = town.localAllianceActive ? 0.35 : 0;
        const repFactor = 0.8 + (this.reputation / 100) * 0.4; // 0.8 .. 1.2
        const unityFactor = 0.82 + (this.unity / 100) * 0.36; // 0.82 .. 1.18

        // Opposition disruption check
        let oppFactor = 1.0;
        if (town.opposition >= 55 && !town.safehouseActive) {
          oppFactor = 0.58;
          disruptionHappened = true;
        } else if (town.safehouseActive) {
          const hasCoded = connectedRoutes.some((r) => r.codedCourier);
          oppFactor = hasCoded ? 1.05 : 0.88;
        }

        for (const asg of town.assignments) {
          let base = asg.resource === 'press' ? 88 : asg.resource === 'lecture' ? 82 : 76;
          if (asg.movement === town.specialty) base *= 1.25;
          if (town.id === 'nyc' && asg.resource === 'petition') base *= 1.2;
          if (town.id === 'albany' && asg.resource === 'lecture') base *= 1.18;

          const gain = Math.round(base * (1 + localBonus + corridorBonus) * repFactor * unityFactor * oppFactor);
          this.addSignatures(asg.movement, gain);
          townGain += gain;
          totalWeekSigs += gain;

          // Secondary effects
          if (asg.resource === 'press') {
            this.changeReputation(2);
            town.opposition = Math.min(95, town.opposition + 5);
          } else if (asg.resource === 'lecture') {
            town.opposition = Math.max(5, town.opposition - 4);
            this.changeUnity(1);
          } else if (asg.resource === 'petition') {
            town.opposition = Math.min(95, town.opposition + 3);
          }
        }

        if (town.localAllianceActive) {
          this.changeUnity(4);
        }

        town.lastWeekGain = townGain;
        const suffix = town.localAllianceActive ? ' (Alliance!)' : disruptionHappened && town.opposition >= 55 && !town.safehouseActive ? ' (Disrupted!)' : '';
        popups.push({
          townId: town.id,
          text: `+${townGain} sigs${suffix}`,
          color: town.localAllianceActive ? '#b38637' : '#2d5e43'
        });
      } else {
        town.lastWeekGain = 0;
        // Quiet town cools slightly
        town.opposition = Math.max(10, town.opposition - 3);
      }

      // Clear weekly assignments & editorial flag
      town.assignments = [];
      town.editorialPublished = false;
      town.localAllianceActive = false;
    }

    // Bonus unity from corridor alliances
    const corridorAlliances = this.routes.filter((r) => r.allianceFlowActive).length;
    if (corridorAlliances > 0) {
      this.changeUnity(Math.min(6, corridorAlliances * 2));
    }

    // 2. Update weather delays
    for (const r of this.routes) {
      r.allianceFlowActive = false;
      if (r.weatherDelayed) {
        r.weatherTurnsLeft -= 1;
        if (r.weatherTurnsLeft <= 0) {
          r.weatherDelayed = false;
        }
      }
    }

    // Spawn a weather delay periodically (weeks 2, 4, 7, 10)
    if ([2, 4, 7, 10].includes(this.week + 1)) {
      const clearRoutes = this.routes.filter((r) => !r.weatherDelayed);
      if (clearRoutes.length > 0) {
        const picked = clearRoutes[Math.floor(this.rand() * clearRoutes.length)];
        picked.weatherDelayed = true;
        picked.weatherTurnsLeft = 2;
        this.emit('sfx', 'storm_wind');
      }
    }

    // Spawn rival pamphlets occasionally in high-opposition towns
    if (this.week >= 2 && this.week % 2 === 0) {
      const candidates = Object.values(this.towns).filter((t) => !t.rivalPamphletActive);
      if (candidates.length > 0) {
        candidates.sort((a, b) => b.opposition - a.opposition);
        const target = candidates[0];
        target.rivalPamphletActive = true;
        target.opposition = Math.min(95, target.opposition + 8);
      }
    }

    // 3. Replenish weekly resources & advance week counter
    this.resourcesLeft = { ...this.resourcesMax };
    this.score += totalWeekSigs + corridorAlliances * 40;
    this.week += 1;

    // 4. Queue dynamic events (Floor Debates, Guest Speakers, Spontaneous Debates, Coalition Splits)
    for (const mov of MOVEMENT_ORDER) {
      const bill = this.bills[mov];
      if (!bill.speakerUnlocked && bill.signatures >= 400 && !bill.passed) {
        bill.speakerUnlocked = true;
        this.eventQueue.push(buildGuestSpeakerEvent(mov));
      }
      if (!bill.passed && !bill.debatePending && bill.signatures >= bill.target) {
        bill.debatePending = true;
        this.eventQueue.push(buildFloorDebateEvent(mov, this.reputation, this.unity));
      }
    }

    // Spontaneous debate or coalition split on non-floor-debate weeks
    if (this.eventQueue.length === 0 && this.week <= MAX_WEEKS) {
      const sigs = MOVEMENT_ORDER.map((m) => ({ m, s: this.bills[m].signatures, p: this.bills[m].passed }));
      const unpassed = sigs.filter((x) => !x.p).sort((a, b) => b.s - a.s);
      if (unpassed.length >= 2 && unpassed[0].s - unpassed[unpassed.length - 1].s >= 260 && this.week >= 4) {
        this.eventQueue.push(buildCoalitionSplitEvent(unpassed[0].m, unpassed[unpassed.length - 1].m, this.week));
      } else if (this.week % 2 === 1 || disruptionHappened) {
        const townList = Object.values(this.towns);
        townList.sort((a, b) => b.opposition - a.opposition);
        const debateTown = townList[this.week % 2 === 0 ? 0 : Math.min(1, townList.length - 1)];
        this.eventQueue.push(buildSpontaneousDebate(debateTown, this.week));
      }
    }

    this.tickerMessage =
      totalWeekSigs > 0
        ? `Week ${this.week - 1} Edition printed! Gathered +${totalWeekSigs} signatures across New York.`
        : `Week ${this.week} begins. Assign Presses, Lectures, and Petitions to build reform momentum!`;

    this.emit('sfx', totalWeekSigs > 0 ? 'bell_chime' : 'crowd_murmur');
    this.emit('weekResolved', popups);

    this.popNextEventOrCheckEnd();
    this.emitState();
  }

  public resolveEventChoice(choiceIndex: number): void {
    if (!this.activeEvent) return;
    const choice = this.activeEvent.choices[choiceIndex];
    if (!choice) return;

    const ctx: EventEffectContext = {
      addSignatures: (mov, amount) => this.addSignatures(mov, amount),
      addAllSignatures: (amount) => {
        for (const m of MOVEMENT_ORDER) this.addSignatures(m, amount);
      },
      changeReputation: (delta) => this.changeReputation(delta),
      changeUnity: (delta) => this.changeUnity(delta),
      changeOpposition: (townId, delta) => {
        if (townId === 'all') {
          for (const t of Object.values(this.towns)) {
            t.opposition = Math.max(5, Math.min(95, t.opposition + delta));
          }
        } else {
          const t = this.towns[townId];
          if (t) t.opposition = Math.max(5, Math.min(95, t.opposition + delta));
        }
      },
      setSafehouse: (townId, active) => {
        if (this.towns[townId]) this.towns[townId].safehouseActive = active;
      },
      passBill: (mov) => {
        this.bills[mov].passed = true;
        this.bills[mov].debatePending = false;
        this.bills[mov].signatures = this.bills[mov].target;
        this.score += 1000;
      },
      grantBonusResource: (res) => {
        this.resourcesMax[res] += 1;
        this.resourcesLeft[res] += 1;
      }
    };

    const outcomeMsg = choice.apply(ctx);
    const wasFloor = this.activeEvent.kind === 'floor_debate';
    this.tickerMessage = outcomeMsg;
    this.activeEvent = null;

    this.emit('sfx', wasFloor ? 'crowd_cheer' : 'gavel_strike');

    // Check if signatures from the choice unlocked a floor debate
    for (const mov of MOVEMENT_ORDER) {
      const bill = this.bills[mov];
      if (!bill.passed && !bill.debatePending && bill.signatures >= bill.target) {
        bill.debatePending = true;
        this.eventQueue.push(buildFloorDebateEvent(mov, this.reputation, this.unity));
      }
    }

    this.popNextEventOrCheckEnd();
    this.emitState();
  }

  private popNextEventOrCheckEnd(): void {
    // Check defeat by collapse first
    if (this.reputation <= 0) {
      this.endGame(false, 'Public Reputation collapsed under rival pamphlets and backlash.');
      return;
    }
    if (this.unity <= 0) {
      this.endGame(false, 'Coalition Unity fractured before the legislature could vote.');
      return;
    }

    // Check victory (all 3 bills passed)
    const passedCount = MOVEMENT_ORDER.filter((m) => this.bills[m].passed).length;
    if (passedCount === 3) {
      this.score += (MAX_WEEKS - Math.min(this.week, MAX_WEEKS)) * 250 + this.reputation * 10 + this.unity * 10;
      this.endGame(true, 'All three historic reform bills passed the New York State Legislature!');
      return;
    }

    // Pop queued event if any
    if (this.eventQueue.length > 0) {
      this.activeEvent = this.eventQueue.shift() ?? null;
      if (this.activeEvent?.kind === 'debate' || this.activeEvent?.kind === 'split') {
        this.emit('sfx', 'crowd_murmur');
      }
      return;
    }

    // Check session timer expiry
    if (this.week > MAX_WEEKS) {
      this.endGame(
        false,
        `The 1848 Albany legislative session adjourned with ${passedCount} of 3 reform bills enacted.`
      );
    }
  }

  private endGame(victory: boolean, reason: string): void {
    this.screen = 'gameover';
    this.victory = victory;
    this.endReason = reason;
    this.activeEvent = null;
    this.eventQueue = [];
    this.emit('sfx', victory ? 'crowd_cheer' : 'crowd_murmur');
  }

  private addSignatures(mov: MovementId, delta: number): void {
    const bill = this.bills[mov];
    if (bill.passed) return;
    bill.signatures = Math.max(0, Math.min(bill.target, bill.signatures + delta));
  }

  private changeReputation(delta: number): void {
    this.reputation = Math.max(0, Math.min(100, this.reputation + delta));
  }

  private changeUnity(delta: number): void {
    this.unity = Math.max(0, Math.min(100, this.unity + delta));
  }

  private emitState(): void {
    this.emit('stateChanged', this.getSnapshot());
  }
}
