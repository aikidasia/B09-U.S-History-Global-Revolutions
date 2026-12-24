import EventEmitter from 'eventemitter3';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { TWENTY_ONE_DEMANDS } from '../data/demands';
import {
  ERAS,
  HISTORICAL_EVENTS,
  ROUND_TABLE_ROUNDS,
  SMUGGLE_ROUTES,
  createRandomVisitor,
  formatShipyardDate,
} from '../data/scenarios';
import {
  DemandDef,
  EraDef,
  EraId,
  GameStateSnapshot,
  HistoricalEventDef,
  ScreenMode,
  StationId,
  VisitorDossier,
} from '../types';
import { shipyardAudio } from './audioSystem';

export interface WorldEffectPayload {
  type: 'print' | 'concert' | 'forum' | 'smuggle_ok' | 'smuggle_fail' | 'demand' | 'vet_good' | 'vet_bad' | 'era';
  station?: StationId;
  text?: string;
}

const MONTHS_PER_SECOND = 0.42; // ~4.2 minutes from Aug 1980 to Jun 1989

export class GameStore extends EventEmitter {
  private screen: ScreenMode = 'title';
  private monthIndex = 0; // 0..106
  private era: EraId = 'strike_1980';
  private solidarity = 48;
  private provocation = 14;
  private funds = 120;
  private ink = 6;
  private leaflets = 5;
  private ratifiedDemandIds: number[] = [];
  private bargainingChips = 0;
  private activeVisitor: VisitorDossier | null = null;
  private pendingEvent: HistoricalEventDef | null = null;
  private triggeredEventIds = new Set<string>();
  private roundTableStage = 0;
  private roundTableUnlocked = false;
  private ending: GameStateSnapshot['ending'] = null;
  private paused = false;
  private activeModal: StationId | 'event' | 'help' | null = null;
  private playerPos = { x: 800, y: 540 };
  private highScore = 0;

  private visitorCooldown = 7;
  private duesTimer = 0;
  private eventCheckTimer = 14;

  private stats = {
    leafletsPrinted: 0,
    smuggleSuccesses: 0,
    smuggleCaught: 0,
    alliesTrusted: 0,
    informantsRejected: 0,
    informantsMissed: 0,
    concertsHosted: 0,
    forumsHosted: 0,
  };

  constructor() {
    super();
    void loadState<number>('solidarity_high_score', 0).then((v) => {
      if (Number.isFinite(v)) this.highScore = v;
    });
  }

  getEraDef(eraId: EraId = this.era): EraDef {
    return ERAS.find((e) => e.id === eraId) ?? ERAS[0];
  }

  computeScore(): number {
    return Math.round(
      this.ratifiedDemandIds.length * 100 +
        this.solidarity * 5 +
        this.roundTableStage * 300 +
        this.stats.alliesTrusted * 35 +
        this.stats.informantsRejected * 45 +
        this.stats.concertsHosted * 30,
    );
  }

  getSnapshot(): GameStateSnapshot {
    const eraDef = this.getEraDef();
    return {
      screen: this.screen,
      score: this.computeScore(),
      lives: this.provocation >= 100 ? 0 : 1,
      monthIndex: Math.floor(this.monthIndex),
      dateLabel: formatShipyardDate(this.monthIndex),
      era: this.era,
      eraName: eraDef.name,
      solidarity: Math.round(this.solidarity),
      provocation: Math.round(this.provocation),
      funds: Math.round(this.funds),
      ink: this.ink,
      leaflets: this.leaflets,
      ratifiedDemandIds: [...this.ratifiedDemandIds],
      bargainingChips: this.bargainingChips,
      activeVisitor: this.activeVisitor ? { ...this.activeVisitor } : null,
      pendingEvent: this.pendingEvent,
      roundTableStage: this.roundTableStage,
      roundTableUnlocked: this.roundTableUnlocked,
      ending: this.ending ? { ...this.ending } : null,
      stats: { ...this.stats },
      player: { ...this.playerPos },
      paused: this.paused,
      activeModal: this.activeModal,
    };
  }

  getHighScore(): number {
    return Math.max(this.highScore, this.computeScore());
  }

  setPlayerPosition(x: number, y: number): void {
    this.playerPos.x = Math.round(x);
    this.playerPos.y = Math.round(y);
  }

