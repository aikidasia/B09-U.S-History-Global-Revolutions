import EventEmitter from 'eventemitter3';
import {
  CRISIS_EVENTS,
  LANDMARK_DECREES,
  SESSIONS,
  createInitialClubs,
  createInitialFrontiers,
} from './data';
import {
  ClubId,
  CrisisChoice,
  DecreeDef,
  DecreeEffects,
  DecreeStatus,
  EndingType,
  GameState,
} from './types';

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, Math.round(v)));
}

export class Simulation extends EventEmitter {
  public state: GameState;
  private triggeredCrises = new Set<string>();
  private simAccumulator = 0;

  constructor() {
    super();
    this.state = this.createInitialState();
  }

  private createInitialState(): GameState {
    const decreeStatuses: Record<string, DecreeStatus> = {};
    for (const d of LANDMARK_DECREES) {
      decreeStatuses[d.id] = 'available';
    }
    const first = SESSIONS[0];
    return {
      screen: 'title',
      session: 1,
      maxSessions: SESSIONS.length,
      yearLabel: first.yearLabel,
      eraName: first.eraName,
      actionPoints: 3,
      maxActionPoints: 3,
      trust: 65,
      liberties: 70,
      maxLiberties: 100,
      borders: 74,
      treasury: 55,
      metricLevel: 0,
      terrorSpiral: false,
      emergencySuspensions: 0,
      score: 0,
      lives: 3,
      player: {
        enactedReforms: 0,
        totalReforms: LANDMARK_DECREES.length,
        metricReformed: false,
      },
      clubs: createInitialClubs(),
      decreeStatuses,
      activeDebate: null,
      frontiers: createInitialFrontiers(),
      activeCrisis: null,
      lastChronicle:
        'Summer 1789: Click the Drafting Desk, Club Benches, or War Map to begin legislative reform.',
      ending: null,
      paused: false,
    };
  }

  public startNewGame(): void {
    this.triggeredCrises.clear();
    this.simAccumulator = 0;
    this.state = this.createInitialState();
    this.state.screen = 'playing';
    this.recomputeDerived();
    this.emit('state:changed', this.state);
    this.emit('game:started', this.state);
  }

  public getDecree(id: string): DecreeDef | undefined {
    return LANDMARK_DECREES.find((d) => d.id === id);
  }

  public proposeDecree(decreeId: string): boolean {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return false;
    const decree = this.getDecree(decreeId);
    if (!decree) return false;
    if (this.state.decreeStatuses[decreeId] !== 'available') return false;
    if (this.state.session < decree.minSession) return false;
    if (this.state.activeDebate) return false;
    if (this.state.actionPoints < 1 || this.state.treasury < decree.treasuryCost) return false;

    this.state.actionPoints -= 1;
    this.state.treasury = clamp(this.state.treasury - decree.treasuryCost, 0, 250);

    const opp = this.state.clubs[decree.opposingClub];
    // Rival club stages heated debate if alignment is below stallThreshold
    if (opp.alignment < decree.stallThreshold) {
      this.state.decreeStatuses[decreeId] = 'stalled';
      opp.agitated = true;
      opp.lastRemark = decree.debateArgument;
      this.state.activeDebate = {
        decreeId,
        clubId: opp.id,
        argument: decree.debateArgument,
        turnsStalled: 0,
      };
      this.state.lastChronicle = `Debate Stalled! ${opp.name} challenge "${decree.title}" on the Assembly floor.`;
      this.recomputeDerived();
      this.emit('debate:started', this.state.activeDebate);
      this.emit('state:changed', this.state);
      return true;
    }

    this.completeDecreePassage(decree, false);
    return true;
  }

