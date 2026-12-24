import EventEmitter from 'eventemitter3';
import type {
  BillId,
  DossierEntry,
  GameState,
  StateData,
  StateId,
  TacticalActionId,
  WeaknessType,
} from '../types';
import {
  createInitialStates,
  formatQuarterLabel,
  NATIONAL_BILLS,
  QUARTER_EVENTS,
  TOTAL_QUARTERS,
  WEAKNESS_METADATA,
} from './data';
import { gameAudio } from './audio';

export interface SimEventPayloads {
  stateChanged: [GameState];
  fxRequisition: [{ specieCount: number; paperCount: number; refusedCount: number }];
  fxBillVote: [{ passed: boolean; ayes: number; billTitle: string }];
  fxDossierLogged: [{ entry: DossierEntry }];
  fxAction: [{ actionId: TacticalActionId; positive: boolean }];
  fxQuarterAdvance: [{ quarterLabel: string; unrestSpike: boolean }];
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

export class ConfederationSim {
  public events = new EventEmitter<SimEventPayloads>();
  public state: GameState;
  private dossierCounter = 0;

  constructor() {
    this.state = this.buildInitialState('title');
  }

  private buildInitialState(screen: 'title' | 'playing'): GameState {
    const q = formatQuarterLabel(0);
    return {
      screen,
      quarterIndex: 0,
      year: q.year,
      quarter: q.quarter,
      quarterLabel: q.label,
      warDebt: 42.0,
      treasury: 3.5,
      frontierUnrest: 18,
      gridlock: 16,
      actionsLeft: 2,
      maxActions: 2,
      bonusNextQuarterActions: 0,
      requisitionSentThisQuarter: false,
      billVotedThisQuarter: false,
      debtMoratoriumActive: false,
      selectedStateId: 'NY',
      activeEvent: QUARTER_EVENTS[0],
      lastOutcomeBanner:
        'Select any state seal on the left or right, send a Voluntary Requisition, or propose a 9-of-13 National Bill.',
      states: createInitialStates(),
      dossier: [],
      billsPassed: 0,
      billsFailed: 0,
      requisitionsIgnored: 0,
      tariffsResolved: 0,
      endingReason: '',
      score: 0,
      lives: 3,
      player: {
        quarter: 1,
        actionsLeft: 2,
        selectedState: 'NY',
      },
    };
  }

  public startNewGame(): void {
    this.dossierCounter = 0;
    this.state = this.buildInitialState('playing');
    gameAudio.unlockAndStartBgm();
    gameAudio.playSfx('gavel');
    this.emitChange();
  }

  public selectState(id: StateId): void {
    if (this.state.screen !== 'playing') return;
    if (this.state.selectedStateId === id) return;
    this.state.selectedStateId = id;
    this.state.player.selectedState = id;
    gameAudio.playSfx('paper');
    this.emitChange();
  }

  private getState(id: StateId): StateData {
    return this.state.states.find((s) => s.id === id) ?? this.state.states[0];
  }

  private logFailure(weaknessType: WeaknessType, detail: string): void {
    const meta = WEAKNESS_METADATA[weaknessType];
    const entry: DossierEntry = {
      id: `d_${++this.dossierCounter}`,
      quarterLabel: this.state.quarterLabel,
      weaknessType,
      title: meta.heading,
      detail,
      philadelphiaLink: meta.philadelphiaLink,
    };
    this.state.dossier.unshift(entry);
    this.events.emit('fxDossierLogged', { entry });
  }

