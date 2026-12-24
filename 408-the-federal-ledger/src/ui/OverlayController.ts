import EventEmitter from 'eventemitter3';
import { CHAPTERS, evaluateChapter, getCreditTier } from '../data/chapters';
import {
  ChapterId,
  ChapterResolution,
  EndSummary,
  MetricDeltas,
  PolicyValues,
  TreasuryMetrics,
} from '../types';

export interface OverlayEvents {
  start: () => void;
  policyChange: (key: keyof PolicyValues, value: PolicyValues[keyof PolicyValues]) => void;
  sealBill: () => void;
  nextChapter: () => void;
  restart: () => void;
  toggleMute: () => void;
}

export class OverlayController extends EventEmitter<OverlayEvents> {
  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private titleHint = document.getElementById('title-control-hint')!;

  private hudBar = document.getElementById('hud-bar')!;
  private hudYear = document.getElementById('hud-year')!;
  private hudCh = document.getElementById('hud-ch')!;
  private btnGuide = document.getElementById('btn-guide') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private hudTooltip = document.getElementById('hud-tooltip')!;

  private valCredit = document.getElementById('val-credit')!;
  private barCredit = document.getElementById('bar-credit')!;
  private subCredit = document.getElementById('sub-credit')!;
  private deltaCredit = document.getElementById('delta-credit')!;

  private valSilver = document.getElementById('val-silver')!;
  private barSilver = document.getElementById('bar-silver')!;
  private deltaSilver = document.getElementById('delta-silver')!;

  private valSupport = document.getElementById('val-support')!;
  private barSupport = document.getElementById('bar-support')!;
  private deltaSupport = document.getElementById('delta-support')!;

  private valStability = document.getElementById('val-stability')!;
  private barStability = document.getElementById('bar-stability')!;
  private deltaStability = document.getElementById('delta-stability')!;

  private policyFolio = document.getElementById('policy-folio')!;
  private folioTag = document.getElementById('folio-tag')!;
  private folioTitle = document.getElementById('folio-title')!;
  private folioBody = document.getElementById('folio-body')!;
  private forecastChips = document.getElementById('forecast-chips')!;
  private btnSeal = document.getElementById('btn-seal') as HTMLButtonElement;

  private resCard = document.getElementById('resolution-card')!;
  private resBadge = document.getElementById('res-badge')!;
  private resHeadline = document.getElementById('res-headline')!;
  private resText = document.getElementById('res-text')!;
  private resDeltas = document.getElementById('res-deltas')!;
  private resNote = document.getElementById('res-note')!;
  private btnNext = document.getElementById('btn-next') as HTMLButtonElement;

  private guideModal = document.getElementById('guide-modal')!;
  private btnCloseGuide = document.getElementById('btn-close-guide') as HTMLButtonElement;

  private endModal = document.getElementById('end-modal')!;
  private endKicker = document.getElementById('end-kicker')!;
  private endTitle = document.getElementById('end-title')!;
  private endGrade = document.getElementById('end-grade')!;
  private endTier = document.getElementById('end-tier')!;
  private endSubtitle = document.getElementById('end-subtitle')!;
  private endStats = document.getElementById('end-stats')!;
  private endSummary = document.getElementById('end-summary')!;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private tooltipTimer: number | null = null;
  private deltaTimer: number | null = null;

