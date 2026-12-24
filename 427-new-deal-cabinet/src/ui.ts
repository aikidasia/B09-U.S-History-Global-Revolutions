import { PROGRAM_MAP, PROGRAMS } from './data';
import { computeProjection, getSpentBudget } from './simulation';
import type { GameState, ProgramId } from './types';

export interface UICallbacks {
  onStartGame: () => void;
  onRestartGame: () => void;
  onSetAllocation: (id: ProgramId, level: number) => void;
  onEnactQuarter: () => void;
  onResolveEvent: (choiceIndex: number) => void;
  onToggleMute: () => boolean;
}

interface GaugeDef {
  id: 'bank' | 'unemp' | 'power' | 'debt';
  label: string;
  /** Arc SVG segments (red, gold, green) left-to-right from -90deg to +90deg */
  arcOrder: 'lowBad' | 'highBad';
}

const GAUGES: GaugeDef[] = [
  { id: 'bank', label: 'BANK STABILITY', arcOrder: 'lowBad' },
  { id: 'unemp', label: 'UNEMPLOYMENT', arcOrder: 'highBad' },
  { id: 'power', label: 'RURAL POWER', arcOrder: 'lowBad' },
  { id: 'debt', label: 'PUBLIC DEBT', arcOrder: 'highBad' },
];

function buildGaugeSvg(arcOrder: 'lowBad' | 'highBad', id: string): string {
  // Semicircle center (60, 56), radius 44, from (-90deg -> x=16,y=56) to (+90deg -> x=104,y=56)
  // Split into 3 colored zones: left 35%, middle 30%, right 35%
  // Angles in math radians from left (PI) to right (0):
  // P0 = (16, 56) [180 deg]
  // P1 = 180 - 63 = 117 deg -> x = 60 + 44*cos(117) = 40.0, y = 56 - 44*sin(117) = 16.8
  // P2 = 180 - 117 = 63 deg -> x = 60 + 44*cos(63) = 80.0, y = 56 - 44*sin(63) = 16.8
  // P3 = (104, 56) [0 deg]
  const cLeft = arcOrder === 'lowBad' ? '#B9312A' : '#2E6B4F';
  const cMid = '#D4A13A';
  const cRight = arcOrder === 'lowBad' ? '#2E6B4F' : '#B9312A';

  return `
    <svg class="gauge-svg" viewBox="0 0 120 64" aria-hidden="true">
      <path d="M 16 56 A 44 44 0 0 1 40 16.8" fill="none" stroke="${cLeft}" stroke-width="9" />
      <path d="M 40 16.8 A 44 44 0 0 1 80 16.8" fill="none" stroke="${cMid}" stroke-width="9" />
      <path d="M 80 16.8 A 44 44 0 0 1 104 56" fill="none" stroke="${cRight}" stroke-width="9" />
      <path d="M 16 56 A 44 44 0 0 1 104 56" fill="none" stroke="#142233" stroke-width="1.5" />
      <line x1="60" y1="12" x2="60" y2="18" stroke="#142233" stroke-width="2" />
      <line x1="25" y1="36" x2="30" y2="39" stroke="#142233" stroke-width="1.5" />
      <line x1="95" y1="36" x2="90" y2="39" stroke="#142233" stroke-width="1.5" />
      <g class="gauge-needle" id="needle-${id}" style="transform: rotate(0deg);">
        <polygon points="57.8,56 62.2,56 60,15" fill="#142233" />
        <circle cx="60" cy="56" r="5.5" fill="#D4A13A" stroke="#142233" stroke-width="2" />
      </g>
    </svg>
  `;
}

export class BoardUI {
  private root: HTMLElement;
  private cb: UICallbacks;
  private openDossierId: ProgramId | 'guide' | null = null;
  private isMuted = false;
  private isTouch = false;

  constructor(root: HTMLElement, cb: UICallbacks, initialMuted: boolean) {
    this.root = root;
    this.cb = cb;
    this.isMuted = initialMuted;
    this.isTouch = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    this.mountSkeleton();
  }

