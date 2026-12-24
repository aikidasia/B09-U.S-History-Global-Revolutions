import { ACTIONS, PILLAR_LABELS, REGIONS, TOTAL_MONTHS } from '../data/content';
import type {
  ActionType,
  Dilemma,
  DilemmaChoice,
  PillarId,
  RegionId,
  SimStateSnapshot,
} from '../types';

export interface UIOverlayCallbacks {
  onStart: () => void;
  onRestart: () => void;
  onSelectAction: (action: ActionType) => void;
  onResolveDilemma: (choiceIndex: number) => void;
  onTogglePause: () => void;
  onToggleSpeed: () => void;
  onToggleMute: () => void;
}

interface DialElements {
  root: HTMLElement;
  arc: SVGPathElement;
  needle: SVGGElement;
  val: HTMLElement;
}

const DIAL_CONFIGS: {
  key: 'unity' | 'trust' | 'stability' | 'readiness';
  label: string;
  color: string;
}[] = [
  { key: 'unity', label: 'Unity', color: '#f2c45a' },
  { key: 'trust', label: 'Trust', color: '#5fb0c4' },
  { key: 'stability', label: 'Stability', color: '#78b88a' },
  { key: 'readiness', label: '1994 Ballot', color: '#e68a4c' },
];

const ALL_PILLARS: PillarId[] = [
  'bill_of_rights',
  'labor_accord',
  'proportional_rep',
  'constitutional_court',
  'truth_reconciliation',
];

export class UIOverlay {
  private root: HTMLElement;
  private cb: UIOverlayCallbacks;
  private isCoarse = window.matchMedia('(pointer: coarse)').matches;

  // Persistent HUD elements
  private hudTop!: HTMLElement;
  private hudBottom!: HTMLElement;
  private pillarsRail!: HTMLElement;
  private dateEl!: HTMLElement;
  private phaseEl!: HTMLElement;
  private timelineFillEl!: HTMLElement;
  private pauseBtn!: HTMLButtonElement;
  private speedBtn!: HTMLButtonElement;
  private muteBtn!: HTMLButtonElement;
  private bannerEl!: HTMLElement;
  private contextHintEl!: HTMLElement;
  private mandatePips: HTMLElement[] = [];
  private mandateSubEl!: HTMLElement;
  private dials = new Map<'unity' | 'trust' | 'stability' | 'readiness', DialElements>();
  private pillarRows = new Map<PillarId, HTMLElement>();
  private actionBtns = new Map<ActionType, { btn: HTMLButtonElement; cd: HTMLElement }>();

  // Modals
  private titleModal!: HTMLElement;
  private startBtn!: HTMLButtonElement;
  private dilemmaModal!: HTMLElement;
  private endModal!: HTMLElement;

  private lastBannerId = -1;
  private bannerTimer: number | null = null;
  private renderedDilemmaId: string | null = null;
  private renderedEndScreen: string | null = null;

  constructor(root: HTMLElement, cb: UIOverlayCallbacks) {
    this.root = root;
    this.cb = cb;
    this.buildDOM();
  }