  public resolveDebate(strategy: 'rally' | 'compromise' | 'closure'): boolean {
    if (this.state.screen !== 'playing' || !this.state.activeDebate) return false;
    const debate = this.state.activeDebate;
    const decree = this.getDecree(debate.decreeId);
    if (!decree) return false;
    const club = this.state.clubs[debate.clubId];

    if (strategy === 'rally') {
      if (this.state.treasury < 12 || this.state.actionPoints < 1) return false;
      this.state.actionPoints -= 1;
      this.state.treasury = clamp(this.state.treasury - 12, 0, 250);
      club.alignment = clamp(club.alignment + 10, 0, 100);
      club.agitated = false;
      club.lastRemark = 'The pamphlet campaign won over wavering deputies.';
      this.state.activeDebate = null;
      this.completeDecreePassage(decree, false);
      return true;
    }

    if (strategy === 'compromise') {
      if (this.state.actionPoints < 1) return false;
      this.state.actionPoints -= 1;
      club.alignment = clamp(club.alignment + 14, 0, 100);
      club.agitated = false;
      club.lastRemark = 'With our amendments included, we yield the floor.';
      this.state.activeDebate = null;
      this.completeDecreePassage(decree, true);
      return true;
    }

    // strategy === 'closure' (force vote through, costs Civil Liberties & angers club)
    this.state.liberties = clamp(this.state.liberties - 8, 0, this.state.maxLiberties);
    club.alignment = clamp(club.alignment - 12, 0, 100);
    club.agitated = false;
    club.lastRemark = 'Silencing debate by force will not be forgotten!';
    this.state.activeDebate = null;
    this.completeDecreePassage(decree, false);
    return true;
  }

  private completeDecreePassage(decree: DecreeDef, compromised: boolean): void {
    this.state.decreeStatuses[decree.id] = 'enacted';
    const scale = compromised ? 0.75 : 1.0;
    const scaled: DecreeEffects = {
      trust: decree.effects.trust ? Math.round(decree.effects.trust * scale) : 0,
      liberties: decree.effects.liberties ? Math.round(decree.effects.liberties * scale) : 0,
      borders: decree.effects.borders ? Math.round(decree.effects.borders * scale) : 0,
      treasury: decree.effects.treasury ? Math.round(decree.effects.treasury * scale) : 0,
      clubs: decree.effects.clubs,
    };
    this.applyEffects(scaled);

    if (decree.category === 'metric') {
      this.state.metricLevel = Math.min(2, this.state.metricLevel + 1);
    }

    this.state.lastChronicle = `Sealed into Law: "${decree.title}"${compromised ? ' (Amended)' : ''}!`;
    this.recomputeDerived();
    this.checkEndConditions();
    this.emit('decree:passed', { decree, compromised });
    this.emit('state:changed', this.state);
  }

  public lobbyClub(clubId: ClubId, mode: 'dialogue' | 'grant'): boolean {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return false;
    if (this.state.actionPoints < 1) return false;
    const club = this.state.clubs[clubId];
    if (!club) return false;

    if (mode === 'grant') {
      if (this.state.treasury < 10) return false;
      this.state.treasury = clamp(this.state.treasury - 10, 0, 250);
      club.alignment = clamp(club.alignment + 18, 0, 100);
      club.lastRemark = 'Your civic patronage strengthens our parliamentary alliance.';
      this.state.lastChronicle = `Funded civic press & caucuses for ${club.name} (+18 Alignment).`;
    } else {
      club.alignment = clamp(club.alignment + 11, 0, 100);
      this.state.trust = clamp(this.state.trust + 3, 0, 100);
      club.lastRemark = 'A reasoned floor address earned our bench’s respect.';
      this.state.lastChronicle = `Addressed ${club.name} on the Assembly floor (+11 Alignment, +3 Trust).`;
    }

    this.state.actionPoints -= 1;
    club.agitated = false;
    this.recomputeDerived();
    this.emit('action:chime', { kind: 'lobby', clubId });
    this.emit('state:changed', this.state);
    return true;
  }

