import EventEmitter from 'eventemitter3';
import {
  CAMPAIGN_EVENTS,
  createInitialEmpires,
  FACTION_META,
  INITIAL_REGIONS,
  TERRAIN_DEFENSE_BONUS,
} from '../data/campaignData';
import {
  BattleResult,
  CampaignState,
  DiplomaticEvent,
  DiplomaticStatus,
  EmpireState,
  FactionId,
  RegionState,
} from '../types';

export interface SimulationEvents {
  stateChanged: (state: CampaignState) => void;
  battleResolved: (result: BattleResult) => void;
  troopsMarched: (fromId: string, toId: string, faction: FactionId) => void;
  cropsDiversified: (regionId: string) => void;
  regionFortified: (regionId: string) => void;
  eventTriggered: (ev: DiplomaticEvent) => void;
  diplomacyChanged: (empireId: Exclude<FactionId, 'liberation'>, action: string) => void;
  independenceProclaimed: () => void;
  gameOver: (victory: boolean, reason: string) => void;
}

export class CampaignSimulation extends EventEmitter<SimulationEvents> {
  public state: CampaignState;
  private triggeredEventIds = new Set<string>();

  constructor() {
    super();
    this.state = this.createFreshState('title');
  }

  private createFreshState(screen: CampaignState['screen']): CampaignState {
    const regions: Record<string, RegionState> = {};
    for (const cfg of INITIAL_REGIONS) {
      regions[cfg.id] = {
        ...cfg,
        owner: cfg.initialOwner,
        garrison: cfg.initialGarrison,
        cropLevel: cfg.initialCropLevel,
        fortified: cfg.id === 'massif_du_nord',
        blockaded: false,
      };
    }

    const base: CampaignState = {
      screen,
      victory: false,
      endReason: '',
      year: 1791,
      turn: 1,
      ap: 3,
      maxAp: 3,
      food: 62,
      netFoodPerYear: 0,
      morale: 72,
      leverage: 35,
      score: 0,
      selectedRegionId: 'massif_du_nord',
      marchSourceId: null,
      regions,
      empires: createInitialEmpires(),
      activeEvent: null,
      lastChronicle:
        'The uprising ignites across Plaine du Nord! Hold the emerald mountains, diversify food crops, and outmaneuver rival European powers.',
      battlesWon: 0,
      pactsSigned: 0,
      rivalriesSown: 0,
      canProclaimIndependence: false,
      independenceHint: '',
    };

    this.recomputeDerived(base);
    return base;
  }

  public startNewCampaign(): void {
    this.triggeredEventIds.clear();
    this.state = this.createFreshState('playing');
    this.emit('stateChanged', this.state);
  }

  public getControlledRegions(faction: FactionId = 'liberation'): RegionState[] {
    return Object.values(this.state.regions).filter((r) => r.owner === faction);
  }

  public getDiversifiedCount(): number {
    return this.getControlledRegions('liberation').filter((r) => r.cropLevel >= 1).length;
  }

  public getRegionDefenseMultiplier(region: RegionState): number {
    let bonus = TERRAIN_DEFENSE_BONUS[region.terrain];
    if (region.fortified) bonus += 0.25;
    if (region.owner === 'liberation' && this.state.morale >= 70) {
      bonus += 0.15;
    }
    return 1 + bonus;
  }

