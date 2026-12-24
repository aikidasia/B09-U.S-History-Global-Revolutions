import { CAMPAIGN_TURNS } from './events';
import type { DispatchItem, GameState, MeterDelta } from './types';

export interface UICallbacks {
  onStart: () => void;
  onRestart: () => void;
  onToggleMute: () => boolean;
  onInspectDispatch: (id: string | null) => void;
  onChoosePolicy: (dispatchId: string, choiceId: string) => void;
  onIssueEarlyProclamation: () => void;
}

export class WarRoomUI {
  private cb: UICallbacks;
  private toastTimer: number | null = null;
  private deltaTimers: number[] = [];

  private titleOverlay: HTMLElement;
  private hudTop: HTMLElement;
  private hudBottom: HTMLElement;
  private deskDock: HTMLElement;
  private dispatchTray: HTMLElement;
  private statusStrip: HTMLElement;
  private timelineTrack: HTMLElement;
  private timelineDate: HTMLElement;
  private timelinePhase: HTMLElement;
  private btnProclamation: HTMLButtonElement;
  private btnMute: HTMLButtonElement;
  private toastBanner: HTMLElement;

  // Dispatch modal
  private modalBackdrop: HTMLElement;
  private dispatchModal: HTMLElement;
  private modalMeta: HTMLElement;
  private modalTitle: HTMLElement;
  private modalBody: HTMLElement;
  private modalHint: HTMLElement;
  private choicesList: HTMLElement;

  // Debrief modal
  private debriefBackdrop: HTMLElement;
  private debriefKicker: HTMLElement;
  private debriefTitle: HTMLElement;
  private debriefSummary: HTMLElement;
  private debriefStats: HTMLElement;
  private debriefLogList: HTMLElement;

  constructor(cb: UICallbacks) {
    this.cb = cb;

    this.titleOverlay = this.req('title-overlay');
    this.hudTop = this.req('hud-top');
    this.hudBottom = this.req('hud-bottom');
    this.deskDock = this.req('desk-dock');
    this.dispatchTray = this.req('dispatch-tray');
    this.statusStrip = this.req('status-strip');
    this.timelineTrack = this.req('timeline-track');
    this.timelineDate = this.req('timeline-date');
    this.timelinePhase = this.req('timeline-phase');
    this.btnProclamation = this.req('btn-proclamation') as HTMLButtonElement;
    this.btnMute = this.req('btn-mute') as HTMLButtonElement;
    this.toastBanner = this.req('toast-banner');

    this.modalBackdrop = this.req('dispatch-modal-backdrop');
    this.dispatchModal = this.req('dispatch-modal');
    this.modalMeta = this.req('modal-meta');
    this.modalTitle = this.req('modal-title');
    this.modalBody = this.req('modal-body');
    this.modalHint = this.req('modal-hint');
    this.choicesList = this.req('choices-list');

    this.debriefBackdrop = this.req('debrief-backdrop');
    this.debriefKicker = this.req('debrief-kicker');
    this.debriefTitle = this.req('debrief-title');
    this.debriefSummary = this.req('debrief-summary');
    this.debriefStats = this.req('debrief-stats');
    this.debriefLogList = this.req('debrief-log-list');

    this.bindEvents();
  }

  private req(id: string): HTMLElement {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing required DOM element: #${id}`);
    return el;
  }