  startNewGame(): void {
    this.screen = 'playing';
    this.monthIndex = 0;
    this.era = 'strike_1980';
    this.solidarity = 48;
    this.provocation = 14;
    this.funds = 120;
    this.ink = 6;
    this.leaflets = 5;
    this.ratifiedDemandIds = [];
    this.bargainingChips = 0;
    this.activeVisitor = null;
    this.pendingEvent = null;
    this.triggeredEventIds.clear();
    this.roundTableStage = 0;
    this.roundTableUnlocked = false;
    this.ending = null;
    this.paused = false;
    this.activeModal = null;
    this.playerPos = { x: 800, y: 540 };
    this.visitorCooldown = 6;
    this.duesTimer = 0;
    this.eventCheckTimer = 15;
    this.stats = {
      leafletsPrinted: 0,
      smuggleSuccesses: 0,
      smuggleCaught: 0,
      alliesTrusted: 0,
      informantsRejected: 0,
      informantsMissed: 0,
      concertsHosted: 0,
      forumsHosted: 0,
    };
    this.emit('stateChanged', this.getSnapshot());
    this.emitToast('August 1980: Ratify the 21 demands, print leaflets, and keep Provocation below 100%!');
  }

  setPaused(p: boolean): void {
    this.paused = p;
    this.emit('stateChanged', this.getSnapshot());
  }

  openModal(modal: StationId | 'event' | 'help' | null): void {
    if (this.screen !== 'playing' && modal !== null) return;
    if (modal === 'roundtable' && !this.roundTableUnlocked) {
      this.emitToast('The 1989 Round Table opens once you reach Spring 1989 (or ratify 12+ demands).');
      return;
    }
    this.activeModal = modal;
    this.emit('modalChanged', modal);
    this.emit('stateChanged', this.getSnapshot());
  }

  emitToast(msg: string): void {
    this.emit('toast', msg);
  }

  private clampGauges(): void {
    this.solidarity = Math.max(0, Math.min(100, this.solidarity));
    this.provocation = Math.max(0, Math.min(100, this.provocation));
    this.funds = Math.max(0, this.funds);
    this.ink = Math.max(0, this.ink);
    this.leaflets = Math.max(0, this.leaflets);
  }

  private checkEndConditions(): void {
    if (this.screen !== 'playing') return;

    if (this.provocation >= 100) {
      this.finishGame(
        false,
        'military_intervention',
        'External Military Intervention',
        'Provocation crossed the breaking point. External armored divisions intervened to crush the strike before peaceful talks could take hold. Keep nonviolent discipline, turn away informants, and cool tensions in the canteen.',
      );
      return;
    }

    if (this.solidarity <= 0) {
      this.finishGame(
        false,
        'solidarity_collapsed',
        'Movement Exhausted',
        'Civic Solidarity faded under economic hardship and isolation. Keep the underground printing press running and rally workers in the canteen to hold society together.',
      );
      return;
    }

    if (this.roundTableStage >= ROUND_TABLE_ROUNDS.length) {
      shipyardAudio.play('victory', 0.8);
      this.finishGame(
        true,
        'round_table_victory',
        '1989 Round Table Victory!',
        `Through nine years of nonviolent solidarity, you ratified ${this.ratifiedDemandIds.length} of the 21 demands and united shipyard workers, intellectuals, and citizens to win peaceful semi-free elections in June 1989!`,
      );
    }
  }

  private finishGame(victory: boolean, reason: string, title: string, summary: string): void {
    this.screen = 'gameover';
    this.activeModal = null;
    this.ending = { victory, reason, title, summary };
    const finalScore = this.computeScore();
    if (finalScore > this.highScore) {
      this.highScore = finalScore;
      void saveState('solidarity_high_score', this.highScore);
    }
    this.emit('modalChanged', null);
    this.emit('stateChanged', this.getSnapshot());
  }