  private mountSkeleton(): void {
    this.root.innerHTML = `
      <header id="top-bar" class="interactive hidden">
        <div class="brand-cluster">
          <div class="quarter-badge" id="ui-quarter">Q1 1933</div>
          <div class="term-sub" id="ui-turn-sub">TURN 1 / 12</div>
        </div>
        <div class="status-strip">
          <div class="pill-meter">
            <span class="pill-label">COURT &amp; TRUST</span>
            <span id="ui-pol-val">60%</span>
          </div>
          <div class="fdic-badge danger" id="ui-fdic-badge">FDIC RISK: HIGH</div>
        </div>
        <div class="header-actions">
          <button type="button" class="icon-btn" id="btn-guide" title="Cabinet Briefing">BRIEF</button>
          <button type="button" class="icon-btn" id="btn-mute" title="Toggle Sound">${this.isMuted ? 'SOUND: OFF' : 'SOUND: ON'}</button>
        </div>
      </header>

      <div id="middle-stage" class="hidden">
        <div id="ticker-banner"></div>
      </div>

      <section id="cabinet-console" class="hidden">
        <div id="gauges-row">
          ${GAUGES.map(
            (g) => `
            <div class="gauge-card interactive" data-gauge="${g.id}">
              <div class="gauge-header">
                <span class="gauge-title">${g.label}</span>
                <span class="gauge-lamp" id="lamp-${g.id}"></span>
              </div>
              <div class="gauge-svg-wrap">
                ${buildGaugeSvg(g.arcOrder, g.id)}
              </div>
              <div class="gauge-readout-row">
                <span class="gauge-val" id="val-${g.id}">0%</span>
                <span class="gauge-delta flat" id="delta-${g.id}">+0%</span>
              </div>
            </div>
          `
          ).join('')}
        </div>

        <div id="allocator-deck" class="interactive">
          ${PROGRAMS.map(
            (p) => `
            <div class="program-card cat-${p.category}" id="card-${p.id}">
              <div class="prog-top">
                <span class="prog-r-tag">${p.category}</span>
                <button type="button" class="prog-info-btn" data-info="${p.id}" aria-label="Info about ${p.acronym}">?</button>
              </div>
              <div class="prog-name-row">
                <span class="prog-acronym">${p.acronym}</span>
                <span class="prog-cost" id="lvl-${p.id}">LVL 0/4</span>
              </div>
              <div class="prog-role">${p.shortRole}</div>
              <div class="dial-controls">
                <button type="button" class="dial-step-btn" data-dec="${p.id}" aria-label="Decrease ${p.acronym}">−</button>
                <div class="notch-bar" id="notches-${p.id}">
                  ${[1, 2, 3, 4]
                    .map(
                      (n) =>
                        `<button type="button" class="notch-seg" data-set="${p.id}" data-val="${n}" aria-label="Set ${p.acronym} to ${n}"></button>`
                    )
                    .join('')}
                </div>
                <button type="button" class="dial-step-btn" data-inc="${p.id}" aria-label="Increase ${p.acronym}">+</button>
              </div>
            </div>
          `
          ).join('')}

          <div class="enact-panel">
            <div class="budget-readout">
              <div class="budget-label">FEDERAL BUDGET</div>
              <div class="budget-num" id="ui-budget-num">9 / 12</div>
              <div class="budget-sub" id="ui-budget-sub">3 units reserve</div>
            </div>
            <button type="button" id="enact-btn">ENACT QUARTER</button>
          </div>
        </div>
      </section>

      <div id="title-modal" class="modal-backdrop">
        <div class="poster-card">
          <div class="poster-kicker">WASHINGTON, D.C. • MARCH 1933</div>
          <h1 class="poster-title">NEW DEAL CABINET</h1>
          <p class="poster-lead">
            Take command of the Federal Recovery Board across 12 quarters (1933–1936).
            Balance <strong>Relief</strong> (CCC, WPA), <strong>Recovery</strong> (TVA), and
            <strong>Reform</strong> (FDIC, Social Security) while navigating Supreme Court checks and Dust Bowl crises.
          </p>
          <div class="crisis-chips">
            <div class="crisis-chip">
              <div class="c-val">25.0%</div>
              <div class="c-lbl">Unemployment</div>
            </div>
            <div class="crisis-chip">
              <div class="c-val">32%</div>
              <div class="c-lbl">Bank Stability</div>
            </div>
            <div class="crisis-chip">
              <div class="c-val">10%</div>
              <div class="c-lbl">Rural Power</div>
            </div>
          </div>
          <button type="button" class="cta-primary" id="btn-start-game">ENTER CABINET</button>
          <div class="best-score-line" id="ui-best-score"></div>
        </div>
      </div>

      <div id="event-modal" class="modal-backdrop hidden">
        <div class="poster-card" id="event-card-inner"></div>
      </div>

      <div id="dossier-modal" class="modal-backdrop hidden">
        <div class="poster-card" id="dossier-card-inner"></div>
      </div>

      <div id="gameover-modal" class="modal-backdrop hidden">
        <div class="poster-card" id="gameover-card-inner"></div>
      </div>
    `;

    this.bindEvents();
  }

