import { gameAudio } from './audio';
import { CRISIS_TURNS, INITIAL_STATE } from './data/crises';
import { MAP_REGIONS } from './data/mapRegions';
import { AtlasRenderer } from './render/atlasRenderer';
import type { CrisisOption, CrisisTurn, RegionStatus, SimulationState } from './types';

function buildInitialRegions(): Record<string, RegionStatus> {
  const map: Record<string, RegionStatus> = {};
  for (const r of MAP_REGIONS) {
    map[r.id] = r.initialStatus;
  }
  return map;
}

class CompromiseLineGame {
  public state: SimulationState;
  private renderer: AtlasRenderer;
  private paused = false;
  private lastTs = 0;
  private rafId = 0;

  // DOM references
  private canvasEl: HTMLCanvasElement;
  private timelineEl: HTMLElement;
  private tensionValueEl: HTMLElement;
  private tensionFillEl: HTMLElement;
  private unityValueEl: HTMLElement;
  private partyLabelEl: HTMLElement;
  private muteBtn: HTMLButtonElement;
  private muteIconEl: HTMLElement;
  private analystPaneEl: HTMLElement;
  private titleOverlayEl: HTMLElement;
  private summaryOverlayEl: HTMLElement;
  private startBtn: HTMLButtonElement;
  private replayBtn: HTMLButtonElement;
  private summaryStatsEl: HTMLElement;
  private summaryLedgerEl: HTMLElement;
  private summarySynthesisEl: HTMLElement;