  constructor() {
    super();

    if (window.matchMedia?.('(pointer: coarse)').matches) {
      this.titleHint.textContent = 'Tap to begin · Slide dials & stamp bills into law';
    }

    this.btnStart.addEventListener('click', () => this.emit('start'));
    this.btnSeal.addEventListener('click', () => this.emit('sealBill'));
    this.btnNext.addEventListener('click', () => this.emit('nextChapter'));
    this.btnRestart.addEventListener('click', () => this.emit('restart'));
    this.btnMute.addEventListener('click', () => this.emit('toggleMute'));

    this.btnGuide.addEventListener('click', () => {
      this.guideModal.classList.add('visible');
    });
    this.btnCloseGuide.addEventListener('click', () => {
      this.guideModal.classList.remove('visible');
    });
    this.guideModal.addEventListener('click', (e) => {
      if (e.target === this.guideModal) this.guideModal.classList.remove('visible');
    });

    // Metric hover/tap tooltips
    const plates = this.hudBar.querySelectorAll<HTMLElement>('.metric-plate');
    plates.forEach((plate) => {
      const tip = plate.dataset.tip || '';
      plate.addEventListener('mouseenter', () => this.showTooltip(tip));
      plate.addEventListener('mouseleave', () => this.hideTooltip());
      plate.addEventListener('click', () => {
        this.showTooltip(tip);
        if (this.tooltipTimer) window.clearTimeout(this.tooltipTimer);
        this.tooltipTimer = window.setTimeout(() => this.hideTooltip(), 3600);
      });
    });
  }

  setMuteIcon(muted: boolean): void {
    this.btnMute.textContent = muted ? '✕' : '♪';
    this.btnMute.title = muted ? 'Unmute Audio' : 'Mute Audio';
  }

  private showTooltip(text: string): void {
    if (!text) return;
    this.hudTooltip.textContent = text;
    this.hudTooltip.classList.add('visible');
  }

  private hideTooltip(): void {
    this.hudTooltip.classList.remove('visible');
  }

  showTitle(): void {
    this.titleOverlay.classList.remove('hidden');
    this.hudBar.classList.remove('visible');
    this.policyFolio.classList.remove('visible');
    this.resCard.classList.remove('visible');
    this.endModal.classList.remove('visible');
    this.guideModal.classList.remove('visible');
  }

  showPlaying(): void {
    this.titleOverlay.classList.add('hidden');
    this.hudBar.classList.add('visible');
    this.policyFolio.classList.add('visible');
    this.resCard.classList.remove('visible');
    this.endModal.classList.remove('visible');
    this.btnSeal.disabled = false;
  }

  updateMetrics(metrics: TreasuryMetrics, deltas?: MetricDeltas): void {
    const tier = getCreditTier(metrics.creditRating);
    this.valCredit.textContent = `${metrics.creditRating}`;
    this.subCredit.textContent = tier;
    this.barCredit.style.width = `${metrics.creditRating}%`;
    this.barCredit.style.backgroundColor =
      metrics.creditRating >= 70 ? '#32b87a' : metrics.creditRating >= 45 ? '#eab955' : '#d64b4b';

    this.valSilver.textContent = `$${metrics.silverReserves.toFixed(1)}M`;
    const silverPct = Math.min(100, (metrics.silverReserves / 20) * 100);
    this.barSilver.style.width = `${silverPct}%`;
    this.barSilver.style.backgroundColor =
      metrics.silverReserves <= 3 ? '#d64b4b' : '#d8e3e8';

    this.valSupport.textContent = `${metrics.agrarianSupport}%`;
    this.barSupport.style.width = `${metrics.agrarianSupport}%`;
    this.barSupport.style.backgroundColor =
      metrics.agrarianSupport >= 50 ? '#eab955' : metrics.agrarianSupport >= 28 ? '#d68b38' : '#d64b4b';

    this.valStability.textContent = `${metrics.frontierStability}%`;
    this.barStability.style.width = `${metrics.frontierStability}%`;
    this.barStability.style.backgroundColor =
      metrics.frontierStability >= 50 ? '#32b87a' : metrics.frontierStability >= 30 ? '#eab955' : '#d64b4b';

    if (deltas) {
      this.flashDelta(this.deltaCredit, deltas.creditRating, '');
      this.flashDelta(this.deltaSilver, deltas.silverReserves, 'M', '$');
      this.flashDelta(this.deltaSupport, deltas.agrarianSupport, '%');
      this.flashDelta(this.deltaStability, deltas.frontierStability, '%');
    }
  }

