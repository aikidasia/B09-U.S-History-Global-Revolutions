import EventEmitter from 'eventemitter3';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import {
  CampaignPhase,
  CampaignSnapshot,
  RegionId,
  ScreenMode,
  StateRuntime,
} from '../types';
import { REGION_NAMES, STATE_BY_ID, TURN_SCHEDULE, US_STATES } from '../data/usStates';

export const RATIFY_THRESHOLD = 75;
export const TARGET_RATIFICATIONS = 36;
const HIGH_SCORE_KEY = 'march_ratification_high_score';

export interface FloatingFeedbackEvent {
  stateId: string;
  text: string;
  color: string;
}

export class CampaignEngine extends EventEmitter {
  public screen: ScreenMode = 'title';
  public phase: CampaignPhase = 'federal';
  public turn = 1;
  public readonly maxTurns = TURN_SCHEDULE.length;
  public federalPressure = 25;
  public funds = 85;
  public speakers = 3;
  public flyers = 3;
  public coalitions = 2;
  public fundraisedThisTurn = false;
  public delayedRegion: RegionId | null = null;
  public selectedStateId: string | null = null;
  public decisiveStateName: string | null = null;
  public won = false;
  public score = 0;
  public highScore = 0;
  public lastHeadline = TURN_SCHEDULE[0].headline;
  public lastHeadlineTone: 'normal' | 'warn' | 'celebrate' = 'normal';

  public states: Record<string, StateRuntime> = {};
  private rngSeed = 1913;
  private simAccumulator = 0;

  constructor() {
    super();
    this.resetCampaign('title');
    void this.hydrateHighScore();
  }

  private async hydrateHighScore(): Promise<void> {
    const saved = await loadState<number>(HIGH_SCORE_KEY, 0);
    if (Number.isFinite(saved) && saved > this.highScore) {
      this.highScore = saved;
      this.emitChange();
    }
  }

  private nextRand(): number {
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 4294967296;
  }

  public resetCampaign(initialScreen: ScreenMode = 'playing'): void {
    this.screen = initialScreen;
    this.phase = 'federal';
    this.turn = 1;
    this.federalPressure = 25;
    this.funds = 85;
    this.speakers = 3;
    this.flyers = 3;
    this.coalitions = 2;
    this.fundraisedThisTurn = false;
    this.delayedRegion = null;
    this.selectedStateId = null;
    this.decisiveStateName = null;
    this.won = false;
    this.score = 0;
    this.rngSeed = 1913 + Math.floor(Date.now() % 10000);
    this.lastHeadline = TURN_SCHEDULE[0].headline;
    this.lastHeadlineTone = 'normal';

    this.states = {};
    for (const def of US_STATES) {
      this.states[def.id] = {
        id: def.id,
        name: def.name,
        region: def.region,
        support: def.initialSupport,
        status: def.earlySuffrage ? 'grassroots' : 'uncommitted',
        oppositionActive: false,
        actedThisTurn: false,
        ratifiedTurn: null,
      };
    }

    this.recomputeScore();
    this.emitChange();
  }

  public startCampaign(): void {
    if (this.screen !== 'playing') {
      this.resetCampaign('playing');
      this.selectState('IL');
    }
  }

  public selectState(stateId: string | null): void {
    if (stateId !== null && !this.states[stateId]) return;
    this.selectedStateId = stateId;
    this.emitChange();
  }

  public getRatifiedCount(): number {
    let count = 0;
    for (const st of Object.values(this.states)) {
      if (st.status === 'ratified') count++;
    }
    return count;
  }

  public getGrassrootsCount(): number {
    let count = 0;
    for (const st of Object.values(this.states)) {
      if (st.status === 'grassroots' || st.status === 'ratified') count++;
    }
    return count;
  }

  public getDateLabel(turnNumber = this.turn): string {
    const idx = Math.max(0, Math.min(TURN_SCHEDULE.length - 1, turnNumber - 1));
    return TURN_SCHEDULE[idx].label;
  }

  public getSpeakerCost(stateId: string): number {
    const st = this.states[stateId];
    if (!st) return 15;
    return 15 + (this.delayedRegion === st.region ? 10 : 0);
  }