  public enactBorderAction(
    action: 'reinforce' | 'levy' | 'emergency_suspend',
    frontierId?: string
  ): boolean {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return false;
    if (this.state.actionPoints < 1) return false;

    const target =
      this.state.frontiers.find((f) => f.id === frontierId) ??
      [...this.state.frontiers].sort((a, b) => b.threat - a.threat)[0];

    if (action === 'reinforce') {
      if (this.state.treasury < 14) return false;
      this.state.actionPoints -= 1;
      this.state.treasury = clamp(this.state.treasury - 14, 0, 250);
      this.state.borders = clamp(this.state.borders + 12, 0, 100);
      if (target) {
        target.threat = clamp(target.threat - 24, 0, 100);
        target.fortified = true;
      }
      this.state.clubs.feuillant.alignment = clamp(this.state.clubs.feuillant.alignment + 4, 0, 100);
      this.state.lastChronicle = `Dispatched artillery & supplies to ${target?.name ?? 'the frontier'} (+12 Borders).`;
      this.emit('action:chime', { kind: 'border' });
    } else if (action === 'levy') {
      this.state.actionPoints -= 1;
      this.state.borders = clamp(this.state.borders + 9, 0, 100);
      this.state.trust = clamp(this.state.trust - 4, 0, 100);
      if (target) {
        target.threat = clamp(target.threat - 16, 0, 100);
      }
      this.state.clubs.jacobin.alignment = clamp(this.state.clubs.jacobin.alignment + 7, 0, 100);
      this.state.lastChronicle = `Called volunteer citizen battalions to ${target?.name ?? 'the frontier'} (+9 Borders, -4 Trust).`;
      this.emit('action:chime', { kind: 'border' });
    } else {
      // Dangerous emergency suspension of due-process courts!
      this.state.actionPoints -= 1;
      this.state.emergencySuspensions += 1;
      this.state.maxLiberties = Math.max(25, this.state.maxLiberties - 12);
      this.state.liberties = clamp(this.state.liberties - 18, 0, this.state.maxLiberties);
      this.state.borders = clamp(this.state.borders + 22, 0, 100);
      this.state.trust = clamp(this.state.trust - 10, 0, 100);
      for (const f of this.state.frontiers) {
        f.threat = clamp(f.threat - 18, 0, 100);
      }
      this.state.clubs.moderate.alignment = clamp(this.state.clubs.moderate.alignment - 16, 0, 100);
      this.state.clubs.jacobin.alignment = clamp(this.state.clubs.jacobin.alignment + 10, 0, 100);
      this.state.lastChronicle =
        'WARNING: Suspended due-process courts! Borders hold (+22), but Civil Liberties collapse (-18) toward Terror.';
      this.emit('terror:warning', this.state);
    }

    this.recomputeDerived();
    this.checkEndConditions();
    this.emit('state:changed', this.state);
    return true;
  }

  public enactCivicMotion(kind: 'bonds' | 'press'): boolean {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return false;
    if (this.state.actionPoints < 1) return false;
    this.state.actionPoints -= 1;

    if (kind === 'bonds') {
      const bonus = this.state.metricLevel * 5;
      const gain = 18 + bonus;
      this.state.treasury = clamp(this.state.treasury + gain, 0, 250);
      this.state.trust = clamp(this.state.trust - 3, 0, 100);
      this.state.lastChronicle = `Issued National Treasury Bonds (+${gain}£${bonus > 0 ? ' incl. Metric trade bonus' : ''}).`;
    } else {
      if (this.state.treasury < 8) {
        this.state.actionPoints += 1;
        return false;
      }
      this.state.treasury = clamp(this.state.treasury - 8, 0, 250);
      this.state.trust = clamp(this.state.trust + 9, 0, 100);
      this.state.liberties = clamp(this.state.liberties + 6, 0, this.state.maxLiberties);
      this.state.lastChronicle = 'Published open Assembly proceedings & civic gazette (+9 Trust, +6 Liberties).';
    }

    this.recomputeDerived();
    this.emit('action:chime', { kind });
    this.emit('state:changed', this.state);
    return true;
  }

