import type { ActiveModal, EndSummary, HousingTier, SimSnapshot, WageTier, WaterFlowLevel, WorkdayHours } from '../types';
import type { MillSimulation } from '../sim/simulation';

const FLOW_LABELS = ['Low', 'Steady', 'Brisk', 'Max'] as const;
const WAGE_LABELS = ['$1.50/d', '$2.25/d', '$3.00/d'] as const;
const HOUSING_LABELS = ['Spartan · $8/d', 'Decent · $18/d', 'Warm · $30/d'] as const;

export class HudController {
  private sim: MillSimulation;
  private onToggleMute: () => boolean;

  private titleOverlay = document.getElementById('title-overlay')!;
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private modalOverlay = document.getElementById('modal-overlay')!;
  private modalContent = document.getElementById('modal-content')!;

  private elFunds = document.getElementById('hud-funds')!;
  private elNet = document.getElementById('hud-net')!;
  private elBolts = document.getElementById('hud-bolts')!;
  private elRate = document.getElementById('hud-rate')!;
  private elDay = document.getElementById('hud-day')!;
  private elTime = document.getElementById('hud-time')!;
  private elClockHand = document.getElementById('clock-hand')!;
  private elClockArc = document.getElementById('clock-shift-arc')!;
  private elUnrestLabel = document.getElementById('hud-unrest-label')!;
  private elUnrestBar = document.getElementById('hud-unrest-bar')!;
  private elWearLabel = document.getElementById('hud-wear-label')!;
  private elWearBar = document.getElementById('hud-wear-bar')!;
  private elBanner = document.getElementById('active-banner')!;
  private elToastBox = document.getElementById('toast-box')!;

  private elMetaFlow = document.getElementById('meta-flow')!;
  private elMetaHours = document.getElementById('meta-hours')!;
  private elMetaWages = document.getElementById('meta-wages')!;
  private elMetaHousing = document.getElementById('meta-housing')!;

  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnRepair = document.getElementById('btn-repair') as HTMLButtonElement;

  private toastTimeout: number | null = null;
  private renderedModalId: string | null = null;
  private renderedEndSummary = false;

