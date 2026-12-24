import EventEmitter from 'eventemitter3';
import { ACTIONS, PROPOSALS, SESSIONS, createInitialEstates } from '../data/gameData';
import type {
  ActionId,
  ChronicleEntry,
  EndingType,
  EstateId,
  GameSnapshot,
  ProposalId,
  ReformFlashEvent,
  ScreenState,
  VoteTally,
  VotingRule,
} from '../types';

export interface SimEvents {
  stateChanged: (snapshot: GameSnapshot) => void;
  actionPerformed: (payload: { actionId: ActionId; snapshot: GameSnapshot }) => void;
  voteResolved: (payload: { proposalId: ProposalId; tally: VoteTally; snapshot: GameSnapshot }) => void;
  reformFlash: (event: ReformFlashEvent) => void;
  truceEnvoyDispatched: (snapshot: GameSnapshot) => void;
  communeEscalated: (snapshot: GameSnapshot) => void;
  gameOver: (snapshot: GameSnapshot) => void;
}

const MAX_SESSIONS = SESSIONS.length;
const MAX_ACTIONS_PER_SESSION = 2;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export class EstatesSimulation extends EventEmitter<SimEvents> {
  private screen: ScreenState = 'title';
  private session = 1;
  private votingRule: VotingRule = 'order';
  private treasury = 46;
  private breadPrice = 13;
  private breadHistory: number[] = [9, 11, 13];
  private unrest = 28;
  private actionsLeft = MAX_ACTIONS_PER_SESSION;
  private passedProposals: Set<ProposalId> = new Set();
  private tennisCourtOath = false;
  private communeActive = false;
  private truceMomentum = 20;
  private selectedEstate: EstateId | 'crown' | null = 'commons';
  private estates = createInitialEstates();
  private chronicle: ChronicleEntry[] = [];
  private ending: EndingType = 'none';
  private endingTitle = '';
  private endingSummary = '';
  private elapsedSimSeconds = 0;
  private paused = false;

  constructor() {
    super();
    this.resetData('title');
  }

  private resetData(targetScreen: ScreenState): void {
    this.screen = targetScreen;
    this.session = 1;
    this.votingRule = 'order';
    this.treasury = 46;
    this.breadPrice = 13;
    this.breadHistory = [9, 11, 13];
    this.unrest = 28;
    this.actionsLeft = MAX_ACTIONS_PER_SESSION;
    this.passedProposals = new Set();
    this.tennisCourtOath = false;
    this.communeActive = false;
    this.truceMomentum = 20;
    this.selectedEstate = 'commons';
    this.estates = createInitialEstates();
    this.ending = 'none';
    this.endingTitle = '';
    this.endingSummary = '';
    this.elapsedSimSeconds = 0;
    this.chronicle = [
      {
        session: 1,
        monthLabel: 'May 1789',
        headline: 'Estates-General Convenes at Versailles',
        detail:
          '1,200 deputies assemble in the Salle des Menus-Plaisirs. Under Voting by Order, the First and Second Estates outvote the Third Estate 2-to-1.',
        tone: 'neutral',
      },
    ];
  }

  public startNewGame(): void {
    this.resetData('playing');
    this.emit('stateChanged', this.getSnapshot());
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public step(seconds: number): void {
    if (this.paused || !Number.isFinite(seconds) || seconds <= 0) return;
    this.elapsedSimSeconds += seconds;
  }

  public selectEstate(target: EstateId | 'crown' | null): void {
    this.selectedEstate = target;
    this.emit('stateChanged', this.getSnapshot());
  }

  public previewVote(proposalId: ProposalId): VoteTally {
    const proposal = PROPOSALS.find((p) => p.id === proposalId)!;
    const estateVotes = {} as VoteTally['estateVotes'];
    let ordersFor = 0;
    let ordersAgainst = 0;
    let headsFor = 0;
    let headsAgainst = 0;

    (['clergy', 'nobility', 'commons'] as EstateId[]).forEach((id) => {
      const st = this.estates[id];
      const activeDeputies = Math.max(40, st.deputies - st.communeDeputies);
      // Reform support shifts vote probability; for reactionary proposals, higher reform support opposes it
      const sign = proposal.id === 'crown_lockout' ? -1 : 1;
      const supportScore = proposal.baseSupport[id] + sign * (st.reformSupport - 40) * 1.15;
      const ratio = clamp(50 + supportScore, 5, 96) / 100;
      const forDeputies = Math.round(activeDeputies * ratio);
      const againstDeputies = activeDeputies - forDeputies;
      const estateAye = forDeputies > againstDeputies;

      estateVotes[id] = { forDeputies, againstDeputies, estateAye };
      if (estateAye) ordersFor += 1;
      else ordersAgainst += 1;
      headsFor += forDeputies;
      headsAgainst += againstDeputies;
    });

    const passed =
      this.votingRule === 'order' ? ordersFor > ordersAgainst : headsFor > headsAgainst;

    return {
      rule: this.votingRule,
      estateVotes,
      ordersFor,
      ordersAgainst,
      headsFor,
      headsAgainst,
      passed,
    };
  }

  public performAction(actionId: ActionId): boolean {
    if (this.screen !== 'playing' || this.actionsLeft <= 0) return false;
    const def = ACTIONS.find((a) => a.id === actionId);
    if (!def) return false;

    this.actionsLeft -= 1;
    this.treasury = clamp(this.treasury + def.treasuryDelta, 0, 100);
    this.breadPrice = clamp(this.breadPrice + def.breadDelta, 6, 26);
    this.unrest = clamp(this.unrest + def.unrestDelta, 0, 100);

    const sessionInfo = SESSIONS[this.session - 1];

    if (actionId === 'debt_service') {
      this.estates.nobility.crownLoyalty = clamp(this.estates.nobility.crownLoyalty + 8, 0, 100);
      this.estates.commons.frustration = clamp(this.estates.commons.frustration + 8, 0, 100);
      this.pushChronicle(
        'Royal Creditors Paid',
        'Treasury solvency steadies, but urban taxes tighten and Paris bakeries raise loaf prices.',
        'neutral'
      );
    } else if (actionId === 'bread_subsidy') {
      this.estates.commons.frustration = clamp(this.estates.commons.frustration - 12, 0, 100);
      this.estates.commons.crownLoyalty = clamp(this.estates.commons.crownLoyalty + 8, 0, 100);
      this.pushChronicle(
        'Grain Convoys Enter Paris',
        'Subsidized flour lowers loaf prices and calms hungry queues across the faubourgs.',
        'truce'
      );
    } else if (actionId === 'moderate_truce') {
      this.truceMomentum = clamp(this.truceMomentum + 22, 0, 100);
      this.estates.clergy.reformSupport = clamp(this.estates.clergy.reformSupport + 12, 0, 100);
      this.estates.nobility.reformSupport = clamp(this.estates.nobility.reformSupport + 10, 0, 100);
      this.estates.commons.frustration = clamp(this.estates.commons.frustration - 14, 0, 100);
      if (this.estates.commons.communeDeputies > 0) {
        this.estates.commons.communeDeputies = Math.max(
          0,
          this.estates.commons.communeDeputies - 140
        );
        if (this.estates.commons.communeDeputies === 0) {
          this.communeActive = false;
        }
      }
      this.pushChronicle(
        'Moderate Delegates Broker Truce',
        'Constitutional envoys shuttle between the Third Estate and the Royal Dais, cooling tensions and drawing deputies back to the hall.',
        'truce'
      );
      this.emit('truceEnvoyDispatched', this.getSnapshot());
    } else if (actionId === 'lobby_reform') {
      this.estates.clergy.reformSupport = clamp(this.estates.clergy.reformSupport + 18, 0, 100);
      this.estates.nobility.reformSupport = clamp(this.estates.nobility.reformSupport + 14, 0, 100);
      this.estates.commons.frustration = clamp(this.estates.commons.frustration - 4, 0, 100);
      this.pushChronicle(
        'Parish Priests & Liberal Nobles Swayed',
        `Reformist speeches in ${sessionInfo.monthLabel} win over wavering First and Second Estate deputies.`,
        'reform'
      );
    }

    this.checkImmediateEndings();
    const snap = this.getSnapshot();
    this.emit('actionPerformed', { actionId, snapshot: snap });
    this.emit('stateChanged', snap);
    return true;
  }

  public callVote(proposalId: ProposalId): VoteTally | null {
    if (this.screen !== 'playing') return null;
    const proposal = PROPOSALS.find((p) => p.id === proposalId);
    if (!proposal) return null;

    const tally = this.previewVote(proposalId);
    let flashEvent: ReformFlashEvent | null = null;
    let communeTriggeredNow = false;

    if (proposalId === 'vote_by_head') {
      if (tally.passed) {
        this.votingRule = 'head';
        this.passedProposals.add('vote_by_head');
        this.unrest = clamp(this.unrest - 14, 0, 100);
        this.truceMomentum = clamp(this.truceMomentum + 25, 0, 100);
        this.estates.commons.frustration = clamp(this.estates.commons.frustration - 26, 0, 100);
        this.estates.commons.communeDeputies = 0;
        this.communeActive = false;
        this.pushChronicle(
          'Decree Passed: Voting by Head!',
          'The Estates unite into one deliberative chamber of 1,200 voices. The 2-to-1 privilege block is broken.',
          'reform'
        );
        flashEvent = {
          title: 'DECREE OF JOINT REPRESENTATION',
          subtitle: 'VOTING BY HEAD ENACTED · 1,200 DEPUTIES UNITED',
          detail:
            'The Third Estate, representing 98% of France, now casts individual ballots alongside reformist Clergy and Nobility.',
        };
      } else {
        this.unrest = clamp(this.unrest + 14, 0, 100);
        this.estates.commons.frustration = clamp(this.estates.commons.frustration + 22, 0, 100);
        communeTriggeredNow = this.escalateCommune(
          150,
          'Order Deadlock Sparks Walkout',
          'Outvoted 2-to-1 by Clergy and Nobility, angry Third Estate deputies storm out to form a Revolutionary Commune.'
        );
      }
    } else if (proposalId === 'universal_land_tax') {
      if (tally.passed) {
        this.passedProposals.add('universal_land_tax');
        this.treasury = clamp(this.treasury + 28, 0, 100);
        this.unrest = clamp(this.unrest - 10, 0, 100);
        this.breadPrice = clamp(this.breadPrice - 2, 6, 26);
        this.truceMomentum = clamp(this.truceMomentum + 20, 0, 100);
        this.estates.nobility.crownLoyalty = clamp(this.estates.nobility.crownLoyalty - 8, 0, 100);
        this.estates.commons.frustration = clamp(this.estates.commons.frustration - 18, 0, 100);
        this.pushChronicle(
          'Decree Passed: Universal Land Tax!',
          'Feudal tax exemptions fall. All Three Estates contribute equitably, rescuing the Royal Treasury from default.',
          'reform'
        );
        flashEvent = {
          title: 'CHARTER OF FISCAL EQUALITY',
          subtitle: 'UNIVERSAL LAND TAX RATIFIED BY THE ASSEMBLY',
          detail:
            'Privileged estates yield their ancient tax exemptions, replenishing the Royal Treasury and stabilizing grain markets.',
        };
      } else {
        this.treasury = clamp(this.treasury - 8, 0, 100);
        this.unrest = clamp(this.unrest + 15, 0, 100);
        this.estates.commons.frustration = clamp(this.estates.commons.frustration + 20, 0, 100);
        communeTriggeredNow = this.escalateCommune(
          140,
          'Tax Reform Defeated by Privilege',
          'Refusal to tax noble and clerical estates deepens royal insolvency and drives Commons deputies into the Revolutionary Commune.'
        );
      }
    } else if (proposalId === 'bread_price_cap') {
      if (tally.passed) {
        this.passedProposals.add('bread_price_cap');
        this.breadPrice = clamp(this.breadPrice - 4, 6, 26);
        this.unrest = clamp(this.unrest - 14, 0, 100);
        this.treasury = clamp(this.treasury - 9, 0, 100);
        this.estates.commons.frustration = clamp(this.estates.commons.frustration - 12, 0, 100);
        this.pushChronicle(
          'Emergency Grain Decree Enacted',
          'Fixed loaf ceilings and provincial grain convoys bring immediate relief to Parisian families.',
          'truce'
        );
      } else {
        this.breadPrice = clamp(this.breadPrice + 2, 6, 26);
        this.unrest = clamp(this.unrest + 12, 0, 100);
        this.estates.commons.frustration = clamp(this.estates.commons.frustration + 14, 0, 100);
        this.pushChronicle(
          'Grain Decree Blocked',
          'Loaf prices surge past worker wages; angry crowds gather along the Rue Saint-Antoine.',
          'crisis'
        );
      }
    } else if (proposalId === 'crown_lockout') {
      if (tally.passed) {
        this.treasury = clamp(this.treasury + 18, 0, 100);
        this.unrest = clamp(this.unrest + 24, 0, 100);
        this.truceMomentum = clamp(this.truceMomentum - 25, 0, 100);
        this.estates.commons.frustration = clamp(this.estates.commons.frustration + 34, 0, 100);
        this.tennisCourtOath = true;
        communeTriggeredNow = this.escalateCommune(
          260,
          'The Tennis Court Oath!',
          'Locked out of the hall by royal guards, Third Estate deputies break into the Jeu de Paume and swear never to separate until France has a constitution!'
        );
        flashEvent = {
          title: 'THE TENNIS COURT OATH',
          subtitle: 'LOCKED OUT DEPUTIES FORM A REVOLUTIONARY COMMUNE',
          detail:
            'Refused entry to the Salle des Menus-Plaisirs, deputies vow to draft a constitution as Paris arms itself.',
          isCrisis: true,
        };
      } else {
        this.treasury = clamp(this.treasury - 6, 0, 100);
        this.estates.commons.reformSupport = clamp(this.estates.commons.reformSupport + 10, 0, 100);
        this.pushChronicle(
          'Lockout Order Rescinded',
          'Royal guards stand down as deputies refuse to disperse, keeping the chamber open.',
          'neutral'
        );
      }
    }

    // End-of-session historical drift (debt interest + bread inflation pressure + commune agitation)
    this.applySessionDrift();

    const ended = this.checkImmediateEndings();
    if (!ended) {
      if (this.session >= MAX_SESSIONS) {
        this.resolveFinalSessionOutcome();
      } else {
        this.session += 1;
        this.actionsLeft = MAX_ACTIONS_PER_SESSION;
      }
    }

    const snap = this.getSnapshot();
    this.emit('voteResolved', { proposalId, tally, snapshot: snap });
    if (communeTriggeredNow) {
      this.emit('communeEscalated', snap);
    }
    if (flashEvent) {
      this.emit('reformFlash', flashEvent);
    }
    this.emit('stateChanged', snap);
    return tally;
  }

  private escalateCommune(addDeputies: number, headline: string, detail: string): boolean {
    const prev = this.estates.commons.communeDeputies;
    this.estates.commons.communeDeputies = clamp(prev + addDeputies, 0, 420);
    if (this.estates.commons.communeDeputies >= 120) {
      this.communeActive = true;
    }
    if (this.estates.commons.communeDeputies >= 220 && !this.tennisCourtOath) {
      this.tennisCourtOath = true;
    }
    this.pushChronicle(headline, detail, 'crisis');
    return this.estates.commons.communeDeputies > prev;
  }

  private applySessionDrift(): void {
    // Debt servicing drain unless Universal Land Tax has passed
    const debtDrain = this.passedProposals.has('universal_land_tax') ? 2 : 7;
    this.treasury = clamp(this.treasury - debtDrain, 0, 100);

    // Seasonal grain scarcity pushes bread price up slightly unless capped
    const breadDrift = this.passedProposals.has('bread_price_cap') ? 0 : 1;
    this.breadPrice = clamp(this.breadPrice + breadDrift, 6, 26);
    this.breadHistory.push(this.breadPrice);

    // High bread prices & active Revolutionary Commune fuel Paris unrest
    let unrestDrift = 0;
    if (this.breadPrice >= 15) unrestDrift += 8;
    else if (this.breadPrice >= 12) unrestDrift += 3;
    else if (this.breadPrice <= 9) unrestDrift -= 4;

    if (this.communeActive) {
      unrestDrift += 7;
    }
    if (this.estates.commons.frustration >= 70 && !this.communeActive) {
      this.escalateCommune(
        130,
        'Deputies Walk Out to Form Commune',
        'Exhausted by delay and hunger in Paris, Third Estate delegates establish a rival Revolutionary Commune.'
      );
    }
    this.unrest = clamp(this.unrest + unrestDrift, 0, 100);
  }

  private checkImmediateEndings(): boolean {
    if (this.screen !== 'playing') return true;

    if (this.unrest >= 100) {
      this.finishGame(
        'bastille',
        'THE BASTILLE UPRISING',
        'On the streets of Paris, starvation and constitutional deadlock ignite open revolution. Crowds storm the Bastille fortress, sweeping away the Estates-General and the Old Regime.'
      );
      return true;
    }
    if (this.treasury <= 0) {
      this.finishGame(
        'bankruptcy',
        'ROYAL BANKRUPTCY',
        'The Royal Treasury defaults on its sovereign bonds. Credit collapses across France, bread convoys halt, and Versailles loses all authority to govern.'
      );
      return true;
    }
    // Early decisive victory if both major reforms passed, truce is strong, and unrest is calm
    if (
      this.passedProposals.has('vote_by_head') &&
      this.passedProposals.has('universal_land_tax') &&
      this.unrest <= 45 &&
      this.treasury >= 40 &&
      this.session >= 4
    ) {
      this.finishGame(
        'compromise',
        'CONSTITUTIONAL COMPROMISE ACHIEVED',
        'By enacting Voting by Head and the Universal Land Tax while feeding Paris and brokering a moderate truce, you forged a peaceful Constitutional Charter at Versailles without bloodshed.'
      );
      return true;
    }
    return false;
  }

  private resolveFinalSessionOutcome(): void {
    const reformsCount =
      (this.passedProposals.has('vote_by_head') ? 1 : 0) +
      (this.passedProposals.has('universal_land_tax') ? 1 : 0);

    if (reformsCount >= 1 && this.unrest < 82 && this.treasury >= 15) {
      this.finishGame(
        'compromise',
        'CONSTITUTIONAL COMPROMISE ACHIEVED',
        reformsCount === 2
          ? 'All Three Estates sign the Grand Charter of Versailles. Equitable taxation restores the Treasury, bread flows to Paris, and France enters a constitutional era in peace.'
          : 'Through steady diplomacy and moderate envoys, Versailles averts immediate civil war and adopts a transitional constitutional compromise.'
      );
    } else if (this.unrest >= 82 || this.communeActive) {
      this.finishGame(
        'bastille',
        'THE BASTILLE UPRISING',
        'Without decisive representation or bread relief by July 14, the Revolutionary Commune rallies Paris. The Bastille falls and the revolution overtakes Versailles.'
      );
    } else {
      this.finishGame(
        'bankruptcy',
        'FISCAL COLLAPSE OF THE CROWN',
        'Stalemate at Versailles leaves the royal debt unserviced and privilege intact. By mid-July, the Treasury is exhausted and the Estates dissolve in crisis.'
      );
    }
  }

  private finishGame(ending: EndingType, title: string, summary: string): void {
    this.screen = 'gameover';
    this.ending = ending;
    this.endingTitle = title;
    this.endingSummary = summary;
    this.pushChronicle(title, summary, ending === 'compromise' ? 'reform' : 'crisis');
    this.emit('gameOver', this.getSnapshot());
  }

  private pushChronicle(
    headline: string,
    detail: string,
    tone: ChronicleEntry['tone']
  ): void {
    const s = SESSIONS[Math.min(this.session - 1, SESSIONS.length - 1)];
    this.chronicle.unshift({
      session: this.session,
      monthLabel: s.monthLabel,
      headline,
      detail,
      tone,
    });
    if (this.chronicle.length > 14) {
      this.chronicle.length = 14;
    }
  }

  private computeScore(): number {
    const reformBonus = this.passedProposals.size * 250;
    const solvencyBonus = this.treasury * 5;
    const peaceBonus = (100 - this.unrest) * 6;
    const breadBonus = Math.max(0, 20 - this.breadPrice) * 20;
    const victoryBonus = this.ending === 'compromise' ? 500 : 0;
    return Math.max(0, Math.round(reformBonus + solvencyBonus + peaceBonus + breadBonus + victoryBonus));
  }

  public getSnapshot(): GameSnapshot {
    const sessionInfo = SESSIONS[Math.min(this.session - 1, SESSIONS.length - 1)];
    return {
      screen: this.screen,
      session: this.session,
      maxSessions: MAX_SESSIONS,
      monthLabel: sessionInfo.monthLabel,
      dateLabel: sessionInfo.dateLabel,
      historicalBrief: sessionInfo.historicalBrief,
      votingRule: this.votingRule,
      treasury: this.treasury,
      breadPrice: this.breadPrice,
      breadHistory: [...this.breadHistory],
      unrest: this.unrest,
      actionsLeft: this.actionsLeft,
      maxActions: MAX_ACTIONS_PER_SESSION,
      passedProposals: Array.from(this.passedProposals),
      tennisCourtOath: this.tennisCourtOath,
      communeActive: this.communeActive,
      truceMomentum: this.truceMomentum,
      selectedEstate: this.selectedEstate,
      estates: {
        clergy: { ...this.estates.clergy },
        nobility: { ...this.estates.nobility },
        commons: { ...this.estates.commons },
      },
      chronicle: this.chronicle.map((c) => ({ ...c })),
      ending: this.ending,
      endingTitle: this.endingTitle,
      endingSummary: this.endingSummary,
      score: this.computeScore(),
      lives: this.ending === 'none' || this.ending === 'compromise' ? 1 : 0,
      elapsedSimSeconds: this.elapsedSimSeconds,
    };
  }
}
