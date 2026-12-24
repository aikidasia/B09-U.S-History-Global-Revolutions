import { IndustrialAudio } from '../audio/sfx';
import { BAY_CONFIGS, MONTHS, PRODUCTS } from '../config';
import { ArsenalSimulation } from '../sim/simulation';
import { InspectionChallenge, PersistedRecord, ProductType, SimulationState } from '../types';

export class HudController {
  private sim: ArsenalSimulation;
  private audio: IndustrialAudio;

  // DOM references
  private hudRoot = document.getElementById('hud-root')!;
  private titleModal = document.getElementById('title-modal')!;
  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private titleBestRecord = document.getElementById('title-best-record')!;

  private dateDisplay = document.getElementById('date-display')!;
  private shiftIndicator = document.getElementById('shift-indicator')!;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnSpeed1x = document.getElementById('btn-speed-1x') as HTMLButtonElement;
  private btnSpeed2x = document.getElementById('btn-speed-2x') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private flipShips = document.getElementById('flip-ships')!;
  private flipBombers = document.getElementById('flip-bombers')!;
  private flipTrucks = document.getElementById('flip-trucks')!;
  private flipReadiness = document.getElementById('flip-readiness')!;

  private resSteel = document.getElementById('res-steel')!;
  private resAluminum = document.getElementById('res-aluminum')!;
  private resRubber = document.getElementById('res-rubber')!;
  private resWorkers = document.getElementById('res-workers')!;
  private resMorale = document.getElementById('res-morale')!;

  private convoyName = document.getElementById('convoy-name')!;
  private convoyQuotaText = document.getElementById('convoy-quota-text')!;
  private convoyTimer = document.getElementById('convoy-timer')!;

  private dispatchBanner = document.getElementById('dispatch-banner')!;
  private dispatchTitle = document.getElementById('dispatch-title')!;
  private dispatchBody = document.getElementById('dispatch-body')!;

  private bayDrawer = document.getElementById('bay-drawer')!;
  private drawerBayName = document.getElementById('drawer-bay-name')!;
  private drawerLineName = document.getElementById('drawer-line-name')!;
  private drawerStaff = document.getElementById('drawer-staff')!;
  private drawerEff = document.getElementById('drawer-eff')!;
  private drawerProgressFill = document.getElementById('drawer-progress-fill')!;
  private drawerProgressLabel = document.getElementById('drawer-progress-label')!;
  private drawerUnitsBuilt = document.getElementById('drawer-units-built')!;
  private drawerRetoolList = document.getElementById('drawer-retool-list')!;
  private btnCloseDrawer = document.getElementById('btn-close-drawer') as HTMLButtonElement;

  private btnScrapDrive = document.getElementById('btn-scrap-drive') as HTMLButtonElement;
  private btnTrainWelders = document.getElementById('btn-train-welders') as HTMLButtonElement;
  private btnFepc = document.getElementById('btn-fepc') as HTMLButtonElement;
  private btnRationLight = document.getElementById('btn-ration-light') as HTMLButtonElement;
  private btnRationStd = document.getElementById('btn-ration-std') as HTMLButtonElement;
  private btnRationStrict = document.getElementById('btn-ration-strict') as HTMLButtonElement;
  private btnNightShift = document.getElementById('btn-night-shift') as HTMLButtonElement;

  private inspectionModal = document.getElementById('inspection-modal')!;
  private inspectHeading = document.getElementById('inspect-heading')!;
  private inspectZones = document.getElementById('inspect-zones')!;

  private gameoverModal = document.getElementById('gameover-modal')!;
  private gameoverTitle = document.getElementById('gameover-title')!;
  private gameoverGrade = document.getElementById('gameover-grade')!;
  private gameoverSummary = document.getElementById('gameover-summary')!;
  private goConvoys = document.getElementById('go-convoys')!;
  private goShips = document.getElementById('go-ships')!;
  private goBombers = document.getElementById('go-bombers')!;
  private goTrucks = document.getElementById('go-trucks')!;
  private goReadiness = document.getElementById('go-readiness')!;
  private goMorale = document.getElementById('go-morale')!;
  private btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;