  tick(dt: number): void {
    if (this.screen !== 'playing' || this.paused || this.activeModal !== null) return;

    const eraDef = this.getEraDef();

    // Advance historical calendar (stops at Jun 1989 so player can finish Round Table)
    if (this.monthIndex < 106) {
      this.monthIndex = Math.min(106, this.monthIndex + dt * MONTHS_PER_SECOND);
      this.checkEraTransition();
    }

    // Passive solidarity & provocation drift
    const demandBuffer = this.ratifiedDemandIds.length * 0.008;
    this.solidarity += (eraDef.solidarityDriftPerSec + demandBuffer) * dt;
    this.provocation += eraDef.provocationDriftPerSec * dt;

    // Periodic worker union dues trickle (scales with Solidarity)
    this.duesTimer += dt;
    if (this.duesTimer >= 5.5) {
      this.duesTimer = 0;
      const dues = Math.max(4, Math.round(4 + this.solidarity * 0.14));
      this.funds += dues;
    }

    // Visitor arrivals at Gate #2
    if (!this.activeVisitor) {
      this.visitorCooldown -= dt;
      if (this.visitorCooldown <= 0) {
        this.activeVisitor = createRandomVisitor(eraDef.informantChance);
        this.visitorCooldown = 14 + Math.random() * 8;
        shipyardAudio.play('alert', 0.55);
        this.emitToast(`Visitor arrived at Gate #2: ${this.activeVisitor.name} (${this.activeVisitor.claimedRole}).`);
        this.emit('visitorArrived', this.activeVisitor);
      }
    }

    // Periodic historical dispatches
    if (!this.pendingEvent) {
      this.eventCheckTimer -= dt;
      if (this.eventCheckTimer <= 0) {
        this.eventCheckTimer = 26 + Math.random() * 10;
        const candidates = HISTORICAL_EVENTS.filter(
          (e) => e.era === this.era && !this.triggeredEventIds.has(e.id),
        );
        if (candidates.length > 0) {
          const picked = candidates[0];
          this.triggeredEventIds.add(picked.id);
          this.pendingEvent = picked;
          shipyardAudio.play('alert', 0.65);
          this.openModal('event');
        }
      }
    }

    this.clampGauges();
    this.checkEndConditions();
    this.emit('stateChanged', this.getSnapshot());
  }

  private checkEraTransition(): void {
    const m = this.monthIndex;
    let nextEra: EraId = 'strike_1980';
    if (m >= 98) nextEra = 'round_table';
    else if (m >= 40) nextEra = 'underground';
    else if (m >= 16) nextEra = 'martial_law';

    if (nextEra !== this.era) {
      this.era = nextEra;
      const def = this.getEraDef(nextEra);
      shipyardAudio.play('alert', 0.7);
      this.emitToast(def.bannerText);
      this.emit('worldEffect', { type: 'era', text: def.name } as WorldEffectPayload);
      if (nextEra === 'round_table') {
        this.roundTableUnlocked = true;
      }
    }
  }

  // --- PLAYER ACTIONS ---

  ratifyDemand(demandId: number): { ok: boolean; message: string } {
    const demand: DemandDef | undefined = TWENTY_ONE_DEMANDS.find((d) => d.id === demandId);
    if (!demand) return { ok: false, message: 'Demand not found.' };
    if (this.ratifiedDemandIds.includes(demandId)) {
      return { ok: false, message: 'Already ratified on the plywood board.' };
    }
    if (this.leaflets < demand.leafletCost) {
      return { ok: false, message: `Need ${demand.leafletCost} Leaflets (print more at the Press).` };
    }
    if (this.funds < demand.fundCost) {
      return { ok: false, message: `Need ${demand.fundCost} zl Strike Funds.` };
    }

    this.leaflets -= demand.leafletCost;
    this.funds -= demand.fundCost;
    this.solidarity += demand.solidarityReward;
    this.provocation += 2;
    this.ratifiedDemandIds.push(demandId);
    this.bargainingChips += demand.chipValue;

    if (this.ratifiedDemandIds.length >= 12 && !this.roundTableUnlocked) {
      this.roundTableUnlocked = true;
      this.emitToast('12+ Demands ratified! Early Round Table Talks unlocked!');
    }

    this.clampGauges();
    shipyardAudio.play('wood', 0.75);
    this.emit('worldEffect', {
      type: 'demand',
      station: 'board',
      text: `Demand #${demand.id} Ratified!`,
    } as WorldEffectPayload);
    this.emitToast(`Ratified Demand #${demand.id}: ${demand.title} (+${demand.chipValue} Chips).`);
    this.checkEndConditions();
    this.emit('stateChanged', this.getSnapshot());
    return { ok: true, message: 'Demand ratified!' };
  }

  printLeaflets(batchSize: 1 | 3 = 1): { ok: boolean; message: string } {
    const inkCost = batchSize;
    if (this.ink < inkCost) {
      return { ok: false, message: `Need ${inkCost} Ink crates. Smuggle more at the Harbor Dock!` };
    }
    const produced = batchSize * 2;
    this.ink -= inkCost;
    this.leaflets += produced;
    this.solidarity += batchSize * 3;
    this.provocation += batchSize * 1.5;
    this.stats.leafletsPrinted += produced;

    this.clampGauges();
    shipyardAudio.play('press', 0.75);
    this.emit('worldEffect', {
      type: 'print',
      station: 'press',
      text: `+${produced} Leaflets`,
    } as WorldEffectPayload);
    this.emitToast(`Mimeograph clatters! Printed +${produced} Leaflets (+${batchSize * 3} Solidarity).`);
    this.checkEndConditions();
    this.emit('stateChanged', this.getSnapshot());
    return { ok: true, message: `Printed ${produced} leaflets.` };
  }

