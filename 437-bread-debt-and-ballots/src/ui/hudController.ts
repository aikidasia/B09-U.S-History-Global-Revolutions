import { ACTIONS, PROPOSALS } from '../data/gameData';
import type { SoundController } from '../audio/soundController';
import type { EstatesSimulation } from '../sim/simulation';
import type { ActionId, EstateId, GameSnapshot, ProposalId, ReformFlashEvent } from '../types';

export class HudController {
  private sim: EstatesSimulation;
  private sound: SoundController;
  private selectedProposalId: ProposalId = 'vote_by_head';
  private flashTimer: number | null = null;

  // DOM elements
  private titleOverlay: HTMLElement;
  private hudRoot: HTMLElement;
  private gameoverOverlay: HTMLElement;
  private flashOverlay: HTMLElement;
  private flashTitle: HTMLElement;
  private flashSubtitle: HTMLElement;
  private flashDetail: HTMLElement;

  // Top bar elements
  private sessionLabel: HTMLElement;
  private ruleBadge: HTMLElement;
  private treasuryValue: HTMLElement;
  private treasuryFill: HTMLElement;
  private breadValue: HTMLElement;
  private breadSparkline: HTMLElement;
  private unrestValue: HTMLElement;
  private unrestFill: HTMLElement;
  private actionsPips: HTMLElement;
  private muteBtn: HTMLButtonElement;
  private titleMuteBtn: HTMLButtonElement;

  // Right dock elements
  private briefText: HTMLElement;
  private inspectorBox: HTMLElement;
  private actionsList: HTMLElement;
  private proposalsList: HTMLElement;
  private votePreviewBox: HTMLElement;
  private callVoteBtn: HTMLButtonElement;
  private chronicleList: HTMLElement;

  // Gameover elements
  private endingBadge: HTMLElement;
  private endingTitle: HTMLElement;
  private endingSummary: HTMLElement;
  private endingStats: HTMLElement;
  private endingChart: HTMLElement;

  constructor(sim: EstatesSimulation, sound: SoundController) {
    this.sim = sim;
    this.sound = sound;

    this.titleOverlay = document.getElementById('title-overlay')!;
    this.hudRoot = document.getElementById('hud-root')!;
    this.gameoverOverlay = document.getElementById('gameover-overlay')!;
    this.flashOverlay = document.getElementById('engraving-flash')!;
    this.flashTitle = document.getElementById('flash-title')!;
    this.flashSubtitle = document.getElementById('flash-subtitle')!;
    this.flashDetail = document.getElementById('flash-detail')!;

    this.sessionLabel = document.getElementById('hud-session')!;
    this.ruleBadge = document.getElementById('hud-rule-badge')!;
    this.treasuryValue = document.getElementById('hud-treasury-val')!;
    this.treasuryFill = document.getElementById('hud-treasury-fill')!;
    this.breadValue = document.getElementById('hud-bread-val')!;
    this.breadSparkline = document.getElementById('hud-bread-chart')!;
    this.unrestValue = document.getElementById('hud-unrest-val')!;
    this.unrestFill = document.getElementById('hud-unrest-fill')!;
    this.actionsPips = document.getElementById('hud-actions-pips')!;
    this.muteBtn = document.getElementById('hud-mute-btn') as HTMLButtonElement;
    this.titleMuteBtn = document.getElementById('title-mute-btn') as HTMLButtonElement;

    this.briefText = document.getElementById('dock-brief')!;
    this.inspectorBox = document.getElementById('dock-inspector')!;
    this.actionsList = document.getElementById('dock-actions')!;
    this.proposalsList = document.getElementById('dock-proposals')!;
    this.votePreviewBox = document.getElementById('dock-vote-preview')!;
    this.callVoteBtn = document.getElementById('btn-call-vote') as HTMLButtonElement;
    this.chronicleList = document.getElementById('dock-chronicle')!;

    this.endingBadge = document.getElementById('ending-badge')!;
    this.endingTitle = document.getElementById('ending-title')!;
    this.endingSummary = document.getElementById('ending-summary')!;
    this.endingStats = document.getElementById('ending-stats')!;
    this.endingChart = document.getElementById('ending-chart')!;

    this.bindStaticControls();
    this.bindSimEvents();
    this.render(this.sim.getSnapshot());
  }

