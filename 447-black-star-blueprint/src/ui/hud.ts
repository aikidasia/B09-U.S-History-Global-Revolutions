import { gameAudio } from '../audio';
import { isNonAlignedBalanced, REGIONS, TERM_DATES } from '../data/gameData';
import type { GameEngine } from '../sim/engine';
import type { NodeId, SimState } from '../types';

export class HudController {
  private engine: GameEngine;
  private toastTimer: number | null = null;

  // Cached DOM references
  private topHud = document.getElementById('top-hud')!;
  private bottomBar = document.getElementById('bottom-bar')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnAdvance = document.getElementById('btn-advance-term') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private hudDate = document.getElementById('hud-date')!;
  private hudTerm = document.getElementById('hud-term')!;
  private valTreasury = document.getElementById('val-treasury')!;
  private valGrowth = document.getElementById('val-growth')!;
  private barGrowth = document.getElementById('bar-growth')!;
  private valDebt = document.getElementById('val-debt')!;
  private barDebt = document.getElementById('bar-debt')!;
  private valPower = document.getElementById('val-power')!;
  private valEdu = document.getElementById('val-edu')!;
  private valAlign = document.getElementById('val-align')!;

  private pillTreasury = document.getElementById('pill-treasury')!;
  private pillDebt = document.getElementById('pill-debt')!;
  private pillPower = document.getElementById('pill-power')!;
  private pillEdu = document.getElementById('pill-edu')!;
  private pillAlign = document.getElementById('pill-align')!;

  private toastEl = document.getElementById('term-toast')!;

  private inspectorPanel = document.getElementById('inspector-panel')!;
  private inspTitle = document.getElementById('insp-title')!;
  private inspStage = document.getElementById('insp-stage')!;
  private inspDesc = document.getElementById('insp-desc')!;
  private inspStats = document.getElementById('insp-stats')!;
  private inspActions = document.getElementById('insp-actions')!;
  private btnCloseInsp = document.getElementById('btn-close-insp') as HTMLButtonElement;

  private eventModal = document.getElementById('event-modal')!;
  private evtKicker = document.getElementById('evt-kicker')!;
  private evtTitle = document.getElementById('evt-title')!;
  private evtDesc = document.getElementById('evt-desc')!;
  private evtChoices = document.getElementById('evt-choices')!;

  private helpModal = document.getElementById('help-modal')!;
  private btnCloseHelp = document.getElementById('btn-close-help') as HTMLButtonElement;
  private btnHelpOk = document.getElementById('btn-help-ok') as HTMLButtonElement;

  private endModal = document.getElementById('end-modal')!;
  private endKicker = document.getElementById('end-kicker')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private endStats = document.getElementById('end-stats')!;
  private btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;

  private quickPills = Array.from(document.querySelectorAll<HTMLButtonElement>('.quick-pill'));

  constructor(engine: GameEngine) {
    this.engine = engine;
    this.bindEvents();
    this.render(this.engine.state);
  }