  public resolveCrisisChoice(choiceId: string): boolean {
    if (this.state.screen !== 'playing' || !this.state.activeCrisis) return false;
    const choice: CrisisChoice | undefined = this.state.activeCrisis.choices.find(
      (c) => c.id === choiceId
    );
    if (!choice) return false;

    if (choice.isEmergencySuspension) {
      this.state.emergencySuspensions += 1;
    }
    if (choice.maxLibertiesDelta) {
      this.state.maxLiberties = Math.max(25, this.state.maxLiberties + choice.maxLibertiesDelta);
    }
    this.applyEffects(choice.effects);
    if (choice.frontierRelief) {
      for (const f of this.state.frontiers) {
        f.threat = clamp(f.threat - choice.frontierRelief, 0, 100);
      }
    }

    this.state.lastChronicle = `${this.state.activeCrisis.title}: ${choice.label}.`;
    this.state.activeCrisis = null;
    this.recomputeDerived();
    if (choice.isEmergencySuspension) {
      this.emit('terror:warning', this.state);
    } else {
      this.emit('action:chime', { kind: 'crisis_resolved' });
    }
    this.checkEndConditions();
    this.emit('state:changed', this.state);
    return true;
  }

  public advanceSession(): boolean {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return false;

    // If finishing session 12, evaluate final 1794 verdict
    if (this.state.session >= this.state.maxSessions) {
      this.finalize1794Verdict();
      return true;
    }

    // End-of-session consequences
    const currentInfo = SESSIONS[this.state.session - 1];
    const pressure = currentInfo.coalitionPressure;

    // Treasury dividend from base taxes + bronze metric standards
    const metricDividend = this.state.metricLevel * 8;
    const taxIncome = 12 + metricDividend;
    this.state.treasury = clamp(this.state.treasury + taxIncome, 0, 250);

    // Coalition pressure on borders & frontiers
    let totalThreatGain = 0;
    for (const f of this.state.frontiers) {
      const delta = f.fortified ? Math.round(pressure * 0.45) : Math.round(pressure * 0.85);
      f.threat = clamp(f.threat + delta, 0, 100);
      f.fortified = false;
      totalThreatGain += f.threat;
    }
    const avgThreat = totalThreatGain / this.state.frontiers.length;
    const borderDrain = Math.round(pressure * 0.6 + (avgThreat > 55 ? 6 : 0));
    this.state.borders = clamp(this.state.borders - borderDrain, 0, 100);

    // Stalled debate penalty
    if (this.state.activeDebate) {
      this.state.activeDebate.turnsStalled += 1;
      this.state.trust = clamp(this.state.trust - 5, 0, 100);
    }

    // Due-process protection bonus
    if (this.state.decreeStatuses['due_process_courts'] === 'enacted' && !this.state.terrorSpiral) {
      this.state.liberties = clamp(this.state.liberties + 3, 0, this.state.maxLiberties);
    }

    // Reign of Terror spiral bleed if Civil Liberties or Trust fell below threshold
    if (this.state.liberties <= 28 || this.state.trust <= 25) {
      this.state.terrorSpiral = true;
      const terrorBleed = 8 + this.state.emergencySuspensions * 3;
      this.state.trust = clamp(this.state.trust - terrorBleed, 0, 100);
      this.state.liberties = clamp(this.state.liberties - 5, 0, this.state.maxLiberties);
      this.emit('terror:warning', this.state);
    } else {
      this.state.terrorSpiral = false;
    }

    // Advance calendar
    this.state.session += 1;
    const nextInfo = SESSIONS[this.state.session - 1];
    this.state.yearLabel = nextInfo.yearLabel;
    this.state.eraName = nextInfo.eraName;
    this.state.actionPoints = this.state.maxActionPoints;

    this.state.lastChronicle = `${nextInfo.yearLabel} (${nextInfo.eraName}): +${taxIncome}£ taxes${
      metricDividend > 0 ? ' (Metric trade boost)' : ''
    }, -${borderDrain} Frontier pressure.`;

    this.recomputeDerived();
    if (this.checkEndConditions()) {
      this.emit('state:changed', this.state);
      return true;
    }

    // Check scheduled historical crisis
    const crisis = CRISIS_EVENTS.find(
      (c) => c.session === this.state.session && !this.triggeredCrises.has(c.id)
    );
    if (crisis) {
      this.triggeredCrises.add(crisis.id);
      this.state.activeCrisis = crisis;
      this.emit('crisis:triggered', crisis);
    } else {
      this.emit('session:advanced', this.state);
    }

    this.emit('state:changed', this.state);
    return true;
  }