  private recomputeDerived(st: CampaignState): void {
    const libRegions = Object.values(st.regions).filter((r) => r.owner === 'liberation');
    let foodIncome = 0;
    let totalRegiments = 0;
    for (const r of libRegions) {
      const blockadePenalty = r.blockaded && r.cropLevel === 0 ? 0.5 : 1;
      foodIncome += Math.round((r.baseFood + r.cropLevel * 12) * blockadePenalty);
      totalRegiments += r.garrison;
    }
    const upkeep = Math.ceil(totalRegiments * 0.75);
    st.netFoodPerYear = foodIncome - upkeep;

    const diversified = libRegions.filter((r) => r.cropLevel >= 1).length;
    const controlledCount = libRegions.length;

    // Unlock Final Declaration (1804) when:
    // - (year >= 1800 and controlled >= 6 and diversified >= 3 and morale >= 55)
    // - OR early decisive victory: controlled >= 7 and diversified >= 3 and morale >= 55
    const hasTerritory = controlledCount >= 6;
    const hasCrops = diversified >= 3;
    const hasMorale = st.morale >= 55;
    const timeOrDominance = st.year >= 1800 || controlledCount >= 7;

    st.canProclaimIndependence =
      st.screen === 'playing' && !st.activeEvent && hasTerritory && hasCrops && hasMorale && timeOrDominance;

    if (st.canProclaimIndependence) {
      st.independenceHint = 'All conditions met! Proclaim the Independent Republic of Haiti (1804).';
    } else {
      const missing: string[] = [];
      if (!hasTerritory) missing.push(`${controlledCount}/6 Regions`);
      if (!hasCrops) missing.push(`${diversified}/3 Diversified Crops`);
      if (!hasMorale) missing.push(`Morale ${st.morale}%/55%`);
      if (!timeOrDominance) missing.push(`Year ${st.year}/1800 (or 7 Regions)`);
      st.independenceHint = `Requires: ${missing.join(' · ')}`;
    }

    st.score =
      controlledCount * 180 +
      diversified * 140 +
      st.battlesWon * 90 +
      st.rivalriesSown * 75 +
      st.morale * 5 +
      (st.victory ? 1500 : 0);
  }

  public selectRegion(regionId: string | null): void {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return;

    // If we are in march mode and clicked a valid neighbor, execute march/attack!
    if (this.state.marchSourceId && regionId && regionId !== this.state.marchSourceId) {
      const src = this.state.regions[this.state.marchSourceId];
      if (src && src.neighbors.includes(regionId)) {
        this.marchOrAttack(this.state.marchSourceId, regionId);
        return;
      }
    }

    this.state.marchSourceId = null;
    this.state.selectedRegionId = regionId;
    this.emit('stateChanged', this.state);
  }

  public startMarchMode(regionId: string): boolean {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return false;
    const reg = this.state.regions[regionId];
    if (!reg || reg.owner !== 'liberation' || reg.garrison <= 1 || this.state.ap < 1) {
      return false;
    }
    this.state.selectedRegionId = regionId;
    this.state.marchSourceId = regionId;
    this.emit('stateChanged', this.state);
    return true;
  }

  public cancelMarchMode(): void {
    if (!this.state.marchSourceId) return;
    this.state.marchSourceId = null;
    this.emit('stateChanged', this.state);
  }