  private bindEvents(): void {
    this.req('btn-start').addEventListener('click', () => this.cb.onStart());
    this.req('btn-restart').addEventListener('click', () => this.cb.onRestart());
    this.req('modal-close').addEventListener('click', () => this.cb.onInspectDispatch(null));

    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop) {
        this.cb.onInspectDispatch(null);
      }
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.cb.onToggleMute();
      this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
    });

    this.btnProclamation.addEventListener('click', () => {
      this.cb.onIssueEarlyProclamation();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.modalBackdrop.classList.contains('hidden')) {
        this.cb.onInspectDispatch(null);
      }
    });
  }

  public syncMuteButton(muted: boolean): void {
    this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
  }

  public showToast(title: string, body: string, delta: MeterDelta): void {
    this.toastBanner.innerHTML = `<strong>${this.escape(title)}</strong>${this.escape(body)}`;
    this.toastBanner.classList.add('show');
    this.statusStrip.style.display = 'none';
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove('show');
      this.statusStrip.style.display = '';
    }, 3600);

    // Animate meter deltas
    for (const t of this.deltaTimers) window.clearTimeout(t);
    this.deltaTimers = [];

    const showDelta = (id: string, val: number | undefined, invertGood = false, isUsct = false) => {
      const el = document.getElementById(id);
      if (!el || !val) return;
      const sign = val > 0 ? '+' : '';
      el.textContent = isUsct ? `${sign}${val.toLocaleString()}` : `${sign}${val}%`;
      const isGood = invertGood ? val < 0 : val > 0;
      el.className = `meter-delta show ${isGood ? 'good' : 'bad'}`;
      const timer = window.setTimeout(() => {
        el.classList.remove('show');
      }, 2400);
      this.deltaTimers.push(timer);
    };

    showDelta('delta-cabinet', delta.cabinet);
    showDelta('delta-border', delta.borderCoalition);
    showDelta('delta-euro', delta.euroRisk, true);
    showDelta('delta-treasury', delta.treasury);
    showDelta('delta-usct', delta.usct, false, true);
  }

  public render(state: GameState): void {
    const isTitle = state.screen === 'title';
    const isPlaying = state.screen === 'playing';
    const isGameOver = state.screen === 'gameover';

    const uiRoot = document.getElementById('ui-root');
    const modalActive =
      isGameOver || (isPlaying && state.inspectedDispatchId !== null);
    if (uiRoot) {
      uiRoot.classList.toggle('modal-open', modalActive);
    }

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.hudTop.classList.toggle('hidden', isTitle);
    this.hudBottom.classList.toggle('hidden', isTitle);
    this.deskDock.classList.toggle('hidden', !isPlaying);
    this.debriefBackdrop.classList.toggle('hidden', !isGameOver);

    if (!isTitle) {
      this.renderMeters(state);
      this.renderStatusStrip(state);
      this.renderTimeline(state);
    }

    if (isPlaying) {
      this.renderDispatchTray(state);
      this.renderInspectionModal(state);
    } else {
      this.modalBackdrop.classList.add('hidden');
    }

    if (isGameOver) {
      this.renderDebrief(state);
    }
  }

  private renderMeters(state: GameState): void {
    const m = state.meters;
    this.setMeter('cabinet', m.cabinet, `${m.cabinet}%`, m.cabinet <= 25 ? '#d94848' : '#e8c37c', m.cabinet <= 25);
    this.setMeter('border', m.borderCoalition, `${m.borderCoalition}%`, m.borderCoalition < 35 ? '#d94848' : '#65b8c9', m.borderCoalition < 35);
    this.setMeter('euro', m.euroRisk, `${m.euroRisk}%`, m.euroRisk >= 65 ? '#d94848' : m.euroRisk >= 45 ? '#e09b3d' : '#4db380', m.euroRisk >= 70);
    this.setMeter('treasury', m.treasury, `${m.treasury}%`, m.treasury < 25 ? '#d94848' : '#c99d56', m.treasury < 25);

    const usctPct = Math.min(100, Math.round((m.usct / 200000) * 100));
    this.setMeter('usct', usctPct, m.usct.toLocaleString(), '#59c98f', false);
  }

  private setMeter(key: string, pct: number, text: string, color: string, danger: boolean): void {
    const valEl = document.getElementById(`val-${key}`);
    const fillEl = document.getElementById(`fill-${key}`);
    const cardEl = document.getElementById(`meter-${key}`);
    if (valEl) valEl.textContent = text;
    if (fillEl) {
      fillEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;
      fillEl.style.backgroundColor = color;
    }
    if (cardEl) {
      cardEl.classList.toggle('danger', danger);
    }
  }

  private renderStatusStrip(state: GameState): void {
    if (state.screen !== 'playing') {
      this.statusStrip.innerHTML = '';
      return;
    }
    const pills: string[] = [];
    if (state.emancipationIssued) {
      const timingLabel =
        state.emancipationTiming === 'post_antietam'
          ? 'Emancipation Active • Europe Deterred'
          : state.emancipationTiming === 'early'
            ? 'Emancipation Active (Issued Early)'
            : 'Limited Emancipation Active';
      pills.push(`<div class="status-pill victory-ready">★ ${timingLabel}</div>`);
    } else if (state.victoryMomentum) {
      pills.push(`<div class="status-pill victory-ready">★ Antietam Victory Momentum — Proclamation Window Open</div>`);
    } else {
      pills.push(`<div class="status-pill">Review ${state.activeDispatches.length} incoming ${state.activeDispatches.length === 1 ? 'dispatch' : 'dispatches'} below or click glowing map hubs</div>`);
    }

    if (state.meters.borderCoalition < 35) {
      pills.push(`<div class="status-pill crisis">⚠ Border Coalition Fracture Risk</div>`);
    } else if (state.meters.euroRisk >= 70) {
      pills.push(`<div class="status-pill crisis">⚠ European Recognition Imminent</div>`);
    }

    this.statusStrip.innerHTML = pills.join('');
  }

  private renderDispatchTray(state: GameState): void {
    this.dispatchTray.innerHTML = '';
    for (const d of state.activeDispatches) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dispatch-card ${d.kind}`;
      const badge =
        d.kind === 'cable'
          ? '⚡ DIPLOMATIC CABLE'
          : d.kind === 'crisis'
            ? '⚠ EMERGENCY WIRE'
            : '✉ CABINET DISPATCH';
      btn.innerHTML = `
        <div class="dispatch-kicker">
          <span>${badge}</span>
          <span>${this.escape(d.originLabel)}</span>
        </div>
        <div class="dispatch-title">${this.escape(d.title)}</div>
        <div class="dispatch-teaser">${this.escape(d.teaser)}</div>
        <div class="dispatch-cta">Inspect &amp; Decide →</div>
      `;
      btn.addEventListener('click', () => this.cb.onInspectDispatch(d.id));
      this.dispatchTray.appendChild(btn);
    }
  }

  private renderInspectionModal(state: GameState): void {
    const dispatch: DispatchItem | undefined = state.activeDispatches.find(
      (d) => d.id === state.inspectedDispatchId
    );
    if (!dispatch) {
      this.modalBackdrop.classList.add('hidden');
      return;
    }

    this.modalBackdrop.classList.remove('hidden');
    this.dispatchModal.className = `dispatch-modal ${dispatch.kind}`;
    this.modalMeta.textContent = `${dispatch.date} • ${dispatch.originLabel} • ${dispatch.sender}`;
    this.modalTitle.textContent = dispatch.title;
    this.modalBody.textContent = dispatch.body;
    this.modalHint.textContent = dispatch.advisorNote;

    this.choicesList.innerHTML = '';
    for (const choice of dispatch.choices) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      const tagsHtml = choice.tags
        .map((t) => `<span class="tag">${this.escape(t)}</span>`)
        .join('');
      btn.innerHTML = `
        <div class="choice-label">${this.escape(choice.label)}</div>
        <div class="choice-desc">${this.escape(choice.description)}</div>
        <div class="choice-tags">${tagsHtml}</div>
      `;
      btn.addEventListener('click', () => this.cb.onChoosePolicy(dispatch.id, choice.id));
      this.choicesList.appendChild(btn);
    }
  }

  private renderTimeline(state: GameState): void {
    this.timelineDate.textContent = state.dateLabel;
    this.timelinePhase.textContent = state.phaseTitle;

    this.timelineTrack.innerHTML = '';
    for (const turn of CAMPAIGN_TURNS) {
      const node = document.createElement('div');
      const isDone = turn.index < state.turnIndex;
      const isActive = turn.index === state.turnIndex;
      const isEmancipated = state.emancipationTurn === turn.index;
      node.className = `timeline-node${isDone ? ' done' : ''}${isActive ? ' active' : ''}${isEmancipated ? ' emancipated' : ''}`;
      node.title = `${turn.date} — ${turn.phaseTitle}`;
      const yearLabel =
        turn.index === 0
          ? '1861'
          : turn.index === 2
            ? '1862'
            : turn.index === 5
              ? '1863'
              : turn.index === 8
                ? '1864'
                : turn.index === 9
                  ? "NOV '64"
                  : '';
      node.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-year">${yearLabel}</div>
      `;
      this.timelineTrack.appendChild(node);
    }

    // Early/Strategic Proclamation button visibility
    if (state.emancipationIssued) {
      this.btnProclamation.style.display = 'inline-flex';
      this.btnProclamation.className = 'proclamation-action-btn issued';
      this.btnProclamation.textContent = '✓ Proclaimed';
      this.btnProclamation.disabled = true;
    } else if (state.turnIndex >= 2 && state.turnIndex <= 5) {
      this.btnProclamation.style.display = 'inline-flex';
      this.btnProclamation.disabled = false;
      if (state.victoryMomentum) {
        this.btnProclamation.className = 'proclamation-action-btn ready';
        this.btnProclamation.textContent = '★ Issue Proclamation';
      } else {
        this.btnProclamation.className = 'proclamation-action-btn';
        this.btnProclamation.textContent = 'Proclaim Early (Risky)';
      }
    } else {
      this.btnProclamation.style.display = 'none';
    }
  }

  private renderDebrief(state: GameState): void {
    const m = state.meters;
    const isWin = state.outcome === 'victory';

    this.debriefKicker.className = `debrief-kicker${isWin ? ' win' : ''}`;
    this.debriefKicker.textContent = isWin
      ? 'HISTORICAL VICTORY • 1861–1864'
      : 'CAMPAIGN COLLAPSE • ' + state.dateLabel;

    if (isWin) {
      const timingNote =
        state.emancipationTiming === 'post_antietam'
          ? 'By timing the Emancipation Proclamation after Antietam, you transformed the war into a decisive anti-slavery crusade that deterred Britain and France.'
          : state.emancipationIssued
            ? 'Though emancipation sparked early domestic turbulence, your Cabinet weathered the storm and kept European powers at bay.'
            : 'You preserved the Union through 1864, though hesitating on full emancipation limited USCT recruitment and left abolition unfinished.';
      this.debriefTitle.textContent =
        m.usct >= 150000
          ? 'Union & Emancipation Triumphant'
          : 'Union Preserved Through 1864';
      this.debriefSummary.textContent = `${timingNote} Nearly ${m.usct.toLocaleString()} United States Colored Troops strengthened Union lines while European recognition risk ended at ${m.euroRisk}%.`;
    } else if (state.outcome === 'euro_recognition') {
      this.debriefTitle.textContent = 'Britain & France Recognize the Confederacy';
      this.debriefSummary.textContent =
        'European Recognition Risk reached 100%. Driven by cotton shortages and diplomatic friction without a decisive post-victory Emancipation Proclamation to rally European abolitionists, London and Paris intervened to break the Union blockade.';
    } else {
      this.debriefTitle.textContent = 'Wartime Cabinet Coalition Collapsed';
      this.debriefSummary.textContent =
        'Cabinet Support fell to 0%. Mounting border-state political fractures, domestic unrest, and wartime financing disputes shattered the Union coalition before the 1864 mandate could be secured.';
    }

    const timingGrade =
      state.emancipationTiming === 'post_antietam'
        ? 'Post-Antietam'
        : state.emancipationTiming === 'early'
          ? 'Premature'
          : state.emancipationTiming === 'narrow'
            ? 'Limited'
            : 'Not Issued';

    this.debriefStats.innerHTML = `
      <div class="debrief-stat">
        <div class="debrief-stat-label">USCT Enlisted</div>
        <div class="debrief-stat-val">${m.usct.toLocaleString()}</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Euro Risk</div>
        <div class="debrief-stat-val">${m.euroRisk}%</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Proclamation</div>
        <div class="debrief-stat-val">${timingGrade}</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Policy Score</div>
        <div class="debrief-stat-val">${state.score}</div>
      </div>
    `;

    this.debriefLogList.innerHTML = state.history
      .map(
        (h) =>
          `<li><strong>${this.escape(h.date)}:</strong> ${this.escape(h.summary)}</li>`
      )
      .join('');
  }

  private escape(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
