import EventEmitter from 'eventemitter3';
import { loadState, saveState, registerAutoSave } from '@pillowfort/web-kit/platform';
import {
  ARCHITECTURES,
  DEADLINE_MONTH_INDEX,
  MAX_RD_LEVEL,
  MISSIONS,
  RD_LEVEL_COST,
  SETBACKS,
  SPINOFFS,
  formatProgramDate,
} from './data';
import {
  ArchitectureDef,
  ArchitectureId,
  LaunchTelemetryState,
  MissionDef,
  PillarId,
  ProgramState,
  SetbackDef,
  SpinoffDef,
} from './types';
import { SfxName } from './audio';

interface LifetimeSave {
  highScore: number;
  bestLandingDate: string | null;
}

const DEFAULT_LIFETIME: LifetimeSave = {
  highScore: 0,
  bestLandingDate: null,
};

export class ProgramSim extends EventEmitter {
  public state: ProgramState;
  private paused = false;
  private stageCuePlayed = false;
  private dockCuePlayed = false;
  private rngSeed = 19610525;
  private unsubAutoSave: (() => void) | null = null;

  constructor() {
    super();
    this.state = this.createInitialState(0, null);
  }

  private createInitialState(highScore: number, bestLandingDate: string | null): ProgramState {
    const initial: ProgramState = {
      screen: 'title',
      monthIndex: 0,
      deadlineMonth: DEADLINE_MONTH_INDEX,
      budget: 120,
      score: 0,
      lives: 2,
      missionIndex: 0,
      completedMissions: [],
      geminiDockingMastered: false,
      architecture: null,
      rd: {
        heatShields: 0,
        guidance: 0,
        safety: 0,
      },
      unlockedSpinoffs: [],
      activeSetback: null,
      lastSetbackResolvedSafetyBonus: 0,
      launch: null,
      debrief: null,
      victory: false,
      endReason: '',
      highScore,
      bestLandingDate,
      setbacksTriggeredCount: 0,
      player: {
        phase: 'MERCURY',
        missionIndex: 0,
        reliability: 65,
      },
    };
    initial.player.reliability = this.computeReliability(initial);
    return initial;
  }

  async hydrateLifetime(): Promise<void> {
    try {
      const saved = await loadState<LifetimeSave>('lunar_orbit_lifetime', DEFAULT_LIFETIME);
      if (saved && typeof saved === 'object') {
        this.state.highScore = Number.isFinite(saved.highScore) ? saved.highScore : 0;
        this.state.bestLandingDate = typeof saved.bestLandingDate === 'string' ? saved.bestLandingDate : null;
        this.emit('change', this.state);
      }
    } catch {
      // ignore storage errors
    }

    this.unsubAutoSave = registerAutoSave(
      () => ({
        lunar_orbit_lifetime: {
          highScore: this.state.highScore,
          bestLandingDate: this.state.bestLandingDate,
        },
      }),
      { intervalMs: 15000 }
    );
  }

  dispose(): void {
    this.unsubAutoSave?.();
    this.unsubAutoSave = null;
  }

  private nextRandom(): number {
    // Deterministic LCG mixed slightly with mission state
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 4294967296;
  }

  getCurrentMission(): MissionDef {
    return MISSIONS[Math.min(this.state.missionIndex, MISSIONS.length - 1)];
  }

  getArchitectureDef(): ArchitectureDef | null {
    if (!this.state.architecture) return null;
    return ARCHITECTURES.find((a) => a.id === this.state.architecture) ?? null;
  }

  computeReliability(st: ProgramState = this.state): number {
    const m = MISSIONS[Math.min(st.missionIndex, MISSIONS.length - 1)];
    let rel = 72;

    const heatDiff = st.rd.heatShields - m.reqHeat;
    const guidDiff = st.rd.guidance - m.reqGuidance;
    const safeDiff = st.rd.safety - m.reqSafety;

    rel += heatDiff >= 0 ? Math.min(heatDiff * 4, 8) : heatDiff * 14;
    rel += guidDiff >= 0 ? Math.min(guidDiff * 4, 8) : guidDiff * 14;
    rel += safeDiff >= 0 ? Math.min(safeDiff * 5, 10) : safeDiff * 12;

    if (m.phase === 'APOLLO' && st.architecture) {
      const arch = ARCHITECTURES.find((a) => a.id === st.architecture);
      if (arch) {
        rel += arch.reliabilityBonus;
        if (arch.id === 'lor' && st.geminiDockingMastered) {
          rel += 6;
        }
      }
    }

    rel += st.lastSetbackResolvedSafetyBonus;
    return Math.max(20, Math.min(98, Math.round(rel)));
  }