  public sendRequisition(): void {
    if (this.state.screen !== 'playing' || this.state.requisitionSentThisQuarter) return;
    this.state.requisitionSentThisQuarter = true;

    let specieCount = 0;
    let paperCount = 0;
    let refusedCount = 0;
    let raised = 0;
    const refusers: StateId[] = [];
    const paperPayers: StateId[] = [];

    for (const st of this.state.states) {
      const effectiveCompliance = st.compliance - (st.tariffRival ? 7 : 0);
      if (st.shamed) {
        // Public shaming forces a reluctant partial specie payment
        st.lastContribution = 'specie';
        st.shamed = false;
        specieCount++;
        raised += 0.65;
      } else if (effectiveCompliance >= 62 && st.currencyType !== 'paper') {
        st.lastContribution = 'specie';
        specieCount++;
        raised += 0.9;
      } else if (effectiveCompliance >= 38) {
        st.lastContribution = 'paper';
        paperCount++;
        paperPayers.push(st.id);
        raised += 0.25; // Depreciated paper scrip worth a quarter of face value
      } else {
        st.lastContribution = 'refused';
        refusedCount++;
        refusers.push(st.id);
      }
    }

    this.state.treasury = round1(this.state.treasury + raised);
    this.state.requisitionsIgnored += refusedCount;

    if (refusedCount > 0) {
      this.state.gridlock = clamp(this.state.gridlock + refusedCount * 3, 0, 100);
      this.logFailure(
        'ZERO_TAXING_POWER',
        `${refusedCount} state(s) (${refusers.join(', ')}) ignored Congress’s voluntary requisition. Only $${round1(raised)}M raised.`
      );
    }

    if (paperCount >= 4) {
      this.state.gridlock = clamp(this.state.gridlock + 5, 0, 100);
      this.logFailure(
        'RIVAL_CURRENCIES',
        `${paperCount} states (${paperPayers.slice(0, 4).join(', ')}…) remitted depreciated state paper scrip instead of gold specie.`
      );
    }

    this.state.lastOutcomeBanner = `Requisition Returns: ${specieCount} paid Specie, ${paperCount} sent Depreciated Scrip, ${refusedCount} Ignored (+$${round1(raised)}M Treasury).`;
    gameAudio.playSfx(refusedCount >= 3 ? 'drum' : 'clink');
    this.events.emit('fxRequisition', { specieCount, paperCount, refusedCount });
    this.checkCollapse();
    this.emitChange();
  }

  public payWarDebt(): void {
    if (this.state.screen !== 'playing') return;
    if (this.state.treasury < 1.0 || this.state.warDebt <= 0) return;

    const payment = round1(Math.min(this.state.treasury, this.state.warDebt, 6.0));
    this.state.treasury = round1(this.state.treasury - payment);
    this.state.warDebt = round1(Math.max(0, this.state.warDebt - payment));
    this.state.gridlock = clamp(this.state.gridlock - 5, 0, 100);
    this.state.frontierUnrest = clamp(this.state.frontierUnrest - 4, 0, 100);

    this.state.lastOutcomeBanner = `Paid $${payment.toFixed(1)}M in hard specie to war creditors. War Debt reduced to $${this.state.warDebt.toFixed(1)}M.`;
    gameAudio.playSfx('clink');
    this.events.emit('fxAction', { actionId: 'debt_moratorium', positive: true });
    this.emitChange();
  }

  public proposeBill(billId: BillId): void {
    if (this.state.screen !== 'playing' || this.state.billVotedThisQuarter) return;
    const bill = NATIONAL_BILLS.find((b) => b.id === billId);
    if (!bill) return;

    this.state.billVotedThisQuarter = true;
    let ayes = 0;
    const nays: StateId[] = [];

    for (const st of this.state.states) {
      const score = st.compliance + st.billBias[billId] - (st.tariffRival ? 6 : 0);
      if (score >= 54) {
        st.lastVote = 'aye';
        ayes++;
      } else {
        st.lastVote = 'nay';
        nays.push(st.id);
      }
    }

    const passed = ayes >= 9;
    if (passed) {
      this.state.billsPassed++;
      if (billId === 'impost') {
        this.state.treasury = round1(this.state.treasury + 6.0);
        this.state.gridlock = clamp(this.state.gridlock - 10, 0, 100);
      } else if (billId === 'debt_plan') {
        this.state.warDebt = round1(Math.max(0, this.state.warDebt - 8.0));
        this.state.frontierUnrest = clamp(this.state.frontierUnrest - 10, 0, 100);
      } else if (billId === 'militia_act') {
        this.state.frontierUnrest = clamp(this.state.frontierUnrest - 22, 0, 100);
        this.state.gridlock = clamp(this.state.gridlock - 6, 0, 100);
      } else if (billId === 'currency_act') {
        for (const st of this.state.states) {
          st.compliance = clamp(st.compliance + 8, 0, 100);
        }
        this.state.gridlock = clamp(this.state.gridlock - 12, 0, 100);
      }
      this.state.lastOutcomeBanner = `PASSED (${ayes}/13 Aye): ${bill.title} cleared the 9-state supermajority!`;
      gameAudio.playSfx('gavel');
    } else {
      this.state.billsFailed++;
      this.state.gridlock = clamp(this.state.gridlock + 12, 0, 100);
      this.logFailure(
        'SUPERMAJORITY_GRIDLOCK',
        `"${bill.title}" failed ${ayes}–${13 - ayes} (9 of 13 required). Blocked by ${nays.join(', ')}.`
      );
      this.state.lastOutcomeBanner = `GRIDLOCK (${ayes}/13 Aye): ${bill.title} failed to reach 9 states! Logged to Reform Dossier.`;
      gameAudio.playSfx('seal');
    }

    this.events.emit('fxBillVote', { passed, ayes, billTitle: bill.shortTitle });
    this.checkCollapse();
    this.emitChange();
  }