  private flashDelta(el: HTMLElement, val: number, suffix: string, prefix = ''): void {
    if (Math.abs(val) < 0.05) {
      el.classList.remove('show');
      return;
    }
    const sign = val > 0 ? '+' : '-';
    const absStr = suffix === 'M' ? Math.abs(val).toFixed(1) : `${Math.round(Math.abs(val))}`;
    el.textContent = `${sign}${prefix}${absStr}${suffix}`;
    el.className = `metric-delta show ${val > 0 ? 'pos' : 'neg'}`;
    if (this.deltaTimer) window.clearTimeout(this.deltaTimer);
    this.deltaTimer = window.setTimeout(() => {
      this.deltaCredit.classList.remove('show');
      this.deltaSilver.classList.remove('show');
      this.deltaSupport.classList.remove('show');
      this.deltaStability.classList.remove('show');
    }, 2600);
  }

  renderChapter(chapterId: ChapterId, policy: PolicyValues, metrics: TreasuryMetrics): void {
    const meta = CHAPTERS[chapterId - 1];
    this.hudYear.textContent = `${meta.year}`;
    this.hudCh.textContent = `Ch. ${meta.roman} / V`;
    this.folioTag.textContent = `Chapter ${meta.roman} · ${meta.year}`;
    this.folioTitle.textContent = meta.title;
    this.btnSeal.textContent =
      chapterId === 5 ? '⚖ Issue Federal Orders' : '⚖ Sign & Seal Bill';

    this.folioBody.innerHTML = '';

    const brief = document.createElement('p');
    brief.className = 'folio-brief';
    brief.textContent = meta.brief;
    this.folioBody.appendChild(brief);

    if (chapterId === 5 && metrics.frontierStability < 55) {
      const alert = document.createElement('div');
      alert.className = 'crisis-alert';
      alert.textContent =
        'Frontier Alert: Heavy earlier excise pressure has inflamed western counties! Combine rate relief, grain subsidies, and militia discipline carefully.';
      this.folioBody.appendChild(alert);
    }

    if (chapterId === 1) {
      this.addSlider(
        'Bond Interest Rate',
        `${policy.bondInterestRate}%`,
        'Higher interest honors creditors & lifts foreign credit, but drains silver.',
        3,
        8,
        1,
        policy.bondInterestRate,
        '3% Low',
        '8% Generous',
        (v) => this.emit('policyChange', 'bondInterestRate', v)
      );
      this.addSlider(
        'State War-Debt Assumption',
        `${policy.assumptionRatio}%`,
        'Assuming state debts unifies national credit, but angers debt-free agrarian states.',
        0,
        100,
        10,
        policy.assumptionRatio,
        '0% None',
        '100% Full Union',
        (v) => this.emit('policyChange', 'assumptionRatio', v)
      );
      this.addChoices(
        'War Bond Redemption Policy',
        'Honor original paper face value (par) or redeem at discounted market rates?',
        [
          { id: 'par', title: 'Redeem at Full Par', sub: '+High Credit · -Agrarian Support' },
          { id: 'discount', title: 'Market Discount', sub: '+Agrarian Support · -Credit Trust' },
        ],
        policy.redemptionMode,
        true,
        (id) => this.emit('policyChange', 'redemptionMode', id as PolicyValues['redemptionMode'])
      );
    } else if (chapterId === 2) {
      this.addChoices(
        'Negotiation Proposal to Agrarian Leaders',
        'Choose how to break the congressional deadlock over debt assumption:',
        [
          {
            id: 'potomac',
            title: 'Potomac Capital Grand Bargain',
            sub: 'Relocate permanent capital to the Potomac for full debt assumption (+Support, +Credit)',
          },
          {
            id: 'philadelphia_rebate',
            title: 'Keep Philadelphia + Southern Silver Rebates',
            sub: 'Pay direct silver rebates to debt-free states (Heavy Silver cost, +Support)',
          },
          {
            id: 'partisan_push',
            title: 'Force a Northern Partisan Vote',
            sub: 'Refuse capital relocation; save silver but risk severe agrarian backlash',
          },
        ],
        policy.capitalDeal,
        false,
        (id) => this.emit('policyChange', 'capitalDeal', id as PolicyValues['capitalDeal'])
      );
      this.addToggle(
        '10-Year Temporary Seat in Philadelphia',
        'Grants Pennsylvania delegates a decade-long interim capital (+6% Support, -$0.5M Silver).',
        policy.tempSeatClause,
        (val) => this.emit('policyChange', 'tempSeatClause', val)
      );
    } else if (chapterId === 3) {
      this.addChoices(
        'Constitutional Construction Argument',
        'Defend the 20-year National Bank charter before Congress and the President:',
        [
          {
            id: 'loose',
            title: 'Loose Construction ("Necessary & Proper")',
            sub: 'Invoke implied powers for a strong central bank (+Max Credit, -Agrarian Support)',
          },
          {
            id: 'balanced',
            title: 'Balanced Charter & Congressional Audits',
            sub: 'Cap federal stake at 20% with oversight (+Strong Credit, minimal pushback)',
          },
          {
            id: 'strict',
            title: 'Strict Construction (State Banks Only)',
            sub: 'Yield to strict reading of the Constitution (+High Support, -Credit Rating)',
          },
        ],
        policy.constructionMode,
        false,
        (id) =>
          this.emit('policyChange', 'constructionMode', id as PolicyValues['constructionMode'])
      );
      this.addSlider(
        'Public Subscription Bank Capital',
        `$${policy.bankCapital}M`,
        'Larger bank capitalization boosts sovereign credit and silver liquidity.',
        2,
        10,
        1,
        policy.bankCapital,
        '$2M Modest',
        '$10M Grand',
        (v) => this.emit('policyChange', 'bankCapital', v)
      );
    } else if (chapterId === 4) {
      this.addSlider(
        'Customs Import Tariff',
        `${policy.customsTariff}%`,
        'Atlantic port duties fund the Treasury reliably; steep rates irk Southern importers.',
        5,
        25,
        1,
        policy.customsTariff,
        '5% Free Trade',
        '25% Protective',
        (v) => this.emit('policyChange', 'customsTariff', v)
      );
      this.addSlider(
        'Domestic Whiskey Excise Tax',
        `${policy.whiskeyExcise}¢/gal`,
        'Generates silver revenue, but rates above 10¢ sharply erode Frontier Stability!',
        0,
        30,
        2,
        policy.whiskeyExcise,
        '0¢ Repealed',
        '30¢ Steep',
        (v) => this.emit('policyChange', 'whiskeyExcise', v)
      );
      this.addToggle(
        'Deploy Federal Revenue Cutters & Inspectors',
        'Boosts silver tax collection (+$1.4M), but angers western distilleries (-10% Stability).',
        policy.revenueCutters,
        (val) => this.emit('policyChange', 'revenueCutters', val)
      );
    } else if (chapterId === 5) {
      this.addSlider(
        'Fiscal Compromise: Excise Rate Relief',
        `${policy.exciseRelief}% off`,
        'Trimming whiskey excise rates calms moderate frontier farmers at a silver cost.',
        0,
        60,
        10,
        policy.exciseRelief,
        '0% Firm',
        '60% Generous',
        (v) => this.emit('policyChange', 'exciseRelief', v)
      );
      this.addChoices(
        'Military Posture: State Militia Deployment',
        'Decide how federal authority responds to armed tax resistance:',
        [
          {
            id: 'stand_down',
            title: 'Stand Down',
            sub: 'Avoid force; saves silver but weakens federal credit & law enforcement',
          },
          {
            id: 'defensive_guard',
            title: 'Defensive State Guard',
            sub: 'Protect courthouses & envoys (-$1.6M Silver, steady order)',
          },
          {
            id: 'federal_march',
            title: 'Federalized Militia March',
            sub: 'Show decisive federal resolve (+High Credit, -$3.0M; pair with subsidies!)',
          },
        ],
        policy.militiaPosture,
        false,
        (id) => this.emit('policyChange', 'militiaPosture', id as PolicyValues['militiaPosture'])
      );
      this.addSlider(
        'Diplomatic Envoys & Grain-Transport Subsidies',
        `$${policy.grainSubsidy.toFixed(1)}M`,
        'Fund turnpikes & river barges so western farmers can ship raw grain east profitably.',
        0,
        4,
        0.5,
        policy.grainSubsidy,
        '$0.0M None',
        '$4.0M Full Relief',
        (v) => this.emit('policyChange', 'grainSubsidy', v)
      );
    }

    this.updateForecast(chapterId, policy, metrics);
  }