  private syncPlayerSummary(): void {
    const m = this.getCurrentMission();
    this.state.player = {
      phase: m.phase,
      missionIndex: this.state.missionIndex,
      reliability: this.computeReliability(),
    };
  }

  startGame(): void {
    const hs = this.state.highScore;
    const bestDate = this.state.bestLandingDate;
    this.rngSeed = 19610525 + Math.floor(Date.now() % 10000);
    this.state = this.createInitialState(hs, bestDate);
    this.state.screen = 'playing';
    this.syncPlayerSummary();
    this.emitSfx('beep');
    this.emit('change', this.state);
  }

  pause(): void {
    this.paused = true;
  }

  resume(): void {
    this.paused = false;
  }

  investPillar(pillar: PillarId): boolean {
    if (this.state.screen !== 'playing') return false;
    const cur = this.state.rd[pillar];
    if (cur >= MAX_RD_LEVEL) return false;
    if (this.state.budget < RD_LEVEL_COST) {
      this.emitToast('INSUFFICIENT BUDGET — FUND A RESEARCH QUARTER');
      this.emitSfx('alarm');
      return false;
    }

    this.state.budget -= RD_LEVEL_COST;
    this.state.rd[pillar] = cur + 1;
    this.state.score += 120;
    this.emitSfx('click');

    const unlocked = this.checkSpinoffUnlocks();
    if (unlocked.length > 0) {
      this.emitToast(`SPIN-OFF UNLOCKED: ${unlocked[0].name.toUpperCase()}`);
      this.emitSfx('dock');
    }

    this.syncPlayerSummary();
    this.emit('change', this.state);
    return true;
  }

  advanceResearchQuarter(): void {
    if (this.state.screen !== 'playing') return;
    this.state.monthIndex += 3;
    this.state.budget += 80;
    this.emitSfx('beep');

    if (this.state.monthIndex > this.state.deadlineMonth) {
      this.triggerGameOver(false, 'The December 1969 lunar-landing deadline passed before Apollo 11 could launch.');
      return;
    }

    this.emitToast(`QUARTERLY APPROPRIATION RECEIVED: +$80M (${formatProgramDate(this.state.monthIndex)})`);
    this.syncPlayerSummary();
    this.emit('change', this.state);
  }

  selectArchitecture(archId: ArchitectureId): void {
    if (this.state.screen !== 'architecture') return;
    const arch = ARCHITECTURES.find((a) => a.id === archId);
    if (!arch) return;

    this.state.architecture = archId;
    this.state.monthIndex += arch.devMonths;
    this.state.budget = Math.max(0, this.state.budget - arch.rdCost);
    this.state.score += arch.id === 'lor' ? 600 : arch.id === 'eor' ? 350 : 200;
    this.emitSfx('dock');

    if (this.state.monthIndex > this.state.deadlineMonth) {
      this.triggerGameOver(false, `${arch.name} development pushed the program past December 1969.`);
      return;
    }

    this.state.screen = 'playing';
    this.syncPlayerSummary();
    this.emitToast(`ARCHITECTURE LOCKED: ${arch.name.toUpperCase()} (+${arch.devMonths} MO)`);
    this.emit('change', this.state);
  }

  launchCurrentMission(): void {
    if (this.state.screen !== 'playing') return;
    const mission = this.getCurrentMission();

    // Deduct launch operations cost (never soft-lock if slightly short, clamp to 0)
    this.state.budget = Math.max(0, this.state.budget - mission.baseCost);

    // Determine if a technical setback occurs before liftoff
    const setback = this.maybePickSetback(mission);
    if (setback) {
      this.state.activeSetback = setback;
      this.state.setbacksTriggeredCount += 1;
      this.state.screen = 'setback';
      this.emitSfx('alarm');
      this.emit('change', this.state);
      return;
    }

    this.beginFlightSequence(false, null);
  }