  public performAction(actionId: TacticalActionId): void {
    if (this.state.screen !== 'playing' || this.state.actionsLeft <= 0) return;

    const target = this.getState(this.state.selectedStateId);
    this.state.actionsLeft--;
    let positive = true;

    switch (actionId) {
      case 'moral_appeal': {
        target.compliance = clamp(target.compliance + 18, 0, 100);
        this.state.gridlock = clamp(this.state.gridlock - 3, 0, 100);
        this.state.lastOutcomeBanner = `Moral Appeal sent to ${target.name}: compliance rose to ${target.compliance}%.`;
        gameAudio.playSfx('quill');
        break;
      }
      case 'public_shaming': {
        target.shamed = true;
        target.compliance = clamp(target.compliance - 12, 0, 100);
        this.state.frontierUnrest = clamp(this.state.frontierUnrest + 5, 0, 100);
        this.state.lastOutcomeBanner = `Publicly shamed ${target.name} in gazettes: forced partial specie next requisition, but compliance fell.`;
        gameAudio.playSfx('seal');
        positive = false;
        break;
      }
      case 'compromise_summit': {
        // Mediate selected state's tariff rival, or any active tariff war
        let pairA: StateData | undefined = target.tariffRival ? target : undefined;
        if (!pairA) {
          pairA = this.state.states.find((s) => s.tariffRival !== null);
        }
        if (pairA && pairA.tariffRival) {
          const pairB = this.getState(pairA.tariffRival);
          pairA.tariffRival = null;
          if (pairB.tariffRival === pairA.id) {
            pairB.tariffRival = null;
          }
          pairA.compliance = clamp(pairA.compliance + 10, 0, 100);
          pairB.compliance = clamp(pairB.compliance + 10, 0, 100);
          this.state.gridlock = clamp(this.state.gridlock - 8, 0, 100);
          this.state.tariffsResolved++;
          this.state.lastOutcomeBanner = `Compromise Summit eased the ${pairA.name}–${pairB.name} border tariff dispute! (-8 Gridlock)`;
          gameAudio.playSfx('gavel');
        } else {
          // General goodwill summit
          target.compliance = clamp(target.compliance + 10, 0, 100);
          this.state.gridlock = clamp(this.state.gridlock - 5, 0, 100);
          this.state.lastOutcomeBanner = `Interstate Summit boosted goodwill with ${target.name} (+10% compliance, -5 Gridlock).`;
          gameAudio.playSfx('quill');
        }
        break;
      }
      case 'debt_moratorium': {
        this.state.debtMoratoriumActive = true;
        this.state.frontierUnrest = clamp(this.state.frontierUnrest - 14, 0, 100);
        this.state.gridlock = clamp(this.state.gridlock + 8, 0, 100);
        this.state.lastOutcomeBanner = `Declared temporary Debt Moratorium: War Debt interest paused & Frontier Unrest -14, but Gridlock +8.`;
        gameAudio.playSfx('paper');
        break;
      }
      case 'emergency_militia': {
        const willing = this.state.states.filter((s) => s.compliance >= 52).length;
        if (willing >= 7) {
          this.state.frontierUnrest = clamp(this.state.frontierUnrest - 18, 0, 100);
          this.state.lastOutcomeBanner = `${willing} states volunteered militia detachments! Frontier Unrest reduced by 18.`;
          gameAudio.playSfx('drum');
        } else {
          this.state.frontierUnrest = clamp(this.state.frontierUnrest - 6, 0, 100);
          this.state.gridlock = clamp(this.state.gridlock + 8, 0, 100);
          this.logFailure(
            'NO_STANDING_ARMY',
            `Only ${willing} states answered the Emergency Militia Request. Congress lacks a standing army to suppress frontier unrest.`
          );
          this.state.lastOutcomeBanner = `Only ${willing} states sent militia! Unrest barely slowed (-6) and weakness logged to Dossier.`;
          gameAudio.playSfx('drum');
          positive = false;
        }
        break;
      }
      case 'stall_adjourn': {
        this.state.bonusNextQuarterActions = Math.min(2, this.state.bonusNextQuarterActions + 1);
        this.state.gridlock = clamp(this.state.gridlock + 7, 0, 100);
        this.state.lastOutcomeBanner = `Stalled debate to buy time: +1 Tactical Action next quarter, but Gridlock +7.`;
        gameAudio.playSfx('paper');
        positive = false;
        break;
      }
    }

    this.state.player.actionsLeft = this.state.actionsLeft;
    this.events.emit('fxAction', { actionId, positive });
    this.checkCollapse();
    this.emitChange();
  }