  constructor(sim: MillSimulation, onStartAudio: () => void, onToggleMute: () => boolean) {
    this.sim = sim;
    this.onToggleMute = onToggleMute;

    const startHandler = () => {
      onStartAudio();
      this.sim.startGame();
    };

    this.btnStart.addEventListener('click', startHandler);
    this.titleOverlay.addEventListener('click', (ev) => {
      if (ev.target === this.titleOverlay) startHandler();
    });

    this.btnPause.addEventListener('click', () => {
      onStartAudio();
      this.sim.togglePause();
    });

    this.btnSpeed.addEventListener('click', () => {
      onStartAudio();
      this.sim.toggleSpeed();
    });

    this.btnMute.addEventListener('click', () => {
      onStartAudio();
      const muted = this.onToggleMute();
      this.btnMute.textContent = muted ? '✕' : '♪';
    });

    this.btnRepair.addEventListener('click', () => {
      onStartAudio();
      this.sim.repairLooms();
    });

    // Segmented management controls
    document.querySelectorAll<HTMLElement>('.seg-row').forEach((row) => {
      const ctrl = row.dataset.control;
      row.querySelectorAll<HTMLButtonElement>('.seg-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          onStartAudio();
          const val = Number(btn.dataset.val);
          if (ctrl === 'waterFlow') this.sim.setWaterFlow(val as WaterFlowLevel);
          else if (ctrl === 'workdayHours') this.sim.setWorkdayHours(val as WorkdayHours);
          else if (ctrl === 'wageTier') this.sim.setWageTier(val as WageTier);
          else if (ctrl === 'housingTier') this.sim.setHousingTier(val as HousingTier);
        });
      });
    });

    // Bind simulation events
    this.sim.on('state-change', (snap) => this.render(snap));
    this.sim.on('toast', (msg) => this.showToast(msg));
    this.render(this.sim.getSnapshot());
  }

  public highlightCard(cardId: string): void {
    const el = document.getElementById(cardId);
    if (!el) return;
    el.classList.add('highlight');
    window.setTimeout(() => el.classList.remove('highlight'), 900);
  }

  public showToast(msg: string): void {
    this.elToastBox.innerHTML = `<div class="toast-pill">${msg}</div>`;
    if (this.toastTimeout !== null) window.clearTimeout(this.toastTimeout);
    this.toastTimeout = window.setTimeout(() => {
      this.elToastBox.innerHTML = '';
    }, 3600);
  }

  private formatHour(h: number): string {
    const whole = Math.floor(h) % 24;
    const ampm = whole >= 12 ? 'PM' : 'AM';
    const h12 = whole % 12 === 0 ? 12 : whole % 12;
    return `${h12}:00 ${ampm}`;
  }

  private updateClockDial(hour: number, workdayHours: number): void {
    // 24-hour clockwork dial: 0h at top, clockwise
    const angleDeg = (hour / 24) * 360;
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const x2 = 24 + Math.cos(rad) * 14.5;
    const y2 = 24 + Math.sin(rad) * 14.5;
    this.elClockHand.setAttribute('x2', x2.toFixed(1));
    this.elClockHand.setAttribute('y2', y2.toFixed(1));

    // Workday shift arc from 5:00 AM to 5+workdayHours
    const startAngle = ((5 / 24) * 360 - 90) * (Math.PI / 180);
    const endAngle = (((5 + workdayHours) / 24) * 360 - 90) * (Math.PI / 180);
    const r = 19;
    const sx = 24 + Math.cos(startAngle) * r;
    const sy = 24 + Math.sin(startAngle) * r;
    const ex = 24 + Math.cos(endAngle) * r;
    const ey = 24 + Math.sin(endAngle) * r;
    const largeArc = workdayHours > 12 ? 1 : 0;
    this.elClockArc.setAttribute(
      'd',
      `M24,24 L${sx.toFixed(1)},${sy.toFixed(1)} A${r},${r} 0 ${largeArc},1 ${ex.toFixed(1)},${ey.toFixed(1)} Z`
    );
  }

  private render(snap: SimSnapshot): void {
    const playing = snap.screen === 'playing';
    const isTitle = snap.screen === 'title';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.hudTop.classList.toggle('hidden', isTitle);
    this.hudBottom.classList.toggle('hidden', isTitle);

    // Ledger numbers
    this.elFunds.textContent = `$${snap.funds}`;
    this.elFunds.className = `stat-value ${snap.funds < 30 ? 'stat-negative' : ''}`;
    const netSign = snap.dailyNetEstimate >= 0 ? '+' : '';
    this.elNet.textContent = `${netSign}$${snap.dailyNetEstimate} / day`;
    this.elNet.className = `stat-sub ${snap.dailyNetEstimate >= 0 ? 'stat-positive' : 'stat-negative'}`;

    this.elBolts.textContent = `${snap.clothBolts} / ${snap.quotaBolts}`;
    this.elRate.textContent = `${snap.dailyBoltsEstimate} bolts/d · $${snap.clothPrice.toFixed(2)}`;

    // Clockwork dial
    this.elDay.textContent = `Day ${snap.day} / ${snap.maxDays}`;
    this.elTime.textContent = `${this.formatHour(snap.hour)} · ${snap.inShift ? 'Shift' : 'Rest'}`;
    this.updateClockDial(snap.hour, snap.workdayHours);
    this.btnPause.textContent = snap.paused ? '▶' : '||';
    this.btnPause.classList.toggle('active', snap.paused);
    this.btnSpeed.textContent = `${snap.speedMultiplier}x`;
    this.btnSpeed.classList.toggle('active', snap.speedMultiplier === 2);

    // Unrest & Loom Wear meters
    const unrestStatus =
      snap.strikeActive
        ? 'Turn-Out!'
        : snap.rentStrikeActive
          ? 'Sit-In!'
          : snap.unrest >= 65
            ? 'Restless'
            : snap.unrest >= 38
              ? 'Weary'
              : 'Calm';
    this.elUnrestLabel.textContent = `${unrestStatus} ${snap.unrest}%`;
    this.elUnrestBar.style.width = `${snap.unrest}%`;
    this.elUnrestBar.style.backgroundColor =
      snap.unrest >= 65 ? '#a62b22' : snap.unrest >= 38 ? '#c97a22' : '#3c6b47';

    this.elWearLabel.textContent = `${snap.loomWear}%`;
    this.elWearBar.style.width = `${snap.loomWear}%`;
    this.elWearBar.style.backgroundColor =
      snap.loomWear >= 65 ? '#a62b22' : snap.loomWear >= 40 ? '#c97a22' : '#3b586b';

    // Active status banner (Drought / Strike / Market)
    const statuses: string[] = [];
    let isWarn = false;
    if (snap.strikeActive) {
      statuses.push(`Turn-Out Walkout (${snap.strikeDaysLeft}d)`);
      isWarn = true;
    }
    if (snap.rentStrikeActive) {
      statuses.push(`Boardinghouse Sit-In (-35% output, ${snap.rentStrikeDaysLeft}d)`);
      isWarn = true;
    }
    if (snap.droughtDaysLeft > 0) {
      statuses.push(`River Drought: Waterwheel Capped (${snap.droughtDaysLeft}d)`);
      isWarn = true;
    }
    if (snap.frostDaysLeft > 0) {
      statuses.push(`October Frost (${snap.frostDaysLeft}d)`);
      isWarn = true;
    }
    if (snap.marketDaysLeft > 0) {
      const pct = Math.round((snap.marketPriceMult - 1) * 100);
      statuses.push(`Boston Cloth Market ${pct > 0 ? '+' : ''}${pct}% (${snap.marketDaysLeft}d)`);
    }

    if (statuses.length > 0 && playing) {
      this.elBanner.textContent = statuses.join('  ·  ');
      this.elBanner.className = `active-banner visible ${isWarn ? '' : 'info'}`;
    } else {
      this.elBanner.className = 'active-banner';
    }

    // Bottom management cards
    this.elMetaFlow.textContent =
      snap.droughtDaysLeft > 0
        ? `Drought Cap · ${snap.dailyBoltsEstimate}/d`
        : `${FLOW_LABELS[snap.waterFlow]} · ${snap.dailyBoltsEstimate}/d`;
    this.elMetaHours.textContent =
      snap.workdayHours === 10 ? '10h Charter' : `${snap.workdayHours}h Shift`;
    this.elMetaWages.textContent = WAGE_LABELS[snap.wageTier];
    this.elMetaHousing.textContent = HOUSING_LABELS[snap.housingTier];

    this.syncSegmented('waterFlow', snap.waterFlow);
    this.syncSegmented('workdayHours', snap.workdayHours);
    this.syncSegmented('wageTier', snap.wageTier);
    this.syncSegmented('housingTier', snap.housingTier);

    this.btnRepair.disabled = !playing || snap.loomWear <= 5 || snap.funds < 25;
    this.btnRepair.classList.toggle('urgent', snap.loomWear >= 55 && snap.funds >= 25);

    // Modals (Active Petition/Event or Game End Summary)
    if (snap.screen === 'gameover' && snap.endSummary) {
      if (!this.renderedEndSummary) {
        this.renderedEndSummary = true;
        this.renderedModalId = null;
        this.renderEndSummary(snap.endSummary);
      }
      this.modalOverlay.classList.add('visible');
    } else if (snap.activeModal) {
      this.renderedEndSummary = false;
      if (this.renderedModalId !== snap.activeModal.id) {
        this.renderedModalId = snap.activeModal.id;
        this.renderActiveModal(snap.activeModal);
      }
      this.modalOverlay.classList.add('visible');
    } else {
      this.renderedModalId = null;
      this.renderedEndSummary = false;
      this.modalOverlay.classList.remove('visible');
    }
  }

  private syncSegmented(control: string, activeVal: number): void {
    const row = document.querySelector<HTMLElement>(`.seg-row[data-control="${control}"]`);
    if (!row) return;
    row.querySelectorAll<HTMLButtonElement>('.seg-btn').forEach((btn) => {
      const val = Number(btn.dataset.val);
      const selected = val === activeVal;
      btn.classList.toggle('selected', selected);
      btn.classList.remove('safe', 'warn');
      if (selected) {
        if (control === 'workdayHours' && val === 10) btn.classList.add('safe');
        if (control === 'workdayHours' && val === 13) btn.classList.add('warn');
        if (control === 'waterFlow' && val === 3) btn.classList.add('warn');
      }
    });
  }

  private renderActiveModal(modal: ActiveModal): void {
    const tagClass =
      modal.category === 'event' ? 'event' : modal.category === 'inquiry' ? 'inquiry' : '';
    const choicesHtml = modal.choices
      .map(
        (c) => `
      <button class="choice-btn ${c.tone}" data-choice="${c.id}">
        <span class="choice-label">${c.label}</span>
        <span class="choice-effect">${c.effectSummary}</span>
      </button>
    `
      )
      .join('');

    this.modalContent.innerHTML = `
      <div class="broadsheet-tag ${tagClass}">${modal.tagText}</div>
      <h2 class="broadsheet-title">${modal.title}</h2>
      <p class="broadsheet-body">${modal.body}</p>
      <div class="choice-list">${choicesHtml}</div>
    `;

    this.modalContent.querySelectorAll<HTMLButtonElement>('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.choice;
        if (id) this.sim.resolveModal(id);
      });
    });
  }

  private renderEndSummary(summary: EndSummary): void {
    const tagClass = summary.victory ? 'event' : '';
    this.modalContent.innerHTML = `
      <div class="broadsheet-tag ${tagClass}">${summary.victory ? 'Autumn Term Complete' : 'Mill Ledger Closed'}</div>
      <h2 class="broadsheet-title">${summary.verdictTitle}</h2>
      <p class="broadsheet-body">${summary.verdictBody}</p>
      <div class="summary-grid">
        <div class="summary-cell">
          <span>Cloth Woven</span>
          <strong>${summary.clothBolts} / ${summary.quotaBolts} bolts</strong>
        </div>
        <div class="summary-cell">
          <span>Final Treasury</span>
          <strong>$${summary.funds}</strong>
        </div>
        <div class="summary-cell">
          <span>Avg. Workday</span>
          <strong>${summary.avgWorkdayHours} hours</strong>
        </div>
        <div class="summary-cell">
          <span>Petitions / Crackdowns</span>
          <strong>${summary.petitionsMediated} / ${summary.crackdownsUsed}</strong>
        </div>
      </div>
      <div style="text-align:center;">
        <button class="primary-btn" id="btn-replay">Begin New Term</button>
      </div>
    `;

    const replay = document.getElementById('btn-replay');
    replay?.addEventListener('click', () => {
      this.sim.startGame();
    });
  }
}