  private maybePickSetback(mission: MissionDef): SetbackDef | null {
    // Guarantee educational setback experience on mission 1 (Mercury-6) or mission 3 (Gemini-8) or mission 4 (Apollo-8)
    const reliability = this.computeReliability();
    let chance = Math.max(0.18, (100 - reliability) / 110);
    if (mission.index === 1 && this.state.setbacksTriggeredCount === 0) {
      chance = 0.92;
    } else if (mission.index === 3 && this.state.setbacksTriggeredCount < 2) {
      chance = 0.85;
    } else if (mission.index === 4 && this.state.setbacksTriggeredCount < 2) {
      chance = 0.85;
    }

    if (this.nextRandom() > chance) return null;

    const phasePool = SETBACKS.filter((s) => s.phase === mission.phase);
    const pool = phasePool.length > 0 ? phasePool : SETBACKS;
    return pool[Math.floor(this.nextRandom() * pool.length)];
  }

  resolveSetback(runFullSafetyReview: boolean): void {
    if (this.state.screen !== 'setback' || !this.state.activeSetback) return;
    const sb = this.state.activeSetback;
    this.state.activeSetback = null;

    if (runFullSafetyReview) {
      this.state.monthIndex += sb.reviewMonths;
      this.state.budget = Math.max(0, this.state.budget - sb.reviewCost);
      this.state.lastSetbackResolvedSafetyBonus = 12;
      this.state.score += 250;
      this.emitSfx('beep');

      if (this.state.monthIndex > this.state.deadlineMonth) {
        this.triggerGameOver(false, 'Safety review delays pushed the program past the December 1969 deadline.');
        return;
      }

      this.beginFlightSequence(false, null);
    } else {
      // Skipped safety test — push launch immediately with high failure risk
      this.emitSfx('alarm');
      this.beginFlightSequence(true, sb);
    }
  }

  private beginFlightSequence(skippedSafety: boolean, skippedSetback: SetbackDef | null): void {
    const mission = this.getCurrentMission();
    const reliability = this.computeReliability();

    let willSucceed: boolean;
    if (skippedSafety && skippedSetback) {
      willSucceed = this.nextRandom() > skippedSetback.skipFailChance;
    } else {
      willSucceed = this.nextRandom() * 100 <= reliability;
    }

    this.stageCuePlayed = false;
    this.dockCuePlayed = false;

    const launchState: LaunchTelemetryState = {
      missionId: mission.id,
      profile: mission.flightProfile,
      progress: 0,
      durationSec: 4.8,
      elapsedSec: 0,
      willSucceed,
      skippedSafety,
      failAtProgress: willSucceed ? 1.1 : 0.62,
      stageLabel: 'T+00:00 IGNITION & LIFTOFF',
      altitudeKm: 0,
      velocityMs: 0,
      downrangeKm: 0,
      statusText: skippedSafety ? 'CAUTION: UNTESTED' : 'NOMINAL',
      fastForward: false,
    };

    this.state.launch = launchState;
    this.state.screen = 'launching';
    this.state.lastSetbackResolvedSafetyBonus = 0;
    this.emitSfx('launch');
    this.emit('launchStart', launchState);
    this.emit('change', this.state);
  }

  fastForwardLaunch(): void {
    if (this.state.screen === 'launching' && this.state.launch) {
      this.state.launch.fastForward = true;
      this.emitSfx('click');
    }
  }

  step(dtSeconds: number): void {
    if (this.paused || dtSeconds <= 0) return;
    if (this.state.screen !== 'launching' || !this.state.launch) return;

    const l = this.state.launch;
    const speedMult = l.fastForward ? 3.5 : 1.0;
    l.elapsedSec += dtSeconds * speedMult;
    l.progress = Math.min(1, l.elapsedSec / l.durationSec);

    this.updateTelemetryReadouts(l);

    if (!this.stageCuePlayed && l.progress >= 0.34) {
      this.stageCuePlayed = true;
      this.emitSfx('stage');
    }

    if (!l.willSucceed && l.progress >= l.failAtProgress) {
      l.statusText = 'ANOMALY — ABORT';
      l.stageLabel = 'FLIGHT TERMINATION / COMPONENT FAILURE';
      this.finishLaunch(false);
      return;
    }

    if (!this.dockCuePlayed && l.progress >= 0.68 && l.willSucceed) {
      this.dockCuePlayed = true;
      this.emitSfx('dock');
    }

    if (l.progress >= 1) {
      this.finishLaunch(true);
    } else {
      this.emit('telemetryTick', l);
    }
  }