  private lastRenderedDrawerBay: number | null = null;
  private lastRenderedDrawerProduct: string = '';

  constructor(sim: ArsenalSimulation, audio: IndustrialAudio) {
    this.sim = sim;
    this.audio = audio;
    this.bindEvents();
  }

  public enableStartButton(record: PersistedRecord): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'START MOBILIZATION';
    if (record.bestScore > 0) {
      this.titleBestRecord.classList.remove('hidden');
      this.titleBestRecord.textContent = `BEST AUDIT: GRADE ${record.bestGrade} • ${record.bestScore} PTS • ${record.campaignsWon} WINS`;
    }
  }

  private bindEvents(): void {
    const startHandler = () => {
      if (this.btnStart.disabled) return;
      this.audio.unlockAndStartBgm();
      this.audio.playConvoyBell(true);
      this.sim.startNewCampaign();
    };
    this.btnStart.addEventListener('click', startHandler);

    this.btnPlayAgain.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playConvoyBell(true);
      this.sim.startNewCampaign();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playUiClick();
      this.sim.togglePause();
    });

    this.btnSpeed1x.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playUiClick();
      this.sim.setSpeed(1);
    });

    this.btnSpeed2x.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playUiClick();
      this.sim.setSpeed(2);
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    this.btnCloseDrawer.addEventListener('click', () => {
      this.audio.playUiClick();
      this.sim.selectBay(null);
    });

    this.btnScrapDrive.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      if (this.sim.triggerScrapDrive()) {
        this.audio.playScrapDrive();
      }
    });

    this.btnTrainWelders.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      if (this.sim.trainWelders()) {
        this.audio.playRivet();
      }
    });

    this.btnFepc.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      if (this.sim.enactFepc()) {
        this.audio.playScrapDrive();
      }
    });

    this.btnRationLight.addEventListener('click', () => {
      this.audio.playUiClick();
      this.sim.setRationLevel('light');
    });
    this.btnRationStd.addEventListener('click', () => {
      this.audio.playUiClick();
      this.sim.setRationLevel('standard');
    });
    this.btnRationStrict.addEventListener('click', () => {
      this.audio.playUiClick();
      this.sim.setRationLevel('strict');
    });

    this.btnNightShift.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playUiClick();
      this.sim.toggleNightShifts();
    });

    // Simulation events -> Audio + Modals
    this.sim.on('state-changed', (st) => this.render(st));

    this.sim.on('retool-started', () => this.audio.playRetoolClank());
    this.sim.on('retool-finished', () => this.audio.playRivet());
    this.sim.on('unit-completed', ({ product }) => {
      if (product === 'ship') this.audio.playShipHorn();
      else if (product === 'bomber' || product === 'truck') this.audio.playRivet();
    });
    this.sim.on('convoy-resolved', ({ success }) => this.audio.playConvoyBell(success));
    this.sim.on('inspection-triggered', (challenge) => {
      this.audio.playConvoyBell(false);
      this.showInspectionModal(challenge);
    });
    this.sim.on('inspection-resolved', ({ passed }) => {
      this.audio.playInspectionStamp(passed);
      this.inspectionModal.classList.add('hidden');
    });
    this.sim.on('gameover', (st) => this.showGameOverModal(st));
  }

  private renderFlipCounter(container: HTMLElement, value: number, digits: number, accentClass = ''): void {
    const str = String(Math.max(0, Math.round(value))).padStart(digits, '0');
    if (container.dataset.val === str) return;
    container.dataset.val = str;
    container.innerHTML = str
      .split('')
      .map((ch) => `<span class="flip-card ${accentClass}">${ch}</span>`)
      .join('');
  }

  public render(st: SimulationState): void {
    const isPlaying = st.screen === 'playing';
    this.titleModal.classList.toggle('hidden', st.screen !== 'title');
    this.hudRoot.classList.toggle('hidden', !isPlaying);
    if (st.screen !== 'gameover') {
      this.gameoverModal.classList.add('hidden');
    }
    if (!isPlaying) return;

    // Date & Day/Night Shift
    this.dateDisplay.textContent = `${MONTHS[st.monthIndex]} ${st.year}`;
    if (st.isNight) {
      this.shiftIndicator.textContent = st.nightShiftsActive ? '★ 24H SPOTLIGHTS' : 'NIGHT (SLOW)';
      this.shiftIndicator.style.color = st.nightShiftsActive ? '#F7CD72' : '#7E92AD';
    } else {
      this.shiftIndicator.textContent = 'DAY SHIFT';
      this.shiftIndicator.style.color = '#56B4E9';
    }

    // Playback controls
    this.btnPause.textContent = st.paused ? '▶' : '❚❚';
    this.btnPause.classList.toggle('active', st.paused);
    this.btnSpeed1x.classList.toggle('active', !st.paused && st.speed === 1);
    this.btnSpeed2x.classList.toggle('active', !st.paused && st.speed === 2);
    this.btnMute.textContent = this.audio.isMuted() ? '🔇' : '🔊';

    // Mechanical flip-style counters
    this.renderFlipCounter(this.flipShips, st.shipsLaunched, 2, 'accent-gold');
    this.renderFlipCounter(this.flipBombers, st.bombersBuilt, 2);
    this.renderFlipCounter(this.flipTrucks, st.trucksBuilt, 2);
    this.renderFlipCounter(
      this.flipReadiness,
      st.readiness,
      2,
      st.readiness < 40 ? 'accent-crimson' : 'accent-gold'
    );

    // Stockpiles & Workforce
    this.resSteel.textContent = String(Math.floor(st.steel));
    this.resSteel.className = `res-val ${st.steel < 30 ? 'low' : ''}`;
    this.resAluminum.textContent = String(Math.floor(st.aluminum));
    this.resAluminum.className = `res-val ${st.aluminum < 20 ? 'low' : ''}`;
    this.resRubber.textContent = String(Math.floor(st.rubber));
    this.resRubber.className = `res-val ${st.rubber < 15 ? 'low' : ''}`;
    this.resWorkers.textContent = `${st.trainedWorkers}/${st.maxWorkers}`;
    this.resMorale.textContent = `${Math.round(st.morale)}%`;
    this.resMorale.className = `res-val ${st.morale < 35 ? 'low' : st.morale >= 65 ? 'good' : 'gold'}`;

    // Active Convoy Bar
    if (st.activeConvoy) {
      const c = st.activeConvoy;
      this.convoyName.textContent = c.title;
      const parts: string[] = [];
      if (c.requiredTrucks > 0) parts.push(`Trucks ${c.deliveredTrucks}/${c.requiredTrucks}`);
      if (c.requiredBombers > 0) parts.push(`Bombers ${c.deliveredBombers}/${c.requiredBombers}`);
      if (c.requiredShips > 0) parts.push(`Ships ${c.deliveredShips}/${c.requiredShips}`);
      this.convoyQuotaText.textContent = parts.join(' • ');
      const monthsLeft = Math.max(0, c.dueMonth - st.currentMonth + 1);
      this.convoyTimer.textContent = `DUE: ${monthsLeft} MO`;
    } else {
      this.convoyName.textContent = 'ALL CONVOYS MET';
      this.convoyQuotaText.textContent = 'Peak Lend-Lease Surplus!';
      this.convoyTimer.textContent = 'ON SCHEDULE';
    }

    // Historical Dispatch Telegraph
    if (st.activeDispatch && st.dispatchTimer > 0) {
      this.dispatchBanner.classList.remove('hidden');
      this.dispatchTitle.textContent = st.activeDispatch.title;
      this.dispatchBody.textContent = st.activeDispatch.body;
    } else {
      this.dispatchBanner.classList.add('hidden');
    }

    // Bottom Command Bar
    if (st.scrapDriveCooldown > 0) {
      this.btnScrapDrive.disabled = true;
      this.btnScrapDrive.textContent = `⚙ Scrap Drive (${Math.ceil(st.scrapDriveCooldown)}s)`;
    } else {
      this.btnScrapDrive.disabled = false;
      this.btnScrapDrive.textContent = '⚙ Iron & Tire Drive';
    }

    if (st.trainedWorkers >= st.maxWorkers) {
      this.btnTrainWelders.disabled = true;
      this.btnTrainWelders.textContent = '★ Crew Full (Expand FEPC)';
    } else if (st.trainWorkerCooldown > 0) {
      this.btnTrainWelders.disabled = true;
      this.btnTrainWelders.textContent = `★ Training (${Math.ceil(st.trainWorkerCooldown)}s)`;
    } else {
      this.btnTrainWelders.disabled = false;
      this.btnTrainWelders.textContent = '★ Train Welders (+3)';
    }

    if (st.fepcLevel >= 2) {
      this.btnFepc.disabled = true;
      this.btnFepc.textContent = '★ FEPC Maxed';
      this.btnFepc.classList.add('active');
    } else {
      this.btnFepc.disabled = false;
      this.btnFepc.classList.remove('active');
      this.btnFepc.textContent = st.fepcLevel === 0 ? '★ Enact FEPC (+6 Cap)' : '★ Expand FEPC II (+6 Cap)';
    }

    this.btnRationLight.classList.toggle('active', st.rationLevel === 'light');
    this.btnRationStd.classList.toggle('active', st.rationLevel === 'standard');
    this.btnRationStrict.classList.toggle('active', st.rationLevel === 'strict');

    this.btnNightShift.classList.toggle('active', st.nightShiftsActive);
    this.btnNightShift.textContent = st.nightShiftsActive ? '☀ 24H Shifts: ON' : '☀ 24H Shifts: OFF';

    // Bay Inspector Drawer
    this.renderBayDrawer(st);
  }

  private renderBayDrawer(st: SimulationState): void {
    if (st.selectedBayId === null) {
      this.bayDrawer.classList.add('hidden');
      this.lastRenderedDrawerBay = null;
      return;
    }

    const bay = st.bays[st.selectedBayId];
    const cfg = BAY_CONFIGS[st.selectedBayId];
    if (!bay || !cfg) return;

    this.bayDrawer.classList.remove('hidden');
    this.drawerBayName.textContent = bay.name;
    this.drawerLineName.textContent = bay.retoolingTo
      ? `Retooling → ${PRODUCTS[bay.retoolingTo].label}`
      : PRODUCTS[bay.product].label;
    this.drawerStaff.textContent = `${bay.assignedWorkers} / ${bay.workersNeeded} Welders`;
    this.drawerEff.textContent = bay.stalledReason
      ? bay.stalledReason
      : `${Math.round(bay.efficiency * 100)}%`;

    const pct = Math.round((bay.retoolingTo ? bay.retoolProgress : bay.buildProgress) * 100);
    this.drawerProgressFill.style.width = `${pct}%`;
    this.drawerProgressFill.classList.toggle('retool', bay.retoolingTo !== null);
    this.drawerProgressLabel.textContent = bay.retoolingTo ? 'Retooling Blueprint' : 'Assembly Line';
    this.drawerUnitsBuilt.textContent = `${bay.unitsBuilt} Built`;

    const stateSignature = `${bay.id}:${bay.product}:${bay.retoolingTo ?? ''}:${st.civilianAutoHalted}`;
    if (this.lastRenderedDrawerBay !== bay.id || this.lastRenderedDrawerProduct !== stateSignature) {
      this.lastRenderedDrawerBay = bay.id;
      this.lastRenderedDrawerProduct = stateSignature;
      this.drawerRetoolList.innerHTML = '';

      for (const prodId of cfg.allowedProducts) {
        const spec = PRODUCTS[prodId];
        const btn = document.createElement('button');
        btn.className = 'wpb-btn retool-option';
        btn.dataset.prod = prodId;
        const isCurrent = bay.product === prodId && !bay.retoolingTo;
        const isTarget = bay.retoolingTo === prodId;
        const halted = prodId === 'car' && st.civilianAutoHalted;

        if (isCurrent) btn.classList.add('active');
        btn.disabled = isCurrent || isTarget || halted;

        const costParts: string[] = [];
        if (spec.retoolCost.steel > 0) costParts.push(`${spec.retoolCost.steel} ST`);
        if (spec.retoolCost.aluminum > 0) costParts.push(`${spec.retoolCost.aluminum} AL`);
        if (spec.retoolCost.rubber > 0) costParts.push(`${spec.retoolCost.rubber} RB`);
        const costStr = isCurrent ? 'ACTIVE' : isTarget ? 'RETOOLING…' : halted ? 'HALTED' : costParts.join(' ');

        btn.innerHTML = `
          <span class="opt-head"><span>${spec.label}</span><span>${costStr}</span></span>
          <span class="opt-sub">${spec.description}</span>
        `;

        btn.addEventListener('click', () => {
          this.audio.unlockAndStartBgm();
          this.sim.retoolBay(bay.id, prodId as ProductType);
        });
        this.drawerRetoolList.appendChild(btn);
      }
    }

    // Live affordability update without rebuilding buttons
    const buttons = this.drawerRetoolList.querySelectorAll('button');
    buttons.forEach((b) => {
      const prodId = b.dataset.prod as ProductType | undefined;
      if (!prodId) return;
      const spec = PRODUCTS[prodId];
      const isCurrent = bay.product === prodId && !bay.retoolingTo;
      const isTarget = bay.retoolingTo === prodId;
      const halted = prodId === 'car' && st.civilianAutoHalted;
      const affordable =
        st.steel >= spec.retoolCost.steel &&
        st.aluminum >= spec.retoolCost.aluminum &&
        st.rubber >= spec.retoolCost.rubber;
      b.disabled = isCurrent || isTarget || halted || !affordable;
    });
  }

  private showInspectionModal(challenge: InspectionChallenge): void {
    this.inspectHeading.textContent = `${challenge.unitLabel} #${challenge.unitNumber} Check`;
    this.inspectZones.innerHTML = '';

    for (const zone of challenge.zones) {
      const btn = document.createElement('button');
      btn.className = `inspect-zone-btn ${zone.isFlawed ? 'flaw-cue' : ''}`;
      btn.innerHTML = `
        <span>${zone.label}</span>
        <span class="zone-reading">${zone.reading}</span>
      `;
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.sim.resolveInspection(zone.id);
      });
      this.inspectZones.appendChild(btn);
    }

    this.inspectionModal.classList.remove('hidden');
  }

  private showGameOverModal(st: SimulationState): void {
    this.gameoverModal.classList.remove('hidden');
    this.gameoverTitle.textContent =
      st.outcome === 'victory' ? 'Victory in Production!' : 'Production Shortfall';
    this.gameoverGrade.textContent = st.grade;
    this.gameoverSummary.textContent = st.outcomeSummary;
    this.goConvoys.textContent = `${st.convoysDelivered} / ${st.convoysTotal}`;
    this.goShips.textContent = String(st.shipsLaunched);
    this.goBombers.textContent = String(st.bombersBuilt);
    this.goTrucks.textContent = String(st.trucksBuilt);
    this.goReadiness.textContent = `${Math.round(st.readiness)}%`;
    this.goMorale.textContent = `${Math.round(st.morale)}%`;
  }
}