  public getFlyerCost(): number {
    return 10;
  }

  public getCoalitionCost(stateId: string): number {
    const st = this.states[stateId];
    if (!st) return 25;
    return 25 + (this.delayedRegion === st.region ? 10 : 0);
  }

  public getFundraiserGain(): number {
    const supportive = this.getGrassrootsCount();
    return 25 + Math.min(35, supportive * 2);
  }

  public sendSpeaker(stateId: string): boolean {
    if (this.screen !== 'playing') return false;
    const st = this.states[stateId];
    const def = STATE_BY_ID[stateId];
    if (!st || !def || st.status === 'ratified') return false;

    const cost = this.getSpeakerCost(stateId);
    if (this.funds < cost || this.speakers < 1) return false;

    this.funds -= cost;
    this.speakers -= 1;
    st.actedThisTurn = true;

    let gain = Math.round(22 / def.difficulty);
    if (st.oppositionActive) {
      gain = Math.max(8, Math.round(gain * 0.6));
    }
    st.support = Math.min(100, st.support + gain);

    // Subtle grassroots spillover to neighboring states
    for (const nId of def.neighbors) {
      const nb = this.states[nId];
      if (nb && nb.status !== 'ratified') {
        nb.support = Math.min(100, nb.support + 2);
      }
    }

    if (this.phase === 'federal') {
      this.addFederalPressure(5);
    }

    this.emit('floatingText', {
      stateId,
      text: `+${gain}% Support`,
      color: '#532675',
    } satisfies FloatingFeedbackEvent);
    this.emit('sfx', 'rally');

    this.setHeadline(
      `Speakers energized ${st.name} (+${gain}% legislative support).`,
      'normal'
    );
    this.evaluateStateProgression(stateId);
    this.recomputeScore();
    this.emitChange();
    return true;
  }

  public printFlyers(stateId: string): boolean {
    if (this.screen !== 'playing') return false;
    const st = this.states[stateId];
    const def = STATE_BY_ID[stateId];
    if (!st || !def || st.status === 'ratified') return false;

    const cost = this.getFlyerCost();
    if (this.funds < cost || this.flyers < 1) return false;

    this.funds -= cost;
    this.flyers -= 1;
    st.actedThisTurn = true;

    let gain = Math.round(14 / def.difficulty);
    if (st.oppositionActive) {
      gain = Math.max(6, Math.round(gain * 0.65));
    }
    st.support = Math.min(100, st.support + gain);

    if (this.phase === 'federal') {
      this.addFederalPressure(4);
    }

    this.emit('floatingText', {
      stateId,
      text: `+${gain}% Flyers`,
      color: '#76449e',
    } satisfies FloatingFeedbackEvent);
    this.emit('sfx', 'flyer');

    this.setHeadline(
      `Local presses distributed suffrage flyers across ${st.name} (+${gain}%).`,
      'normal'
    );
    this.evaluateStateProgression(stateId);
    this.recomputeScore();
    this.emitChange();
    return true;
  }

  public deployCoalition(stateId: string): boolean {
    if (this.screen !== 'playing') return false;
    const st = this.states[stateId];
    const def = STATE_BY_ID[stateId];
    if (!st || !def || st.status === 'ratified') return false;

    const cost = this.getCoalitionCost(stateId);
    if (this.funds < cost || this.coalitions < 1) return false;

    this.funds -= cost;
    this.coalitions -= 1;
    st.actedThisTurn = true;

    const clearedOpp = st.oppositionActive;
    st.oppositionActive = false;

    const gain = Math.round(26 / def.difficulty);
    st.support = Math.min(100, st.support + gain);

    if (this.phase === 'federal') {
      this.addFederalPressure(8);
    }

    this.emit('floatingText', {
      stateId,
      text: clearedOpp ? `Opposition Cleared! +${gain}%` : `+${gain}% Coalition`,
      color: '#b87c14',
    } satisfies FloatingFeedbackEvent);
    this.emit('sfx', 'gavel');

    this.setHeadline(
      clearedOpp
        ? `Lobbying coalition broke opposition in ${st.name} (+${gain}% support)!`
        : `Lobbying coalition rallied legislators in ${st.name} (+${gain}% support).`,
      clearedOpp ? 'celebrate' : 'normal'
    );

    // Coalition can force a ratification vote at >= 70% during Phase 2!
    this.evaluateStateProgression(stateId, true);
    this.recomputeScore();
    this.emitChange();
    return true;
  }