  private updateTelemetryReadouts(l: LaunchTelemetryState): void {
    const p = l.progress;
    switch (l.profile) {
      case 'suborbital':
        l.altitudeKm = Math.round(Math.sin(p * Math.PI) * 187);
        l.velocityMs = Math.round(Math.sin(p * Math.PI * 0.85) * 2300);
        l.downrangeKm = Math.round(p * 488);
        l.stageLabel =
          p < 0.32 ? 'REDSTONE BOOST PHASE' : p < 0.68 ? 'APOGEE MICROGRAVITY' : 'HEAT SHIELD RE-ENTRY';
        break;
      case 'leo':
        l.altitudeKm = Math.round(Math.min(1, p * 2.2) * 260);
        l.velocityMs = Math.round(Math.min(1, p * 1.8) * 7840);
        l.downrangeKm = Math.round(p * 42000);
        l.stageLabel =
          p < 0.34 ? 'ATLAS BOOSTER STAGING' : p < 0.72 ? 'ORBITAL INSERTION (3 ORBITS)' : 'RETROFIRE & SPLASHDOWN';
        break;
      case 'rendezvous':
        l.altitudeKm = Math.round(295 + Math.sin(p * Math.PI * 2) * 18);
        l.velocityMs = Math.round(7740 + Math.cos(p * Math.PI) * 45);
        l.downrangeKm = Math.round(p * 64000);
        l.stageLabel =
          p < 0.34 ? 'TITAN II ORBITAL ASCENT' : p < 0.68 ? 'PHASING ORBIT TRANSFER' : 'STATION-KEEPING LOCK (0.3m)';
        break;
      case 'docking':
        l.altitudeKm = Math.round(298 + Math.sin(p * Math.PI) * 10);
        l.velocityMs = Math.round(7730);
        l.downrangeKm = Math.round(p * 72000);
        l.stageLabel =
          p < 0.34 ? 'TITAN II LIFTOFF & SEPARATION' : p < 0.68 ? 'AGENA TARGET APPROACH' : 'HARD DOCKING CAPTURE LOCK';
        break;
      case 'lunar_orbit':
        l.altitudeKm = Math.round(Math.sin(p * Math.PI) * 384400);
        l.velocityMs = Math.round(10840 - Math.sin(p * Math.PI) * 8600);
        l.downrangeKm = Math.round(p * 768800);
        l.stageLabel =
          p < 0.34 ? 'SATURN V TRANS-LUNAR INJECTION' : p < 0.7 ? 'LUNAR ORBIT INSERTION' : 'TRANS-EARTH RE-ENTRY';
        break;
      case 'lunar_landing':
        l.altitudeKm = Math.round(Math.sin(p * Math.PI) * 384400);
        l.velocityMs = Math.round(10900 - Math.sin(p * Math.PI) * 9200);
        l.downrangeKm = Math.round(p * 775000);
        l.stageLabel =
          p < 0.34
            ? 'SATURN V — TRANS-LUNAR INJECTION'
            : p < 0.66
            ? 'LUNAR ORBIT & LM SEPARATION'
            : p < 0.88
            ? 'POWERED DESCENT — TRANQUILITY BASE'
            : 'ASCENT RENDEZVOUS & EARTH RETURN';
        break;
    }
  }