  runSmuggleRoute(routeId: string): { ok: boolean; caught: boolean; message: string } {
    const route = SMUGGLE_ROUTES.find((r) => r.id === routeId);
    if (!route) return { ok: false, caught: false, message: 'Unknown route.' };
    if (this.funds < route.fundCost) {
      return { ok: false, caught: false, message: `Need ${route.fundCost} zl Strike Funds.` };
    }

    this.funds -= route.fundCost;
    const eraDef = this.getEraDef();
    const totalRisk = Math.min(82, route.baseRiskPct + eraDef.smuggleRiskBonus);
    const roll = Math.random() * 100;

    if (roll < totalRisk) {
      // Roadblock intercept!
      this.provocation += route.provocationOnFail;
      this.stats.smuggleCaught += 1;
      const salvaged = 1;
      this.ink += salvaged;
      this.clampGauges();
      shipyardAudio.play('alert', 0.7);
      const msg = `Roadblock spotted on ${route.name}! Salvaged ${salvaged} Ink, +${route.provocationOnFail} Provocation.`;
      this.emit('worldEffect', { type: 'smuggle_fail', station: 'dock', text: 'Roadblock!' } as WorldEffectPayload);
      this.emitToast(msg);
      this.checkEndConditions();
      this.emit('stateChanged', this.getSnapshot());
      return { ok: true, caught: true, message: msg };
    } else {
      const gained = route.inkMin + Math.floor(Math.random() * (route.inkMax - route.inkMin + 1));
      this.ink += gained;
      this.provocation += route.provocationOnSuccess;
      this.stats.smuggleSuccesses += 1;
      this.clampGauges();
      shipyardAudio.play('smuggle', 0.7);
      const msg = `Cargo slipped past checkpoints via ${route.name}! +${gained} Ink crates delivered.`;
      this.emit('worldEffect', { type: 'smuggle_ok', station: 'dock', text: `+${gained} Ink` } as WorldEffectPayload);
      this.emitToast(msg);
      this.checkEndConditions();
      this.emit('stateChanged', this.getSnapshot());
      return { ok: true, caught: false, message: msg };
    }
  }

  questionVisitor(): { ok: boolean; message: string } {
    if (!this.activeVisitor) return { ok: false, message: 'No visitor at Gate #2.' };
    if (this.activeVisitor.revealedExtraClue) return { ok: false, message: 'All clues already gathered.' };
    this.activeVisitor.revealedExtraClue = true;
    shipyardAudio.play('wood', 0.55);
    this.emit('stateChanged', this.getSnapshot());
    return { ok: true, message: this.activeVisitor.clues[2] };
  }

  decideVisitor(shareLeaflets: boolean): { ok: boolean; message: string } {
    const v = this.activeVisitor;
    if (!v) return { ok: false, message: 'No visitor waiting.' };

    let msg = '';
    if (shareLeaflets) {
      if (this.leaflets < 1) {
        return { ok: false, message: 'Need at least 1 Leaflet to share. Print some at the Press!' };
      }
      this.leaflets -= 1;
      if (v.isInformant) {
        this.provocation += 16;
        this.solidarity -= 5;
        this.stats.informantsMissed += 1;
        shipyardAudio.play('alert', 0.75);
        msg = `Informant! ${v.name} leaked press rumors to militia patrols (+16 Provocation, -5 Solidarity).`;
        this.emit('worldEffect', { type: 'vet_bad', station: 'gate', text: 'Informant!' } as WorldEffectPayload);
      } else {
        this.solidarity += v.rewardSolidarity;
        this.funds += v.rewardFunds;
        this.stats.alliesTrusted += 1;
        shipyardAudio.play('stamp', 0.7);
        msg = `Trusted Ally! ${v.name} spread bulletins across Gdansk (+${v.rewardSolidarity} Solidarity, +${v.rewardFunds} zl).`;
        this.emit('worldEffect', { type: 'vet_good', station: 'gate', text: '+Solidarity!' } as WorldEffectPayload);
      }
    } else {
      // Politely turned away
      if (v.isInformant) {
        this.provocation -= 4;
        this.solidarity += 2;
        this.stats.informantsRejected += 1;
        shipyardAudio.play('stamp', 0.65);
        msg = `Sharp eye! ${v.name} was a state informant—turned away safely (-4 Provocation).`;
        this.emit('worldEffect', { type: 'vet_good', station: 'gate', text: 'Informant Blocked' } as WorldEffectPayload);
      } else {
        this.solidarity -= 2;
        shipyardAudio.play('wood', 0.5);
        msg = `Turned away ${v.name} out of caution (-2 Solidarity).`;
      }
    }

    this.activeVisitor = null;
    this.clampGauges();
    this.emitToast(msg);
    this.emit('visitorCleared');
    this.checkEndConditions();
    this.emit('stateChanged', this.getSnapshot());
    return { ok: true, message: msg };
  }

