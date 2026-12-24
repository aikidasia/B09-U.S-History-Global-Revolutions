import { bus } from '../events';
import { COSTS } from '../sim/data';
import { GameSimulation, getPlaqueCondition } from '../sim/simulation';
import { SoundManager } from '../audio/soundManager';
import type { CountyId, GameSnapshot, PillarType } from '../types';

function byId<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing HUD element #${id}`);
  return el as T;
}

export class HudController {
  private sim: GameSimulation;
  private sound: SoundManager;

  // Overlays
  private titleOverlay = byId<HTMLElement>('title-overlay');
  private hudRoot = byId<HTMLElement>('hud-root');
  private eventModal = byId<HTMLElement>('event-modal');
  private summaryModal = byId<HTMLElement>('summary-modal');

  // Top bar elements
  private elYear = byId<HTMLElement>('hud-year');
  private elEra = byId<HTMLElement>('hud-era');
  private elFunds = byId<HTMLElement>('hud-funds');
  private elLit = byId<HTMLElement>('hud-lit');
  private elVote = byId<HTMLElement>('hud-vote');
  private elDebt = byId<HTMLElement>('hud-debt');
  private elEnf = byId<HTMLElement>('hud-enf');
  private elBtnNextYear = byId<HTMLButtonElement>('btn-next-year');
  private elBtnMute = byId<HTMLButtonElement>('btn-mute');
  private elAlertBanner = byId<HTMLElement>('hud-alert-banner');

  // County ledger elements
  private elCountyTabs = byId<HTMLElement>('county-tabs');
  private elCountyName = byId<HTMLElement>('county-name');
  private elCountyRegion = byId<HTMLElement>('county-region');
  private elCountyDesc = byId<HTMLElement>('county-desc');
  private elPlaqueStatus = byId<HTMLElement>('county-plaque-status');
  private elBarLit = byId<HTMLElement>('bar-lit');
  private elValLit = byId<HTMLElement>('val-lit');
  private elBarVote = byId<HTMLElement>('bar-vote');
  private elValVote = byId<HTMLElement>('val-vote');
  private elBarDebt = byId<HTMLElement>('bar-debt');
  private elValDebt = byId<HTMLElement>('val-debt');
  private elBarEnf = byId<HTMLElement>('bar-enf');
  private elValEnf = byId<HTMLElement>('val-enf');
  private elVolCount = byId<HTMLElement>('val-vol');

  // Ordinance / action buttons
  private elOrdinanceBox = byId<HTMLElement>('ordinance-box');
  private elOrdinanceTitle = byId<HTMLElement>('ordinance-title');
  private elOrdinanceDesc = byId<HTMLElement>('ordinance-desc');
  private elBtnInjunction = byId<HTMLButtonElement>('btn-injunction');
  private elBtnSchool = byId<HTMLButtonElement>('btn-fund-school');
  private elBtnLegal = byId<HTMLButtonElement>('btn-fund-legal');
  private elBtnLand = byId<HTMLButtonElement>('btn-fund-land');
  private elBtnVolunteer = byId<HTMLButtonElement>('btn-volunteer');

  // Event modal elements
  private elEventYear = byId<HTMLElement>('event-year');
  private elEventBadge = byId<HTMLElement>('event-badge');
  private elEventTitle = byId<HTMLElement>('event-title');
  private elEventSummary = byId<HTMLElement>('event-summary');
  private elEventEffect = byId<HTMLElement>('event-effect');
  private elBtnDismissEvent = byId<HTMLButtonElement>('btn-dismiss-event');

  // Summary modal elements
  private elSummaryGrade = byId<HTMLElement>('summary-grade');
  private elSummaryDesc = byId<HTMLElement>('summary-desc');
  private elSummaryScore = byId<HTMLElement>('summary-score');
  private elSummaryLit = byId<HTMLElement>('summary-lit');
  private elSummaryVote = byId<HTMLElement>('summary-vote');
  private elSummaryDebt = byId<HTMLElement>('summary-debt');
  private elSummaryInj = byId<HTMLElement>('summary-inj');
  private elSummaryVol = byId<HTMLElement>('summary-vol');

  private latestSnapshot: GameSnapshot | null = null;

  constructor(sim: GameSimulation, sound: SoundManager) {
    this.sim = sim;
    this.sound = sound;
    this.bindEvents();
    bus.on('state:changed', (snap) => this.render(snap));
  }

