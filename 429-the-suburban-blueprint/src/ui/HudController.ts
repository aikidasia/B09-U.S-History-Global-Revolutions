import EventEmitter from 'eventemitter3';
import {
  DistrictParcel,
  OverlayMode,
  PolicyState,
  ZoningTool,
} from '../types';
import { END_YEAR, MetroSimulation, START_YEAR } from '../sim/simulation';

type ChartTab = 'equity' | 'vitality';

export class HudController {
  private sim: MetroSimulation;
  private bus: EventEmitter;
  private chartTab: ChartTab = 'equity';
  private activeOverlay: OverlayMode = 'zoning';
  private activeTool: ZoningTool = 'inspect';
  private isPlaying = false;
  private speed: 1 | 2 = 1;
  private muted = false;
  private mobileDossierOpen = false;

  // Cached DOM references
  private hudRoot = document.getElementById('hud-root')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private summaryOverlay = document.getElementById('summary-overlay')!;
  private rightDossier = document.getElementById('right-dossier')!;

  private elYear = document.getElementById('hud-year')!;
  private elPlayPause = document.getElementById('btn-play-pause')!;
  private elSpeed = document.getElementById('btn-speed')!;
  private elMute = document.getElementById('btn-mute')!;
  private elOverlayTag = document.getElementById('overlay-tag')!;
  private elOverlayLegend = document.getElementById('overlay-legend')!;
  private elToolHint = document.getElementById('tool-hint')!;

  private elInspectorCard = document.getElementById('inspector-card')!;
  private elInspGrade = document.getElementById('insp-grade')!;
  private elInspName = document.getElementById('insp-name')!;
  private elInspMeta = document.getElementById('insp-meta')!;
  private elInspEquity = document.getElementById('insp-equity')!;
  private elInspTax = document.getElementById('insp-tax')!;
  private elInspPop = document.getElementById('insp-pop')!;
  private elInspStatus = document.getElementById('insp-status')!;

  private elKpiGap = document.getElementById('kpi-gap')!;
  private elKpiGapSub = document.getElementById('kpi-gap-sub')!;
  private elKpiGrad = document.getElementById('kpi-grad')!;
  private elKpiCore = document.getElementById('kpi-core')!;
  private elKpiSprawl = document.getElementById('kpi-sprawl')!;
  private elYearProgress = document.getElementById('lbl-year-progress')!;

  private elMilestoneTitle = document.getElementById('milestone-title')!;
  private elMilestoneText = document.getElementById('milestone-text')!;

  private elChartTitle = document.getElementById('chart-title')!;
  private elTrendSvg = document.getElementById('trend-svg')!;

  constructor(sim: MetroSimulation, bus: EventEmitter) {
    this.sim = sim;
    this.bus = bus;
    this.bindEvents();
    this.updateResponsiveDrawer();
    window.addEventListener('resize', () => this.updateResponsiveDrawer());
  }