  updateForecast(chapterId: ChapterId, policy: PolicyValues, metrics: TreasuryMetrics): void {
    const preview = evaluateChapter(chapterId, policy, metrics).deltas;
    this.forecastChips.innerHTML = '';

    const items: { label: string; val: number; fmt: (n: number) => string }[] = [
      { label: 'Credit', val: preview.creditRating, fmt: (n) => `${n > 0 ? '+' : ''}${n}` },
      {
        label: 'Silver',
        val: preview.silverReserves,
        fmt: (n) => `${n > 0 ? '+' : '-'}$${Math.abs(n).toFixed(1)}M`,
      },
      { label: 'Support', val: preview.agrarianSupport, fmt: (n) => `${n > 0 ? '+' : ''}${n}%` },
      { label: 'Frontier', val: preview.frontierStability, fmt: (n) => `${n > 0 ? '+' : ''}${n}%` },
    ];

    for (const item of items) {
      const span = document.createElement('span');
      const cls = item.val > 0.05 ? 'pos' : item.val < -0.05 ? 'neg' : '';
      span.className = `f-chip ${cls}`;
      span.textContent = `${item.label} ${Math.abs(item.val) < 0.05 ? '0' : item.fmt(item.val)}`;
      this.forecastChips.appendChild(span);
    }
  }

