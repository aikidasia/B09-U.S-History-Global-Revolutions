import {
  FORTIFY_COST,
  GUILD_TRAIN_COST,
  MONTH_NAMES,
  PHASE_CONFIG,
  WHEEL_UPGRADE_COSTS,
} from '../data/historicalData';
import type { SoundManager } from '../audio/SoundManager';
import type { Simulation } from '../sim/Simulation';
import type { SimState } from '../types';

export class LedgerUI {
  private sim: Simulation;
  private sound: SoundManager;
  private activeTab: 'capital' | 'compare' = 'capital';

  // DOM elements
  private topBar = document.getElementById('top-bar')!;
  private ledgerPanel = document.getElementById('ledger-panel')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private summaryOverlay = document.getElementById('summary-overlay')!;
  private eventBanner = document.getElementById('event-banner')!;
  private mapAlerts = document.getElementById('map-alerts')!;

  private hudDate = document.getElementById('hud-date')!;
  private hudPhase = document.getElementById('hud-phase')!;
  private hudCapital = document.getElementById('hud-capital')!;
  private hudNet = document.getElementById('hud-net')!;
  private hudIndustry = document.getElementById('hud-industry')!;
  private hudDefense = document.getElementById('hud-defense')!;
  private hudLosses = document.getElementById('hud-losses')!;

  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnSpeed1 = document.getElementById('btn-speed-1') as HTMLButtonElement;
  private btnSpeed2 = document.getElementById('btn-speed-2') as HTMLButtonElement;
  private btnSpeed3 = document.getElementById('btn-speed-3') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private tabCapital = document.getElementById('tab-capital') as HTMLButtonElement;
  private tabCompare = document.getElementById('tab-compare') as HTMLButtonElement;
  private panelCapital = document.getElementById('panel-capital')!;
  private panelCompare = document.getElementById('panel-compare')!;

  private btnPolicyHold = document.getElementById('btn-policy-hold') as HTMLButtonElement;
  private btnPolicyRun = document.getElementById('btn-policy-run') as HTMLButtonElement;
  private blockadeLabel = document.getElementById('blockade-intensity-label')!;
  private defenseStatusText = document.getElementById('defense-status-text')!;
  private defenseMeterFill = document.getElementById('defense-meter-fill')!;
  private btnFortify = document.getElementById('btn-fortify') as HTMLButtonElement;
  private millsBuiltCount = document.getElementById('mills-built-count')!;
  private millsList = document.getElementById('mills-list')!;

  private economyChart = document.getElementById('economy-chart')!;
  private cmpEmbLoss = document.getElementById('cmp-emb-loss')!;
  private cmpEmbShip = document.getElementById('cmp-emb-ship')!;
  private cmpEmbMill = document.getElementById('cmp-emb-mill')!;
  private cmpWarLoss = document.getElementById('cmp-war-loss')!;
  private cmpWarShip = document.getElementById('cmp-war-ship')!;
  private cmpWarMill = document.getElementById('cmp-war-mill')!;
  private historicalNote = document.getElementById('historical-note')!;

  private eventTag = document.getElementById('event-tag')!;
  private eventTitle = document.getElementById('event-title')!;
  private eventBody = document.getElementById('event-body')!;
  private eventActions = document.getElementById('event-actions')!;

  private btnStartGame = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnRestartGame = document.getElementById('btn-restart-game') as HTMLButtonElement;

  private lastDispatchId: string | null = null;
  private onLayoutChange?: () => void;

  constructor(sim: Simulation, sound: SoundManager, onLayoutChange?: () => void) {
    this.sim = sim;
    this.sound = sound;
    this.onLayoutChange = onLayoutChange;

    this.bindEvents();
    this.sim.on('stateChanged', (state) => this.render(state));
    this.render(this.sim.state);
  }

