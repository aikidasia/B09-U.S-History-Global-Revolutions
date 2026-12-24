import type { ColonyState, LifetimeRecord, TaskKey } from '../types';
import {
  CHARTER_TARGET,
  getAssignedCount,
  getDiplomacyTier,
  getIdleCount,
  getStarvingTimeWarning,
  projectMonthlyDeltas,
  SCOUT_WORKERS,
} from '../simulation';

interface LedgerCallbacks {
  onStart: () => void;
  onRestart: () => void;
  onAdjustLabor: (task: TaskKey, delta: number) => void;
  onToggleRationing: () => void;
  onToggleScouting: () => void;
  onEndTurn: () => void;
  onToggleMute: () => void;
}

interface MeterSpec {
  key: keyof ColonyState['meters'];
  label: string;
  max: number;
  fillClass: string;
  dangerBelow: number;
}

const METERS: MeterSpec[] = [
  { key: 'food', label: 'Food (Corn)', max: 120, fillClass: 'fill-food', dangerBelow: 22 },
  { key: 'water', label: 'Fresh Water', max: 100, fillClass: 'fill-water', dangerBelow: 25 },
  { key: 'shelter', label: 'Shelter / Fort', max: 100, fillClass: 'fill-shelter', dangerBelow: 40 },
  { key: 'health', label: 'Health / Morale', max: 100, fillClass: 'fill-health', dangerBelow: 35 },
  { key: 'diplomacy', label: 'Trade Diplomacy', max: 100, fillClass: 'fill-diplomacy', dangerBelow: 18 },
  { key: 'profit', label: 'Charter Profit', max: 100, fillClass: 'fill-profit', dangerBelow: -1 },
];

const TASK_SPECS: Array<{ key: TaskKey; name: string; desc: (state: ColonyState) => string }> = [
  {
    key: 'farming',
    name: 'Corn & Staple Farming',
    desc: (s) =>
      s.season === 'winter'
        ? 'Soil frozen — farming halted until Spring'
        : s.season === 'summer'
          ? 'Peak harvest (+8 Food / settler)'
          : s.season === 'spring'
            ? 'Spring planting (+6 Food / settler)'
            : 'Late harvest (+5 Food / settler)',
  },
  {
    key: 'shelter',
    name: 'Water & Palisade',
    desc: () => 'Draws Fresh Water (+4) & fortifies Shelter (+4)',
  },
  {
    key: 'diplomacy',
    name: 'Trade Diplomacy',
    desc: (s) =>
      s.meters.diplomacy >= 55
        ? 'Builds Alliance (+5) & barters Maize (+2.5 Food)'
        : 'Builds standing (+5); 55+ unlocks Maize trade',
  },
  {
    key: 'gold',
    name: 'Gold & Timber Charter',
    desc: () => 'Charter Profit (+6), uses water; yields no food',
  },
];

// 8 organic ink-blot positions anchored around the parchment edges so they stain without obscuring controls
const INK_BLOT_SLOTS = [
  { left: '-18px', top: '-14px', size: 88, rot: 12 },
  { right: '-22px', top: '42px', size: 96, rot: -24 },
  { left: '-24px', bottom: '92px', size: 92, rot: 48 },
  { right: '-18px', bottom: '-18px', size: 108, rot: -15 },
  { left: '38%', top: '-28px', size: 74, rot: 80 },
  { right: '-26px', top: '48%', size: 86, rot: 33 },
  { left: '-22px', top: '44%', size: 84, rot: -42 },
  { left: '22%', bottom: '-26px', size: 94, rot: 19 },
];

const INK_SVG_PATH =
  'M49,8 C60,6 68,17 76,19 C86,22 94,30 90,41 C87,49 95,58 91,68 C87,79 74,80 67,87 C58,95 45,93 36,87 C26,81 13,82 10,70 C7,59 15,51 11,41 C7,29 17,19 28,17 C36,15 41,9 49,8 Z';

export class LedgerUI {
  private cb: LedgerCallbacks;
  private topRibbon: HTMLElement;
  private ledgerPanel: HTMLElement;
  private titleModal: HTMLElement;
  private helpModal: HTMLElement;
  private endModal: HTMLElement;

  private seasonBadge: HTMLElement;
  private dateLabel: HTMLElement;
  private turnLabel: HTMLElement;
  private settlersLabel: HTMLElement;
  private unassignedLabel: HTMLElement;
  private diplomacyTierEl: HTMLElement;
  private laborSummaryEl: HTMLElement;
  private metersGrid: HTMLElement;
  private laborList: HTMLElement;
  private winterBox: HTMLElement;
  private btnRationing: HTMLButtonElement;
  private btnScouting: HTMLButtonElement;
  private chronicleBox: HTMLElement;
  private inkStainLabel: HTMLElement;
  private btnMute: HTMLButtonElement;
  private btnEndTurn: HTMLButtonElement;
  private inkBlotLayer: HTMLElement;
  private inkBlotEls: SVGSVGElement[] = [];