  public marchOrAttack(fromId: string, toId: string): boolean {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return false;
    const from = this.state.regions[fromId];
    const to = this.state.regions[toId];
    if (!from || !to || from.owner !== 'liberation') return false;
    if (!from.neighbors.includes(toId)) return false;
    if (from.garrison <= 1 || this.state.ap < 1) return false;

    this.state.ap -= 1;
    this.state.marchSourceId = null;

    // Friendly reinforcement transfer
    if (to.owner === 'liberation') {
      const moved = Math.max(1, Math.floor(from.garrison * 0.6));
      from.garrison -= moved;
      to.garrison += moved;
      this.state.selectedRegionId = toId;
      this.state.lastChronicle = `${moved} Liberation regiments marched from ${from.name} to reinforce ${to.name}.`;
      this.recomputeDerived(this.state);
      this.emit('troopsMarched', fromId, toId, 'liberation');
      this.emit('stateChanged', this.state);
      return true;
    }

    // Combat against European garrison
    const attackingForce = from.garrison - 1;
    const defMult = this.getRegionDefenseMultiplier(to);
    const atkMult = this.state.morale >= 70 ? 1.15 : this.state.morale < 35 ? 0.85 : 1.0;

    // Attacking into an allied European power breaks the pact
    const defenderFaction = to.owner as Exclude<FactionId, 'liberation'>;
    const empire = this.state.empires[defenderFaction];
    if (empire.status === 'allied') {
      empire.status = 'hostile';
      empire.attitude = Math.max(10, empire.attitude - 35);
      empire.pactTurnsLeft = 0;
    } else {
      empire.attitude = Math.max(0, empire.attitude - 10);
      if (empire.attitude < 35 && empire.status === 'neutral') {
        empire.status = 'hostile';
      }
    }

    const atkPower = attackingForce * atkMult;
    const defPower = to.garrison * defMult;
    const attackerWon = atkPower >= defPower;

    let attackerLosses = 0;
    let defenderLosses = 0;
    let summary = '';

    if (attackerWon) {
      defenderLosses = to.garrison;
      attackerLosses = Math.min(
        attackingForce - 1,
        Math.max(1, Math.round((defPower / Math.max(atkPower, 1)) * attackingForce * 0.55)),
      );
      const survivors = Math.max(1, attackingForce - attackerLosses);
      from.garrison = 1;
      to.owner = 'liberation';
      to.garrison = survivors;
      to.fortified = false;
      to.blockaded = false;
      this.state.battlesWon += 1;
      this.state.morale = Math.min(100, this.state.morale + 7);
      this.state.leverage += 12;
      this.state.selectedRegionId = toId;
      summary = `Victory at ${to.name}! Liberation forces drove out ${FACTION_META[defenderFaction].name} (${survivors} regiments hold the ground, +7% Morale, +12 Leverage).`;
    } else {
      attackerLosses = Math.max(1, Math.ceil(attackingForce * 0.5));
      defenderLosses = Math.max(1, Math.min(to.garrison - 1, Math.floor(attackingForce * 0.45)));
      from.garrison = Math.max(1, from.garrison - attackerLosses);
      to.garrison = Math.max(1, to.garrison - defenderLosses);
      this.state.morale = Math.max(5, this.state.morale - 4);
      summary = `Assault on ${to.name} repulsed by ${Math.round((defMult - 1) * 100)}% terrain defense! Enemy lost ${defenderLosses}, Liberation lost ${attackerLosses}.`;
    }

    this.state.lastChronicle = summary;
    this.recomputeDerived(this.state);

    const result: BattleResult = {
      fromId,
      toId,
      attacker: 'liberation',
      defender: defenderFaction,
      attackerWon,
      attackerLosses,
      defenderLosses,
      ambushTriggered: false,
      summary,
    };
    this.emit('troopsMarched', fromId, toId, 'liberation');
    this.emit('battleResolved', result);
    this.emit('stateChanged', this.state);
    return true;
  }

  public diversifyCrops(regionId: string): boolean {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return false;
    const reg = this.state.regions[regionId];
    if (!reg || reg.owner !== 'liberation' || reg.cropLevel >= 2 || this.state.ap < 1) return false;
    const foodCost = 14;
    if (this.state.food < foodCost) return false;

    this.state.ap -= 1;
    this.state.food -= foodCost;
    reg.cropLevel += 1;
    reg.blockaded = false;
    this.state.morale = Math.min(100, this.state.morale + 4);
    this.state.lastChronicle = `Food-crop diversification expanded in ${reg.name} (Lv ${reg.cropLevel}): +12 Provisions/yr & blockade-resistant harvests!`;
    this.recomputeDerived(this.state);
    this.emit('cropsDiversified', regionId);
    this.emit('stateChanged', this.state);
    return true;
  }

  public rallyRegiments(regionId: string): boolean {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return false;
    const reg = this.state.regions[regionId];
    if (!reg || reg.owner !== 'liberation' || this.state.ap < 1) return false;
    const foodCost = 16;
    if (this.state.food < foodCost) return false;

    this.state.ap -= 1;
    this.state.food -= foodCost;
    const gained = this.state.morale >= 70 ? 4 : 3;
    reg.garrison += gained;
    this.state.lastChronicle = `Rallied +${gained} Liberation regiments in ${reg.name} (${reg.garrison} total).`;
    this.recomputeDerived(this.state);
    this.emit('stateChanged', this.state);
    return true;
  }

  public fortifyRegion(regionId: string): boolean {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return false;
    const reg = this.state.regions[regionId];
    if (!reg || reg.owner !== 'liberation' || reg.fortified || this.state.ap < 1) return false;
    const foodCost = 10;
    if (this.state.food < foodCost) return false;

    this.state.ap -= 1;
    this.state.food -= foodCost;
    reg.fortified = true;
    this.state.lastChronicle = `Earthworks and ridge redoubts built in ${reg.name} (+25% Defense).`;
    this.recomputeDerived(this.state);
    this.emit('regionFortified', regionId);
    this.emit('stateChanged', this.state);
    return true;
  }