  public advanceQuarter(): void {
    if (this.state.screen !== 'playing') return;

    // 1. Apply quarterly War Debt interest unless moratorium active
    if (!this.state.debtMoratoriumActive && this.state.warDebt > 0) {
      this.state.warDebt = round1(this.state.warDebt + 2.4);
    }

    // 2. Active interstate tariff wars cause retaliation & smuggling loops
    const tariffStates = this.state.states.filter((s) => s.tariffRival !== null);
    if (tariffStates.length >= 2) {
      this.state.gridlock = clamp(this.state.gridlock + 6, 0, 100);
      this.state.frontierUnrest = clamp(this.state.frontierUnrest + 4, 0, 100);
      this.logFailure(
        'INTERSTATE_TARIFFS',
        `Border tariff retaliation & smuggling persisted among ${tariffStates.map((s) => s.id).join(', ')}, draining trade.`
      );
    }

    // 3. Check if final quarter finished -> Philadelphia Convention 1787!
    if (this.state.quarterIndex >= TOTAL_QUARTERS - 1) {
      this.finishGame(
        'Philadelphia Convention Convened (1787): You held the Confederation together until May 1787, proving why a stronger Constitution was urgently needed.'
      );
      return;
    }

    // 4. Advance to next quarter
    this.state.quarterIndex++;
    const q = formatQuarterLabel(this.state.quarterIndex);
    this.state.year = q.year;
    this.state.quarter = q.quarter;
    this.state.quarterLabel = q.label;
    this.state.player.quarter = this.state.quarterIndex + 1;

    this.state.actionsLeft = this.state.maxActions + this.state.bonusNextQuarterActions;
    this.state.bonusNextQuarterActions = 0;
    this.state.player.actionsLeft = this.state.actionsLeft;
    this.state.requisitionSentThisQuarter = false;
    this.state.billVotedThisQuarter = false;
    this.state.debtMoratoriumActive = false;

    for (const st of this.state.states) {
      st.lastContribution = 'none';
      st.lastVote = 'none';
    }

    // 5. Trigger scripted historical event for the new quarter
    const ev = QUARTER_EVENTS[this.state.quarterIndex];
    this.state.activeEvent = ev;
    let unrestSpike = false;

    switch (this.state.quarterIndex) {
      case 1: {
        // NY Port Tariff Retaliation
        this.getState('NY').tariffRival = 'NJ';
        this.getState('NJ').tariffRival = 'NY';
        this.getState('CT').tariffRival = 'NY';
        this.getState('NJ').compliance = clamp(this.getState('NJ').compliance - 8, 0, 100);
        break;
      }
      case 2: {
        // RI Paper Press
        this.getState('RI').compliance = clamp(this.getState('RI').compliance - 10, 0, 100);
        this.state.gridlock = clamp(this.state.gridlock + 6, 0, 100);
        break;
      }
      case 3: {
        // Potomac Trade Standoff
        this.getState('MD').tariffRival = 'VA';
        this.getState('VA').tariffRival = 'MD';
        this.state.frontierUnrest = clamp(this.state.frontierUnrest + 8, 0, 100);
        break;
      }
      case 4: {
        // Foreign Creditors Ultimatum
        this.state.gridlock = clamp(this.state.gridlock + 6, 0, 100);
        break;
      }
      case 5: {
        // Massachusetts Tax Squeeze
        this.state.frontierUnrest = clamp(this.state.frontierUnrest + 12, 0, 100);
        this.getState('MA').compliance = clamp(this.getState('MA').compliance - 8, 0, 100);
        unrestSpike = true;
        break;
      }
      case 6: {
        // Shays' Rebellion!
        this.state.frontierUnrest = clamp(this.state.frontierUnrest + 16, 0, 100);
        this.logFailure(
          'NO_STANDING_ARMY',
          'Shays’ Rebellion erupted in western Massachusetts. Indebted farmers closed county courts while Congress had no federal army to respond.'
        );
        unrestSpike = true;
        break;
      }
      case 7: {
        // Annapolis Convention alarm
        this.state.gridlock = clamp(this.state.gridlock + 8, 0, 100);
        break;
      }
      case 8: {
        // Springfield Armory standoff
        this.state.frontierUnrest = clamp(this.state.frontierUnrest + 14, 0, 100);
        unrestSpike = true;
        break;
      }
      case 9: {
        // Final quarter 1787 Q2
        break;
      }
    }

    this.state.lastOutcomeBanner = `${ev.title} — ${ev.effectSummary}`;
    gameAudio.playSfx(unrestSpike ? 'drum' : 'paper');
    this.events.emit('fxQuarterAdvance', { quarterLabel: q.label, unrestSpike });
    this.checkCollapse();
    this.emitChange();
  }