  private bindEvents(): void {
    this.root.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('#btn-start-game')) {
        this.cb.onStartGame();
        return;
      }
      if (target.closest('#btn-restart-game')) {
        this.cb.onRestartGame();
        return;
      }
      if (target.closest('#enact-btn')) {
        this.cb.onEnactQuarter();
        return;
      }
      if (target.closest('#btn-mute')) {
        this.isMuted = this.cb.onToggleMute();
        const btn = this.root.querySelector('#btn-mute');
        if (btn) btn.textContent = this.isMuted ? 'SOUND: OFF' : 'SOUND: ON';
        return;
      }
      if (target.closest('#btn-guide')) {
        this.openDossierId = 'guide';
        this.renderDossierModal();
        return;
      }
      if (target.closest('#btn-close-dossier')) {
        this.openDossierId = null;
        this.renderDossierModal();
        return;
      }

      const infoBtn = target.closest('[data-info]') as HTMLElement | null;
      if (infoBtn) {
        this.openDossierId = infoBtn.dataset.info as ProgramId;
        this.renderDossierModal();
        return;
      }

      const decBtn = target.closest('[data-dec]') as HTMLElement | null;
      if (decBtn) {
        const id = decBtn.dataset.dec as ProgramId;
        const cur = Number(decBtn.dataset.cur ?? '0');
        this.cb.onSetAllocation(id, cur - 1);
        return;
      }

      const incBtn = target.closest('[data-inc]') as HTMLElement | null;
      if (incBtn) {
        const id = incBtn.dataset.inc as ProgramId;
        const cur = Number(incBtn.dataset.cur ?? '0');
        this.cb.onSetAllocation(id, cur + 1);
        return;
      }

      const segBtn = target.closest('[data-set]') as HTMLElement | null;
      if (segBtn) {
        const id = segBtn.dataset.set as ProgramId;
        const val = Number(segBtn.dataset.val ?? '0');
        const cur = Number(segBtn.dataset.cur ?? '0');
        // Tapping the currently selected highest notch drops it by 1 so 0 is easy to reach
        this.cb.onSetAllocation(id, val === cur ? val - 1 : val);
        return;
      }