  private buildDOM(): void {
    this.root.innerHTML = '';

    // 1. TOP HUD
    this.hudTop = document.createElement('header');
    this.hudTop.className = 'hud-top hidden';

    const timelineCard = document.createElement('div');
    timelineCard.className = 'timeline-card interactive';
    timelineCard.innerHTML = `
      <div class="timeline-row">
        <div class="timeline-date" data-el="date">FEB 1990</div>
        <div class="timeline-controls">
          <button class="icon-btn" data-el="pause" title="Pause / Resume" aria-label="Pause">II</button>
          <button class="icon-btn" data-el="speed" title="Toggle Speed" aria-label="Speed">1x</button>
          <button class="icon-btn" data-el="mute" title="Mute / Unmute Audio" aria-label="Audio">SFX</button>
        </div>
      </div>
      <div class="phase-label" data-el="phase">Phase I · Talks &amp; Sanctions (1990–91)</div>
      <div class="timeline-track"><div class="timeline-fill" data-el="fill"></div></div>
    `;
    this.dateEl = timelineCard.querySelector('[data-el="date"]')!;
    this.phaseEl = timelineCard.querySelector('[data-el="phase"]')!;
    this.timelineFillEl = timelineCard.querySelector('[data-el="fill"]')!;
    this.pauseBtn = timelineCard.querySelector('[data-el="pause"]')!;
    this.speedBtn = timelineCard.querySelector('[data-el="speed"]')!;
    this.muteBtn = timelineCard.querySelector('[data-el="mute"]')!;

    this.pauseBtn.addEventListener('click', () => this.cb.onTogglePause());
    this.speedBtn.addEventListener('click', () => this.cb.onToggleSpeed());
    this.muteBtn.addEventListener('click', () => this.cb.onToggleMute());

    // Tactile SVG Dials Panel
    const dialsPanel = document.createElement('div');
    dialsPanel.className = 'dials-panel interactive';
    for (const cfg of DIAL_CONFIGS) {
      const item = document.createElement('div');
      item.className = 'dial-item';
      // Semicircle path from (7, 36) to (67, 36) with radius 30 => length = pi * 30 = 94.25
      item.innerHTML = `
        <svg class="dial-svg" viewBox="0 0 74 44" aria-hidden="true">
          <path d="M 7 36 A 30 30 0 0 1 67 36" fill="none" stroke="rgba(247,238,219,0.16)" stroke-width="6.5" stroke-linecap="round"/>
          <path data-el="arc" d="M 7 36 A 30 30 0 0 1 67 36" fill="none" stroke="${cfg.color}" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="94.25" stroke-dashoffset="47"/>
          <g data-el="needle" transform="rotate(0, 37, 36)">
            <line x1="37" y1="36" x2="37" y2="11" stroke="#f7eedb" stroke-width="2" stroke-linecap="round"/>
            <circle cx="37" cy="36" r="3.5" fill="#f2c45a" stroke="#151c33" stroke-width="1"/>
          </g>
        </svg>
        <div class="dial-value" data-el="val">60%</div>
        <div class="dial-label">${cfg.label}</div>
      `;
      dialsPanel.appendChild(item);
      this.dials.set(cfg.key, {
        root: item,
        arc: item.querySelector('[data-el="arc"]')!,
        needle: item.querySelector('[data-el="needle"]')!,
        val: item.querySelector('[data-el="val"]')!,
      });
    }

    this.hudTop.appendChild(timelineCard);
    this.hudTop.appendChild(dialsPanel);

    // 2. MIDDLE LAYER (Constitutional Pillars Rail + Dispatch Banner)
    const hudMiddle = document.createElement('div');
    hudMiddle.className = 'hud-middle';

    this.pillarsRail = document.createElement('aside');
    this.pillarsRail.className = 'pillars-rail hidden';
    this.pillarsRail.innerHTML = `<div class="pillars-title">Constitutional Pillars</div>`;
    const pList = document.createElement('div');
    pList.className = 'pillar-list';
    for (const pId of ALL_PILLARS) {
      const row = document.createElement('div');
      row.className = 'pillar-row';
      row.innerHTML = `<span class="pillar-dot"></span><span>${PILLAR_LABELS[pId]}</span>`;
      pList.appendChild(row);
      this.pillarRows.set(pId, row);
    }
    this.pillarsRail.appendChild(pList);

    this.bannerEl = document.createElement('div');
    this.bannerEl.className = 'dispatch-banner';

    hudMiddle.appendChild(this.pillarsRail);
    hudMiddle.appendChild(this.bannerEl);

    // 3. BOTTOM MEDIATOR ACTION DOCK
    this.hudBottom = document.createElement('footer');
    this.hudBottom.className = 'hud-bottom hidden';

    this.contextHintEl = document.createElement('div');
    this.contextHintEl.className = 'context-hint';
    this.contextHintEl.textContent = this.isCoarse
      ? 'Tap a mediator tool, then tap a regional hotspot'
      : 'Select a mediator tool (1–4) and click a regional hotspot';

    const dock = document.createElement('div');
    dock.className = 'action-dock interactive';

    const mandateBox = document.createElement('div');
    mandateBox.className = 'mandate-box';
    mandateBox.innerHTML = `<div class="mandate-title">Mandate</div><div class="mandate-pips" data-el="pips"></div><div class="mandate-sub" data-el="sub">3 / 5</div>`;
    const pipsEl = mandateBox.querySelector('[data-el="pips"]')!;
    for (let i = 0; i < 5; i++) {
      const pip = document.createElement('span');
      pip.className = 'mandate-pip';
      pipsEl.appendChild(pip);
      this.mandatePips.push(pip);
    }
    this.mandateSubEl = mandateBox.querySelector('[data-el="sub"]')!;
    dock.appendChild(mandateBox);

    for (const act of ACTIONS) {
      const btn = document.createElement('button');
      btn.className = 'action-btn';
      btn.title = act.description;
      btn.innerHTML = `
        <img class="action-icon" src="${act.iconPath}" alt="" />
        <div class="action-info">
          <div class="action-name">${act.name}</div>
          <div class="action-meta">${act.cost} Token${act.cost > 1 ? 's' : ''} · ${act.shortLabel}</div>
        </div>
        <div class="action-cd" data-el="cd"></div>
      `;
      const cdEl = btn.querySelector('[data-el="cd"]') as HTMLElement;
      btn.addEventListener('click', () => this.cb.onSelectAction(act.id));
      dock.appendChild(btn);
      this.actionBtns.set(act.id, { btn, cd: cdEl });
    }

    this.hudBottom.appendChild(this.contextHintEl);
    this.hudBottom.appendChild(dock);

    // 4. TITLE OVERLAY
    this.titleModal = document.createElement('div');
    this.titleModal.className = 'modal-backdrop';
    this.titleModal.innerHTML = `
      <div class="title-card">
        <div class="title-hero">
          <div class="title-hero-text">
            <div class="title-kicker">South Africa · 1990 – 1994</div>
            <h1 class="title-heading">DAWN OF 1994</h1>
          </div>
        </div>
        <div class="title-body">
          <p class="title-desc">
            As Chief Transition Mediator, guide multi-party delegates from the 1990 opening talks through CODESA negotiations to South Africa’s first inclusive democratic ballot in April 1994.
          </p>
          <div class="title-pillars-preview">
            <div class="mini-brief">
              <strong>Constitutional Accords</strong>
              <span>Broker the Bill of Rights, Proportional Representation &amp; Constitutional Court.</span>
            </div>
            <div class="mini-brief">
              <strong>Defuse Flashpoints</strong>
              <span>Deploy Peace Committees, Broadcasts, Elders &amp; International Observers.</span>
            </div>
            <div class="mini-brief">
              <strong>Safeguard the Ballot</strong>
              <span>Keep National Unity and Peace &amp; Stability above zero until Election Day.</span>
            </div>
          </div>
          <div class="cta-row">
            <span class="cta-note">${this.isCoarse ? 'Tap tools &amp; map regions to mediate.' : 'Click tools (1–4) &amp; map regions to mediate.'}</span>
            <button class="primary-btn" data-el="start" disabled>Loading Map…</button>
          </div>
        </div>
      </div>
    `;
    this.startBtn = this.titleModal.querySelector('[data-el="start"]')!;
    this.startBtn.addEventListener('click', () => this.cb.onStart());

    // 5. DILEMMA MODAL
    this.dilemmaModal = document.createElement('div');
    this.dilemmaModal.className = 'modal-backdrop hidden';

    // 6. END MODAL (VICTORY / DEFEAT)
    this.endModal = document.createElement('div');
    this.endModal.className = 'modal-backdrop hidden';

    this.root.appendChild(this.hudTop);
    this.root.appendChild(hudMiddle);
    this.root.appendChild(this.hudBottom);
    this.root.appendChild(this.titleModal);
    this.root.appendChild(this.dilemmaModal);
    this.root.appendChild(this.endModal);
  }