  public conductDiplomacy(
    empireId: Exclude<FactionId, 'liberation'>,
    action: 'pact' | 'rivalry' | 'defy',
  ): boolean {
    if (this.state.screen !== 'playing' || this.state.activeEvent || this.state.ap < 1) return false;
    const empire = this.state.empires[empireId];

    if (action === 'pact') {
      const cost = 20;
      if (this.state.leverage < cost || empire.status === 'allied') return false;
      this.state.ap -= 1;
      this.state.leverage -= cost;
      empire.attitude = Math.min(95, empire.attitude + 32);
      empire.status = 'allied';
      empire.pactTurnsLeft = 3;
      this.state.pactsSigned += 1;

      // Signing a pact with one rival irritates another European power
      const rivalId: Exclude<FactionId, 'liberation'> =
        empireId === 'france' ? 'britain' : empireId === 'britain' ? 'france' : 'france';
      const rival = this.state.empires[rivalId];
      rival.attitude = Math.max(5, rival.attitude - 12);
      if (rival.attitude < 35 && rival.status !== 'betrayed') rival.status = 'hostile';

      this.state.food += 10;
      this.state.lastChronicle = `Tactical Pact sealed with ${empire.name} (3-year truce & +10 Food), unsettling ${rival.name}.`;
      this.recomputeDerived(this.state);
      this.emit('diplomacyChanged', empireId, action);
      this.emit('stateChanged', this.state);
      return true;
    }

    if (action === 'rivalry') {
      const cost = 18;
      if (this.state.leverage < cost || empire.rivalryCooldown > 0) return false;
      this.state.ap -= 1;
      this.state.leverage -= cost;
      empire.rivalryCooldown = 2;
      this.state.rivalriesSown += 1;

      // Weaken enemy garrisons of this empire and one other European empire as they clash!
      const otherIds = (['france', 'spain', 'britain'] as const).filter((id) => id !== empireId);
      const secondId = otherIds[this.state.turn % otherIds.length];
      let reduced = 0;
      for (const r of Object.values(this.state.regions)) {
        if ((r.owner === empireId || r.owner === secondId) && r.garrison > 2) {
          r.garrison -= 2;
          reduced += 2;
        }
      }
      this.state.empires[secondId].attitude = Math.max(10, this.state.empires[secondId].attitude - 8);
      this.state.lastChronicle = `Envoys play ${empire.name} against ${this.state.empires[secondId].name}! Rival fleets clash, draining ${reduced} colonial regiments from the island.`;
      this.recomputeDerived(this.state);
      this.emit('diplomacyChanged', empireId, action);
      this.emit('stateChanged', this.state);
      return true;
    }

    if (action === 'defy') {
      this.state.ap -= 1;
      this.state.morale = Math.min(100, this.state.morale + 10);
      this.state.leverage += 16;
      empire.attitude = Math.max(0, empire.attitude - 15);
      if (empire.status !== 'betrayed') empire.status = 'hostile';
      this.state.lastChronicle = `Publicly defied ${empire.name}'s colonial demands! +10% Morale, +16 Leverage.`;
      this.recomputeDerived(this.state);
      this.emit('diplomacyChanged', empireId, action);
      this.emit('stateChanged', this.state);
      return true;
    }

    return false;
  }

  public resolveEventChoice(choiceId: string): boolean {
    const ev = this.state.activeEvent;
    if (!ev) return false;
    const choice = ev.choices.find((c) => c.id === choiceId);
    if (!choice) return false;

    const note = choice.apply({
      addFood: (d) => {
        this.state.food = Math.max(0, this.state.food + d);
      },
      addMorale: (d) => {
        this.state.morale = Math.max(0, Math.min(100, this.state.morale + d));
      },
      addLeverage: (d) => {
        this.state.leverage = Math.max(0, this.state.leverage + d);
      },
      shiftEmpire: (id, delta, forceStatus) => {
        const emp = this.state.empires[id];
        emp.attitude = Math.max(0, Math.min(100, emp.attitude + delta));
        if (forceStatus) {
          emp.status = forceStatus;
          if (forceStatus === 'allied') emp.pactTurnsLeft = 2;
          if (forceStatus === 'hostile' || forceStatus === 'betrayed') emp.pactTurnsLeft = 0;
        }
      },
      spawnExpedition: (empire, regiments) => {
        const ports = Object.values(this.state.regions).filter(
          (r) => r.owner === empire || r.terrain === 'port',
        );
        const target =
          ports.find((p) => p.owner === empire) ??
          ports.find((p) => p.owner !== 'liberation') ??
          ports[0];
        if (target) {
          if (target.owner === empire) {
            target.garrison += regiments;
          } else if (target.owner !== 'liberation') {
            target.owner = empire;
            target.garrison = Math.max(target.garrison, regiments + 2);
          } else {
            // Coastal landing raid
            target.blockaded = true;
          }
          return target.name;
        }
        return 'the coast';
      },
      reinforceLiberation: (regiments) => {
        const stronghold =
          this.state.regions['massif_du_nord']?.owner === 'liberation'
            ? this.state.regions['massif_du_nord']
            : this.getControlledRegions('liberation')[0];
        if (stronghold) stronghold.garrison += regiments;
      },
    });

    this.state.activeEvent = null;
    this.state.lastChronicle = note;
    this.checkEndConditions();
    this.recomputeDerived(this.state);
    this.emit('stateChanged', this.state);
    return true;
  }