  public hostParlorFundraiser(): boolean {
    if (this.screen !== 'playing' || this.fundraisedThisTurn) return false;
    const gain = this.getFundraiserGain();
    this.funds += gain;
    this.fundraisedThisTurn = true;
    this.emit('sfx', 'rally');
    this.setHeadline(
      `Ticketed parlor rallies & suffragist teas raised +$${gain} in campaign funds!`,
      'celebrate'
    );
    this.emitChange();
    return true;
  }

  public runNationalPush(): boolean {
    if (this.screen !== 'playing') return false;

    if (this.phase === 'federal') {
      if (this.funds < 20 || this.coalitions < 1) return false;
      this.funds -= 20;
      this.coalitions -= 1;
      this.addFederalPressure(20);
      this.emit('sfx', 'rally');
      if (this.phase === 'federal') {
        this.setHeadline(
          `National Suffrage Parade & Washington lobbying raised Congressional pressure to ${this.federalPressure}%!`,
          'celebrate'
        );
      }
      this.recomputeScore();
      this.emitChange();
      return true;
    }

    // Phase 2: National Press Blitz (+9% to 3 closest unratified states)
    if (this.funds < 25 || this.flyers < 1) return false;
    this.funds -= 25;
    this.flyers -= 1;

    const candidates = Object.values(this.states)
      .filter((s) => s.status !== 'ratified')
      .sort((a, b) => b.support - a.support)
      .slice(0, 3);

    const names: string[] = [];
    for (const st of candidates) {
      st.support = Math.min(100, st.support + 9);
      names.push(st.id);
      this.emit('floatingText', {
        stateId: st.id,
        text: '+9% Press Blitz',
        color: '#532675',
      } satisfies FloatingFeedbackEvent);
      this.evaluateStateProgression(st.id);
    }

    this.emit('sfx', 'flyer');
    if (this.screen === 'playing') {
      this.setHeadline(
        `National Press Blitz boosted support in ${names.join(', ')} (+9% each)!`,
        'celebrate'
      );
    }
    this.recomputeScore();
    this.emitChange();
    return true;
  }

  private addFederalPressure(amount: number): void {
    if (this.phase !== 'federal') return;
    this.federalPressure = Math.min(100, this.federalPressure + amount);
    if (this.federalPressure >= 100) {
      this.unlockRatificationPhase();
    }
  }

  private unlockRatificationPhase(): void {
    if (this.phase === 'ratification') return;
    this.phase = 'ratification';
    this.federalPressure = 100;
    this.emit('congressPassed');
    this.emit('sfx', 'victory');

    // Immediately ratify any states already >= RATIFY_THRESHOLD (like early western suffrage states!)
    const autoRatified: string[] = [];
    for (const st of Object.values(this.states)) {
      if (st.support >= RATIFY_THRESHOLD && st.status !== 'ratified') {
        this.ratifyState(st.id, false);
        autoRatified.push(st.id);
        if (this.screen === 'gameover') break;
      }
    }

    if (this.screen === 'playing') {
      this.setHeadline(
        `CONGRESS PASSES THE 19TH AMENDMENT! ${autoRatified.length} stronghold states immediately ratified—secure 36 total!`,
        'celebrate'
      );
    }
  }