  private finishLaunch(success: boolean): void {
    const mission = this.getCurrentMission();
    const skippedSafety = this.state.launch?.skippedSafety ?? false;
    this.state.launch = null;

    if (success) {
      this.state.monthIndex += mission.baseMonths;
      this.state.budget += mission.grantReward;
      this.state.score += mission.scoreReward;
      if (!this.state.completedMissions.includes(mission.id)) {
        this.state.completedMissions.push(mission.id);
      }
      if (mission.id === 'gemini-8') {
        this.state.geminiDockingMastered = true;
      }

      const newlyUnlocked = this.checkSpinoffUnlocks();
      this.emitSfx('success');

      if (this.state.monthIndex > this.state.deadlineMonth) {
        this.triggerGameOver(
          false,
          `${mission.name} succeeded, but the clock passed December 1969 before the lunar pledge was fulfilled.`
        );
        return;
      }

      // Check Apollo 11 Victory!
      if (mission.id === 'apollo-11') {
        const monthsEarly = this.state.deadlineMonth - this.state.monthIndex;
        this.state.score += monthsEarly * 120 + this.state.unlockedSpinoffs.length * 300;
        this.triggerGameOver(
          true,
          `Apollo 11 landed safely on the Moon in ${formatProgramDate(this.state.monthIndex)}—${monthsEarly} months ahead of the December 1969 pledge—unlocking ${this.state.unlockedSpinoffs.length} civilian spin-off technologies!`
        );
        return;
      }

      this.state.debrief = {
        success: true,
        missionName: mission.name,
        title: `${mission.name.toUpperCase()} — SUCCESS`,
        summary:
          mission.id === 'gemini-8'
            ? 'Hard docking achieved! Mastering Gemini orbital docking unlocks Lunar Orbit Rendezvous (LOR) efficiency and opens the Apollo Program.'
            : `${mission.subtitle} objectives completed cleanly. Congressional funding of $${mission.grantReward}M approved for the next milestone.`,
        monthsElapsed: mission.baseMonths,
        scoreDelta: mission.scoreReward,
        budgetGrant: mission.grantReward,
        newlyUnlockedSpinoffs: newlyUnlocked,
        redesignDelayMonths: 0,
      };

      this.state.missionIndex += 1;
      this.state.screen = 'debrief';
      this.syncPlayerSummary();
      this.emit('launchComplete', { success: true });
      this.emit('change', this.state);
    } else {
      // Mission failure — program delay redesigning failed component
      const redesignDelay = skippedSafety ? 7 : 5;
      this.state.monthIndex += redesignDelay;
      this.state.budget += 50; // Emergency recovery appropriation
      if (skippedSafety) {
        this.state.lives = Math.max(0, this.state.lives - 1);
      }
      this.emitSfx('fail');

      if (this.state.lives <= 0) {
        this.triggerGameOver(
          false,
          'Repeated catastrophic failures from skipping safety reviews forced Congress to halt the lunar program.'
        );
        return;
      }

      if (this.state.monthIndex > this.state.deadlineMonth) {
        this.triggerGameOver(
          false,
          `A ${redesignDelay}-month component redesign delay after ${mission.name} failed pushed the program past December 1969.`
        );
        return;
      }

      this.state.debrief = {
        success: false,
        missionName: mission.name,
        title: `${mission.name.toUpperCase()} — ABORT & DELAY`,
        summary: skippedSafety
          ? `Skipping the safety review led to an in-flight failure! Engineers lost ${redesignDelay} months redesigning the failed component and Crew Safety Margin dropped to ${this.state.lives}/2.`
          : `An unexpected telemetry anomaly forced an abort. Engineers spent ${redesignDelay} months redesigning the failed subsystem. Upgrade R&D before re-launching.`,
        monthsElapsed: redesignDelay,
        scoreDelta: 0,
        budgetGrant: 50,
        newlyUnlockedSpinoffs: [],
        redesignDelayMonths: redesignDelay,
      };
      this.state.screen = 'debrief';
      this.syncPlayerSummary();
      this.emit('launchComplete', { success: false });
      this.emit('change', this.state);
    }
  }

  continueDebrief(): void {
    if (this.state.screen !== 'debrief') return;
    this.state.debrief = null;
    this.emitSfx('click');

    // If entering Apollo Phase (missionIndex === 4) and no architecture chosen yet, open Architecture Decision
    if (this.state.missionIndex === 4 && !this.state.architecture) {
      this.state.screen = 'architecture';
    } else {
      this.state.screen = 'playing';
    }
    this.syncPlayerSummary();
    this.emit('change', this.state);
  }

  private checkSpinoffUnlocks(): SpinoffDef[] {
    const newly: SpinoffDef[] = [];
    for (const sp of SPINOFFS) {
      if (!this.state.unlockedSpinoffs.includes(sp.id) && this.state.rd[sp.pillar] >= sp.reqLevel) {
        this.state.unlockedSpinoffs.push(sp.id);
        this.state.score += 200;
        newly.push(sp);
      }
    }
    return newly;
  }

  private triggerGameOver(victory: boolean, reason: string): void {
    this.state.screen = 'gameover';
    this.state.victory = victory;
    this.state.endReason = reason;
    if (this.state.score > this.state.highScore) {
      this.state.highScore = this.state.score;
    }
    if (victory) {
      this.state.bestLandingDate = formatProgramDate(this.state.monthIndex);
      this.emitSfx('success');
    } else {
      this.emitSfx('fail');
    }

    void saveState('lunar_orbit_lifetime', {
      highScore: this.state.highScore,
      bestLandingDate: this.state.bestLandingDate,
    });

    this.syncPlayerSummary();
    this.emit('change', this.state);
  }

  private emitSfx(name: SfxName): void {
    this.emit('sfx', name);
  }

  private emitToast(msg: string): void {
    this.emit('toast', msg);
  }
}