  public proclaimIndependence(): boolean {
    if (!this.state.canProclaimIndependence) return false;
    this.state.victory = true;
    this.state.screen = 'gameover';
    this.state.year = Math.max(this.state.year, 1804);
    this.state.endReason =
      'On January 1, 1804, Universal Abolition and the Independent Constitution of Haiti are ratified! European expeditionary ambitions are permanently broken.';
    this.state.lastChronicle = this.state.endReason;
    this.recomputeDerived(this.state);
    this.emit('independenceProclaimed');
    this.emit('gameOver', true, this.state.endReason);
    this.emit('stateChanged', this.state);
    return true;
  }

  public endTurn(): void {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return;

    this.state.marchSourceId = null;
    const notes: string[] = [];

    // 1. Harvest & Provisions upkeep
    this.recomputeDerived(this.state);
    this.state.food += this.state.netFoodPerYear;
    if (this.state.food < 0) {
      this.state.food = 0;
      this.state.morale = Math.max(0, this.state.morale - 10);
      // Famine attrition on largest Liberation garrison
      const libRegions = this.getControlledRegions('liberation').sort((a, b) => b.garrison - a.garrison);
      if (libRegions[0] && libRegions[0].garrison > 1) {
        libRegions[0].garrison -= 1;
      }
      notes.push('Provision shortage! Diversify food crops to prevent famine (-10% Morale).');
    } else if (this.state.netFoodPerYear >= 12) {
      this.state.morale = Math.min(100, this.state.morale + 2);
    }

    // Leverage from ports
    const libPorts = this.getControlledRegions('liberation').filter((r) => r.terrain === 'port').length;
    this.state.leverage += 8 + libPorts * 4;

    // 2. Tick European diplomacy & unpredictable betrayals
    for (const emp of Object.values(this.state.empires)) {
      if (emp.rivalryCooldown > 0) emp.rivalryCooldown -= 1;
      if (emp.status === 'allied') {
        emp.pactTurnsLeft -= 1;
        if (emp.pactTurnsLeft <= 0) {
          // Sudden betrayal risk after 1796
          if (this.state.year >= 1796 && (this.state.turn + emp.attitude) % 2 === 0) {
            emp.status = 'betrayed';
            emp.attitude = 18;
            notes.push(`${emp.name} betrayed your pact and mobilized colonial regiments!`);
          } else {
            emp.status = 'neutral';
            emp.attitude = 48;
            notes.push(`Truce with ${emp.name} expired.`);
          }
        }
      }
    }

    // 3. Hostile European AI moves (respecting mountain ambushes!)
    const hostileEmpires = Object.values(this.state.empires).filter(
      (e) => e.status === 'hostile' || e.status === 'betrayed',
    );
    for (const emp of hostileEmpires) {
      const owned = this.getControlledRegions(emp.id);
      if (owned.length === 0) continue;

      // Reinforce one coastal port slightly
      const port = owned.find((r) => r.terrain === 'port') ?? owned[0];
      port.garrison = Math.min(11, port.garrison + 1);

      // Find best attack target adjacent to an owned region with >= 5 regiments
      const attackerReg = owned.find((r) => r.garrison >= 5 && r.neighbors.some((n) => this.state.regions[n].owner === 'liberation'));
      if (attackerReg) {
        const targetId = attackerReg.neighbors.find((n) => this.state.regions[n].owner === 'liberation');
        if (targetId) {
          const target = this.state.regions[targetId];
          const battleNote = this.resolveEnemyAttack(attackerReg, target, emp);
          notes.push(battleNote);
        }
      }
    }

    // 4. Advance year
    this.state.turn += 1;
    this.state.year += 1;
    this.state.ap = this.state.maxAp;

    // 5. Check scheduled historical diplomatic events
    const nextEvent = CAMPAIGN_EVENTS.find(
      (ev) => ev.year <= this.state.year && !this.triggeredEventIds.has(ev.id),
    );
    if (nextEvent) {
      this.triggeredEventIds.add(nextEvent.id);
      this.state.activeEvent = nextEvent;
      this.emit('eventTriggered', nextEvent);
    }

    this.state.lastChronicle =
      notes.length > 0
        ? notes.join(' ')
        : `Harvests gathered (${this.state.netFoodPerYear >= 0 ? '+' : ''}${this.state.netFoodPerYear} Food). 3 AP ready.`;

    this.checkEndConditions();
    this.recomputeDerived(this.state);
    this.emit('stateChanged', this.state);
  }