  private evaluateStateProgression(stateId: string, coalitionPush = false): void {
    const st = this.states[stateId];
    if (!st || st.status === 'ratified') return;

    if (this.phase === 'federal') {
      if (st.status === 'uncommitted' && st.support >= 72) {
        st.status = 'grassroots';
        this.addFederalPressure(6);
        this.emit('sfx', 'ribbon');
        this.emit('floatingText', {
          stateId,
          text: 'Grassroots Win! +6% Congress',
          color: '#c8942d',
        } satisfies FloatingFeedbackEvent);
        if (this.phase === 'federal') {
          this.setHeadline(
            `${st.name} achieved a Grassroots Suffrage Victory! (+6% Congressional Pressure)`,
            'celebrate'
          );
        }
      }
    } else {
      const threshold = coalitionPush ? RATIFY_THRESHOLD - 5 : RATIFY_THRESHOLD;
      if (st.support >= threshold) {
        this.ratifyState(stateId, true);
      }
    }
  }

  private ratifyState(stateId: string, announceSingle: boolean): void {
    const st = this.states[stateId];
    if (!st || st.status === 'ratified') return;
    st.status = 'ratified';
    st.oppositionActive = false;
    st.support = Math.max(st.support, 100);
    st.ratifiedTurn = this.turn;

    this.emit('ribbonPinned', stateId);
    if (announceSingle) {
      this.emit('sfx', 'ribbon');
    }

    const total = this.getRatifiedCount();
    if (total >= TARGET_RATIFICATIONS && this.screen === 'playing') {
      this.decisiveStateName = st.name;
      this.won = true;
      this.screen = 'gameover';
      this.recomputeScore();
      void this.persistHighScore();
      this.setHeadline(
        `VICTORY! ${st.name} is the decisive 36th state—the 19th Amendment is now law!`,
        'celebrate'
      );
      this.emit('sfx', 'victory');
      this.emit('campaignEnded', { won: true, decisiveState: st.name });
      return;
    }

    if (announceSingle) {
      this.setHeadline(
        `${st.name} RATIFIED the 19th Amendment! (${total} / ${TARGET_RATIFICATIONS} states pinned)`,
        'celebrate'
      );
    }
  }

  public advanceTurn(): void {
    if (this.screen !== 'playing') return;

    // Check deadline BEFORE advancing past Aug 1920
    if (this.turn >= this.maxTurns) {
      this.won = false;
      this.screen = 'gameover';
      this.recomputeScore();
      void this.persistHighScore();
      this.setHeadline(
        `August 1920 passed with ${this.getRatifiedCount()} / ${TARGET_RATIFICATIONS} states ratified.`,
        'warn'
      );
      this.emit('sfx', 'gavel');
      this.emit('campaignEnded', { won: false, decisiveState: null });
      this.emitChange();
      return;
    }

    this.turn += 1;
    this.fundraisedThisTurn = false;

    // Replenish seasonal resources
    const grassrootsBonus = Math.floor(this.getGrassrootsCount() / 6);
    const passiveFunds = 24 + grassrootsBonus * 5;
    this.funds += passiveFunds;
    this.speakers = this.phase === 'ratification' ? 4 : 3;
    this.flyers = this.phase === 'ratification' ? 4 : 3;
    this.coalitions = this.phase === 'ratification' ? 3 : 2;

    for (const st of Object.values(this.states)) {
      st.actedThisTurn = false;
    }

    // Historical nudge: by June 1919 (Turn 14), if federal pressure >= 80%, Congress votes!
    if (this.phase === 'federal' && this.turn >= 14 && this.federalPressure >= 80) {
      this.unlockRatificationPhase();
    } else if (this.phase === 'federal') {
      // Grassroots states generate steady federal momentum each turn
      const momentum = Math.min(8, Math.floor(this.getGrassrootsCount() / 3));
      if (momentum > 0) {
        this.addFederalPressure(momentum);
      }
    }

    // Check any states that passively crossed threshold in ratification phase
    if (this.phase === 'ratification' && this.screen === 'playing') {
      for (const st of Object.values(this.states)) {
        if (st.status !== 'ratified' && st.support >= RATIFY_THRESHOLD) {
          this.ratifyState(st.id, false);
          if ((this.screen as ScreenMode) === 'gameover') {
            this.emitChange();
            return;
          }
        }
      }
    }

    // Regional Railway Delay event (~42% chance from turn 3 onward)
    this.delayedRegion = null;
    let eventMsg = TURN_SCHEDULE[this.turn - 1]?.headline ?? '';
    let tone: 'normal' | 'warn' | 'celebrate' = 'normal';

    if (this.turn >= 3 && this.nextRand() < 0.42) {
      const regions: RegionId[] = ['west', 'midwest', 'south', 'northeast'];
      this.delayedRegion = regions[Math.floor(this.nextRand() * regions.length)];
      this.emit('railDelay', this.delayedRegion);
      this.emit('sfx', 'train');
      eventMsg = `Railway Delay in the ${REGION_NAMES[this.delayedRegion]}! Speaker & Coalition travel costs +$10 there.`;
      tone = 'warn';
    }

    // Opposition Counter-Campaign strikes (1 state in Phase 1, 1-2 states in Phase 2)
    if (this.turn >= 2) {
      const strikeCount = this.phase === 'ratification' && this.turn >= 15 ? 2 : 1;
      const targets = Object.values(this.states)
        .filter((s) => s.status !== 'ratified' && s.support >= 38 && s.support < 86)
        .sort((a, b) => b.support - a.support);

      const struckNames: string[] = [];
      for (let i = 0; i < strikeCount && targets.length > 0; i++) {
        const poolSize = Math.min(6, targets.length);
        const pickIdx = Math.floor(this.nextRand() * poolSize);
        const target = targets.splice(pickIdx, 1)[0];
        if (!target) continue;
        const drop = this.phase === 'ratification' ? 10 : 8;
        target.support = Math.max(15, target.support - drop);
        target.oppositionActive = true;
        struckNames.push(target.name);
        this.emit('oppositionStrike', target.id);
        this.emit('floatingText', {
          stateId: target.id,
          text: `Opposition -${drop}%`,
          color: '#a82834',
        } satisfies FloatingFeedbackEvent);
      }

      if (struckNames.length > 0) {
        this.emit('sfx', 'gavel');
        if (tone !== 'warn') {
          eventMsg = `Opposition counter-campaign struck ${struckNames.join(' & ')}! Deploy a Coalition to clear it.`;
          tone = 'warn';
        }
      }
    }

    this.setHeadline(eventMsg, tone);
    this.recomputeScore();
    this.emitChange();
  }