  setReady(ready: boolean): void {
    this.startBtn.disabled = !ready;
    this.startBtn.textContent = ready ? 'BEGIN TRANSITION' : 'Loading Map…';
  }

  setMuted(muted: boolean): void {
    this.muteBtn.textContent = muted ? 'MUTE' : 'SFX';
    this.muteBtn.classList.toggle('active', muted);
  }

  update(
    snap: SimStateSnapshot,
    selectedAction: ActionType | null,
    focusedRegion: RegionId | null,
  ): void {
    const showHud = snap.screen === 'playing' || snap.screen === 'dilemma';
    this.hudTop.classList.toggle('hidden', !showHud);
    this.hudBottom.classList.toggle('hidden', !showHud);
    this.pillarsRail.classList.toggle('hidden', !showHud);

    this.titleModal.classList.toggle('hidden', snap.screen !== 'title');

    // Timeline & controls
    this.dateEl.textContent = snap.dateText;
    this.phaseEl.textContent = snap.phase.label;
    this.timelineFillEl.style.width = `${Math.min(100, (snap.month / TOTAL_MONTHS) * 100)}%`;
    this.pauseBtn.textContent = snap.paused ? '▶' : 'II';
    this.pauseBtn.classList.toggle('active', snap.paused);
    this.speedBtn.textContent = `${snap.speed}x`;
    this.speedBtn.classList.toggle('active', snap.speed === 2);

    // Update Tactile SVG Dials
    for (const cfg of DIAL_CONFIGS) {
      const dial = this.dials.get(cfg.key);
      if (!dial) continue;
      const val = Math.round(snap.metrics[cfg.key]);
      dial.val.textContent = `${val}%`;
      const arcLen = 94.25;
      dial.arc.setAttribute('stroke-dashoffset', `${arcLen * (1 - val / 100)}`);
      const deg = -90 + (val / 100) * 180;
      dial.needle.setAttribute('transform', `rotate(${deg.toFixed(1)}, 37, 36)`);
      const isDanger = (cfg.key === 'unity' || cfg.key === 'stability') && val <= 28;
      dial.root.classList.toggle('danger', isDanger);
    }

    // Constitutional Pillars
    for (const pId of ALL_PILLARS) {
      const row = this.pillarRows.get(pId);
      if (row) {
        row.classList.toggle('secured', snap.securedPillars.includes(pId));
      }
    }

    // Mandate tokens
    this.mandatePips.forEach((pip, i) => {
      pip.classList.toggle('filled', i < snap.tokens);
    });
    this.mandateSubEl.textContent = `${snap.tokens} / ${snap.maxTokens}`;

    // Action buttons
    for (const act of ACTIONS) {
      const entry = this.actionBtns.get(act.id);
      if (!entry) continue;
      const cd = snap.cooldowns[act.id];
      const canAfford = snap.tokens >= act.cost && cd <= 0 && snap.screen === 'playing';
      entry.btn.disabled = !canAfford;
      entry.btn.classList.toggle('selected', selectedAction === act.id);
      if (cd > 0) {
        entry.cd.textContent = `${Math.ceil(cd)}s`;
        entry.cd.classList.add('active');
      } else {
        entry.cd.classList.remove('active');
      }
    }

    // Context hint
    if (selectedAction) {
      const actName = ACTIONS.find((a) => a.id === selectedAction)?.name ?? '';
      this.contextHintEl.textContent = `${actName} ready — ${this.isCoarse ? 'tap' : 'click'} any regional node to deploy`;
    } else if (focusedRegion) {
      const regName = REGIONS.find((r) => r.id === focusedRegion)?.name ?? '';
      this.contextHintEl.textContent = `${regName} selected — choose a mediator tool below to deploy`;
    } else if (snap.flashpoints.length > 0) {
      this.contextHintEl.textContent = `${snap.flashpoints.length} active flashpoint${snap.flashpoints.length > 1 ? 's' : ''} — ${this.isCoarse ? 'tap' : 'select'} a tool or hotspot`;
    } else {
      this.contextHintEl.textContent = 'Regions calm — Election Readiness rising steadily toward April 1994';
    }

    // Dispatch banner
    if (snap.lastBanner && snap.lastBanner.id !== this.lastBannerId) {
      this.lastBannerId = snap.lastBanner.id;
      this.bannerEl.textContent = snap.lastBanner.text;
      this.bannerEl.classList.toggle('alert', snap.lastBanner.isAlert);
      this.bannerEl.classList.add('visible');
      if (this.bannerTimer !== null) window.clearTimeout(this.bannerTimer);
      this.bannerTimer = window.setTimeout(() => {
        this.bannerEl.classList.remove('visible');
      }, 4500);
    }

    // Dilemma modal
    if (snap.screen === 'dilemma' && snap.activeDilemma) {
      if (this.renderedDilemmaId !== snap.activeDilemma.id) {
        this.renderedDilemmaId = snap.activeDilemma.id;
        this.renderDilemma(snap.activeDilemma);
      }
      this.dilemmaModal.classList.remove('hidden');
    } else {
      this.renderedDilemmaId = null;
      this.dilemmaModal.classList.add('hidden');
    }

    // Victory / Defeat modal
    if (snap.screen === 'victory' || snap.screen === 'gameover') {
      if (this.renderedEndScreen !== snap.screen) {
        this.renderedEndScreen = snap.screen;
        this.renderEndScreen(snap);
      }
      this.endModal.classList.remove('hidden');
    } else {
      this.renderedEndScreen = null;
      this.endModal.classList.add('hidden');
    }
  }