  private bindEvents(): void {
    const startHandler = () => {
      this.sound.unlockAndStartBgm();
      this.sim.startNewGame();
      this.onLayoutChange?.();
    };
    this.btnStartGame.addEventListener('click', startHandler);
    this.btnRestartGame.addEventListener('click', startHandler);

    this.btnPause.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sim.togglePause();
    });
    this.btnSpeed1.addEventListener('click', () => this.sim.setSpeed(1));
    this.btnSpeed2.addEventListener('click', () => this.sim.setSpeed(2));
    this.btnSpeed3.addEventListener('click', () => this.sim.setSpeed(3));

    this.btnMute.addEventListener('click', () => {
      const muted = this.sound.toggleMute();
      this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
      this.btnMute.classList.toggle('active', muted);
    });

    this.tabCapital.addEventListener('click', () => this.setTab('capital'));
    this.tabCompare.addEventListener('click', () => this.setTab('compare'));

    this.btnPolicyHold.addEventListener('click', () => this.sim.setMerchantPolicy('hold'));
    this.btnPolicyRun.addEventListener('click', () => this.sim.setMerchantPolicy('run'));
    this.btnFortify.addEventListener('click', () => this.sim.fortifyHarbors());

    // Keyboard shortcuts (Space = Pause, 1/2/3 = Speed)
    window.addEventListener('keydown', (e) => {
      if (this.sim.state.screen === 'title' && (e.code === 'Space' || e.code === 'Enter')) {
        e.preventDefault();
        startHandler();
        return;
      }
      if (this.sim.state.screen !== 'playing') return;
      if (e.code === 'Space') {
        e.preventDefault();
        this.sim.togglePause();
      } else if (e.key === '1') {
        this.sim.setSpeed(1);
      } else if (e.key === '2') {
        this.sim.setSpeed(2);
      } else if (e.key === '3') {
        this.sim.setSpeed(3);
      }
    });
  }

  private setTab(tab: 'capital' | 'compare'): void {
    this.activeTab = tab;
    this.sound.play('click');
    this.tabCapital.classList.toggle('active', tab === 'capital');
    this.tabCompare.classList.toggle('active', tab === 'compare');
    this.panelCapital.classList.toggle('hidden', tab !== 'capital');
    this.panelCompare.classList.toggle('hidden', tab !== 'compare');
    this.render(this.sim.state);
  }

  public render(s: SimState): void {
    const isTitle = s.screen === 'title';
    const isPlaying = s.screen === 'playing';
    const isGameOver = s.screen === 'gameover';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.topBar.classList.toggle('hidden', !isPlaying);
    this.ledgerPanel.classList.toggle('hidden', !isPlaying);
    this.summaryOverlay.classList.toggle('hidden', !isGameOver);

    if (isGameOver) {
      this.eventBanner.classList.add('hidden');
      this.mapAlerts.innerHTML = '';
      this.renderSummary(s);
      return;
    }

    if (!isPlaying) return;

    const phaseMeta = PHASE_CONFIG[s.phase];

    // Top HUD Bar
    this.hudDate.textContent = `${MONTH_NAMES[s.month]} ${s.year}`;
    this.hudPhase.textContent = phaseMeta.label;
    this.hudPhase.className = `phase-badge ${phaseMeta.badgeClass}`;

    this.hudCapital.textContent = `$${s.capital.toLocaleString()}`;
    this.hudCapital.className = `metric-val ${s.capital < 0 ? 'neg' : 'gold'}`;

    const netPrefix = s.monthlyNet >= 0 ? '+' : '-';
    this.hudNet.textContent = `${netPrefix}$${Math.abs(s.monthlyNet).toLocaleString()}`;
    this.hudNet.className = `metric-val ${s.monthlyNet >= 0 ? 'pos' : 'neg'}`;

    this.hudIndustry.textContent = `${s.domesticBoltsPerMonth} b/m`;
    this.hudDefense.textContent = `${s.coastalDefense}%`;
    this.hudLosses.textContent = `$${s.totalShippingLosses.toLocaleString()}`;

    // Speed & Pause buttons
    this.btnPause.textContent = s.paused ? '▶' : 'II';
    this.btnPause.classList.toggle('active', s.paused);
    this.btnSpeed1.classList.toggle('active', !s.paused && s.speed === 1);
    this.btnSpeed2.classList.toggle('active', !s.paused && s.speed === 2);
    this.btnSpeed3.classList.toggle('active', !s.paused && s.speed === 3);

    // Merchant Policy & Blockade Status
    this.blockadeLabel.textContent = phaseMeta.blockadeLabel;
    this.btnPolicyHold.className = `policy-btn ${s.merchantPolicy === 'hold' ? 'active-safe' : ''}`;
    this.btnPolicyRun.className = `policy-btn ${s.merchantPolicy === 'run' ? 'active-risk' : ''}`;

    // Coastal Defense Meter
    this.defenseStatusText.textContent =
      s.coastalDefense >= 50 ? `${s.coastalDefense}% (Blocks Smugglers)` : `${s.coastalDefense}% Ready`;
    this.defenseMeterFill.style.width = `${s.coastalDefense}%`;
    this.btnFortify.disabled = s.coastalDefense >= 100 || s.capital < FORTIFY_COST;
    const fortifyCostTag = this.btnFortify.querySelector('.cost-tag');
    if (fortifyCostTag) {
      fortifyCostTag.textContent = s.coastalDefense >= 100 ? 'MAX' : `$${FORTIFY_COST}`;
    }

    // Active Hazard Pills on Map
    const alertHtml: string[] = [];
    if (s.droughtMonthsLeft > 0) {
      alertHtml.push(
        `<div class="hazard-pill drought">RIVER DROUGHT (${s.droughtMonthsLeft}m): ${
          s.droughtMitigated ? 'Mill Ponds 50% Output' : 'Water Wheels Halted'
        }</div>`
      );
    }
    if (s.sabotageMonthsLeft > 0) {
      alertHtml.push(
        `<div class="hazard-pill">SMUGGLER SABOTAGE (${s.sabotageMonthsLeft}m): -40% Mill Supply</div>`
      );
    }
    this.mapAlerts.innerHTML = alertHtml.join('');

    // Render River Mills List
    const builtCount = s.mills.filter((m) => m.built).length;
    this.millsBuiltCount.textContent = `${builtCount} / ${s.mills.length} Built`;
    this.renderMillsList(s);

    // Render Compare Tab
    if (this.activeTab === 'compare') {
      this.renderComparison(s);
    }

    // Render Event Dispatch Banner
    this.renderDispatch(s);
  }

  private renderMillsList(s: SimState): void {
    this.millsList.innerHTML = '';

    // 1. Compact 2x2 site selector pills so all 4 mills are reachable in 1 tap
    const pillGrid = document.createElement('div');
    pillGrid.className = 'mill-pills';
    for (const m of s.mills) {
      const pill = document.createElement('button');
      pill.className = `mill-pill-btn ${m.id === s.selectedMillId ? 'selected' : ''}`;
      const dotClass = !m.built
        ? ''
        : s.droughtMonthsLeft > 0 && !s.droughtMitigated
          ? 'drought'
          : 'built';
      const shortName = m.name.split(' ')[0];
      pill.innerHTML = `<span>${shortName}</span><i class="mill-pill-dot ${dotClass}"></i>`;
      pill.addEventListener('click', () => this.sim.selectMill(m.id));
      pillGrid.appendChild(pill);
    }
    this.millsList.appendChild(pillGrid);

    // 2. Selected mill detail & upgrade card (always fits cleanly in viewport)
    const mill = s.mills.find((m) => m.id === s.selectedMillId) ?? s.mills[0];
    if (!mill) return;

    const card = document.createElement('div');
    card.className = 'mill-card selected';

    const bolts = this.sim.getMillMonthlyBolts(mill);
    const statusClass = !mill.built
      ? ''
      : s.droughtMonthsLeft > 0 && !s.droughtMitigated
        ? 'drought'
        : 'active';
    const statusLabel = !mill.built
      ? 'BLUEPRINT'
      : s.droughtMonthsLeft > 0 && !s.droughtMitigated
        ? 'HALTED'
        : `${bolts} b/m`;

    const errorText = mill.guildTrained ? '0% Errors (Guild)' : '25% Error Waste';
    const wheelMult = Math.pow(2, mill.wheelLevel - 1);

    card.innerHTML = `
      <div class="mill-card-top">
        <span class="mill-name">${mill.name}</span>
        <span class="mill-status ${statusClass}">${statusLabel}</span>
      </div>
      <div class="mill-meta">
        ${mill.river} ${mill.built ? `• Wheel ${wheelMult}× • ${errorText}` : `• Ready for brick mill`}
      </div>
    `;

    const btnRow = document.createElement('div');
    btnRow.className = 'mill-btn-row';

    if (!mill.built) {
      const buildBtn = document.createElement('button');
      buildBtn.className = 'action-btn brick';
      buildBtn.disabled = s.capital < mill.buildCost;
      buildBtn.innerHTML = `<span>Build Brick Mill</span><span class="cost-tag">$${mill.buildCost}</span>`;
      buildBtn.addEventListener('click', () => this.sim.buildMill(mill.id));
      btnRow.appendChild(buildBtn);
    } else {
      if (mill.wheelLevel < 3) {
        const wCost = WHEEL_UPGRADE_COSTS[mill.wheelLevel];
        const wheelBtn = document.createElement('button');
        wheelBtn.className = 'action-btn';
        wheelBtn.disabled = s.capital < wCost;
        wheelBtn.innerHTML = `<span>Larger Water Wheel (2×)</span><span class="cost-tag">$${wCost}</span>`;
        wheelBtn.addEventListener('click', () => this.sim.upgradeWaterWheel(mill.id));
        btnRow.appendChild(wheelBtn);
      }

      if (!mill.guildTrained) {
        const guildBtn = document.createElement('button');
        guildBtn.className = 'action-btn brass';
        guildBtn.disabled = s.capital < GUILD_TRAIN_COST;
        guildBtn.innerHTML = `<span>Apprentice Guild (0% Err)</span><span class="cost-tag">$${GUILD_TRAIN_COST}</span>`;
        guildBtn.addEventListener('click', () => this.sim.trainApprenticeGuild(mill.id));
        btnRow.appendChild(guildBtn);
      }
    }

    if (btnRow.childElementCount > 0) {
      card.appendChild(btnRow);
    }
    this.millsList.appendChild(card);
  }

  private renderComparison(s: SimState): void {
    this.cmpEmbLoss.textContent = `$${s.embargoStats.shippingLosses.toLocaleString()}`;
    this.cmpEmbShip.textContent = `$${s.embargoStats.shippingIncome.toLocaleString()}`;
    this.cmpEmbMill.textContent = `${s.embargoStats.peakMillBolts} b/m`;

    this.cmpWarLoss.textContent = `$${s.warStats.shippingLosses.toLocaleString()}`;
    this.cmpWarShip.textContent = `$${s.warStats.shippingIncome.toLocaleString()}`;
    this.cmpWarMill.textContent = `${s.warStats.peakMillBolts} b/m`;

    this.historicalNote.textContent = PHASE_CONFIG[s.phase].historicalNote;

    // Draw SVG Sparkline Chart (Atlantic Shipping vs. Domestic Mills)
    const pts = s.history;
    const W = 290;
    const H = 112;
    const padX = 8;
    const padY = 10;
    const maxVal = Math.max(
      400,
      ...pts.map((p) => Math.max(p.shippingIncome, p.industryIncome))
    );

    const toX = (mIdx: number) => padX + (mIdx / 96) * (W - padX * 2);
    const toY = (val: number) => H - padY - (val / maxVal) * (H - padY * 2);

    const shipPath = pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.monthIndex).toFixed(1)},${toY(p.shippingIncome).toFixed(1)}`)
      .join(' ');
    const millPath = pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.monthIndex).toFixed(1)},${toY(p.industryIncome).toFixed(1)}`)
      .join(' ');

    const xEmbargo = toX(11).toFixed(1);
    const xWar = toX(65).toFixed(1);

    this.economyChart.innerHTML = `
      <rect x="${xEmbargo}" y="4" width="${(toX(27) - toX(11)).toFixed(1)}" height="${H - 8}" fill="rgba(181,101,29,0.12)" />
      <rect x="${xWar}" y="4" width="${(W - padX - toX(65)).toFixed(1)}" height="${H - 8}" fill="rgba(158,42,43,0.12)" />
      <line x1="${xEmbargo}" y1="4" x2="${xEmbargo}" y2="${H - 4}" stroke="#b5651d" stroke-dasharray="3,2" stroke-width="1" />
      <line x1="${xWar}" y1="4" x2="${xWar}" y2="${H - 4}" stroke="#9e2a2b" stroke-dasharray="3,2" stroke-width="1" />
      <text x="${Number(xEmbargo) + 2}" y="14" font-size="8" fill="#8f4f24" font-family="SpaceMono,monospace">1807</text>
      <text x="${Number(xWar) + 2}" y="14" font-size="8" fill="#9e2a2b" font-family="SpaceMono,monospace">1812</text>
      <path d="${shipPath}" fill="none" stroke="#16324f" stroke-width="2" stroke-dasharray="4,2" />
      <path d="${millPath}" fill="none" stroke="#a8422d" stroke-width="2.6" />
    `;
  }

  private renderDispatch(s: SimState): void {
    const d = s.activeDispatch;
    if (!d) {
      this.eventBanner.classList.add('hidden');
      this.lastDispatchId = null;
      return;
    }

    this.eventBanner.classList.remove('hidden');
    if (this.lastDispatchId === d.id) {
      // Update button disabled states if capital changed
      const primaryBtn = this.eventActions.querySelector('button[data-role="primary"]') as HTMLButtonElement | null;
      if (primaryBtn && d.primaryCost) {
        primaryBtn.disabled = s.capital < d.primaryCost;
      }
      return;
    }

    this.lastDispatchId = d.id;
    this.eventTag.textContent = d.tag;
    this.eventTitle.textContent = d.title;
    this.eventBody.textContent = d.body;
    this.eventActions.innerHTML = '';

    if (d.primaryLabel) {
      const btn = document.createElement('button');
      btn.dataset.role = 'primary';
      btn.className = `action-btn small ${d.kind === 'historical' ? '' : 'brick'}`;
      if (d.primaryCost) {
        btn.disabled = s.capital < d.primaryCost;
        btn.innerHTML = `<span>${d.primaryLabel}</span><span class="cost-tag">$${d.primaryCost}</span>`;
      } else {
        btn.textContent = d.primaryLabel;
      }
      btn.addEventListener('click', () => this.sim.resolveDispatch('primary'));
      this.eventActions.appendChild(btn);
    }

    if (d.secondaryLabel) {
      const btn2 = document.createElement('button');
      btn2.className = 'action-btn small';
      btn2.textContent = d.secondaryLabel;
      btn2.addEventListener('click', () => this.sim.resolveDispatch('secondary'));
      this.eventActions.appendChild(btn2);
    }
  }

  private renderSummary(s: SimState): void {
    const eyebrow = document.getElementById('summary-eyebrow')!;
    const title = document.getElementById('summary-title')!;
    const subtitle = document.getElementById('summary-subtitle')!;
    const takeaway = document.getElementById('summary-takeaway')!;

    const builtMills = s.mills.filter((m) => m.built);
    const totalWheels = builtMills.reduce((acc, m) => acc + m.wheelLevel, 0);
    const guilds = builtMills.filter((m) => m.guildTrained).length;

    if (s.outcome === 'defeat_bankrupt') {
      eyebrow.textContent = `${MONTH_NAMES[s.month]} ${s.year} • INSOLVENCY`;
      title.textContent = 'Port Ledger Collapsed';
      subtitle.textContent =
        'Naval blockades and shipping losses drained your capital before domestic industry could replace Atlantic trade.';
      takeaway.textContent =
        'Historical Insight: Merchants who kept risking ships through the 1807 Embargo and War of 1812 blockades faced ruin. Pivoting capital early into water-powered New England mills created steady domestic wealth.';
    } else if (s.outcome === 'victory_industrial') {
      eyebrow.textContent = 'TREATY OF GHENT • JAN 1815';
      title.textContent = 'Industrial Revolution Triumph';
      subtitle.textContent =
        'You transformed trapped Atlantic shipping capital into a permanent New England textile manufacturing powerhouse!';
      takeaway.textContent =
        'Historical Insight: Even after peace returned in 1815, the brick textile mills, larger water wheels, and skilled apprentice guilds built during the Embargo and War of 1812 permanently launched American industrialization.';
    } else {
      eyebrow.textContent = 'TREATY OF GHENT • JAN 1815';
      title.textContent = 'Weathered the Blockade';
      subtitle.textContent =
        'Your port survived the 1807 Embargo Act and War of 1812 solvent, though further mill expansion could have surged domestic output higher.';
      takeaway.textContent =
        'Historical Insight: Cutting off British imports forced the United States to manufacture its own textiles—turning New England river valleys into America’s first industrial heartland.';
    }

    document.getElementById('sum-capital')!.textContent = `$${s.capital.toLocaleString()}`;
    document.getElementById('sum-industry')!.textContent = `${s.domesticBoltsPerMonth} bolts/mo`;
    document.getElementById('sum-embargo-loss')!.textContent = `$${s.embargoStats.shippingLosses.toLocaleString()}`;
    document.getElementById('sum-war-loss')!.textContent = `$${s.warStats.shippingLosses.toLocaleString()}`;
    document.getElementById('sum-mills')!.textContent = `${builtMills.length} Mills • Lv.${totalWheels} Whls • ${guilds} Guilds`;
    document.getElementById('sum-defense')!.textContent = `${s.coastalDefense}%`;
  }
}