  private bindEvents(): void {
    const startBtn = byId<HTMLButtonElement>('btn-start');
    startBtn.addEventListener('click', () => {
      bus.emit('audio:unlock');
      this.sim.startNewGame();
    });

    const restartBtn = byId<HTMLButtonElement>('btn-restart');
    restartBtn.addEventListener('click', () => {
      bus.emit('audio:unlock');
      this.sim.startNewGame();
    });

    this.elBtnDismissEvent.addEventListener('click', () => {
      bus.emit('audio:unlock');
      this.sim.dismissEvent();
    });

    this.elBtnNextYear.addEventListener('click', () => {
      bus.emit('audio:unlock');
      this.sim.advanceYear();
    });

    this.elBtnMute.addEventListener('click', () => {
      const muted = this.sound.toggleMute();
      this.sim.setMuted(muted);
    });

    const bindFund = (btn: HTMLButtonElement, pillar: PillarType): void => {
      btn.addEventListener('click', () => {
        bus.emit('audio:unlock');
        if (!this.latestSnapshot) return;
        this.sim.fundPillar(this.latestSnapshot.selectedCountyId, pillar);
      });
    };

    bindFund(this.elBtnSchool, 'school');
    bindFund(this.elBtnLegal, 'legal');
    bindFund(this.elBtnLand, 'land');

    this.elBtnInjunction.addEventListener('click', () => {
      bus.emit('audio:unlock');
      if (!this.latestSnapshot) return;
      this.sim.fileInjunction(this.latestSnapshot.selectedCountyId);
    });

    this.elBtnVolunteer.addEventListener('click', () => {
      bus.emit('audio:unlock');
      if (!this.latestSnapshot) return;
      this.sim.mobilizeVolunteers(this.latestSnapshot.selectedCountyId);
    });

    // Keyboard shortcuts (Enter/Space to start or dismiss dispatch; 1-4 to switch counties)
    window.addEventListener('keydown', (e) => {
      const snap = this.latestSnapshot;
      if (!snap) return;

      if (snap.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        bus.emit('audio:unlock');
        this.sim.startNewGame();
        return;
      }

      if (snap.screen === 'playing' && snap.activeEvent && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape')) {
        e.preventDefault();
        this.sim.dismissEvent();
        return;
      }

      if (snap.screen === 'playing' && !snap.activeEvent) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < snap.counties.length) {
          this.sim.selectCounty(snap.counties[idx].id);
          return;
        }
        const curIdx = snap.counties.findIndex((c) => c.id === snap.selectedCountyId);
        if (curIdx >= 0) {
          const k = e.key.toLowerCase();
          if (k === 'arrowright' || k === 'd') {
            this.sim.selectCounty(snap.counties[(curIdx + 1) % snap.counties.length].id);
          } else if (k === 'arrowleft' || k === 'a') {
            this.sim.selectCounty(snap.counties[(curIdx + snap.counties.length - 1) % snap.counties.length].id);
          } else if (k === 'arrowdown' || k === 's' || k === 'arrowup' || k === 'w') {
            this.sim.selectCounty(snap.counties[(curIdx + 2) % snap.counties.length].id);
          }
        }
      }
    });
  }

  public render(snap: GameSnapshot): void {
    this.latestSnapshot = snap;

    // Screen visibility
    this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
    this.hudRoot.classList.toggle('hidden', snap.screen !== 'playing');
    this.summaryModal.classList.toggle('hidden', snap.screen !== 'gameover');

    const showEvent = snap.screen === 'playing' && snap.activeEvent !== null;
    this.eventModal.classList.toggle('hidden', !showEvent);

    // Top bar
    this.elYear.textContent = `${snap.year}`;
    this.elEra.textContent = `${snap.amendmentLabel} Amend. · ${snap.eraLabel}`;
    this.elFunds.textContent = `$${snap.funds}`;
    this.elLit.textContent = `${snap.avgLiteracy}%`;
    this.elVote.textContent = `${snap.avgVoterTurnout}%`;
    this.elDebt.textContent = `${snap.avgDebt}%`;
    this.elEnf.textContent = `${snap.avgEnforcement}%`;
    this.elBtnNextYear.textContent = snap.year >= snap.endYear ? 'Conclude 1877 →' : `Advance to ${snap.year + 1} →`;
    this.elBtnMute.textContent = snap.muted ? 'Audio: Off' : 'Audio: On';
    this.elBtnMute.setAttribute('aria-pressed', String(snap.muted));

    // Global era alert strip (Economic Panic or Federal Withdrawal)
    if (snap.panicActive) {
      this.elAlertBanner.textContent = 'PANIC OF 1873: Regional bank crash tightening credit & spiking sharecropping debt!';
      this.elAlertBanner.className = 'alert-banner panic';
    } else if (snap.withdrawalActive) {
      this.elAlertBanner.textContent = 'FEDERAL WITHDRAWAL: Funding & enforcement waning — protect gains with injunctions & volunteers!';
      this.elAlertBanner.className = 'alert-banner withdrawal';
    } else {
      this.elAlertBanner.className = 'alert-banner hidden';
    }

    // County quick-switch tabs inside ledger
    this.renderCountyTabs(snap);

    // Selected county details
    const county = snap.counties.find((c) => c.id === snap.selectedCountyId) ?? snap.counties[0];
    if (county) {
      this.elCountyName.textContent = county.name;
      this.elCountyRegion.textContent = county.regionTag;
      this.elCountyDesc.textContent = county.description;

      const plaqueCond = getPlaqueCondition(county.enforcement);
      const plaqueLabels = [
        `${snap.amendmentLabel} Plaque: Gleaming Brass`,
        `${snap.amendmentLabel} Plaque: Tarnished`,
        `${snap.amendmentLabel} Plaque: Cracked (Rollback!)`,
      ];
      const plaqueClasses = ['plaque-pill gleaming', 'plaque-pill tarnished', 'plaque-pill cracked'];
      this.elPlaqueStatus.textContent = plaqueLabels[plaqueCond];
      this.elPlaqueStatus.className = plaqueClasses[plaqueCond];

      this.elBarLit.style.width = `${county.literacy}%`;
      this.elValLit.textContent = `${county.literacy}%`;
      this.elBarVote.style.width = `${county.voterTurnout}%`;
      this.elValVote.textContent = `${county.voterTurnout}%`;
      this.elBarDebt.style.width = `${county.debt}%`;
      this.elValDebt.textContent = `${county.debt}%`;
      this.elBarEnf.style.width = `${county.enforcement}%`;
      this.elValEnf.textContent = `${county.enforcement}%`;
      this.elVolCount.textContent = `Tier ${county.volunteers} / 4`;

      // Active Black Code ordinance box
      if (county.activeOrdinance) {
        this.elOrdinanceBox.classList.remove('hidden');
        this.elOrdinanceTitle.textContent = `Black Code: ${county.activeOrdinance.title}`;
        this.elOrdinanceDesc.textContent = county.activeOrdinance.description;
        this.elBtnInjunction.disabled = snap.funds < COSTS.injunction;
        this.elBtnInjunction.textContent = `File Federal Injunction ($${COSTS.injunction})`;
      } else {
        this.elOrdinanceBox.classList.add('hidden');
      }

      // Pillar buttons
      this.elBtnSchool.disabled = snap.funds < COSTS.school || county.grantsThisYear.school >= 2;
      this.elBtnSchool.querySelector('.btn-sub')!.textContent =
        county.grantsThisYear.school >= 2
          ? 'Max funded this year'
          : `+${9 + county.volunteers * 2}% Literacy · $${COSTS.school}`;

      this.elBtnLegal.disabled = snap.funds < COSTS.legal || county.grantsThisYear.legal >= 2;
      this.elBtnLegal.querySelector('.btn-sub')!.textContent =
        county.grantsThisYear.legal >= 2
          ? 'Max funded this year'
          : `+${snap.year >= 1868 ? 16 : 14} Enf · +${snap.year >= 1870 ? 9 : 6}% Ballot · $${COSTS.legal}`;

      this.elBtnLand.disabled = snap.funds < COSTS.land || county.grantsThisYear.land >= 2;
      this.elBtnLand.querySelector('.btn-sub')!.textContent =
        county.grantsThisYear.land >= 2
          ? 'Max funded this year'
          : `-${snap.panicActive ? 11 : 13}% Debt · Panic Shield · $${COSTS.land}`;

      const volDone = county.volunteers >= 4 || county.volunteersMobilizedThisYear;
      this.elBtnVolunteer.disabled = volDone || snap.funds < COSTS.volunteers;
      this.elBtnVolunteer.querySelector('.btn-sub')!.textContent =
        county.volunteers >= 4
          ? 'Full volunteer network'
          : county.volunteersMobilizedThisYear
            ? 'Mobilized this year'
            : `Sustains schools & cuts decay · $${COSTS.volunteers}`;
    }

    // Event dispatch modal
    if (snap.activeEvent) {
      this.elEventYear.textContent = `DISPATCH · ${snap.activeEvent.year}`;
      this.elEventBadge.textContent = snap.activeEvent.amendmentBadge;
      this.elEventTitle.textContent = snap.activeEvent.title;
      this.elEventSummary.textContent = snap.activeEvent.summary;
      this.elEventEffect.textContent = snap.activeEvent.effectText;
    }

    // End-of-era 1877 summary
    if (snap.screen === 'gameover') {
      this.elSummaryGrade.textContent = snap.legacyGrade;
      this.elSummaryDesc.textContent = snap.legacySummary;
      this.elSummaryScore.textContent = `${snap.score}`;
      this.elSummaryLit.textContent = `${snap.avgLiteracy}%`;
      this.elSummaryVote.textContent = `${snap.avgVoterTurnout}%`;
      this.elSummaryDebt.textContent = `${snap.avgDebt}%`;
      this.elSummaryInj.textContent = `${snap.injunctionsWon}`;
      this.elSummaryVol.textContent = `${snap.totalVolunteers} / 16`;
    }
  }

  private renderCountyTabs(snap: GameSnapshot): void {
    this.elCountyTabs.innerHTML = '';
    for (const c of snap.counties) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'county-tab';
      if (c.id === snap.selectedCountyId) btn.classList.add('active');
      if (c.activeOrdinance || c.panicAffected) btn.classList.add('has-alert');
      const shortName = c.name.replace(' County', '').replace(' Parish', '');
      btn.textContent = c.activeOrdinance ? `! ${shortName}` : shortName;
      btn.addEventListener('click', () => {
        bus.emit('audio:unlock');
        this.sim.selectCounty(c.id as CountyId);
      });
      this.elCountyTabs.appendChild(btn);
    }
  }
}