  public sim(seconds: number): void {
    this.simAccumulator += seconds;
    // Deterministic time progression hook for automated verification
    if (this.simAccumulator >= 10 && this.screen === 'playing') {
      this.simAccumulator -= 10;
    }
  }

  private recomputeScore(): void {
    const ratified = this.getRatifiedCount();
    const grassroots = this.getGrassrootsCount();
    const turnsSaved = this.won ? (this.maxTurns - this.turn) * 150 : 0;
    this.score =
      ratified * 200 +
      grassroots * 40 +
      this.federalPressure * 5 +
      Math.floor(this.funds) +
      turnsSaved;
    if (this.score > this.highScore) {
      this.highScore = this.score;
    }
  }

  private async persistHighScore(): Promise<void> {
    await saveState(HIGH_SCORE_KEY, this.highScore);
  }

  private setHeadline(text: string, tone: 'normal' | 'warn' | 'celebrate'): void {
    this.lastHeadline = text;
    this.lastHeadlineTone = tone;
  }

  public getSnapshot(): CampaignSnapshot {
    return {
      screen: this.screen,
      phase: this.phase,
      turn: this.turn,
      maxTurns: this.maxTurns,
      dateLabel: this.getDateLabel(),
      federalPressure: this.federalPressure,
      ratifiedCount: this.getRatifiedCount(),
      targetRatifications: TARGET_RATIFICATIONS,
      funds: this.funds,
      speakers: this.speakers,
      flyers: this.flyers,
      coalitions: this.coalitions,
      fundraisedThisTurn: this.fundraisedThisTurn,
      delayedRegion: this.delayedRegion,
      selectedStateId: this.selectedStateId,
      decisiveStateName: this.decisiveStateName,
      won: this.won,
      score: this.score,
      highScore: this.highScore,
      lastHeadline: this.lastHeadline,
      lastHeadlineTone: this.lastHeadlineTone,
    };
  }

  private emitChange(): void {
    this.emit('stateChanged', this.getSnapshot());
  }
}