  private resolveEnemyAttack(
    from: RegionState,
    to: RegionState,
    emp: EmpireState,
  ): string {
    const atkForce = from.garrison - 2;
    const defMult = this.getRegionDefenseMultiplier(to);
    const isMountain = to.terrain === 'mountain';
    const atkPower = atkForce * (isMountain ? 0.8 : 1.0); // Mountain ambush penalty on invaders
    const defPower = to.garrison * defMult;

    const attackerWon = atkPower > defPower;
    let summary = '';

    if (attackerWon) {
      const survivors = Math.max(2, atkForce - Math.ceil(to.garrison * 0.7));
      from.garrison = 2;
      to.owner = emp.id;
      to.garrison = survivors;
      to.fortified = false;
      this.state.morale = Math.max(0, this.state.morale - 9);
      summary = `${emp.name} seized ${to.name}! (-9% Morale)`;
    } else {
      const enemyLosses = Math.max(2, Math.ceil(atkForce * (isMountain ? 0.75 : 0.55)));
      const libLosses = isMountain ? Math.min(1, to.garrison - 1) : Math.min(2, Math.max(0, to.garrison - 1));
      from.garrison = Math.max(2, from.garrison - enemyLosses);
      to.garrison = Math.max(1, to.garrison - libLosses);
      this.state.battlesWon += 1;
      this.state.morale = Math.min(100, this.state.morale + 3);
      summary = isMountain
        ? `Mountain Ambush at ${to.name}! ${emp.name} lost ${enemyLosses} regiments in the emerald passes.`
        : `${to.name} held against ${emp.name} (enemy lost ${enemyLosses}).`;
    }

    this.emit('troopsMarched', from.id, to.id, emp.id);
    this.emit('battleResolved', {
      fromId: from.id,
      toId: to.id,
      attacker: emp.id,
      defender: 'liberation',
      attackerWon,
      attackerLosses: attackerWon ? 1 : 2,
      defenderLosses: attackerWon ? 3 : 1,
      ambushTriggered: isMountain && !attackerWon,
      summary,
    });
    return summary;
  }

  private checkEndConditions(): void {
    if (this.state.screen !== 'playing') return;
    const libCount = this.getControlledRegions('liberation').length;
    if (libCount === 0) {
      this.state.screen = 'gameover';
      this.state.victory = false;
      this.state.endReason =
        'All revolutionary strongholds fell to colonial expeditionary forces. Regroup in the mountains and try again!';
      this.emit('gameOver', false, this.state.endReason);
      return;
    }
    if (this.state.morale <= 0) {
      this.state.screen = 'gameover';
      this.state.victory = false;
      this.state.endReason =
        'Revolutionary morale collapsed under famine and blockade. Diversify food crops early to sustain the struggle!';
      this.emit('gameOver', false, this.state.endReason);
      return;
    }
    if (this.state.year > 1806) {
      this.state.screen = 'gameover';
      this.state.victory = false;
      this.state.endReason =
        'The historical window for the 1804 Declaration closed before independence was secured.';
      this.emit('gameOver', false, this.state.endReason);
    }
  }
}