  private bestRecordLine: HTMLElement;
  private endEyebrow: HTMLElement;
  private endTitle: HTMLElement;
  private endLead: HTMLElement;
  private endStats: HTMLElement;
  private endRecordLine: HTMLElement;

  private highlightedTask: TaskKey | null = null;
  private highlightTimer: number | null = null;

  constructor(callbacks: LedgerCallbacks) {
    this.cb = callbacks;

    this.topRibbon = document.getElementById('top-ribbon')!;
    this.ledgerPanel = document.getElementById('ledger-panel')!;
    this.titleModal = document.getElementById('title-modal')!;
    this.helpModal = document.getElementById('help-modal')!;
    this.endModal = document.getElementById('end-modal')!;

    this.seasonBadge = document.getElementById('season-badge')!;
    this.dateLabel = document.getElementById('date-label')!;
    this.turnLabel = document.getElementById('turn-label')!;
    this.settlersLabel = document.getElementById('settlers-label')!;
    this.unassignedLabel = document.getElementById('unassigned-label')!;
    this.diplomacyTierEl = document.getElementById('diplomacy-tier')!;
    this.laborSummaryEl = document.getElementById('labor-summary')!;
    this.metersGrid = document.getElementById('meters-grid')!;
    this.laborList = document.getElementById('labor-list')!;
    this.winterBox = document.getElementById('winter-box')!;
    this.btnRationing = document.getElementById('btn-rationing') as HTMLButtonElement;
    this.btnScouting = document.getElementById('btn-scouting') as HTMLButtonElement;
    this.chronicleBox = document.getElementById('chronicle-box')!;
    this.inkStainLabel = document.getElementById('ink-stain-label')!;
    this.btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
    this.btnEndTurn = document.getElementById('btn-end-turn') as HTMLButtonElement;
    this.inkBlotLayer = document.getElementById('ink-blot-layer')!;

    this.bestRecordLine = document.getElementById('best-record-line')!;
    this.endEyebrow = document.getElementById('end-eyebrow')!;
    this.endTitle = document.getElementById('end-title')!;
    this.endLead = document.getElementById('end-lead')!;
    this.endStats = document.getElementById('end-stats')!;
    this.endRecordLine = document.getElementById('end-record-line')!;

    this.buildInkBlots();
    this.bindStaticButtons();
  }

  private buildInkBlots(): void {
    this.inkBlotLayer.innerHTML = '';
    this.inkBlotEls = [];
    const ns = 'http://www.w3.org/2000/svg';

    for (const slot of INK_BLOT_SLOTS) {
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('width', String(slot.size));
      svg.setAttribute('height', String(slot.size));
      svg.classList.add('ink-blot-svg');
      if (slot.left !== undefined) svg.style.left = slot.left;
      if (slot.right !== undefined) svg.style.right = slot.right;
      if (slot.top !== undefined) svg.style.top = slot.top;
      if (slot.bottom !== undefined) svg.style.bottom = slot.bottom;
      svg.style.rotate = `${slot.rot}deg`;

      const p1 = document.createElementNS(ns, 'path');
      p1.setAttribute('d', INK_SVG_PATH);
      p1.setAttribute('fill', '#19120e');
      svg.appendChild(p1);

      // Satellite ink droplets
      const drops = [
        { cx: 14, cy: 14, r: 5 },
        { cx: 88, cy: 18, r: 4 },
        { cx: 84, cy: 86, r: 5.5 },
      ];
      for (const d of drops) {
        const c = document.createElementNS(ns, 'circle');
        c.setAttribute('cx', String(d.cx));
        c.setAttribute('cy', String(d.cy));
        c.setAttribute('r', String(d.r));
        c.setAttribute('fill', '#19120e');
        svg.appendChild(c);
      }

      this.inkBlotLayer.appendChild(svg);
      this.inkBlotEls.push(svg);
    }
  }

  private bindStaticButtons(): void {
    const btnStart = document.getElementById('btn-start') as HTMLButtonElement;
    const btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;
    const btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
    const btnCloseHelp = document.getElementById('btn-close-help') as HTMLButtonElement;

    btnStart.addEventListener('click', () => this.cb.onStart());
    btnRestart.addEventListener('click', () => this.cb.onRestart());
    this.btnEndTurn.addEventListener('click', () => this.cb.onEndTurn());
    this.btnRationing.addEventListener('click', () => this.cb.onToggleRationing());
    this.btnScouting.addEventListener('click', () => this.cb.onToggleScouting());
    this.btnMute.addEventListener('click', () => this.cb.onToggleMute());

    btnHelp.addEventListener('click', () => {
      this.helpModal.classList.remove('hidden');
    });
    btnCloseHelp.addEventListener('click', () => {
      this.helpModal.classList.add('hidden');
    });
  }