  showResolution(res: ChapterResolution, isFinalChapter: boolean): void {
    this.policyFolio.classList.remove('visible');
    this.resCard.classList.add('visible');

    this.resBadge.textContent = res.passed ? 'Bill Sealed Into Law' : 'Contested Decree';
    this.resBadge.className = `res-badge ${res.passed ? '' : 'warn'}`;
    this.resHeadline.textContent = res.headline;
    this.resText.textContent = res.narrative;
    this.resNote.textContent = res.historicalNote;

    const d = res.deltas;
    this.resDeltas.innerHTML = `
      ${this.deltaRowHtml('Credit Rating', d.creditRating, '')}
      ${this.deltaRowHtml('Silver Reserves', d.silverReserves, 'M', '$')}
      ${this.deltaRowHtml('Agrarian Support', d.agrarianSupport, '%')}
      ${this.deltaRowHtml('Frontier Stability', d.frontierStability, '%')}
    `;

    this.btnNext.textContent = isFinalChapter
      ? 'Inspect 1795 Final Audit →'
      : 'Advance to Next Chapter →';
  }

  private deltaRowHtml(label: string, val: number, suffix: string, prefix = ''): string {
    const cls = val > 0.05 ? 'pos' : val < -0.05 ? 'neg' : '';
    const sign = val > 0.05 ? '+' : val < -0.05 ? '-' : '';
    const num =
      Math.abs(val) < 0.05
        ? '0'
        : suffix === 'M'
          ? `${sign}${prefix}${Math.abs(val).toFixed(1)}${suffix}`
          : `${sign}${Math.round(Math.abs(val))}${suffix}`;
    return `<div class="res-delta-row"><span>${label}</span><span class="res-delta-val ${cls}">${num}</span></div>`;
  }