  constructor() {
    this.canvasEl = this.mustGet<HTMLCanvasElement>('atlas-canvas');
    this.timelineEl = this.mustGet<HTMLElement>('timeline-stepper');
    this.tensionValueEl = this.mustGet<HTMLElement>('tension-value');
    this.tensionFillEl = this.mustGet<HTMLElement>('tension-fill');
    this.unityValueEl = this.mustGet<HTMLElement>('unity-value');
    this.partyLabelEl = this.mustGet<HTMLElement>('party-label');
    this.muteBtn = this.mustGet<HTMLButtonElement>('mute-btn');
    this.muteIconEl = this.mustGet<HTMLElement>('mute-icon');
    this.analystPaneEl = this.mustGet<HTMLElement>('analyst-pane');
    this.titleOverlayEl = this.mustGet<HTMLElement>('title-overlay');
    this.summaryOverlayEl = this.mustGet<HTMLElement>('summary-overlay');
    this.startBtn = this.mustGet<HTMLButtonElement>('start-btn');
    this.replayBtn = this.mustGet<HTMLButtonElement>('replay-btn');
    this.summaryStatsEl = this.mustGet<HTMLElement>('summary-stats');
    this.summaryLedgerEl = this.mustGet<HTMLElement>('summary-ledger');
    this.summarySynthesisEl = this.mustGet<HTMLElement>('summary-synthesis');

    this.renderer = new AtlasRenderer(this.canvasEl);
    this.state = this.createFreshState('title');

    this.bindEvents();
    this.handleResize();
    this.syncUI();
    this.syncMuteIcon();
    this.registerWindowHandle();

    // Ensure crisp text once OFL Spectral fonts finish loading
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        this.renderer.render(this.state, this.getCurrentFocusRegions());
      });
    }

    this.lastTs = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private mustGet<T extends HTMLElement>(id: string): T {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing required element #${id}`);
    return el as T;
  }

  private createFreshState(screen: 'title' | 'playing'): SimulationState {
    return {
      screen,
      turnIndex: 0,
      year: CRISIS_TURNS[0].year,
      phase: 'deciding',
      freeSeats: INITIAL_STATE.freeSeats,
      slaveSeats: INITIAL_STATE.slaveSeats,
      tension: INITIAL_STATE.tension,
      partyUnity: INITIAL_STATE.partyUnity,
      partyLabel: INITIAL_STATE.partyLabel,
      lineStatus: 'none',
      bleedingKansas: false,
      dredScottRipple: false,
      regions: buildInitialRegions(),
      selectedOptionId: null,
      history: [],
      score: 0,
      lives: 1,
      player: { role: 'Senate Historical Analyst' },
    };
  }

  private bindEvents(): void {
    window.addEventListener('resize', () => this.handleResize());

    this.startBtn.addEventListener('click', () => this.start());
    this.replayBtn.addEventListener('click', () => this.restart());

    this.muteBtn.addEventListener('click', () => {
      gameAudio.toggleMute();
      this.syncMuteIcon();
      gameAudio.playClick();
    });

    // Pointer hover & tap on map canvas to inspect regions
    this.canvasEl.addEventListener('pointermove', (e) => {
      const reg = this.renderer.hitTestRegion(e.clientX, e.clientY);
      this.renderer.hoveredRegionId = reg ? reg.id : null;
    });

    this.canvasEl.addEventListener('pointerleave', () => {
      this.renderer.hoveredRegionId = null;
    });

    this.canvasEl.addEventListener('pointerdown', (e) => {
      gameAudio.unlockAndStartBgm();
      const reg = this.renderer.hitTestRegion(e.clientX, e.clientY);
      this.renderer.selectedRegionId =
        reg && this.renderer.selectedRegionId !== reg.id ? reg.id : null;
      if (reg) gameAudio.playClick();
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.key === 'm' || e.key === 'M') {
        gameAudio.toggleMute();
        this.syncMuteIcon();
        return;
      }

      if (this.state.screen === 'title') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.start();
        }
        return;
      }

      if (this.state.screen === 'gameover') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.restart();
        }
        return;
      }

      if (this.state.phase === 'deciding') {
        if (e.key === '1') this.chooseOption(0);
        else if (e.key === '2') this.chooseOption(1);
        else if (e.key === '3') this.chooseOption(2);
      } else if (this.state.phase === 'impact') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.nextTurn();
        }
      }
    });
  }

  private handleResize(): void {
    const parent = this.canvasEl.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      this.renderer.resize(rect.width, rect.height);
    }
  }

  private getCurrentTurn(): CrisisTurn {
    return CRISIS_TURNS[Math.min(this.state.turnIndex, CRISIS_TURNS.length - 1)];
  }

  private getCurrentFocusRegions(): string[] {
    if (this.state.screen !== 'playing') return [];
    return this.getCurrentTurn().focusRegions;
  }

  public start(): void {
    gameAudio.unlockAndStartBgm();
    gameAudio.playPaper();
    this.state = this.createFreshState('playing');
    this.renderer.selectedRegionId = null;
    this.renderer.triggerSeatTransition(this.state.freeSeats, this.state.slaveSeats);
    this.titleOverlayEl.classList.add('hidden');
    this.summaryOverlayEl.classList.add('hidden');
    this.syncUI();
  }

  public restart(): void {
    gameAudio.unlockAndStartBgm();
    gameAudio.playPaper();
    this.state = this.createFreshState('playing');
    this.renderer.selectedRegionId = null;
    this.renderer.triggerSeatTransition(this.state.freeSeats, this.state.slaveSeats);
    this.titleOverlayEl.classList.add('hidden');
    this.summaryOverlayEl.classList.add('hidden');
    this.syncUI();
  }

  public chooseOption(index: number): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'deciding') return;
    const turn = this.getCurrentTurn();
    const opt = turn.options[index];
    if (!opt) return;

    gameAudio.unlockAndStartBgm();
    const oldFree = this.state.freeSeats;
    const oldSlave = this.state.slaveSeats;

    // Apply Senate & metric updates
    this.state.freeSeats = opt.freeSeats;
    this.state.slaveSeats = opt.slaveSeats;
    this.state.tension = Math.max(0, Math.min(100, this.state.tension + opt.tensionDelta));
    this.state.partyUnity = Math.max(0, Math.min(100, this.state.partyUnity + opt.unityDelta));
    this.state.partyLabel = opt.partyLabel;
    this.state.lineStatus = opt.lineStatus;
    this.state.bleedingKansas = Boolean(opt.bleedingKansas);
    this.state.dredScottRipple = Boolean(opt.dredScottRipple);
    this.state.selectedOptionId = opt.id;
    this.state.phase = 'impact';

    // Apply territorial map updates
    for (const [regId, status] of Object.entries(opt.regionUpdates)) {
      this.state.regions[regId] = status;
    }

    // Score tracks completed crises + historical insight bonus
    this.state.score += opt.isHistorical ? 200 : 150;

    this.state.history.push({
      year: turn.year,
      crisisTitle: turn.title,
      optionLabel: opt.label,
      isHistorical: opt.isHistorical,
      freeSeats: this.state.freeSeats,
      slaveSeats: this.state.slaveSeats,
      tension: this.state.tension,
      partyUnity: this.state.partyUnity,
    });

    // Audio & animation feedback
    this.renderer.triggerSeatTransition(oldFree, oldSlave);
    gameAudio.playGavel();
    if (opt.lineStatus === 'repealed' || opt.lineStatus === 'struck_down') {
      gameAudio.playCrack();
    } else if (opt.tensionDelta >= 16) {
      gameAudio.playTension();
    }

    this.syncUI();
  }

  public nextTurn(): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'impact') return;
    gameAudio.playPaper();

    if (this.state.turnIndex >= CRISIS_TURNS.length - 1) {
      this.state.screen = 'gameover';
      this.renderSummaryModal();
      this.summaryOverlayEl.classList.remove('hidden');
      this.syncUI();
      return;
    }

    const oldFree = this.state.freeSeats;
    const oldSlave = this.state.slaveSeats;

    this.state.turnIndex += 1;
    const next = this.getCurrentTurn();
    this.state.year = next.year;
    this.state.phase = 'deciding';
    this.state.selectedOptionId = null;

    // Advance baseline historical state admissions between crises
    this.state.freeSeats = next.entryFreeSeats;
    this.state.slaveSeats = next.entrySlaveSeats;
    if (next.entryRegionUpdates) {
      for (const [regId, status] of Object.entries(next.entryRegionUpdates)) {
        this.state.regions[regId] = status;
      }
    }

    this.renderer.selectedRegionId = null;
    this.renderer.triggerSeatTransition(oldFree, oldSlave);
    this.syncUI();
  }

  private syncMuteIcon(): void {
    const muted = gameAudio.isMuted();
    this.muteIconEl.innerHTML = muted
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
    this.muteBtn.setAttribute('aria-pressed', String(muted));
  }

  private syncUI(): void {
    // 1. Timeline stepper
    this.timelineEl.innerHTML = '';
    CRISIS_TURNS.forEach((turn, idx) => {
      const pill = document.createElement('span');
      pill.className = 'step-pill';
      if (this.state.screen === 'gameover' || idx < this.state.turnIndex) {
        pill.classList.add('done');
      } else if (this.state.screen === 'playing' && idx === this.state.turnIndex) {
        pill.classList.add('active');
      }
      pill.textContent = String(turn.year);
      this.timelineEl.appendChild(pill);
    });

    // 2. Metrics
    this.tensionValueEl.textContent = `${this.state.tension}%`;
    this.tensionFillEl.style.width = `${this.state.tension}%`;
    this.unityValueEl.textContent = `${this.state.partyUnity}%`;
    this.partyLabelEl.textContent = this.state.partyLabel;

    // 3. Analyst Panel (visible only during active play so modals never overlap underlying DOM)
    const showPanel = this.state.screen === 'playing';
    const wasHidden = this.analystPaneEl.classList.contains('hidden');
    this.analystPaneEl.classList.toggle('hidden', !showPanel);
    if (wasHidden !== !showPanel) {
      requestAnimationFrame(() => this.handleResize());
    }
    if (!showPanel) return;

    const turn = this.getCurrentTurn();
    if (this.state.phase === 'deciding') {
      this.renderDecisionPanel(turn);
    } else {
      const chosen =
        turn.options.find((o) => o.id === this.state.selectedOptionId) ?? turn.options[0];
      this.renderImpactPanel(turn, chosen);
    }
  }

  private renderDecisionPanel(turn: CrisisTurn): void {
    this.analystPaneEl.innerHTML = '';

    if (turn.eraBridge) {
      const bridge = document.createElement('div');
      bridge.className = 'era-bridge';
      bridge.textContent = turn.eraBridge;
      this.analystPaneEl.appendChild(bridge);
    }

    const header = document.createElement('div');
    header.className = 'crisis-header';
    header.innerHTML = `
      <div class="crisis-year-row">
        <span class="crisis-year">${turn.year} CRISIS</span>
        <span class="crisis-step-count">Turn ${this.state.turnIndex + 1} of ${CRISIS_TURNS.length}</span>
      </div>
      <h2 class="crisis-title">${turn.title}</h2>
    `;
    this.analystPaneEl.appendChild(header);

    const dilemma = document.createElement('p');
    dilemma.className = 'crisis-dilemma';
    dilemma.textContent = turn.dilemma;
    this.analystPaneEl.appendChild(dilemma);

    const blocs = document.createElement('div');
    blocs.className = 'blocs-strip';
    turn.blocs.forEach((b) => {
      const row = document.createElement('div');
      row.className = 'bloc-row';
      row.innerHTML = `<span class="bloc-pill ${b.color}">${b.bloc}</span><span>${b.stance}</span>`;
      blocs.appendChild(row);
    });
    this.analystPaneEl.appendChild(blocs);

    const list = document.createElement('div');
    list.className = 'options-list';
    turn.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `option-btn${opt.isHistorical ? ' historical' : ''}`;
      btn.innerHTML = `
        <div class="option-top">
          <span class="option-label">${idx + 1}. ${opt.label}</span>
          <span class="option-tag">${opt.tag}</span>
        </div>
        <span class="option-summary">${opt.summary}</span>
      `;
      btn.addEventListener('click', () => this.chooseOption(idx));
      list.appendChild(btn);
    });
    this.analystPaneEl.appendChild(list);
  }

  private renderImpactPanel(turn: CrisisTurn, opt: CrisisOption): void {
    this.analystPaneEl.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'crisis-header';
    header.innerHTML = `
      <div class="crisis-year-row">
        <span class="crisis-year">${turn.year} VOTE RECORDED</span>
        <span class="crisis-step-count">Turn ${this.state.turnIndex + 1} of ${CRISIS_TURNS.length}</span>
      </div>
      <h2 class="crisis-title">${opt.label}</h2>
    `;
    this.analystPaneEl.appendChild(header);

    // Regional Congressional Vote Tally
    const northTot = Math.max(1, opt.vote.yeaNorth + opt.vote.nayNorth);
    const southTot = Math.max(1, opt.vote.yeaSouth + opt.vote.naySouth);
    const nYeaPct = Math.round((opt.vote.yeaNorth / northTot) * 100);
    const sYeaPct = Math.round((opt.vote.yeaSouth / southTot) * 100);

    const voteCard = document.createElement('div');
    voteCard.className = 'vote-card';
    voteCard.innerHTML = `
      <div class="vote-header">
        <span>Regional Senate Tally</span>
        <span class="vote-badge ${opt.vote.passed ? 'passed' : 'blocked'}">
          ${opt.vote.passed ? 'PASSED' : 'DEADLOCK / BLOCKED'}
        </span>
      </div>
      <div class="vote-bar-wrap">
        <div class="vote-bar-row">
          <span class="vote-bar-label">North</span>
          <div class="vote-bar-track">
            <div class="vote-yea" style="width:${nYeaPct}%"></div>
            <div class="vote-nay" style="width:${100 - nYeaPct}%"></div>
          </div>
          <span class="vote-nums">${opt.vote.yeaNorth}Y · ${opt.vote.nayNorth}N</span>
        </div>
        <div class="vote-bar-row">
          <span class="vote-bar-label">South</span>
          <div class="vote-bar-track">
            <div class="vote-yea" style="width:${sYeaPct}%"></div>
            <div class="vote-nay" style="width:${100 - sYeaPct}%"></div>
          </div>
          <span class="vote-nums">${opt.vote.yeaSouth}Y · ${opt.vote.naySouth}N</span>
        </div>
      </div>
    `;
    this.analystPaneEl.appendChild(voteCard);

    const impactBox = document.createElement('div');
    impactBox.className = 'impact-box';
    impactBox.innerHTML = `
      <div class="impact-heading">Immediate Consequence</div>
      <p class="impact-text">${opt.outcomeText}</p>
    `;
    this.analystPaneEl.appendChild(impactBox);

    const histNote = document.createElement('div');
    histNote.className = 'history-note';
    histNote.innerHTML = `<strong>Historical Impact:</strong> ${opt.historicalNote}`;
    this.analystPaneEl.appendChild(histNote);

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.id = 'next-turn-btn';
    nextBtn.className = 'primary-btn';
    nextBtn.textContent =
      this.state.turnIndex >= CRISIS_TURNS.length - 1
        ? 'View 1860 Final Report →'
        : `Advance to ${CRISIS_TURNS[this.state.turnIndex + 1].year} →`;
    nextBtn.addEventListener('click', () => this.nextTurn());
    this.analystPaneEl.appendChild(nextBtn);
  }

  private renderSummaryModal(): void {
    const histCount = this.state.history.filter((h) => h.isHistorical).length;
    this.summaryStatsEl.innerHTML = `
      <div class="stat-card">
        <span class="stat-kicker">Final Senate</span>
        <span class="stat-big">${this.state.freeSeats} Free · ${this.state.slaveSeats} Slave</span>
      </div>
      <div class="stat-card">
        <span class="stat-kicker">Sectional Tension</span>
        <span class="stat-big">${this.state.tension}%</span>
      </div>
      <div class="stat-card">
        <span class="stat-kicker">Party Outcome</span>
        <span class="stat-big">${this.state.partyUnity}% Unity</span>
      </div>
    `;

    this.summaryLedgerEl.innerHTML = '';
    for (const rec of this.state.history) {
      const row = document.createElement('div');
      row.className = 'ledger-row';
      row.innerHTML = `
        <span class="ledger-year">${rec.year}</span>
        <span class="ledger-choice">${rec.optionLabel}</span>
        <span class="ledger-tag">${rec.isHistorical ? 'Historical' : 'Counterfactual'}</span>
      `;
      this.summaryLedgerEl.appendChild(row);
    }

    this.summarySynthesisEl.textContent =
      `You matched ${histCount} of ${CRISIS_TURNS.length} historical outcomes (${this.state.partyLabel}). ` +
      'From 1820 to 1860, western expansion steadily eroded the 36°30\' geographic compromise line and Free–Slave Senate parity. Once the Kansas-Nebraska Act and Dred Scott ruling removed congressional compromise tools, national parties fractured into four regional blocs—making the 1860 election the breaking point of the Union.';
  }

  public sim(seconds: number): void {
    const steps = Math.max(1, Math.round(seconds * 60));
    const dt = seconds / steps;
    for (let i = 0; i < steps; i++) {
      this.renderer.step(dt);
    }
    this.renderer.render(this.state, this.getCurrentFocusRegions());
  }

  public pause(): void {
    this.paused = true;
  }

  public resume(): void {
    this.paused = false;
    this.lastTs = performance.now();
  }

  private loop = (ts: number): void => {
    const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
    this.lastTs = ts;
    if (!this.paused) {
      this.renderer.step(dt);
      this.renderer.render(this.state, this.getCurrentFocusRegions());
    }
    this.rafId = requestAnimationFrame(this.loop);
  };

  private registerWindowHandle(): void {
    const self = this;
    window.game = {
      get state() {
        return self.state;
      },
      sim: (s: number) => self.sim(s),
      pause: () => self.pause(),
      resume: () => self.resume(),
      start: () => self.start(),
      chooseOption: (i: number) => self.chooseOption(i),
      nextTurn: () => self.nextTurn(),
      restart: () => self.restart(),
    };
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new CompromiseLineGame();
});