      const choiceBtn = target.closest('[data-choice]') as HTMLElement | null;
      if (choiceBtn) {
        const idx = Number(choiceBtn.dataset.choice ?? '0');
        this.cb.onResolveEvent(idx);
        return;
      }
    });
  }

  private lastState: GameState | null = null;

  private syncHudVisibility(): void {
    const topBar = this.root.querySelector('#top-bar') as HTMLElement | null;
    const middleStage = this.root.querySelector('#middle-stage') as HTMLElement | null;
    const consoleEl = this.root.querySelector('#cabinet-console') as HTMLElement | null;
    if (!topBar || !middleStage || !consoleEl) return;

    const modalOpen =
      !this.lastState ||
      this.lastState.screen !== 'playing' ||
      Boolean(this.lastState.activeEvent) ||
      Boolean(this.openDossierId);

    topBar.classList.toggle('hidden', modalOpen);
    middleStage.classList.toggle('hidden', modalOpen);
    consoleEl.classList.toggle('hidden', modalOpen);
  }

  private renderDossierModal(): void {
    const modal = this.root.querySelector('#dossier-modal') as HTMLElement;
    const inner = this.root.querySelector('#dossier-card-inner') as HTMLElement;
    if (!this.openDossierId) {
      modal.classList.add('hidden');
      this.syncHudVisibility();
      return;
    }

    if (this.openDossierId === 'guide') {
      const ctrlHint = this.isTouch
        ? 'Tap − / + or dial notches to allocate the 3 R’s, then tap ENACT QUARTER.'
        : 'Click − / + or notches (or press keys 1–5 & Left/Right, Enter to Enact).';
      inner.innerHTML = `
        <div class="poster-kicker">FEDERAL RECOVERY DIRECTIVE</div>
        <h2 class="dispatch-title">THE 3 R’S CABINET BRIEFING</h2>
        <div class="dossier-grid">
          <div class="dossier-box">
            <strong>RELIEF (CCC &amp; WPA):</strong> Immediate jobs &amp; Dust Bowl conservation. Cuts Unemployment rapidly and calms protests.
          </div>
          <div class="dossier-box">
            <strong>RECOVERY (TVA):</strong> Hydroelectric dams &amp; steel bridges. Drives Rural Electrification and builds lasting structural job gains.
          </div>
          <div class="dossier-box">
            <strong>REFORM (FDIC &amp; SSA):</strong> Deposit insurance &amp; Social Security. <em>Skipping FDIC risks fresh Bank Runs that wipe out recovery gains!</em>
          </div>
          <div class="dossier-box">
            <strong>GOAL (Q4 1936):</strong> Finish all 12 quarters with Unemployment ≤ 12.5% and Bank Stability ≥ 60% without hitting 0% Banks, 100% Debt, or 0% Court Standing.
          </div>
        </div>
        <p class="dispatch-body" style="font-size:13px; margin-bottom:12px;">${ctrlHint}</p>
        <button type="button" class="cta-primary" id="btn-close-dossier">RETURN TO BOARD</button>
      `;
    } else {
      const prog = PROGRAM_MAP[this.openDossierId];
      inner.innerHTML = `
        <div class="poster-kicker">${prog.category} AGENCY DOSSIER</div>
        <h2 class="dispatch-title">${prog.acronym} — ${prog.fullName}</h2>
        <div class="dossier-grid">
          <div class="dossier-box">
            <strong>1930s HISTORY:</strong> ${prog.historicalNote}
          </div>
          <div class="dossier-box">
            <strong>BOARD EFFECT:</strong> ${prog.mechanicalNote}
          </div>
        </div>
        <button type="button" class="cta-primary" id="btn-close-dossier">CLOSE DOSSIER</button>
      `;
    }
    modal.classList.remove('hidden');
    this.syncHudVisibility();
  }

  render(state: GameState): void {
    this.lastState = state;
    const titleModal = this.root.querySelector('#title-modal') as HTMLElement;
    const eventModal = this.root.querySelector('#event-modal') as HTMLElement;
    const gameoverModal = this.root.querySelector('#gameover-modal') as HTMLElement;

    const isTitle = state.screen === 'title';
    const isGameover = state.screen === 'gameover';

    titleModal.classList.toggle('hidden', !isTitle);
    gameoverModal.classList.toggle('hidden', !isGameover);
    this.syncHudVisibility();

    const bestEl = this.root.querySelector('#ui-best-score');
    if (bestEl) {
      bestEl.textContent = state.bestScore > 0 ? `BEST CABINET SCORE: ${state.bestScore}` : 'SURVIVE 1933–1936 • PROTECT BANKS & JOBS';
    }

    if (isTitle) return;

    const proj = computeProjection(state);
    const spent = getSpentBudget(state.allocations);
    const remaining = state.budgetCap - spent;

    // Header
    const qEl = this.root.querySelector('#ui-quarter');
    const tEl = this.root.querySelector('#ui-turn-sub');
    const polEl = this.root.querySelector('#ui-pol-val');
    const fdicBadge = this.root.querySelector('#ui-fdic-badge') as HTMLElement;

    if (qEl) qEl.textContent = `Q${state.quarter} ${state.year}`;
    if (tEl) tEl.textContent = `TURN ${Math.min(state.turn, state.maxTurns)} / ${state.maxTurns}`;
    if (polEl) {
      const pd = proj.deltas.politicalCapital;
      const sign = pd >= 0 ? `+${pd}` : `${pd}`;
      polEl.textContent = `${state.metrics.politicalCapital}% (${sign})`;
    }
    if (fdicBadge) {
      fdicBadge.className = 'fdic-badge';
      if (proj.bankRunRisk === 'CRITICAL') {
        fdicBadge.classList.add('danger');
        fdicBadge.textContent = 'BANK RUN RISK: CRITICAL';
      } else if (proj.bankRunRisk === 'ELEVATED') {
        fdicBadge.classList.add('warn');
        fdicBadge.textContent = 'BANK RUN RISK: ELEVATED';
      } else {
        fdicBadge.classList.add('safe');
        fdicBadge.textContent = 'FDIC DEPOSITS INSURED';
      }
    }

    // Ticker
    const tickerEl = this.root.querySelector('#ticker-banner') as HTMLElement;
    if (tickerEl) {
      tickerEl.textContent = state.ticker;
      tickerEl.className = state.tickerTone === 'alert' ? 'alert' : state.tickerTone === 'good' ? 'good' : '';
    }

    // 4 Analog Gauges (needle angle from -88deg to +88deg)
    this.updateGauge(
      'bank',
      state.metrics.bankStability,
      `${state.metrics.bankStability}%`,
      proj.deltas.bankStability,
      (v) => -88 + (v / 100) * 176,
      state.metrics.bankStability >= 65 ? 'green' : state.metrics.bankStability < 35 ? 'danger' : 'warn',
      proj.deltas.bankStability > 0 ? 'pos' : proj.deltas.bankStability < 0 ? 'neg' : 'flat',
      '%'
    );

    this.updateGauge(
      'unemp',
      state.metrics.unemployment,
      `${state.metrics.unemployment.toFixed(1)}%`,
      proj.deltas.unemployment,
      (v) => -88 + (Math.min(30, v) / 30) * 176,
      state.metrics.unemployment <= 12 ? 'green' : state.metrics.unemployment >= 20 ? 'danger' : 'warn',
      proj.deltas.unemployment < 0 ? 'pos' : proj.deltas.unemployment > 0 ? 'neg' : 'flat',
      '%',
      true
    );

    this.updateGauge(
      'power',
      state.metrics.ruralPower,
      `${state.metrics.ruralPower}%`,
      proj.deltas.ruralPower,
      (v) => -88 + (v / 100) * 176,
      state.metrics.ruralPower >= 60 ? 'green' : state.metrics.ruralPower < 25 ? 'danger' : 'warn',
      proj.deltas.ruralPower > 0 ? 'pos' : proj.deltas.ruralPower < 0 ? 'neg' : 'flat',
      '%'
    );

    this.updateGauge(
      'debt',
      state.metrics.publicDebt,
      `${state.metrics.publicDebt}%`,
      proj.deltas.publicDebt,
      (v) => -88 + (v / 100) * 176,
      state.metrics.publicDebt <= 60 ? 'green' : state.metrics.publicDebt >= 80 ? 'danger' : 'warn',
      proj.deltas.publicDebt <= 0 ? 'pos' : proj.deltas.publicDebt >= 6 ? 'neg' : 'flat',
      '%'
    );

    // 5 Alphabet Agency Dials
    for (const p of PROGRAMS) {
      const lvl = state.allocations[p.id];
      const card = this.root.querySelector(`#card-${p.id}`) as HTMLElement;
      const lvlEl = this.root.querySelector(`#lvl-${p.id}`);
      const decBtn = this.root.querySelector(`[data-dec="${p.id}"]`) as HTMLButtonElement;
      const incBtn = this.root.querySelector(`[data-inc="${p.id}"]`) as HTMLButtonElement;

      if (lvlEl) lvlEl.textContent = `LVL ${lvl}/4`;
      if (card) {
        card.classList.toggle('fdic-warning', p.id === 'fdic' && proj.bankRunRisk === 'CRITICAL');
      }
      if (decBtn) {
        decBtn.dataset.cur = String(lvl);
        decBtn.disabled = lvl <= 0 || Boolean(state.activeEvent) || isGameover;
      }
      if (incBtn) {
        incBtn.dataset.cur = String(lvl);
        incBtn.disabled = lvl >= p.maxLevel || remaining <= 0 || Boolean(state.activeEvent) || isGameover;
      }

      const segs = this.root.querySelectorAll(`[data-set="${p.id}"]`);
      segs.forEach((seg) => {
        const el = seg as HTMLButtonElement;
        const segVal = Number(el.dataset.val ?? '0');
        el.dataset.cur = String(lvl);
        el.classList.toggle('active', segVal <= lvl);
        el.disabled = Boolean(state.activeEvent) || isGameover;
      });
    }

    // Budget & Enact button
    const bNum = this.root.querySelector('#ui-budget-num');
    const bSub = this.root.querySelector('#ui-budget-sub');
    const enactBtn = this.root.querySelector('#enact-btn') as HTMLButtonElement;
    if (bNum) bNum.textContent = `${spent} / ${state.budgetCap}`;
    if (bSub) {
      bSub.textContent =
        remaining === 0 ? 'Full allocation active' : `${remaining} reserve (eases debt)`;
    }
    if (enactBtn) {
      enactBtn.disabled = Boolean(state.activeEvent) || isGameover;
      enactBtn.textContent = state.turn === state.maxTurns ? 'FINAL QUARTER' : `ENACT Q${state.quarter}`;
    }

    // Telegraph Dispatch Event Modal
    if (state.activeEvent && !isGameover) {
      const ev = state.activeEvent;
      const evInner = this.root.querySelector('#event-card-inner') as HTMLElement;
      const sealClass =
        ev.tone === 'court' ? 'court' : ev.tone === 'dust' ? 'dust' : ev.tone === 'opportunity' ? 'opportunity' : '';
      evInner.innerHTML = `
        <div class="dispatch-seal ${sealClass}">${ev.seal}</div>
        <h2 class="dispatch-title">${ev.title}</h2>
        <p class="dispatch-body">${ev.body}</p>
        <div class="dispatch-choices">
          ${ev.choices
            .map(
              (c, idx) => `
            <button type="button" class="choice-btn" data-choice="${idx}">
              <div class="choice-title">${c.label}</div>
              <div class="choice-desc">${c.description}</div>
            </button>
          `
            )
            .join('')}
        </div>
      `;
      eventModal.classList.remove('hidden');
    } else {
      eventModal.classList.add('hidden');
    }

    // End-of-Term Summary Modal
    if (isGameover) {
      const goInner = this.root.querySelector('#gameover-card-inner') as HTMLElement;
      goInner.innerHTML = `
        <div class="poster-kicker">${state.victory ? '1936 TERM COMPLETE' : 'FEDERAL EMERGENCY REPORT'}</div>
        <div class="grade-circle">${state.grade}</div>
        <h2 class="poster-title" style="font-size:28px;">${state.endTitle}</h2>
        <p class="poster-lead">${state.endReason}</p>
        <div class="summary-stats">
          <div class="summary-stat"><span>Unemployment</span><span>${state.metrics.unemployment.toFixed(1)}%</span></div>
          <div class="summary-stat"><span>Bank Stability</span><span>${state.metrics.bankStability}%</span></div>
          <div class="summary-stat"><span>Rural Power</span><span>${state.metrics.ruralPower}%</span></div>
          <div class="summary-stat"><span>Public Debt</span><span>${state.metrics.publicDebt}%</span></div>
          <div class="summary-stat"><span>Cabinet Score</span><span>${state.score}</span></div>
          <div class="summary-stat"><span>Best Score</span><span>${state.bestScore}</span></div>
        </div>
        <button type="button" class="cta-primary" id="btn-restart-game">NEW TERM (1933)</button>
      `;
    }
  }

  private updateGauge(
    id: string,
    val: number,
    displayVal: string,
    delta: number,
    angleFn: (v: number) => number,
    lampState: 'green' | 'warn' | 'danger',
    deltaClass: 'pos' | 'neg' | 'flat',
    unit: string,
    isDecimal = false
  ): void {
    const needle = this.root.querySelector(`#needle-${id}`) as HTMLElement | null;
    const lamp = this.root.querySelector(`#lamp-${id}`) as HTMLElement | null;
    const valEl = this.root.querySelector(`#val-${id}`) as HTMLElement | null;
    const deltaEl = this.root.querySelector(`#delta-${id}`) as HTMLElement | null;

    const deg = Math.max(-88, Math.min(88, angleFn(val)));
    if (needle) needle.style.transform = `rotate(${deg.toFixed(1)}deg)`;
    if (lamp) lamp.className = `gauge-lamp ${lampState}`;
    if (valEl) valEl.textContent = displayVal;
    if (deltaEl) {
      const sign = delta > 0 ? '+' : '';
      const formatted = isDecimal ? `${sign}${delta.toFixed(1)}${unit}` : `${sign}${delta}${unit}`;
      deltaEl.textContent = formatted;
      deltaEl.className = `gauge-delta ${deltaClass}`;
    }
  }
}