  private renderDilemma(dilemma: Dilemma): void {
    const card = document.createElement('div');
    card.className = 'dilemma-card';
    card.innerHTML = `
      <div class="dilemma-header">
        <span class="dilemma-tag">${dilemma.phaseLabel}</span>
        <span class="dilemma-date">${dilemma.dateLabel}</span>
      </div>
      <h2 class="dilemma-title">${dilemma.title}</h2>
      <blockquote class="delegate-quote">
        ${dilemma.quote}
        <span class="delegate-speaker">— ${dilemma.speaker}</span>
      </blockquote>
      <p class="dilemma-context">${dilemma.context}</p>
      <div class="choices-list" data-el="choices"></div>
    `;

    const list = card.querySelector('[data-el="choices"]')!;
    dilemma.choices.forEach((choice: DilemmaChoice, idx: number) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      const chips = this.formatEffectChips(choice);
      btn.innerHTML = `
        <div class="choice-title">${choice.title}</div>
        <div class="choice-desc">${choice.description}</div>
        <div class="choice-effects">${chips}</div>
      `;
      btn.addEventListener('click', () => this.cb.onResolveDilemma(idx));
      list.appendChild(btn);
    });

    this.dilemmaModal.innerHTML = '';
    this.dilemmaModal.appendChild(card);
  }

  private formatEffectChips(choice: DilemmaChoice): string {
    const e = choice.effects;
    const parts: string[] = [];
    const pushDelta = (val: number | undefined, label: string) => {
      if (!val) return;
      const cls = val > 0 ? 'pos' : 'neg';
      const sign = val > 0 ? '+' : '';
      parts.push(`<span class="effect-chip ${cls}">${sign}${val} ${label}</span>`);
    };
    pushDelta(e.unity, 'Unity');
    pushDelta(e.trust, 'Trust');
    pushDelta(e.stability, 'Stability');
    pushDelta(e.readiness, 'Ballot');
    if (e.tokens) parts.push(`<span class="effect-chip pos">+${e.tokens} Mandate</span>`);
    if (e.coolAllFlashpoints) parts.push(`<span class="effect-chip pos">Cools Hotspots</span>`);
    if (e.spawnStrike) parts.push(`<span class="effect-chip neg">Triggers Strike</span>`);
    if (e.pillar) {
      parts.push(`<span class="effect-chip pillar">Pillar: ${PILLAR_LABELS[e.pillar]}</span>`);
    }
    return parts.join('');
  }

  private renderEndScreen(snap: SimStateSnapshot): void {
    const isVictory = snap.screen === 'victory';
    const card = document.createElement('div');
    card.className = `end-card${isVictory ? '' : ' defeat'}`;

    const kicker = isVictory ? 'April 27, 1994 · Historic Democratic Ballot' : `${snap.dateText} · Transition Stalled`;
    const heading = isVictory ? 'A Peaceful Democratic Dawn' : 'Negotiations Suspended';
    const summary = isVictory
      ? 'Across sunlit hills and city squares, millions stand together in peaceful ballot queues. Your steady mediation safeguarded inclusive constitutional institutions and carried South Africa to democracy.'
      : snap.defeatReason ?? 'Regional instability or fractured consensus stalled the democratic transition before Election Day.';

    const pillarBadges =
      snap.securedPillars.length > 0
        ? snap.securedPillars
            .map((p) => `<span class="end-pillar-badge">✓ ${PILLAR_LABELS[p]}</span>`)
            .join('')
        : `<span class="end-pillar-badge">No Constitutional Pillars Finalized Yet</span>`;

    card.innerHTML = `
      <div class="end-banner">
        <div class="end-banner-text">
          <div class="title-kicker">${kicker}</div>
          <h2 class="title-heading" style="font-size: clamp(24px, 4vw, 34px);">${heading}</h2>
        </div>
      </div>
      <div class="end-body">
        <p class="title-desc">${summary}</p>
        <div class="end-stats-grid">
          <div class="end-stat">
            <div class="end-stat-val">${Math.round(snap.metrics.unity)}%</div>
            <div class="end-stat-lbl">Unity</div>
          </div>
          <div class="end-stat">
            <div class="end-stat-val">${Math.round(snap.metrics.trust)}%</div>
            <div class="end-stat-lbl">Trust</div>
          </div>
          <div class="end-stat">
            <div class="end-stat-val">${Math.round(snap.metrics.stability)}%</div>
            <div class="end-stat-lbl">Stability</div>
          </div>
          <div class="end-stat">
            <div class="end-stat-val">${snap.score}</div>
            <div class="end-stat-lbl">Score</div>
          </div>
        </div>
        <div>
          <div class="pillars-title" style="margin-bottom: 6px;">Constitutional Pillars Secured (${snap.securedPillars.length} / 5)</div>
          <div class="end-pillars">${pillarBadges}</div>
        </div>
        <div class="cta-row">
          <span class="cta-note">Flashpoints Mediated: ${snap.resolvedFlashpoints} · Accords Signed: ${snap.dilemmasResolved}</span>
          <button class="primary-btn" data-el="retry">${isVictory ? 'PLAY AGAIN' : 'RETRY TRANSITION'}</button>
        </div>
      </div>
    `;

    card.querySelector('[data-el="retry"]')!.addEventListener('click', () => this.cb.onRestart());
    this.endModal.innerHTML = '';
    this.endModal.appendChild(card);
  }
}