  setMutedLabel(muted: boolean): void {
    this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
  }

  setLifetimeRecord(record: LifetimeRecord): void {
    if (record.runsPlayed > 0) {
      this.bestRecordLine.textContent = `Best Ledger Score: ${record.bestScore}  •  Winters Survived: ${record.victories} / ${record.runsPlayed}`;
    } else {
      this.bestRecordLine.textContent = '';
    }
  }

  highlightTask(task: TaskKey): void {
    this.highlightedTask = task;
    if (this.highlightTimer !== null) {
      window.clearTimeout(this.highlightTimer);
    }
    this.highlightTimer = window.setTimeout(() => {
      this.highlightedTask = null;
      const rows = this.laborList.querySelectorAll('.labor-row');
      rows.forEach((r) => r.classList.remove('highlighted'));
    }, 900);
  }

  render(state: ColonyState, record: LifetimeRecord): void {
    this.setLifetimeRecord(record);

    // Screen visibility
    if (state.screen === 'title') {
      this.titleModal.classList.remove('hidden');
      this.endModal.classList.add('hidden');
      this.ledgerPanel.classList.add('hidden');
      this.topRibbon.style.display = 'none';
      return;
    }

    this.titleModal.classList.add('hidden');
    this.topRibbon.style.display = 'flex';
    this.ledgerPanel.classList.remove('hidden');

    // Top Ribbon
    this.seasonBadge.textContent = state.season.toUpperCase();
    this.seasonBadge.className = `season-badge ${state.season}`;
    this.dateLabel.textContent = state.monthLabel;
    this.turnLabel.textContent = `Month ${state.monthIndex + 1} / ${state.totalMonths}`;
    this.settlersLabel.textContent = `${state.settlers} Settler${state.settlers === 1 ? '' : 's'}`;

    const idle = getIdleCount(state);
    const assigned = getAssignedCount(state);
    this.unassignedLabel.textContent = `Idle: ${idle}`;
    this.laborSummaryEl.textContent = `${assigned} / ${state.settlers} Assigned`;
    this.diplomacyTierEl.textContent = getDiplomacyTier(state.meters.diplomacy);

    // Ink Blots on parchment edges
    this.inkBlotEls.forEach((el, idx) => {
      el.classList.toggle('active', idx < state.inkBlotCount);
    });
    this.inkStainLabel.textContent =
      state.inkBlotCount === 0
        ? 'Parchment Clean'
        : state.inkBlotCount <= 2
          ? 'Ink Smudged'
          : state.inkBlotCount <= 5
            ? 'Blotted in Crisis'
            : 'Heavily Stained!';

    // Supply Meters with live projected deltas
    const deltas = projectMonthlyDeltas(state);
    this.metersGrid.innerHTML = '';
    for (const spec of METERS) {
      const val = state.meters[spec.key];
      const delta = deltas[spec.key];
      const pct = Math.max(0, Math.min(100, (val / spec.max) * 100));
      const critical = spec.dangerBelow >= 0 && val <= spec.dangerBelow;

      const card = document.createElement('div');
      card.className = `meter-card${critical ? ' critical' : ''}`;

      const deltaSign = delta > 0 ? `+${delta}` : delta < 0 ? `${delta}` : '0';
      const deltaClass = delta > 0 ? 'pos' : delta < 0 ? 'neg' : 'flat';

      card.innerHTML = `
        <div class="meter-top">
          <span class="meter-label">${spec.label}</span>
          <span class="meter-nums">
            <span class="meter-val">${val}</span>
            <span class="meter-delta ${deltaClass}">(${deltaSign})</span>
          </span>
        </div>
        <div class="meter-track">
          <div class="meter-fill ${spec.fillClass}" style="width: ${pct}%"></div>
        </div>
      `;
      this.metersGrid.appendChild(card);
    }

    // Labor Allocation Rows
    this.laborList.innerHTML = '';
    for (const task of TASK_SPECS) {
      const frozen = task.key === 'farming' && state.season === 'winter';
      const count = state.labor[task.key];

      const row = document.createElement('div');
      row.className = `labor-row${frozen ? ' frozen' : ''}${this.highlightedTask === task.key ? ' highlighted' : ''}`;

      const info = document.createElement('div');
      info.className = 'labor-info';
      info.innerHTML = `
        <div class="labor-name">${task.name}</div>
        <div class="labor-desc">${task.desc(state)}</div>
      `;

      const controls = document.createElement('div');
      controls.className = 'labor-controls';

      const btnMinus = document.createElement('button');
      btnMinus.type = 'button';
      btnMinus.className = 'step-btn';
      btnMinus.textContent = '−';
      btnMinus.setAttribute('aria-label', `Remove settler from ${task.name}`);
      btnMinus.disabled = frozen || count <= 0 || state.screen !== 'playing';
      btnMinus.addEventListener('click', () => this.cb.onAdjustLabor(task.key, -1));

      const countEl = document.createElement('span');
      countEl.className = 'worker-count';
      countEl.textContent = String(count);

      const btnPlus = document.createElement('button');
      btnPlus.type = 'button';
      btnPlus.className = 'step-btn';
      btnPlus.textContent = '+';
      btnPlus.setAttribute('aria-label', `Assign settler to ${task.name}`);
      btnPlus.disabled = frozen || idle <= 0 || state.screen !== 'playing';
      btnPlus.addEventListener('click', () => this.cb.onAdjustLabor(task.key, 1));

      controls.append(btnMinus, countEl, btnPlus);
      row.append(info, controls);
      this.laborList.appendChild(row);
    }

    // Winter Decrees panel
    if (state.season === 'winter') {
      this.winterBox.classList.remove('hidden');
      this.btnRationing.textContent = state.emergencyRationing ? 'Active' : 'Off';
      this.btnRationing.classList.toggle('active', state.emergencyRationing);
      this.btnRationing.disabled = state.screen !== 'playing';

      this.btnScouting.textContent = state.scoutingActive ? 'Dispatched' : 'Send (2)';
      this.btnScouting.classList.toggle('active', state.scoutingActive);
      this.btnScouting.disabled =
        state.screen !== 'playing' || (!state.scoutingActive && state.settlers < SCOUT_WORKERS);
    } else {
      this.winterBox.classList.add('hidden');
    }

    // Chronicle & Proactive Warning
    const warning = getStarvingTimeWarning(state);
    if (warning) {
      this.chronicleBox.textContent = `${warning} — ${state.chronicle}`;
      this.chronicleBox.className = 'chronicle-box warn';
    } else {
      this.chronicleBox.textContent = state.chronicle;
      this.chronicleBox.className = `chronicle-box${
        state.chronicleSeverity === 'warn'
          ? ' warn'
          : state.chronicleSeverity === 'good'
            ? ' good'
            : ''
      }`;
    }

    // CTA copy
    this.btnEndTurn.textContent =
      state.monthIndex === state.totalMonths - 1
        ? 'Sign Final Winter Ledger'
        : `Sign Ledger & End ${state.monthLabel.split(' ')[0]}`;

    // End Modal
    if (state.screen === 'gameover') {
      this.renderEndModal(state, record);
      this.endModal.classList.remove('hidden');
    } else {
      this.endModal.classList.add('hidden');
    }
  }