  private bindStaticControls(): void {
    const startBtn = document.getElementById('btn-start-game') as HTMLButtonElement;
    const restartBtn = document.getElementById('btn-restart-game') as HTMLButtonElement;

    startBtn.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.play('gavel_strike', 0.85);
      this.sim.startNewGame();
    });

    restartBtn.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.play('gavel_strike', 0.85);
      this.hideFlash();
      this.sim.startNewGame();
    });

    const toggleMute = () => {
      this.sound.unlockAndStartBgm();
      const muted = this.sound.toggleMute();
      this.updateMuteLabels(muted);
    };
    this.muteBtn.addEventListener('click', toggleMute);
    this.titleMuteBtn.addEventListener('click', toggleMute);
    this.updateMuteLabels(this.sound.isMuted());

    this.callVoteBtn.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.play('gavel_strike', 0.85);
      this.sound.play('assembly_murmur', 0.55);
      this.sim.callVote(this.selectedProposalId);
    });

    this.flashOverlay.addEventListener('click', () => {
      this.hideFlash();
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', (snap) => this.render(snap));
    this.sim.on('actionPerformed', ({ actionId }) => {
      if (actionId === 'moderate_truce') {
        this.sound.play('quill_scratch', 0.82);
      } else {
        this.sound.play('wax_seal', 0.72);
      }
    });
    this.sim.on('voteResolved', ({ tally }) => {
      this.sound.play(tally.passed ? 'wax_seal' : 'alarm_bell', 0.78);
    });
    this.sim.on('reformFlash', (ev) => {
      this.showEngravingFlash(ev);
    });
    this.sim.on('communeEscalated', () => {
      this.sound.play('alarm_bell', 0.75);
    });
    this.sim.on('gameOver', (snap) => {
      if (snap.ending === 'compromise') {
        this.sound.play('reform_chime', 0.9);
        this.sound.play('quill_scratch', 0.85);
      } else {
        this.sound.play('alarm_bell', 0.9);
      }
    });
  }

  private updateMuteLabels(muted: boolean): void {
    const label = muted ? 'Sound: Off' : 'Sound: On';
    this.muteBtn.textContent = muted ? 'Muted' : 'Audio';
    this.muteBtn.setAttribute('aria-pressed', String(muted));
    this.titleMuteBtn.textContent = label;
    this.titleMuteBtn.setAttribute('aria-pressed', String(muted));
  }

  private showEngravingFlash(ev: ReformFlashEvent): void {
    this.sound.play('quill_scratch', 0.95);
    if (!ev.isCrisis) {
      this.sound.play('reform_chime', 0.82);
    }
    this.flashTitle.textContent = ev.title;
    this.flashSubtitle.textContent = ev.subtitle;
    this.flashDetail.textContent = ev.detail;
    this.flashOverlay.classList.toggle('is-crisis', Boolean(ev.isCrisis));
    this.flashOverlay.classList.remove('active');
    void this.flashOverlay.offsetWidth; // trigger ink-wash keyframe replay
    this.flashOverlay.classList.add('active');

    if (this.flashTimer !== null) {
      window.clearTimeout(this.flashTimer);
    }
    this.flashTimer = window.setTimeout(() => {
      this.hideFlash();
    }, 3400);
  }

  private hideFlash(): void {
    if (this.flashTimer !== null) {
      window.clearTimeout(this.flashTimer);
      this.flashTimer = null;
    }
    this.flashOverlay.classList.remove('active');
  }

  public render(snap: GameSnapshot): void {
    this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
    this.hudRoot.classList.toggle('hidden', snap.screen !== 'playing');
    this.gameoverOverlay.classList.toggle('hidden', snap.screen !== 'gameover');

    if (snap.screen === 'playing') {
      this.renderTopBar(snap);
      this.renderInspector(snap);
      this.renderActions(snap);
      this.renderProposals(snap);
      this.renderChronicle(snap);
    } else if (snap.screen === 'gameover') {
      this.renderGameOver(snap);
    }
  }

  private renderTopBar(snap: GameSnapshot): void {
    this.sessionLabel.textContent = `${snap.monthLabel} · Session ${snap.session}/${snap.maxSessions}`;

    if (snap.votingRule === 'order') {
      this.ruleBadge.textContent = 'By Order (2-to-1)';
      this.ruleBadge.className = 'rule-badge rule-order';
    } else {
      this.ruleBadge.textContent = 'By Head (1,200)';
      this.ruleBadge.className = 'rule-badge rule-head';
    }

    this.treasuryValue.textContent = `${snap.treasury}`;
    this.treasuryFill.style.width = `${snap.treasury}%`;
    this.treasuryFill.classList.toggle('danger', snap.treasury <= 20);

    this.breadValue.textContent = `${snap.breadPrice}s`;
    this.breadSparkline.innerHTML = this.buildBreadSvg(snap.breadHistory, 74, 24);

    this.unrestValue.textContent = `${snap.unrest}%`;
    this.unrestFill.style.width = `${snap.unrest}%`;
    this.unrestFill.classList.toggle('danger', snap.unrest >= 70);

    this.actionsPips.textContent = `Actions: ${snap.actionsLeft}/${snap.maxActions}`;
    this.briefText.textContent = snap.historicalBrief;
  }

  private renderInspector(snap: GameSnapshot): void {
    if (snap.selectedEstate === 'crown') {
      this.inspectorBox.innerHTML = `
        <div class="insp-head"><strong>Royal Dais · The Crown</strong><span class="insp-tag">Truce ${snap.truceMomentum}%</span></div>
        <div class="insp-body">Debt nears default. Moderate envoys can broker a constitutional compromise without locking out the Third Estate.</div>
      `;
      return;
    }

    const id: EstateId = snap.selectedEstate ?? 'commons';
    const st = snap.estates[id];
    const communeNote =
      st.communeDeputies > 0
        ? ` · <span class="text-crimson">${st.communeDeputies} in Commune</span>`
        : '';

    this.inspectorBox.innerHTML = `
      <div class="insp-head">
        <strong>${st.name}: ${st.title}</strong>
        <span class="insp-tag">${st.deputies - st.communeDeputies} Seats</span>
      </div>
      <div class="insp-body">${st.populationShare}${communeNote} · Reform Support <b>${st.reformSupport}%</b></div>
    `;
  }

  private renderActions(snap: GameSnapshot): void {
    this.actionsList.innerHTML = '';
    const disabled = snap.actionsLeft <= 0;

    for (const act of ACTIONS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'parchment-btn action-btn';
      btn.disabled = disabled;
      btn.innerHTML = `
        <span class="btn-title">${act.shortLabel}</span>
        <span class="btn-meta">${act.effectsSummary}</span>
      `;
      btn.title = act.description;
      btn.addEventListener('click', () => {
        this.sound.unlockAndStartBgm();
        this.sound.play('paper_click', 0.65);
        this.sim.performAction(act.id as ActionId);
      });
      this.actionsList.appendChild(btn);
    }
  }

  private renderProposals(snap: GameSnapshot): void {
    // If selected proposal is already passed (vote_by_head or universal_land_tax), auto-pick an unpassed one
    if (
      (this.selectedProposalId === 'vote_by_head' ||
        this.selectedProposalId === 'universal_land_tax') &&
      snap.passedProposals.includes(this.selectedProposalId)
    ) {
      const next = PROPOSALS.find((p) => !snap.passedProposals.includes(p.id));
      if (next) this.selectedProposalId = next.id;
    }

    this.proposalsList.innerHTML = '';
    for (const prop of PROPOSALS) {
      const alreadyPassed =
        (prop.id === 'vote_by_head' || prop.id === 'universal_land_tax') &&
        snap.passedProposals.includes(prop.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'proposal-tab' +
        (this.selectedProposalId === prop.id ? ' selected' : '') +
        (alreadyPassed ? ' passed' : '');
      btn.disabled = alreadyPassed;
      btn.innerHTML = `
        <span class="prop-name">${prop.shortLabel}${alreadyPassed ? ' ✓' : ''}</span>
        <span class="prop-cat">${prop.category}</span>
      `;
      btn.addEventListener('click', () => {
        this.sound.unlockAndStartBgm();
        this.sound.play('paper_click', 0.6);
        this.selectedProposalId = prop.id;
        this.renderProposals(this.sim.getSnapshot());
      });
      this.proposalsList.appendChild(btn);
    }

    const activeProp = PROPOSALS.find((p) => p.id === this.selectedProposalId)!;
    const tally = this.sim.previewVote(activeProp.id);
    const verdictClass = tally.passed ? 'verdict-pass' : 'verdict-fail';
    const verdictText = tally.passed ? 'PROJECTED TO PASS' : 'PROJECTED TO FAIL';

    const ruleSummary =
      tally.rule === 'order'
        ? `By Order: <b>${tally.ordersFor} Aye</b> – <b>${tally.ordersAgainst} Nay</b> (Estates)`
        : `By Head: <b>${tally.headsFor} Aye</b> – <b>${tally.headsAgainst} Nay</b> (Deputies)`;

    this.votePreviewBox.innerHTML = `
      <div class="vote-title-row">
        <strong>${activeProp.name}</strong>
        <span class="verdict-pill ${verdictClass}">${verdictText}</span>
      </div>
      <div class="vote-desc">${activeProp.description}</div>
      <div class="vote-tally-row">${ruleSummary}</div>
      <div class="vote-breakdown">
        <span>I. Clergy: <b>${tally.estateVotes.clergy.estateAye ? 'Aye' : 'Nay'}</b> (${tally.estateVotes.clergy.forDeputies})</span>
        <span>II. Nobles: <b>${tally.estateVotes.nobility.estateAye ? 'Aye' : 'Nay'}</b> (${tally.estateVotes.nobility.forDeputies})</span>
        <span>III. Commons: <b>${tally.estateVotes.commons.estateAye ? 'Aye' : 'Nay'}</b> (${tally.estateVotes.commons.forDeputies})</span>
      </div>
      <div class="vote-outcome-hint">${tally.passed ? activeProp.passSummary : activeProp.failSummary}</div>
    `;

    this.callVoteBtn.textContent = `Call Ballot · End Session ${snap.session}`;
  }

  private renderChronicle(snap: GameSnapshot): void {
    this.chronicleList.innerHTML = '';
    for (const entry of snap.chronicle.slice(0, 3)) {
      const div = document.createElement('div');
      div.className = `chron-item tone-${entry.tone}`;
      div.innerHTML = `<strong>${entry.headline}</strong> <span>${entry.detail}</span>`;
      this.chronicleList.appendChild(div);
    }
  }

  private renderGameOver(snap: GameSnapshot): void {
    const isVictory = snap.ending === 'compromise';
    this.endingBadge.textContent = isVictory ? 'CONSTITUTIONAL VICTORY' : 'HISTORICAL CRISIS';
    this.endingBadge.className = isVictory ? 'ending-badge victory' : 'ending-badge defeat';
    this.endingTitle.textContent = snap.endingTitle;
    this.endingSummary.textContent = snap.endingSummary;

    this.endingStats.innerHTML = `
      <div class="end-stat"><span>Royal Treasury</span><strong>${snap.treasury} / 100</strong></div>
      <div class="end-stat"><span>Bread Price</span><strong>${snap.breadPrice} sous</strong></div>
      <div class="end-stat"><span>Paris Unrest</span><strong>${snap.unrest}%</strong></div>
      <div class="end-stat"><span>Chronicler Score</span><strong>${snap.score}</strong></div>
    `;
    this.endingChart.innerHTML = `
      <div class="chart-caption">Paris 4-lb Loaf Price Curve (Spring–Summer 1789, in sous)</div>
      ${this.buildBreadSvg(snap.breadHistory, 340, 74)}
    `;
  }

  private buildBreadSvg(history: number[], width: number, height: number): string {
    const pts = history.length > 1 ? history : [10, history[0] ?? 12];
    const minVal = 6;
    const maxVal = 24;
    const padX = 4;
    const padY = 4;
    const innerW = width - padX * 2;
    const innerH = height - padY * 2;

    const coords = pts.map((val, idx) => {
      const x = padX + (idx / Math.max(1, pts.length - 1)) * innerW;
      const norm = (Math.max(minVal, Math.min(maxVal, val)) - minVal) / (maxVal - minVal);
      const y = padY + (1 - norm) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    const lastVal = pts[pts.length - 1];
    const stroke = lastVal >= 15 ? '#8e1c1c' : lastVal <= 10 ? '#2b593c' : '#5a3a1e';
    const lastPair = coords[coords.length - 1].split(',');

    return `
      <svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" class="bread-svg" aria-hidden="true">
        <line x1="${padX}" y1="${(height * 0.5).toFixed(1)}" x2="${width - padX}" y2="${(height * 0.5).toFixed(1)}" stroke="rgba(74,52,32,0.22)" stroke-dasharray="3,2" stroke-width="1"/>
        <polyline fill="none" stroke="${stroke}" stroke-width="2" points="${coords.join(' ')}" />
        <circle cx="${lastPair[0]}" cy="${lastPair[1]}" r="3" fill="${stroke}" />
      </svg>
    `;
  }
}