  hostCanteenAction(kind: 'forum' | 'concert'): { ok: boolean; message: string } {
    if (kind === 'forum') {
      const cost = 25;
      if (this.funds < cost) return { ok: false, message: `Need ${cost} zl Strike Funds.` };
      this.funds -= cost;
      this.solidarity += 7;
      this.provocation -= 10;
      this.stats.forumsHosted += 1;
      shipyardAudio.play('applause', 0.7);
      const msg = 'Open Worker Forum held in the canteen! (+7 Solidarity, -10 Provocation)';
      this.emit('worldEffect', { type: 'forum', station: 'canteen', text: 'Open Forum!' } as WorldEffectPayload);
      this.emitToast(msg);
    } else {
      const cost = 40;
      if (this.funds < cost) return { ok: false, message: `Need ${cost} zl Strike Funds.` };
      this.funds -= cost;
      this.solidarity += 14;
      this.provocation -= 6;
      this.stats.concertsHosted += 1;
      shipyardAudio.play('guitar', 0.8);
      setTimeout(() => shipyardAudio.play('applause', 0.55), 350);
      const msg = 'Acoustic Solidarity Concert! Workers sing beneath the cranes (+14 Solidarity, -6 Provocation).';
      this.emit('worldEffect', { type: 'concert', station: 'canteen', text: 'Solidarity Concert!' } as WorldEffectPayload);
      this.emitToast(msg);
    }

    this.clampGauges();
    this.checkEndConditions();
    this.emit('stateChanged', this.getSnapshot());
    return { ok: true, message: 'Canteen morale boosted!' };
  }

  resolveHistoricalEvent(choiceIdx: 0 | 1): void {
    const evt = this.pendingEvent;
    if (!evt) return;
    const c = evt.choices[choiceIdx];
    this.solidarity += c.solidarityDelta;
    this.funds += c.fundsDelta;
    this.ink += c.inkDelta;
    this.leaflets += c.leafletsDelta;
    this.provocation += c.provocationDelta;
    this.pendingEvent = null;
    this.activeModal = null;
    this.clampGauges();
    shipyardAudio.play('stamp', 0.7);
    this.emitToast(c.resultText);
    this.emit('modalChanged', null);
    this.checkEndConditions();
    this.emit('stateChanged', this.getSnapshot());
  }

  bargainRoundTable(): { ok: boolean; message: string } {
    const round = ROUND_TABLE_ROUNDS[this.roundTableStage];
    if (!round) return { ok: false, message: 'All Round Table accords already signed!' };

    if (this.ratifiedDemandIds.length < round.requiredDemands) {
      return {
        ok: false,
        message: `Need at least ${round.requiredDemands} ratified demands on the plywood board.`,
      };
    }
    if (this.solidarity < round.requiredSolidarity) {
      return {
        ok: false,
        message: `Need at least ${round.requiredSolidarity}% Civic Solidarity.`,
      };
    }
    if (this.bargainingChips < round.chipCost) {
      return {
        ok: false,
        message: `Need ${round.chipCost} Bargaining Chips (ratify more demands).`,
      };
    }

    this.bargainingChips -= round.chipCost;
    this.provocation = Math.max(0, this.provocation - 5);
    this.roundTableStage += 1;
    shipyardAudio.play('stamp', 0.8);
    const msg = `Signed ${round.topic}!`;
    this.emitToast(msg);
    this.checkEndConditions();
    this.emit('stateChanged', this.getSnapshot());
    return { ok: true, message: msg };
  }
}

export const gameStore = new GameStore();