  public enableStartButton(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Begin 1957 Development';
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      void gameAudio.initOnGesture();
      this.engine.startNewGame();
    });

    this.btnAdvance.addEventListener('click', () => {
      void gameAudio.initOnGesture();
      this.engine.advanceTerm();
    });

    this.btnCloseInsp.addEventListener('click', () => {
      this.engine.selectNode(null);
    });

    this.btnHelp.addEventListener('click', () => {
      gameAudio.play('click');
      this.helpModal.classList.remove('hidden');
    });

    const closeHelp = () => {
      gameAudio.play('click');
      this.helpModal.classList.add('hidden');
    };
    this.btnCloseHelp.addEventListener('click', closeHelp);
    this.btnHelpOk.addEventListener('click', closeHelp);

    this.btnMute.addEventListener('click', () => {
      void gameAudio.initOnGesture();
      const muted = gameAudio.toggleMute();
      this.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    this.btnPlayAgain.addEventListener('click', () => {
      void gameAudio.initOnGesture();
      this.engine.startNewGame();
    });

    this.quickPills.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nodeId = btn.dataset.node as NodeId | undefined;
        if (nodeId) this.engine.selectNode(nodeId);
      });
    });

    this.engine.on('stateChanged', (s) => this.render(s));
    this.engine.on('toast', (msg) => this.showToast(msg));
    this.engine.on('sfx', (key) => gameAudio.play(key));
  }

  public showToast(msg: string): void {
    if (this.engine.state.activeEvent || this.engine.state.screen !== 'playing') {
      this.toastEl.classList.remove('visible');
      this.toastEl.classList.add('hidden');
      return;
    }
    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    this.toastEl.classList.add('visible');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, 3600);
  }

  public render(s: SimState): void {
    this.btnMute.textContent = gameAudio.isMuted() ? '🔇' : '🔊';

    const playing = s.screen === 'playing';
    this.titleOverlay.classList.toggle('hidden', s.screen !== 'title');
    this.topHud.classList.toggle('hidden', !playing);
    this.bottomBar.classList.toggle('hidden', !playing);
    this.endModal.classList.toggle('hidden', s.screen !== 'gameover');

    if (!playing || s.activeEvent) {
      this.toastEl.classList.remove('visible');
      this.toastEl.classList.add('hidden');
    }

    if (s.screen === 'gameover') {
      this.renderEndModal(s);
      this.inspectorPanel.classList.add('hidden');
      this.eventModal.classList.add('hidden');
      return;
    }

    if (!playing) return;

    // Top HUD values
    const dateStr = TERM_DATES[Math.min(s.term - 1, TERM_DATES.length - 1)] || 'Sep 1964';
    this.hudDate.textContent = dateStr;
    this.hudTerm.textContent = `Term ${s.term} / ${s.maxTerms}`;

    this.valTreasury.textContent = `£${s.treasury}M`;
    this.pillTreasury.className = 'meter-pill' + (s.treasury < 10 ? ' warn' : s.treasury < 0 ? ' danger' : '');

    this.valGrowth.textContent = `${s.sovereignGrowth}/100`;
    this.barGrowth.style.width = `${Math.min(100, s.sovereignGrowth)}%`;

    this.valDebt.textContent = `${s.foreignDebt}/100`;
    this.barDebt.style.width = `${Math.min(100, s.foreignDebt)}%`;
    this.barDebt.style.background = s.foreignDebt >= 75 ? '#ef4444' : s.foreignDebt >= 50 ? '#f39c12' : '#e6ad1e';
    this.pillDebt.className = 'meter-pill' + (s.foreignDebt >= 75 ? ' danger' : s.foreignDebt >= 50 ? ' warn' : '');

    this.valPower.textContent = `${s.electricity}MW • ${s.voltaWater}%`;
    this.pillPower.className = 'meter-pill' + (s.voltaWater < 50 ? ' warn' : s.electricity >= 40 ? ' good' : '');

    this.valEdu.textContent = `${s.education}% • ${s.teacherSupply}%`;
    this.pillEdu.className = 'meter-pill' + (s.teacherSupply < 60 ? ' warn' : s.education >= 50 ? ' good' : '');

    const balanced = isNonAlignedBalanced(s.alignment);
    const alignLabel = balanced
      ? 'Balanced (+£6M)'
      : s.alignment < 0
      ? `West ${Math.abs(s.alignment)}`
      : `East ${s.alignment}`;
    this.valAlign.textContent = alignLabel;
    this.pillAlign.className = 'meter-pill' + (balanced ? ' good' : ' warn');

    // Quick pills active state
    this.quickPills.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.node === s.selectedNode);
    });

    // Advance term button disabled if an event must be resolved first
    this.btnAdvance.disabled = Boolean(s.activeEvent);
    this.btnAdvance.textContent = s.term >= s.maxTerms ? 'Final Review →' : `Advance Term (${s.term + 1}/${s.maxTerms}) →`;

    // Inspector Panel
    if (s.selectedNode && !s.activeEvent) {
      this.renderInspector(s, s.selectedNode);
      this.inspectorPanel.classList.remove('hidden');
    } else {
      this.inspectorPanel.classList.add('hidden');
    }

    // Active Event Modal
    if (s.activeEvent) {
      this.renderEventModal(s);
      this.eventModal.classList.remove('hidden');
    } else {
      this.eventModal.classList.add('hidden');
    }
  }

  private renderInspector(s: SimState, nodeId: NodeId): void {
    const def = REGIONS[nodeId];
    const stage = s.stages[nodeId];
    this.inspTitle.textContent = def.name;
    this.inspStage.textContent = `Stage ${stage + 1} / 3 • ${def.stageNames[stage]}`;
    this.inspDesc.textContent = def.description;

    // Region-specific local status chips
    const chips: string[] = [];
    if (nodeId === 'dam') {
      chips.push(`⚡ Output: ${s.electricity} MW`);
      chips.push(`💧 Volta Water: ${s.voltaWater}%`);
    } else if (nodeId === 'cocoa') {
      chips.push(`📈 Global Cocoa Index: ${s.cocoaPrice}`);
      chips.push(`🍫 Processing: Stage ${stage + 1}/3`);
    } else if (nodeId === 'port') {
      chips.push(`⚓ Trade Bonus: +${stage * 20}%`);
      chips.push(s.portBottleneck ? '⚠ Bottleneck Active' : '✓ Berths Clear');
    } else if (nodeId === 'school') {
      chips.push(`📚 Literacy: ${s.education}%`);
      chips.push(`👩‍🏫 Teachers: ${s.teacherSupply}%`);
    } else if (nodeId === 'accra') {
      chips.push(`★ Summits Hosted: ${s.summitsHosted}`);
      chips.push(
        isNonAlignedBalanced(s.alignment)
          ? '⚖ Non-Aligned Bonus Active'
          : `⚖ Lean: ${s.alignment < 0 ? 'West' : 'East'} (${Math.abs(s.alignment)})`
      );
    }

    this.inspStats.innerHTML = chips.map((c) => `<span class="local-chip">${c}</span>`).join('');

    // Region Actions
    this.inspActions.innerHTML = '';
    for (const act of def.actions) {
      const check = act.canRun(s);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'action-btn';
      btn.disabled = !check.ok;
      const costText = act.cost > 0 ? `£${act.cost}M` : 'Loan';
      btn.innerHTML = `
        <div class="action-top">
          <span class="action-name">${act.label}</span>
          <span class="action-cost">${costText}</span>
        </div>
        <div class="action-effect">${check.ok ? act.effectSummary : check.reason || act.effectSummary}</div>
      `;
      btn.addEventListener('click', () => {
        this.engine.executeAction(nodeId, act.id);
      });
      this.inspActions.appendChild(btn);
    }
  }

  private renderEventModal(s: SimState): void {
    const evt = s.activeEvent;
    if (!evt) return;
    this.evtKicker.textContent = evt.kicker;
    this.evtTitle.textContent = evt.title;
    this.evtDesc.textContent = evt.description;

    this.evtChoices.innerHTML = '';
    for (const ch of evt.choices) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.innerHTML = `
        <span class="choice-title">${ch.label}</span>
        <span class="choice-meta">${ch.effectText}</span>
      `;
      btn.addEventListener('click', () => {
        this.engine.resolveEventChoice(ch.id);
      });
      this.evtChoices.appendChild(btn);
    }
  }

  private renderEndModal(s: SimState): void {
    if (s.outcome === 'victory') {
      this.endKicker.textContent = 'Sovereign Milestone Achieved • Ghana';
      this.endTitle.textContent = 'Black Star Blueprint Fulfilled!';
      this.endDesc.textContent =
        'By pairing Akosombo hydroelectricity with value-added cocoa processing, universal schools, expanded ports, and non-aligned Pan-African diplomacy, Ghana built a resilient sovereign foundation.';
    } else if (s.outcome === 'debt_crisis') {
      this.endKicker.textContent = 'Fiscal Crisis • Sovereignty Compromised';
      this.endTitle.textContent = 'Foreign Debt Ceiling Breached';
      this.endDesc.textContent =
        'Unsustainable foreign loans overwhelmed the treasury. Next run, balance non-aligned trade pacts, retire debt tranches in Accra, and stabilize income with powered cocoa processing.';
    } else if (s.outcome === 'collapse') {
      this.endKicker.textContent = 'Treasury Insolvency';
      this.endTitle.textContent = 'Economic Collapse';
      this.endDesc.textContent =
        'Deep treasury deficits stalled national projects. Expand Tema–Takoradi Ports and local value-added industry early to weather global cocoa price crashes.';
    } else {
      this.endKicker.textContent = '1964 Development Review';
      this.endTitle.textContent = 'Blueprint Incomplete';
      this.endDesc.textContent =
        'Your term concluded before reaching the 85+ Sovereign Growth benchmark. Focus on completing the Akosombo Dam, Universal Schools, and Pan-African Summits.';
    }

    const stats = [
      { label: 'Sovereign Growth', val: `${s.sovereignGrowth} / 100` },
      { label: 'Foreign Debt', val: `${s.foreignDebt} / 100` },
      { label: 'Akosombo Power', val: `${s.electricity} MW` },
      { label: 'National Literacy', val: `${s.education}%` },
      { label: 'Pan-African Summits', val: `${s.summitsHosted}` },
      { label: 'Blueprint Score', val: `${s.score}` },
    ];

    this.endStats.innerHTML = stats
      .map(
        (st) => `
      <div class="summary-stat">
        <div class="summary-stat-label">${st.label}</div>
        <div class="summary-stat-val">${st.val}</div>
      </div>`
      )
      .join('');
  }
}