  private checkCollapse(): void {
    if (this.state.screen !== 'playing') return;

    if (this.state.frontierUnrest >= 100) {
      this.logFailure(
        'NO_STANDING_ARMY',
        'Shays’ Rebellion overwhelmed state militias. Panic over anarchy accelerated demands for a stronger federal Constitution.'
      );
      this.finishGame(
        'Shays’ Rebellion Collapse: Frontier & debtor uprisings overwhelmed the Confederation, proving the Articles could not preserve domestic order.'
      );
      return;
    }

    if (this.state.gridlock >= 100) {
      this.logFailure(
        'SUPERMAJORITY_GRIDLOCK',
        'Total legislative paralysis halted Congress. States stopped sending delegates and demanded a Constitutional Convention.'
      );
      this.finishGame(
        'Total Legislative Gridlock: Paralysis under the 9-of-13 rule and voluntary requisitions collapsed the Confederation Congress.'
      );
    }
  }

  private finishGame(reason: string): void {
    this.state.screen = 'gameover';
    this.state.endingReason = reason;
    this.updateScoreAndLives();
    gameAudio.playSfx('gavel');
    this.emitChange();
  }

  private updateScoreAndLives(): void {
    const survivedBonus = (this.state.quarterIndex + 1) * 100;
    const debtPaidBonus = Math.max(0, Math.round((42 - this.state.warDebt) * 20));
    const billsBonus = this.state.billsPassed * 120;
    const tariffsBonus = this.state.tariffsResolved * 80;
    const stabilityBonus = Math.max(
      0,
      Math.round((100 - this.state.gridlock) + (100 - this.state.frontierUnrest))
    );
    this.state.score = survivedBonus + debtPaidBonus + billsBonus + tariffsBonus + stabilityBonus;

    // Derive lives indicator (3 down to 0) from worst crisis meter
    const worst = Math.max(this.state.gridlock, this.state.frontierUnrest);
    if (this.state.screen === 'gameover' && worst >= 100) {
      this.state.lives = 0;
    } else if (worst >= 75) {
      this.state.lives = 1;
    } else if (worst >= 45) {
      this.state.lives = 2;
    } else {
      this.state.lives = 3;
    }
  }

  private emitChange(): void {
    this.updateScoreAndLives();
    this.events.emit('stateChanged', this.state);
  }
}
