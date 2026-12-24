import EventEmitter from 'eventemitter3';
import {
  DYNAMIC_EVENTS,
  SCRIPTED_EVENTS,
  TIMELINE_LABELS,
  createInitialProvinces,
  createInitialRails,
} from '../data/worldData';
import type {
  EditorialStance,
  GameStateSnapshot,
  HistoricalEvent,
  MapEffectEvent,
  Province,
  RailLink,
  ScreenState,
} from '../types';
import type { SfxName } from '../audio/soundManager';

interface SimEvents {
  stateChanged: (snap: GameStateSnapshot) => void;
  mapEffect: (effect: MapEffectEvent) => void;
  sound: (sfx: SfxName) => void;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export class GameSimulation extends EventEmitter<SimEvents> {
  private screen: ScreenState = 'title';
  private turnIndex = 0;
  private taxAuthority = 55;
  private literacy = 24;
  private unity = 38;
  private enthusiasm = 25;
  private treasury = 120;
  private actionPoints = 3;
  private readonly maxActionPoints = 3;
  private selectedProvinceId: string | null = 'shanghai';
  private activeEvent: HistoricalEvent | null = null;
  private outcome: GameStateSnapshot['outcome'] = 'none';
  private provinces: Province[] = createInitialProvinces();
  private rails: RailLink[] = createInitialRails();
  private lastDispatch: GameStateSnapshot['lastDispatch'] = null;
  private dynamicCursor = 0;
  private debatesHeld = 0;
  private rngState = 191104;

  constructor() {
    super();
  }

  private nextRand(): number {
    // Deterministic LCG so simulation & playtests are reproducible
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 4294967296;
  }

  public reset(startPlaying: boolean): void {
    this.screen = startPlaying ? 'playing' : 'title';
    this.turnIndex = 0;
    this.taxAuthority = 55;
    this.literacy = 24;
    this.unity = 38;
    this.enthusiasm = 25;
    this.treasury = 120;
    this.actionPoints = this.maxActionPoints;
    this.selectedProvinceId = 'shanghai';
    this.activeEvent = null;
    this.outcome = 'none';
    this.provinces = createInitialProvinces();
    this.rails = createInitialRails();
    this.dynamicCursor = 0;
    this.debatesHeld = 0;
    this.rngState = 191104;
    this.lastDispatch = startPlaying
      ? {
          title: 'Xinhai Dawn • 1911 Q4',
          body: 'Select any province to build rail links, publish baihua journals, secure Safe Passage permits, or hold university debates.',
          isAlert: false,
        }
      : null;
    this.emitState();
  }

  public startGame(): void {
    if (this.screen === 'playing') return;
    this.reset(true);
    this.emit('sound', 'turn');
  }

  public selectProvince(id: string | null): void {
    if (id !== null && !this.provinces.some((p) => p.id === id)) return;
    this.selectedProvinceId = id;
    if (id !== null) {
      this.emit('sound', 'click');
    }
    this.emitState();
  }

  public getProvince(id: string): Province | undefined {
    return this.provinces.find((p) => p.id === id);
  }

  public getConnectedRails(provinceId: string): RailLink[] {
    return this.rails.filter((r) => r.from === provinceId || r.to === provinceId);
  }

  private countBuiltRailsFor(provinceId: string): number {
    return this.rails.filter(
      (r) => r.built && (r.from === provinceId || r.to === provinceId),
    ).length;
  }

  public computeFragmentation(): number {
    let points = 0;
    for (const p of this.provinces) {
      if (p.status === 'warlord') points += 14;
      else if (p.status === 'contested') points += 4;
    }
    if (this.taxAuthority < 40) {
      points += Math.round((40 - this.taxAuthority) * 0.5);
    }
    return clamp(points, 0, 100);
  }

  public computeScore(): number {
    const railsBuilt = this.rails.filter((r) => r.built).length;
    const pressesBuilt = this.provinces.filter((p) => p.hasPress).length;
    const loyalCount = this.provinces.filter((p) => p.status === 'loyal').length;
    const raw =
      this.unity * 6 +
      this.literacy * 6 +
      this.enthusiasm * 3 +
      this.taxAuthority * 2 +
      railsBuilt * 40 +
      pressesBuilt * 35 +
      loyalCount * 30 -
      this.computeFragmentation() * 4;
    return Math.max(0, Math.round(raw));
  }

  public getSnapshot(): GameStateSnapshot {
    const frag = this.computeFragmentation();
    const railsBuilt = this.rails.filter((r) => r.built).length;
    const pressesBuilt = this.provinces.filter((p) => p.hasPress).length;
    return {
      screen: this.screen,
      turnIndex: this.turnIndex,
      totalTurns: TIMELINE_LABELS.length,
      dateLabel: TIMELINE_LABELS[Math.min(this.turnIndex, TIMELINE_LABELS.length - 1)],
      taxAuthority: this.taxAuthority,
      literacy: this.literacy,
      unity: this.unity,
      enthusiasm: this.enthusiasm,
      fragmentation: frag,
      treasury: this.treasury,
      actionPoints: this.actionPoints,
      maxActionPoints: this.maxActionPoints,
      selectedProvinceId: this.selectedProvinceId,
      activeEvent: this.activeEvent,
      outcome: this.outcome,
      score: this.computeScore(),
      lives: Math.max(0, this.provinces.filter((p) => p.status !== 'warlord').length),
      railsBuilt,
      pressesBuilt,
      debatesHeld: this.debatesHeld,
      provinces: this.provinces.map((p) => ({ ...p })),
      rails: this.rails.map((r) => ({ ...r })),
      lastDispatch: this.lastDispatch ? { ...this.lastDispatch } : null,
    };
  }

  private canAct(): boolean {
    return this.screen === 'playing' && !this.activeEvent && this.actionPoints > 0;
  }

  public buildRail(railId: string): boolean {
    if (!this.canAct()) return false;
    const rail = this.rails.find((r) => r.id === railId);
    if (!rail || rail.built || this.treasury < rail.cost) return false;

    this.treasury -= rail.cost;
    this.actionPoints -= 1;
    rail.built = true;

    this.taxAuthority = clamp(this.taxAuthority + 6, 0, 100);
    this.unity = clamp(this.unity + 5, 0, 100);
    this.literacy = clamp(this.literacy + 2, 0, 100);

    const targetId = this.selectedProvinceId === rail.from ? rail.to : rail.from;
    const fromName = this.getProvince(rail.from)?.name ?? rail.from;
    const toName = this.getProvince(rail.to)?.name ?? rail.to;

    this.lastDispatch = {
      title: `${rail.name} Opened`,
      body: `Rail link completed between ${fromName} and ${toName}. +6 Tax Authority, +5 Unity, +2 Literacy.`,
      isAlert: false,
    };

    this.emit('sound', 'rail');
    this.emit('mapEffect', {
      provinceId: targetId,
      text: `+6 Tax  +5 Unity`,
      color: '#1F6E6C',
      kind: 'rail',
      railId: rail.id,
    });
    this.emitState();
    return true;
  }

  public publishJournal(provinceId: string, stance: EditorialStance): boolean {
    if (!this.canAct()) return false;
    const prov = this.getProvince(provinceId);
    const cost = 20;
    if (!prov || this.treasury < cost) return false;

    this.treasury -= cost;
    this.actionPoints -= 1;
    prov.hasPress = true;
    prov.pressBold = stance === 'bold';

    const railBonus = Math.min(3, this.countBuiltRailsFor(provinceId));
    if (stance === 'bold') {
      const litGain = 9 + railBonus;
      const enthGain = 8;
      const unityGain = 4;
      this.literacy = clamp(this.literacy + litGain, 0, 100);
      this.enthusiasm = clamp(this.enthusiasm + enthGain, 0, 100);
      this.unity = clamp(this.unity + unityGain, 0, 100);

      // Immediate raid check if warlord/contested without safe passage
      let raided = false;
      if (prov.status !== 'loyal' && prov.safePassageTurns <= 0) {
        const risk = prov.status === 'warlord' ? 0.55 : 0.30;
        if (this.nextRand() < risk) {
          raided = true;
          prov.hasPress = false;
          this.taxAuthority = clamp(this.taxAuthority - 3, 0, 100);
        }
      }

      if (raided) {
        this.lastDispatch = {
          title: `Press Raided in ${prov.name}!`,
          body: `Bold broadsheets sparked +${litGain} Literacy & +${enthGain} Enthusiasm before garrison police smashed the typeset. Secure Safe Passage next time!`,
          isAlert: true,
        };
        this.emit('sound', 'raid');
        this.emit('mapEffect', {
          provinceId,
          text: `RAIDED! +${litGain} Lit`,
          color: '#B83B2A',
          kind: 'raid',
        });
      } else {
        this.lastDispatch = {
          title: `Bold Baihua Edition in ${prov.name}`,
          body: `Student presses circulated crisp critiques along ${railBonus} rail links. +${litGain} Literacy, +${enthGain} Enthusiasm, +${unityGain} Unity.`,
          isAlert: false,
        };
        this.emit('sound', 'press');
        this.emit('mapEffect', {
          provinceId,
          text: `+${litGain} Lit  +${enthGain} Enth`,
          color: '#C88A36',
          kind: 'press',
        });
      }
    } else {
      const litGain = 5 + Math.floor(railBonus / 2);
      const enthGain = 3;
      const unityGain = 4;
      this.literacy = clamp(this.literacy + litGain, 0, 100);
      this.enthusiasm = clamp(this.enthusiasm + enthGain, 0, 100);
      this.unity = clamp(this.unity + unityGain, 0, 100);

      this.lastDispatch = {
        title: `Editorial Compromise in ${prov.name}`,
        body: `Measured civic essays escaped censorship and kept the press running safely. +${litGain} Literacy, +${unityGain} Unity.`,
        isAlert: false,
      };
      this.emit('sound', 'press');
      this.emit('mapEffect', {
        provinceId,
        text: `+${litGain} Lit  +${unityGain} Unity`,
        color: '#C88A36',
        kind: 'press',
      });
    }

    this.checkInstantDefeat();
    this.emitState();
    return true;
  }

  public negotiateSafePassage(provinceId: string): boolean {
    if (!this.canAct()) return false;
    const prov = this.getProvince(provinceId);
    const yuanCost = 15;
    const taxCost = 5;
    if (!prov || this.treasury < yuanCost || this.taxAuthority <= taxCost) return false;

    this.treasury -= yuanCost;
    this.taxAuthority = clamp(this.taxAuthority - taxCost, 0, 100);
    this.actionPoints -= 1;
    prov.safePassageTurns = 3;
    this.unity = clamp(this.unity + 3, 0, 100);

    this.lastDispatch = {
      title: `Safe Passage Sealed in ${prov.name}`,
      body: `Traded railway tax shares (-5 Tax Auth, -¥15) with the governor. Presses and rails in ${prov.name} are shielded from raids for 3 turns.`,
      isAlert: false,
    };

    this.emit('sound', 'permit');
    this.emit('mapEffect', {
      provinceId,
      text: `Safe Passage (3T)`,
      color: '#1F6E6C',
      kind: 'permit',
    });
    this.emitState();
    return true;
  }

  public hostPublicDebate(provinceId: string): boolean {
    if (!this.canAct()) return false;
    const prov = this.getProvince(provinceId);
    const cost = 10;
    if (!prov || !prov.hasUniversity || this.treasury < cost) return false;

    this.treasury -= cost;
    this.actionPoints -= 1;
    this.debatesHeld += 1;

    const pressBonus = prov.hasPress ? 3 : 0;
    const enthGain = 10 + pressBonus;
    const unityGain = 7;
    const litGain = 4;

    this.enthusiasm = clamp(this.enthusiasm + enthGain, 0, 100);
    this.unity = clamp(this.unity + unityGain, 0, 100);
    this.literacy = clamp(this.literacy + litGain, 0, 100);

    // Inspiring debate in a contested university city can sway it loyal
    let swayed = false;
    if (prov.status === 'contested' && this.enthusiasm >= 45) {
      prov.status = 'loyal';
      swayed = true;
    }

    this.lastDispatch = {
      title: `Open-Air Debate at ${prov.name} Steps`,
      body: swayed
        ? `Students and citizens packed the university steps! +${enthGain} Enthusiasm, +${unityGain} Unity, and ${prov.name} declares Constitutional Loyalty!`
        : `Spirited speeches echoed across ${prov.name}'s university steps. +${enthGain} Enthusiasm, +${unityGain} Unity, +${litGain} Literacy.`,
      isAlert: false,
    };

    this.emit('sound', 'debate');
    this.emit('mapEffect', {
      provinceId,
      text: `+${enthGain} Enth  +${unityGain} Unity`,
      color: '#C45A2D',
      kind: 'debate',
    });
    this.emitState();
    return true;
  }

  public conveneAssembly(provinceId: string): boolean {
    if (!this.canAct()) return false;
    const prov = this.getProvince(provinceId);
    const cost = 35;
    if (!prov || prov.status === 'loyal' || this.treasury < cost) return false;

    this.treasury -= cost;
    this.actionPoints -= 1;

    const prevStatus = prov.status;
    prov.status = prevStatus === 'warlord' ? 'contested' : 'loyal';
    this.unity = clamp(this.unity + 6, 0, 100);
    this.taxAuthority = clamp(this.taxAuthority + 4, 0, 100);

    this.lastDispatch = {
      title: `Provincial Assembly in ${prov.name}`,
      body:
        prov.status === 'loyal'
          ? `${prov.name}'s delegates ratify the Constitutional Compact! +6 Unity, +4 Tax Authority.`
          : `Civic delegates in ${prov.name} curb warlord control—province is now Contested (+6 Unity, +4 Tax Authority).`,
      isAlert: false,
    };

    this.emit('sound', 'permit');
    this.emit('mapEffect', {
      provinceId,
      text: prov.status === 'loyal' ? `Constitutional!` : `Contested!`,
      color: '#1F6E6C',
      kind: 'assembly',
    });
    this.emitState();
    return true;
  }

  public endTurn(): void {
    if (this.screen !== 'playing' || this.activeEvent) return;

    // 1. Collect provincial tax income
    let income = 0;
    const builtRails = this.rails.filter((r) => r.built).length;
    const taxMultiplier = 0.45 + (this.taxAuthority / 100) * 0.75;

    for (const p of this.provinces) {
      if (p.status === 'loyal') income += p.taxYield;
      else if (p.status === 'contested') income += Math.round(p.taxYield * 0.55);
      else income += Math.round(p.taxYield * 0.15);

      if (p.safePassageTurns > 0) {
        p.safePassageTurns -= 1;
      }
    }
    const railDividend = builtRails * 7;
    const totalIncome = Math.round((income + railDividend) * taxMultiplier);
    this.treasury += totalIncome;

    // Passive vernacular spread from active presses
    const activePresses = this.provinces.filter((p) => p.hasPress).length;
    if (activePresses > 0) {
      this.literacy = clamp(this.literacy + Math.min(4, activePresses), 0, 100);
    }

    // 2. Warlord splintering pressure & raids when Central Tax Authority is low
    let raidNote = '';
    if (this.taxAuthority < 45) {
      const pressure = (45 - this.taxAuthority) / 45;
      this.taxAuthority = clamp(this.taxAuthority - Math.ceil(pressure * 4), 0, 100);

      // Find a vulnerable non-warlord province without Safe Passage
      const candidates = this.provinces.filter(
        (p) => p.status !== 'warlord' && p.safePassageTurns <= 0,
      );
      if (candidates.length > 0 && this.nextRand() < 0.35 + pressure * 0.45) {
        // Prefer contested provinces first
        const contested = candidates.filter((p) => p.status === 'contested');
        const pool = contested.length > 0 ? contested : candidates;
        const target = pool[Math.floor(this.nextRand() * pool.length)];

        if (target.status === 'contested') {
          target.status = 'warlord';
          if (target.hasPress) target.hasPress = false;
          this.unity = clamp(this.unity - 6, 0, 100);
          raidNote = ` Low tax authority let warlords splinter ${target.name}!`;
        } else {
          target.status = 'contested';
          this.unity = clamp(this.unity - 4, 0, 100);
          raidNote = ` Regional commanders challenged authority in ${target.name}!`;
        }

        this.emit('sound', 'raid');
        this.emit('mapEffect', {
          provinceId: target.id,
          text: target.status === 'warlord' ? 'SPLINTERED!' : 'CONTESTED!',
          color: '#B83B2A',
          kind: 'raid',
        });
      }
    } else {
      // Strong tax authority gently stabilizes enthusiasm/tax
      this.taxAuthority = clamp(this.taxAuthority - 1, 0, 100);
    }

    // 3. Advance timeline
    this.turnIndex += 1;
    this.actionPoints = this.maxActionPoints;

    // 4. Check win/loss
    if (this.checkInstantDefeat()) {
      this.emitState();
      return;
    }

    if (this.turnIndex >= TIMELINE_LABELS.length - 1) {
      // Reached 1920 Q1! Evaluate victory
      this.screen = 'gameover';
      if (this.unity >= 60 && this.literacy >= 60 && this.computeFragmentation() < 100 && this.taxAuthority > 0) {
        this.outcome = 'victory';
        this.emit('sound', 'victory');
      } else {
        this.outcome = 'defeat_goals';
        this.emit('sound', 'raid');
      }
      this.emitState();
      return;
    }

    this.lastDispatch = {
      title: `Quarter Closed • +¥${totalIncome} Revenue`,
      body: `Collected ¥${totalIncome} across provinces & ${builtRails} rail lines.${raidNote}`,
      isAlert: raidNote.length > 0,
    };

    // 5. Trigger scripted or dynamic historical event
    const scripted = SCRIPTED_EVENTS.find((e) => e.triggerTurn === this.turnIndex);
    if (scripted) {
      this.activeEvent = { ...scripted };
    } else if (this.turnIndex % 2 === 0) {
      const dyn = DYNAMIC_EVENTS[this.dynamicCursor % DYNAMIC_EVENTS.length];
      this.dynamicCursor += 1;
      this.activeEvent = {
        ...dyn,
        dateLabel: TIMELINE_LABELS[this.turnIndex],
      };
    }

    if (!raidNote) {
      this.emit('sound', 'turn');
    }
    this.emitState();
  }

  public resolveEventChoice(choiceIndex: number): void {
    if (!this.activeEvent) return;
    const choice = this.activeEvent.choices[choiceIndex];
    if (!choice) return;

    const d = choice.delta;
    if (d.taxAuthority) this.taxAuthority = clamp(this.taxAuthority + d.taxAuthority, 0, 100);
    if (d.literacy) this.literacy = clamp(this.literacy + d.literacy, 0, 100);
    if (d.unity) this.unity = clamp(this.unity + d.unity, 0, 100);
    if (d.enthusiasm) this.enthusiasm = clamp(this.enthusiasm + d.enthusiasm, 0, 100);
    if (d.treasury) this.treasury = Math.max(0, this.treasury + d.treasury);

    if (d.loyalProvinceId) {
      const p = this.getProvince(d.loyalProvinceId);
      if (p) p.status = 'loyal';
    }
    if (d.warlordProvinceId) {
      const p = this.getProvince(d.warlordProvinceId);
      if (p && p.safePassageTurns <= 0) {
        p.status = p.status === 'loyal' ? 'contested' : 'warlord';
      }
    }

    this.lastDispatch = {
      title: this.activeEvent.title,
      body: choice.dispatch,
      isAlert: false,
    };
    this.activeEvent = null;

    this.checkInstantDefeat();
    this.emit('sound', 'click');
    this.emitState();
  }

  private checkInstantDefeat(): boolean {
    if (this.taxAuthority <= 0) {
      this.screen = 'gameover';
      this.outcome = 'defeat_tax';
      this.emit('sound', 'raid');
      return true;
    }
    if (this.computeFragmentation() >= 100) {
      this.screen = 'gameover';
      this.outcome = 'defeat_warlord';
      this.emit('sound', 'raid');
      return true;
    }
    return false;
  }

  private emitState(): void {
    this.emit('stateChanged', this.getSnapshot());
  }
}