  private renderEndModal(state: ColonyState, record: LifetimeRecord): void {
    const charterMet = state.meters.profit >= CHARTER_TARGET;
    const allianceMet = state.meters.diplomacy >= 55;

    if (state.victory) {
      this.endEyebrow.textContent = 'Spring Thaw • March 1610';
      this.endTitle.textContent =
        charterMet && allianceMet ? 'Colony Thrived Through Winter!' : 'Winter Endured!';
      this.endLead.textContent =
        charterMet && allianceMet
          ? `With ${state.settlers} settlers alive, a flourishing trade alliance, and ${state.meters.profit} Charter Profit, your settlement stands secure for the coming year.`
          : `You brought ${state.settlers} settlers alive through the bitter Atlantic winter. ${
              !charterMet ? 'Investors hoped for 60+ Charter Profit, ' : ''
            }${!allianceMet ? 'stronger Indigenous trade ties would ease future winters, ' : ''}yet the settlement endures!`;
    } else {
      this.endEyebrow.textContent = 'Settlement Lost • Ledger Stained';
      this.endTitle.textContent = 'The Colony Perished';
      this.endLead.textContent =
        state.starvingMonths > 0
          ? 'Empty granaries reproduced the 1609 Starving Time. Plant staple corn in Spring & Summer and build peaceful trade alliances before winter freezes the earth.'
          : 'Harsh frost, sickness, and exhausted stores claimed the settlement. Keep water, palisade shelter, and winter diplomacy strong.';
    }

    this.endStats.innerHTML = `
      <div class="stat-box"><div class="k">Settlers</div><div class="v">${state.settlers} / ${state.initialSettlers}</div></div>
      <div class="stat-box"><div class="k">Charter Profit</div><div class="v">${state.meters.profit}</div></div>
      <div class="stat-box"><div class="k">Ledger Score</div><div class="v">${state.score}</div></div>
    `;
    this.endRecordLine.textContent = `Best Ledger Score: ${record.bestScore}  •  Winters Survived: ${record.victories} / ${record.runsPlayed}`;
  }
}