  showEndSummary(summary: EndSummary, metrics: TreasuryMetrics): void {
    this.policyFolio.classList.remove('visible');
    this.resCard.classList.remove('visible');
    this.endModal.classList.add('visible');

    this.endKicker.textContent = summary.victory
      ? '1795 · Treasury Final Audit · Victory'
      : 'Treasury Audit · Term Ended';
    this.endTitle.textContent = summary.title;
    this.endGrade.textContent = summary.grade;
    this.endTier.textContent = summary.tierLabel;
    this.endSubtitle.textContent = summary.subtitle;
    this.endSummary.textContent = summary.epilogue;

    this.endStats.innerHTML = `
      <div class="end-stat"><div class="end-stat-k">National Credit</div><div class="end-stat-v">${metrics.creditRating} / 100</div></div>
      <div class="end-stat"><div class="end-stat-k">Silver Reserves</div><div class="end-stat-v">$${metrics.silverReserves.toFixed(1)}M</div></div>
      <div class="end-stat"><div class="end-stat-k">Agrarian Support</div><div class="end-stat-v">${metrics.agrarianSupport}%</div></div>
      <div class="end-stat"><div class="end-stat-k">Frontier Stability</div><div class="end-stat-v">${metrics.frontierStability}%</div></div>
    `;
  }

  private addSlider(
    name: string,
    valText: string,
    tip: string,
    min: number,
    max: number,
    step: number,
    value: number,
    minLabel: string,
    maxLabel: string,
    onChange: (v: number) => void
  ): void {
    const block = document.createElement('div');
    block.className = 'control-block';
    block.innerHTML = `
      <div class="control-head">
        <span class="control-name">${name}</span>
        <span class="control-val">${valText}</span>
      </div>
      <div class="control-tip">${tip}</div>
      <input type="range" class="ledger-slider" min="${min}" max="${max}" step="${step}" value="${value}" />
      <div class="slider-scale"><span>${minLabel}</span><span>${maxLabel}</span></div>
    `;
    const slider = block.querySelector('input') as HTMLInputElement;
    const valSpan = block.querySelector('.control-val') as HTMLElement;
    slider.addEventListener('input', () => {
      const v = parseFloat(slider.value);
      if (valText.startsWith('$')) valSpan.textContent = `$${step < 1 ? v.toFixed(1) : v}M`;
      else if (valText.includes('¢')) valSpan.textContent = `${v}¢/gal`;
      else if (valText.includes('off')) valSpan.textContent = `${v}% off`;
      else valSpan.textContent = `${v}%`;
      onChange(v);
    });
    this.folioBody.appendChild(block);
  }

  private addChoices(
    name: string,
    tip: string,
    options: { id: string; title: string; sub: string }[],
    selectedId: string,
    twoCol: boolean,
    onSelect: (id: string) => void
  ): void {
    const block = document.createElement('div');
    block.className = 'control-block';
    block.innerHTML = `
      <div class="control-head"><span class="control-name">${name}</span></div>
      <div class="control-tip">${tip}</div>
      <div class="choice-grid ${twoCol ? 'two-col' : ''}"></div>
    `;
    const grid = block.querySelector('.choice-grid')!;
    const buttons: HTMLButtonElement[] = [];

    for (const opt of options) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `choice-btn ${opt.id === selectedId ? 'selected' : ''}`;
      btn.innerHTML = `<span class="choice-btn-title">${opt.title}</span><span class="choice-btn-sub">${opt.sub}</span>`;
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        onSelect(opt.id);
      });
      buttons.push(btn);
      grid.appendChild(btn);
    }

    this.folioBody.appendChild(block);
  }

  private addToggle(
    name: string,
    tip: string,
    active: boolean,
    onToggle: (val: boolean) => void
  ): void {
    const div = document.createElement('div');
    div.className = `clause-toggle ${active ? 'active' : ''}`;
    div.setAttribute('role', 'checkbox');
    div.setAttribute('aria-checked', String(active));
    div.tabIndex = 0;
    div.innerHTML = `
      <div class="clause-box">${active ? '✓' : ''}</div>
      <div>
        <div class="control-name" style="font-size:13px;">${name}</div>
        <div class="control-tip" style="margin:0;">${tip}</div>
      </div>
    `;
    let state = active;
    const toggle = () => {
      state = !state;
      div.classList.toggle('active', state);
      div.setAttribute('aria-checked', String(state));
      (div.querySelector('.clause-box') as HTMLElement).textContent = state ? '✓' : '';
      onToggle(state);
    };
    div.addEventListener('click', toggle);
    div.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
    this.folioBody.appendChild(div);
  }
}