  private applyEffects(effects: DecreeEffects): void {
    if (effects.trust) this.state.trust = clamp(this.state.trust + effects.trust, 0, 100);
    if (effects.liberties)
      this.state.liberties = clamp(
        this.state.liberties + effects.liberties,
        0,
        this.state.maxLiberties
      );
    if (effects.borders) this.state.borders = clamp(this.state.borders + effects.borders, 0, 100);
    if (effects.treasury)
      this.state.treasury = clamp(this.state.treasury + effects.treasury, 0, 250);
    if (effects.clubs) {
      for (const id of ['jacobin', 'moderate', 'feuillant'] as ClubId[]) {
        const delta = effects.clubs[id];
        if (delta) {
          this.state.clubs[id].alignment = clamp(this.state.clubs[id].alignment + delta, 0, 100);
        }
      }
    }
  }

  private recomputeDerived(): void {
    const enacted = Object.values(this.state.decreeStatuses).filter((s) => s === 'enacted').length;
    this.state.player = {
      enactedReforms: enacted,
      totalReforms: LANDMARK_DECREES.length,
      metricReformed: this.state.metricLevel > 0,
    };
    this.state.terrorSpiral = this.state.liberties <= 28 || this.state.trust <= 25;
    this.state.lives = this.state.terrorSpiral ? 1 : this.state.borders <= 25 ? 2 : 3;
    this.state.score =
      enacted * 150 +
      this.state.liberties * 4 +
      this.state.trust * 3 +
      this.state.borders * 2 +
      this.state.metricLevel * 100 -
      this.state.emergencySuspensions * 120;
    if (this.state.score < 0) this.state.score = 0;
  }

  private checkEndConditions(): boolean {
    if (this.state.screen !== 'playing') return true;
    if (this.state.liberties <= 10 || this.state.trust <= 10) {
      this.triggerGameOver('reign_of_terror');
      return true;
    }
    if (this.state.borders <= 0) {
      this.triggerGameOver('coalition_invasion');
      return true;
    }
    return false;
  }

  private finalize1794Verdict(): void {
    this.recomputeDerived();
    const hasRights = this.state.decreeStatuses['declaration_rights'] === 'enacted';
    const hasMetric = this.state.metricLevel >= 1;
    if (
      this.state.liberties >= 45 &&
      this.state.trust >= 35 &&
      this.state.borders >= 25 &&
      this.state.player.enactedReforms >= 4 &&
      hasRights &&
      hasMetric
    ) {
      this.triggerGameOver('constitutional_victory');
    } else if (this.state.liberties <= 25 || this.state.trust <= 22) {
      this.triggerGameOver('reign_of_terror');
    } else {
      this.triggerGameOver('fragile_republic');
    }
  }

  private triggerGameOver(ending: EndingType): void {
    this.state.screen = 'gameover';
    this.state.ending = ending;
    this.state.activeCrisis = null;
    this.emit('game:over', this.state);
    this.emit('state:changed', this.state);
  }

  public sim(seconds: number): void {
    if (this.state.screen !== 'playing' || this.state.paused) return;
    this.simAccumulator += seconds;
    // Allow deterministic stepping for automated playtests without auto-advancing unexpectedly during short frames
    while (this.simAccumulator >= 30 && this.state.screen === 'playing' && !this.state.activeCrisis) {
      this.simAccumulator -= 30;
      this.advanceSession();
    }
  }
}