  private bindEvents(): void {
    // Title screen buttons
    document.getElementById('btn-start-game')?.addEventListener('click', () => {
      this.bus.emit('ui:start', { preset: 'balanced' });
    });
    document.getElementById('btn-start-equitable')?.addEventListener('click', () => {
      this.bus.emit('ui:start', { preset: 'equitable_transit' });
    });
    document.getElementById('btn-start-redlined')?.addEventListener('click', () => {
      this.bus.emit('ui:start', { preset: 'redlined_highway' });
    });

    // Playback controls
    this.elPlayPause.addEventListener('click', () => this.bus.emit('ui:togglePlay'));
    document.getElementById('btn-step')?.addEventListener('click', () => this.bus.emit('ui:stepYear'));
    this.elSpeed.addEventListener('click', () => this.bus.emit('ui:toggleSpeed'));
    this.elMute.addEventListener('click', () => this.bus.emit('ui:toggleMute'));
    document.getElementById('btn-reset-top')?.addEventListener('click', () => this.bus.emit('ui:reset', {}));

    // Mobile policy drawer toggle
    document.getElementById('btn-mobile-dossier')?.addEventListener('click', () => {
      this.mobileDossierOpen = !this.mobileDossierOpen;
      this.rightDossier.classList.toggle('mobile-collapsed', !this.mobileDossierOpen);
    });

    // Overlay switcher buttons
    document.querySelectorAll<HTMLButtonElement>('.overlay-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.overlay as OverlayMode;
        if (mode) this.bus.emit('ui:setOverlay', mode);
      });
    });

    // Zoning tool buttons
    document.querySelectorAll<HTMLButtonElement>('.tool-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tool = btn.dataset.tool as ZoningTool;
        if (tool) this.bus.emit('ui:setTool', tool);
      });
    });

    // Policy lever buttons
    document.getElementById('pol-credit-equitable')?.addEventListener('click', () =>
      this.bus.emit('ui:setPolicy', { housingCredit: 'equitable' } as Partial<PolicyState>)
    );
    document.getElementById('pol-credit-redlined')?.addEventListener('click', () =>
      this.bus.emit('ui:setPolicy', { housingCredit: 'redlined' } as Partial<PolicyState>)
    );
    document.getElementById('pol-tuition-broad')?.addEventListener('click', () =>
      this.bus.emit('ui:setPolicy', { tuitionAccess: 'broad' } as Partial<PolicyState>)
    );
    document.getElementById('pol-tuition-restricted')?.addEventListener('click', () =>
      this.bus.emit('ui:setPolicy', { tuitionAccess: 'restricted' } as Partial<PolicyState>)
    );
    document.getElementById('pol-infra-transit')?.addEventListener('click', () =>
      this.bus.emit('ui:setPolicy', { infrastructure: 'transit' } as Partial<PolicyState>)
    );
    document.getElementById('pol-infra-highway')?.addEventListener('click', () =>
      this.bus.emit('ui:setPolicy', { infrastructure: 'highway' } as Partial<PolicyState>)
    );

    // Chart tabs
    document.getElementById('tab-equity')?.addEventListener('click', () => {
      this.chartTab = 'equity';
      document.getElementById('tab-equity')?.classList.add('active');
      document.getElementById('tab-vitality')?.classList.remove('active');
      this.renderChart();
    });
    document.getElementById('tab-vitality')?.addEventListener('click', () => {
      this.chartTab = 'vitality';
      document.getElementById('tab-vitality')?.classList.add('active');
      document.getElementById('tab-equity')?.classList.remove('active');
      this.renderChart();
    });

    // 1975 Summary buttons
    document.getElementById('btn-retry-equitable')?.addEventListener('click', () => {
      this.hideSummary();
      this.bus.emit('ui:reset', { preset: 'equitable_transit' });
    });
    document.getElementById('btn-retry-redlined')?.addEventListener('click', () => {
      this.hideSummary();
      this.bus.emit('ui:reset', { preset: 'redlined_highway' });
    });
    document.getElementById('btn-retry-inspect')?.addEventListener('click', () => {
      this.hideSummary();
    });
  }

  private updateResponsiveDrawer(): void {
    const compact = window.innerHeight <= 520 || window.innerWidth <= 780;
    if (compact) {
      this.rightDossier.classList.toggle('mobile-collapsed', !this.mobileDossierOpen);
    } else {
      this.rightDossier.classList.remove('mobile-collapsed');
    }
  }

  public showTitle(): void {
    this.titleOverlay.classList.remove('hidden');
    this.hudRoot.classList.add('hidden');
    this.summaryOverlay.classList.add('hidden');
  }

  public showGameplay(): void {
    this.titleOverlay.classList.add('hidden');
    this.hudRoot.classList.remove('hidden');
    this.summaryOverlay.classList.add('hidden');
  }

  public showSummary(): void {
    const audit = this.sim.getPolicyAuditSummary();
    const s = audit.finalSnapshot;
    const p = this.sim.policies;

    document.getElementById('sum-headline')!.textContent = audit.headline;
    document.getElementById('sum-grade')!.textContent = audit.grade;
    document.getElementById('sum-score')!.textContent = `${audit.score} / 100`;
    document.getElementById('sum-policy-recap')!.textContent =
      `Credit: ${p.housingCredit === 'equitable' ? 'Equitable GI Bill' : 'Redlined'} · ` +
      `Tuition: ${p.tuitionAccess === 'broad' ? 'Broad' : 'Restricted'} · ` +
      `Infra: ${p.infrastructure === 'transit' ? 'Transit Priority' : 'Interstate Highway'}`;

    document.getElementById('sum-gap')!.textContent = `${s.equityGapRatio.toFixed(2)}x`;
    document.getElementById('sum-gap-detail')!.textContent = `$${s.majorityEquity}k vs $${s.minorityEquity}k`;
    document.getElementById('sum-grad')!.textContent = `${s.collegeGradRate}%`;
    document.getElementById('sum-core')!.textContent = `${s.urbanCoreVitality}/100`;
    document.getElementById('sum-sprawl')!.textContent = `${s.suburbanSprawl}/100`;

    document.getElementById('sum-find-equity')!.textContent = audit.equityFinding;
    document.getElementById('sum-find-infra')!.textContent = audit.infrastructureFinding;
    document.getElementById('sum-find-edu')!.textContent = audit.educationFinding;
    document.getElementById('sum-find-history')!.textContent = audit.historicalTakeaway;

    this.summaryOverlay.classList.remove('hidden');
  }

  public hideSummary(): void {
    this.summaryOverlay.classList.add('hidden');
  }

  public setPlaybackState(playing: boolean, speed: 1 | 2): void {
    this.isPlaying = playing;
    this.speed = speed;
    this.elPlayPause.textContent = playing ? 'Pause' : this.sim.year >= END_YEAR ? 'Done' : 'Play';
    this.elSpeed.textContent = `${speed}x`;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.elMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
  }

  public setOverlayState(mode: OverlayMode): void {
    this.activeOverlay = mode;
    document.querySelectorAll<HTMLButtonElement>('.overlay-btn').forEach((btn) => {
      btn.classList.toggle('btn-active', btn.dataset.overlay === mode);
    });

    const tags: Record<OverlayMode, string> = {
      zoning: 'ZONING',
      redlining: 'HOLC CREDIT',
      infrastructure: 'CORRIDORS',
      wealth: 'HOME EQUITY',
    };
    this.elOverlayTag.textContent = tags[mode];

    const legends: Record<OverlayMode, Array<[string, string]>> = {
      zoning: [
        ['#236477', 'Downtown'],
        ['#c45735', 'Inner-Ring'],
        ['#629260', 'Suburban'],
        ['#d49b2a', 'Commercial'],
      ],
      redlining: [
        ['#2e8b57', 'Grade A'],
        ['#2a7ab0', 'Grade B'],
        ['#b83232', 'Grade D Redlined'],
      ],
      infrastructure: [
        ['#1d64ab', 'Transit Rail'],
        ['#d44627', 'Interstate Hwy'],
        ['#9b1c1c', 'Bisected Block'],
      ],
      wealth: [
        ['#b84032', '<$17k'],
        ['#d98a36', '$17–28k'],
        ['#78a863', '$28–39k'],
        ['#1f7a5c', '$39k+'],
      ],
    };

    this.elOverlayLegend.innerHTML = legends[mode]
      .map(
        ([color, label]) =>
          `<span class="legend-item"><span class="swatch" style="background:${color}"></span>${label}</span>`
      )
      .join('');
  }

  public setToolState(tool: ZoningTool): void {
    this.activeTool = tool;
    document.querySelectorAll<HTMLButtonElement>('.tool-btn').forEach((btn) => {
      btn.classList.toggle('btn-active', btn.dataset.tool === tool);
    });
    const hints: Record<ZoningTool, string> = {
      inspect: 'Tap Parcel',
      suburban: 'Zone Homes',
      commercial: 'Zone Commerce',
      downtown: 'Zone Renewal',
    };
    this.elToolHint.textContent = hints[tool];
  }

  public updateInspector(parcel: DistrictParcel | null): void {
    if (!parcel) {
      this.elInspectorCard.classList.add('hidden');
      return;
    }
    this.elInspectorCard.classList.remove('hidden');
    this.elInspName.textContent = parcel.name;

    const zoneNames: Record<string, string> = {
      downtown: 'Downtown Renewal',
      inner_ring: 'Inner-Ring Neighborhood',
      suburban: 'Suburban Expansion',
      commercial: 'Commercial Enterprise',
      undeveloped: 'Undeveloped Reserve',
    };

    const tag = parcel.isMinorityNeighborhood ? ' · Historic Minority Ward' : '';
    this.elInspMeta.textContent = `${zoneNames[parcel.zone]}${tag}`;
    this.elInspGrade.textContent = `Grade ${parcel.holcGrade}`;
    this.elInspGrade.className = `grade-pill grade-${parcel.holcGrade}`;
    this.elInspEquity.textContent = `$${parcel.homeEquity.toFixed(1)}k`;
    this.elInspTax.textContent = `${Math.round(parcel.taxContribution)}/100`;
    this.elInspPop.textContent = parcel.population.toLocaleString();
    this.elInspStatus.textContent = parcel.isBisectedByHighway
      ? 'Hwy Bisected'
      : parcel.holcGrade === 'D'
        ? 'Redlined'
        : parcel.hasTransitStation && this.sim.policies.infrastructure === 'transit'
          ? 'Transit Hub'
          : 'Growing';
  }

  public syncAll(selectedParcel: DistrictParcel | null): void {
    const snap = this.sim.getCurrentSnapshot();
    const p = this.sim.policies;

    // Year & progress
    this.elYear.textContent = String(this.sim.year);
    this.elYearProgress.textContent = `${this.sim.year - START_YEAR} / ${END_YEAR - START_YEAR} Yrs`;

    // Policy toggle active states
    document.getElementById('lbl-credit-status')!.textContent =
      p.housingCredit === 'equitable' ? 'Equitable' : 'Redlined';
    document.getElementById('pol-credit-equitable')!.className =
      `btn toggle-btn ${p.housingCredit === 'equitable' ? 'selected-good' : ''}`;
    document.getElementById('pol-credit-redlined')!.className =
      `btn toggle-btn ${p.housingCredit === 'redlined' ? 'selected-warn' : ''}`;

    document.getElementById('lbl-tuition-status')!.textContent =
      p.tuitionAccess === 'broad' ? 'Broad' : 'Restricted';
    document.getElementById('pol-tuition-broad')!.className =
      `btn toggle-btn ${p.tuitionAccess === 'broad' ? 'selected-good' : ''}`;
    document.getElementById('pol-tuition-restricted')!.className =
      `btn toggle-btn ${p.tuitionAccess === 'restricted' ? 'selected-warn' : ''}`;

    document.getElementById('lbl-infra-status')!.textContent =
      p.infrastructure === 'transit' ? 'Transit' : 'Highway';
    document.getElementById('pol-infra-transit')!.className =
      `btn toggle-btn ${p.infrastructure === 'transit' ? 'selected-good' : ''}`;
    document.getElementById('pol-infra-highway')!.className =
      `btn toggle-btn ${p.infrastructure === 'highway' ? 'selected-warn' : ''}`;

    // Metrics KPIs
    this.elKpiGap.textContent = `${snap.equityGapRatio.toFixed(2)}x`;
    this.elKpiGapSub.textContent = `$${snap.majorityEquity}k vs $${snap.minorityEquity}k`;
    this.elKpiGrad.textContent = `${snap.collegeGradRate}%`;
    this.elKpiCore.textContent = `${snap.urbanCoreVitality}/100`;
    this.elKpiSprawl.textContent = `${snap.suburbanSprawl}/100`;

    // Milestone banner
    if (this.sim.recentMilestone) {
      this.elMilestoneTitle.textContent = this.sim.recentMilestone.title;
      this.elMilestoneText.textContent = this.sim.recentMilestone.summary;
    }

    this.setPlaybackState(this.isPlaying, this.speed);
    this.updateInspector(selectedParcel);
    this.renderChart();
  }

  private renderChart(): void {
    const history = this.sim.history;
    const W = 280;
    const H = 112;
    const padL = 28;
    const padR = 10;
    const padT = 12;
    const padB = 20;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const xForYear = (yr: number): number =>
      padL + ((yr - START_YEAR) / (END_YEAR - START_YEAR)) * plotW;

    // Gridlines
    let svg = `<rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="rgba(245,239,226,0.55)" stroke="rgba(43,86,118,0.25)" stroke-width="1"/>`;
    for (let i = 1; i <= 3; i++) {
      const gy = padT + (plotH * i) / 4;
      svg += `<line x1="${padL}" y1="${gy}" x2="${padL + plotW}" y2="${gy}" stroke="rgba(43,86,118,0.16)" stroke-dasharray="2,2"/>`;
    }
    // 1956 Interstate Highway vertical reference marker
    const x1956 = xForYear(1956);
    svg += `<line x1="${x1956}" y1="${padT}" x2="${x1956}" y2="${padT + plotH}" stroke="rgba(196,87,53,0.45)" stroke-dasharray="3,2"/>`;
    svg += `<text x="${x1956 + 2}" y="${padT + 9}" font-size="7.5" fill="#9e3d21" font-family="SpaceMono">1956 Hwy</text>`;

    // X-axis labels
    svg += `<text x="${padL}" y="${H - 6}" font-size="8" fill="#4b6072" font-family="SpaceMono">1945</text>`;
    svg += `<text x="${padL + plotW / 2 - 10}" y="${H - 6}" font-size="8" fill="#4b6072" font-family="SpaceMono">1960</text>`;
    svg += `<text x="${padL + plotW - 22}" y="${H - 6}" font-size="8" fill="#4b6072" font-family="SpaceMono">1975</text>`;

    if (this.chartTab === 'equity') {
      this.elChartTitle.textContent = 'Home Equity ($k)';
      const maxVal = 65;
      const yForVal = (v: number): number => padT + plotH - (Math.min(maxVal, v) / maxVal) * plotH;

      svg += `<text x="2" y="${padT + 6}" font-size="7.5" fill="#4b6072" font-family="SpaceMono">$65k</text>`;
      svg += `<text x="2" y="${padT + plotH}" font-size="7.5" fill="#4b6072" font-family="SpaceMono">$0</text>`;

      if (history.length > 0) {
        const majPts = history.map((h) => `${xForYear(h.year).toFixed(1)},${yForVal(h.majorityEquity).toFixed(1)}`);
        const minPts = history.map((h) => `${xForYear(h.year).toFixed(1)},${yForVal(h.minorityEquity).toFixed(1)}`);

        // Shaded Home-Equity Gap band between the two curves
        const polyPts = [...majPts, ...[...minPts].reverse()].join(' ');
        svg += `<polygon points="${polyPts}" fill="rgba(180,44,44,0.16)" />`;

        svg += `<polyline fill="none" stroke="#236477" stroke-width="2.2" points="${majPts.join(' ')}"/>`;
        svg += `<polyline fill="none" stroke="#c45735" stroke-width="2.2" points="${minPts.join(' ')}"/>`;

        const last = history[history.length - 1];
        svg += `<circle cx="${xForYear(last.year)}" cy="${yForVal(last.majorityEquity)}" r="3" fill="#236477"/>`;
        svg += `<circle cx="${xForYear(last.year)}" cy="${yForVal(last.minorityEquity)}" r="3" fill="#c45735"/>`;
      }

      // Legend
      svg += `<rect x="${padL + 4}" y="${padT + plotH - 13}" width="7" height="7" fill="#236477"/>`;
      svg += `<text x="${padL + 14}" y="${padT + plotH - 7}" font-size="7.5" fill="#1b2d3e" font-family="SpaceMono">Suburb/Maj</text>`;
      svg += `<rect x="${padL + 84}" y="${padT + plotH - 13}" width="7" height="7" fill="#c45735"/>`;
      svg += `<text x="${padL + 94}" y="${padT + plotH - 7}" font-size="7.5" fill="#1b2d3e" font-family="SpaceMono">Inner-Ring</text>`;
    } else {
      this.elChartTitle.textContent = 'Core Tax & Grad %';
      const maxVal = 100;
      const yForVal = (v: number): number => padT + plotH - (Math.min(maxVal, v) / maxVal) * plotH;

      svg += `<text x="4" y="${padT + 6}" font-size="7.5" fill="#4b6072" font-family="SpaceMono">100</text>`;
      svg += `<text x="12" y="${padT + plotH}" font-size="7.5" fill="#4b6072" font-family="SpaceMono">0</text>`;

      if (history.length > 0) {
        const corePts = history.map((h) => `${xForYear(h.year).toFixed(1)},${yForVal(h.urbanCoreVitality).toFixed(1)}`);
        const gradPts = history.map((h) => `${xForYear(h.year).toFixed(1)},${yForVal(h.collegeGradRate).toFixed(1)}`);
        const sprawlPts = history.map((h) => `${xForYear(h.year).toFixed(1)},${yForVal(h.suburbanSprawl).toFixed(1)}`);

        svg += `<polyline fill="none" stroke="#1d64ab" stroke-width="2.2" points="${corePts.join(' ')}"/>`;
        svg += `<polyline fill="none" stroke="#4c8055" stroke-width="2.0" points="${gradPts.join(' ')}"/>`;
        svg += `<polyline fill="none" stroke="#c88b22" stroke-width="1.6" stroke-dasharray="3,2" points="${sprawlPts.join(' ')}"/>`;
      }

      svg += `<rect x="${padL + 4}" y="${padT + plotH - 13}" width="7" height="7" fill="#1d64ab"/>`;
      svg += `<text x="${padL + 13}" y="${padT + plotH - 7}" font-size="7" fill="#1b2d3e" font-family="SpaceMono">Core Tax</text>`;
      svg += `<rect x="${padL + 66}" y="${padT + plotH - 13}" width="7" height="7" fill="#4c8055"/>`;
      svg += `<text x="${padL + 75}" y="${padT + plotH - 7}" font-size="7" fill="#1b2d3e" font-family="SpaceMono">Grad%</text>`;
      svg += `<rect x="${padL + 114}" y="${padT + plotH - 13}" width="7" height="7" fill="#c88b22"/>`;
      svg += `<text x="${padL + 123}" y="${padT + plotH - 7}" font-size="7" fill="#1b2d3e" font-family="SpaceMono">Sprawl</text>`;
    }

    this.elTrendSvg.innerHTML = svg;
  }
}
