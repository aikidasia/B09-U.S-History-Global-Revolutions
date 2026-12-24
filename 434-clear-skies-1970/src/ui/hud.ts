import { AudioController } from '../audio';
import {
  COSTS,
  EMPLOYMENT_FLOOR,
  TARGET_AIR,
  TARGET_WATER,
  formatQuarter,
} from '../data/watershed';
import { WatershedSim } from '../sim/simulation';
import { MapNodeState, PolicyTool } from '../types';

export class HudController {
  private sim: WatershedSim;
  private audio: AudioController;
  private activeModalNodeId: string | null = null;
  private speedBeforeModal: 0 | 1 | 2 = 1;

  // Cached DOM references
  private topBar = document.getElementById('top-bar')!;
  private bottomDock = document.getElementById('bottom-dock')!;
  private crisisBanner = document.getElementById('crisis-banner')!;
  private crisisTitle = document.getElementById('crisis-title')!;
  private crisisDesc = document.getElementById('crisis-desc')!;
  private btnContainCrisis = document.getElementById('btn-contain-crisis')!;
  private toastFeed = document.getElementById('toast-feed')!;
  private tooltip = document.getElementById('map-tooltip')!;
  private ttName = document.getElementById('tt-name')!;
  private ttBody = document.getElementById('tt-body')!;

  private valAir = document.getElementById('val-air')!;
  private fillAir = document.getElementById('fill-air')!;
  private valWater = document.getElementById('val-water')!;
  private fillWater = document.getElementById('fill-water')!;
  private valJobs = document.getElementById('val-jobs')!;
  private fillJobs = document.getElementById('fill-jobs')!;
  private valBudget = document.getElementById('val-budget')!;
  private valQuarter = document.getElementById('val-quarter')!;

  private btnPause = document.getElementById('btn-pause')!;
  private btnSpeed1 = document.getElementById('btn-speed-1')!;
  private btnSpeed2 = document.getElementById('btn-speed-2')!;
  private btnMute = document.getElementById('btn-mute')!;

  private toolButtons: Record<Exclude<PolicyTool, null>, HTMLElement> = {
    catalytic: document.getElementById('tool-catalytic')!,
    wastewater: document.getElementById('tool-wastewater')!,
    ddt: document.getElementById('tool-ddt')!,
  };

  private titleModal = document.getElementById('title-modal')!;
  private bestRecord = document.getElementById('best-record')!;
  private btnStartTerm = document.getElementById('btn-start-term')!;

  private enfModal = document.getElementById('enforcement-modal')!;
  private enfKicker = document.getElementById('enf-kicker')!;
  private enfTitle = document.getElementById('enf-title')!;
  private enfBody = document.getElementById('enf-body')!;
  private enfActions = document.getElementById('enf-actions')!;
  private btnEnfClose = document.getElementById('btn-enf-close')!;

  private sumModal = document.getElementById('summary-modal')!;
  private sumKicker = document.getElementById('sum-kicker')!;
  private sumTitle = document.getElementById('sum-title')!;
  private sumBody = document.getElementById('sum-body')!;
  private sumStats = document.getElementById('sum-stats')!;
  private sumScore = document.getElementById('sum-score')!;
  private btnPlayAgain = document.getElementById('btn-play-again')!;

  constructor(sim: WatershedSim, audio: AudioController) {
    this.sim = sim;
    this.audio = audio;

    this.bindDomEvents();
    this.bindSimEvents();
    this.render();
  }

  private bindDomEvents(): void {
    this.btnStartTerm.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('stamp');
      this.sim.startNewTerm();
    });

    this.btnPlayAgain.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('stamp');
      this.sim.startNewTerm();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.play('click');
      this.sim.togglePause();
    });

    this.btnSpeed1.addEventListener('click', () => {
      this.audio.play('click');
      this.sim.setSpeed(1);
    });

    this.btnSpeed2.addEventListener('click', () => {
      this.audio.play('click');
      this.sim.setSpeed(2);
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
      this.btnMute.classList.toggle('active', muted);
    });

    this.btnContainCrisis.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.containCrisis();
    });

    (Object.keys(this.toolButtons) as Array<Exclude<PolicyTool, null>>).forEach((tool) => {
      this.toolButtons[tool].addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.play('click');
        this.sim.selectTool(tool);
      });
    });

    this.btnEnfClose.addEventListener('click', () => this.closeModal());

    window.addEventListener('keydown', (e) => {
      if (this.sim.state.screen !== 'playing') return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (!this.activeModalNodeId) this.sim.togglePause();
      } else if (e.code === 'Escape') {
        if (this.activeModalNodeId) this.closeModal();
        else if (this.sim.state.selectedTool) this.sim.selectTool(null);
      } else if (e.key === '1') {
        this.sim.selectTool('catalytic');
      } else if (e.key === '2') {
        this.sim.selectTool('wastewater');
      } else if (e.key === '3') {
        this.sim.selectTool('ddt');
      }
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', () => this.render());
    this.sim.on('toast', (msg: string) => this.pushToast(msg));
    this.sim.on('sfx', (key: any, rate?: number) => this.audio.play(key, rate));
    this.sim.on('termStarted', () => {
      this.activeModalNodeId = null;
      this.enfModal.classList.add('ui-hidden');
      this.sumModal.classList.add('ui-hidden');
      this.render();
    });
    this.sim.on('gameOver', () => {
      this.activeModalNodeId = null;
      this.enfModal.classList.add('ui-hidden');
      this.renderSummary();
    });
  }

  handleNodeClick(node: MapNodeState): void {
    if (this.sim.state.screen !== 'playing') return;
    this.audio.unlockAndStartBgm();
    this.hideTooltip();

    const tool = this.sim.state.selectedTool;
    // If a matching policy tool is selected, deploy directly!
    if (
      (tool === 'catalytic' && node.type === 'highway') ||
      (tool === 'wastewater' && node.type === 'treatment_pad') ||
      (tool === 'ddt' && node.type === 'farmland')
    ) {
      this.sim.deployStandard(node.id);
      return;
    }

    // Otherwise open the crisp contextual enforcement / inspection card
    this.openNodeModal(node);
  }

  handleCrisisClick(): void {
    if (this.sim.state.screen !== 'playing') return;
    this.audio.unlockAndStartBgm();
    this.sim.containCrisis();
  }

  handleHoverNode(node: MapNodeState | null, screenX: number, screenY: number): void {
    if (!node || this.sim.state.screen !== 'playing' || this.activeModalNodeId) {
      this.hideTooltip();
      return;
    }
    this.ttName.textContent = node.name;
    let statusLine = node.description;
    if (node.type === 'factory') {
      statusLine =
        node.factoryStatus === 'violating'
          ? 'VIOLATION! Click to Fine, Shut Down, or Retrofit.'
          : node.factoryStatus === 'clean'
            ? 'Clean scrubbers active. Minimal emissions.'
            : node.factoryStatus === 'shutdown'
              ? 'Permanently shut down. Zero emissions.'
              : node.factoryStatus === 'retrofitting'
                ? `Retrofitting (${node.statusTimerQuarters}Q left).`
                : 'Polluting factory. Click to inspect or retrofit.';
    } else if (node.type === 'highway') {
      statusLine =
        node.level === 0
          ? `Leaded exhaust! Click to enact Catalytic Mandate ($${COSTS.catalytic}K).`
          : node.level === 1
            ? `Phase I Unleaded. Click to upgrade to Phase II ($${COSTS.catalytic}K).`
            : 'Phase II Catalytic Converters active!';
    } else if (node.type === 'farmland') {
      statusLine =
        node.level === 0
          ? `DDT runoff! Click to enact DDT Ban ($${COSTS.ddt}K).`
          : 'DDT banned! Clean agricultural runoff.';
    } else if (node.type === 'treatment_pad') {
      statusLine =
        node.level === 0
          ? `Open riverside pad. Click to build Wastewater Plant ($${COSTS.wastewater}K).`
          : 'Wastewater Treatment Plant filtering river discharge.';
    }
    this.ttBody.textContent = statusLine;
    this.tooltip.classList.remove('ui-hidden');

    const pad = 14;
    const rect = this.tooltip.getBoundingClientRect();
    let left = screenX + 16;
    let top = screenY - rect.height / 2;
    if (left + rect.width > window.innerWidth - pad) left = screenX - rect.width - 16;
    if (top < 64) top = 64;
    if (top + rect.height > window.innerHeight - 96) top = window.innerHeight - 96 - rect.height;
    this.tooltip.style.left = `${Math.max(pad, left)}px`;
    this.tooltip.style.top = `${Math.max(pad, top)}px`;
  }

  private hideTooltip(): void {
    this.tooltip.classList.add('ui-hidden');
  }

  private openNodeModal(node: MapNodeState): void {
    this.activeModalNodeId = node.id;
    this.speedBeforeModal = this.sim.state.speed === 0 ? 1 : this.sim.state.speed;
    this.sim.setSpeed(0);

    this.enfActions.innerHTML = '';

    if (node.type === 'factory') {
      const isViolation = node.factoryStatus === 'violating';
      this.enfKicker.textContent = isViolation
        ? 'URGENT · EPA VIOLATION NOTICE'
        : 'INDUSTRIAL SITE INSPECTION';
      this.enfTitle.textContent = node.name;
      this.enfBody.textContent = isViolation
        ? `${node.name} has exceeded Clean Air & Water limits! Choose your regional enforcement response:`
        : node.factoryStatus === 'clean'
          ? `${node.name} is operating with clean engineering standards and protecting local jobs.`
          : node.factoryStatus === 'shutdown'
            ? `${node.name} was shut down under EPA order. Emissions are zero.`
            : node.factoryStatus === 'retrofitting'
              ? `${node.name} is installing modern scrubbers (${node.statusTimerQuarters} quarters remaining).`
              : `${node.description} You can take proactive enforcement action now:`;

      if (
        node.factoryStatus === 'polluting' ||
        node.factoryStatus === 'violating' ||
        node.factoryStatus === 'fined'
      ) {
        const canAffordRetrofit = this.sim.state.budget >= COSTS.retrofit;
        this.addChoiceButton(
          'Fine Violator',
          `Collect +$${COSTS.fineRevenue}K EPA revenue, cut emissions temporarily (-35%), minor job dip (-3%).`,
          `+$${COSTS.fineRevenue}K`,
          'tag-amber',
          false,
          () => {
            this.sim.enforceFactory(node.id, 'fine');
            this.closeModal();
          }
        );
        this.addChoiceButton(
          'Mandatory Shutdown',
          `Instantly clears 100% of this factory's smog & river discharge, but drops Town Employment by -${node.jobsWeight}%.`,
          `-${node.jobsWeight}% JOBS`,
          'tag-red',
          false,
          () => {
            this.sim.enforceFactory(node.id, 'shutdown');
            this.closeModal();
          }
        );
        this.addChoiceButton(
          'Subsidized Retrofit',
          `Costs $${COSTS.retrofit}K. Installs clean scrubbers in 2 quarters (-85% pollution) and protects local jobs (+2%).`,
          `-$${COSTS.retrofit}K`,
          'tag-green',
          !canAffordRetrofit,
          () => {
            if (this.sim.enforceFactory(node.id, 'retrofit')) this.closeModal();
          }
        );
      }
    } else if (node.type === 'highway') {
      this.enfKicker.textContent = 'CLEAN AIR ACT · TRAFFIC CORRIDOR';
      this.enfTitle.textContent = node.name;
      this.enfBody.textContent =
        node.level >= node.maxLevel
          ? `${node.name} meets Phase II Catalytic Converter standards. Air smog greatly reduced!`
          : `${node.description} Enact phased unleaded gasoline & catalytic converter standards here.`;
      if (node.level < node.maxLevel) {
        const canAfford = this.sim.state.budget >= COSTS.catalytic;
        const nextLabel = node.level === 0 ? 'Phase I: Unleaded Fuel Mandate' : 'Phase II: Catalytic Converters';
        this.addChoiceButton(
          nextLabel,
          'Substantially reduces highway exhaust and improves regional Air Quality.',
          `-$${COSTS.catalytic}K`,
          'tag-green',
          !canAfford,
          () => {
            if (this.sim.deployStandard(node.id).ok) this.closeModal();
          }
        );
      }
    } else if (node.type === 'treatment_pad') {
      this.enfKicker.textContent = 'CLEAN WATER ACT · MUNICIPAL INFRASTRUCTURE';
      this.enfTitle.textContent = node.name;
      this.enfBody.textContent =
        node.level >= node.maxLevel
          ? 'Municipal Wastewater Treatment Plant is active, filtering industrial effluent before it reaches the estuary.'
          : `${node.description} Construction also creates +3% municipal engineering jobs!`;
      if (node.level < node.maxLevel) {
        const canAfford = this.sim.state.budget >= COSTS.wastewater;
        this.addChoiceButton(
          'Build Wastewater Treatment Plant',
          'Filters factory river discharge, boosts River Clarity significantly, and adds +3% jobs.',
          `-$${COSTS.wastewater}K`,
          'tag-green',
          !canAfford,
          () => {
            if (this.sim.deployStandard(node.id).ok) this.closeModal();
          }
        );
      }
    } else if (node.type === 'farmland') {
      this.enfKicker.textContent = 'PESTICIDE REGULATION · WATERSHED RUNOFF';
      this.enfTitle.textContent = node.name;
      this.enfBody.textContent =
        node.level >= node.maxLevel
          ? 'DDT is banned here. Ecological pest control protects river trout and local songbirds.'
          : `${node.description} Fund a transition away from DDT to protect river wildlife.`;
      if (node.level < node.maxLevel) {
        const canAfford = this.sim.state.budget >= COSTS.ddt;
        this.addChoiceButton(
          'Enact DDT / Pesticide Ban',
          'Halts toxic agricultural runoff into the river, restoring River Clarity and silver trout.',
          `-$${COSTS.ddt}K`,
          'tag-green',
          !canAfford,
          () => {
            if (this.sim.deployStandard(node.id).ok) this.closeModal();
          }
        );
      }
    } else {
      this.enfKicker.textContent = 'COMMUNITY DISTRICT';
      this.enfTitle.textContent = node.name;
      this.enfBody.textContent = `${node.description} Current Town Employment: ${Math.round(this.sim.state.employment)}%. Keep employment at ${EMPLOYMENT_FLOOR}% or higher while lifting Air & River gauges to 80%+.`;
    }

    this.enfModal.classList.remove('ui-hidden');
  }

  private addChoiceButton(
    title: string,
    desc: string,
    tagText: string,
    tagClass: string,
    disabled: boolean,
    onClick: () => void
  ): void {
    const btn = document.createElement('button');
    btn.className = `choice-btn${disabled ? ' disabled' : ''}`;
    btn.innerHTML = `
      <div>
        <span class="choice-title">${title}</span>
        <span class="choice-desc">${desc}</span>
      </div>
      <span class="choice-tag ${tagClass}">${tagText}</span>
    `;
    btn.addEventListener('click', () => {
      if (disabled) return;
      onClick();
    });
    this.enfActions.appendChild(btn);
  }

  private closeModal(): void {
    this.activeModalNodeId = null;
    this.enfModal.classList.add('ui-hidden');
    if (this.sim.state.screen === 'playing') {
      this.sim.setSpeed(this.speedBeforeModal || 1);
    }
  }

  private pushToast(msg: string): void {
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    this.toastFeed.appendChild(el);
    while (this.toastFeed.children.length > 2) {
      this.toastFeed.removeChild(this.toastFeed.firstChild!);
    }
    window.setTimeout(() => {
      el.remove();
    }, 3600);
  }

  private renderSummary(): void {
    const st = this.sim.state;
    this.sumKicker.textContent = st.won
      ? '1975 EPA REGIONAL COMMENDATION'
      : '1975 COMPLIANCE REVIEW FAILED';
    this.sumTitle.textContent = st.won ? 'CLEAR SKIES ACHIEVED!' : 'TERM ENDED EARLY';
    this.sumTitle.style.color = st.won ? 'var(--emerald)' : 'var(--terracotta)';
    this.sumBody.textContent = st.endReason;

    this.sumStats.innerHTML = `
      <div class="goal-box">
        <div class="g-val" style="color: var(--cerulean);">${Math.round(st.airQuality)}%</div>
        <div class="g-lbl">Final Air</div>
      </div>
      <div class="goal-box">
        <div class="g-val" style="color: var(--emerald);">${Math.round(st.riverClarity)}%</div>
        <div class="g-lbl">Final River</div>
      </div>
      <div class="goal-box">
        <div class="g-val" style="color: var(--ochre);">${Math.round(st.employment)}%</div>
        <div class="g-lbl">Employment</div>
      </div>
    `;
    this.sumScore.textContent = `Score: ${st.score} (Best: ${st.bestScore})`;
    this.sumModal.classList.remove('ui-hidden');
  }

  render(): void {
    const st = this.sim.state;
    const isPlaying = st.screen === 'playing';

    this.titleModal.classList.toggle('ui-hidden', st.screen !== 'title');
    this.topBar.classList.toggle('ui-hidden', !isPlaying);
    this.bottomDock.classList.toggle('ui-hidden', !isPlaying);

    this.bestRecord.textContent = st.bestScore > 0 ? `Best Term Score: ${st.bestScore}` : '1970–1975 Term';

    if (!isPlaying) {
      this.crisisBanner.classList.add('ui-hidden');
      this.hideTooltip();
      return;
    }

    // Gauges
    const air = Math.round(st.airQuality);
    const water = Math.round(st.riverClarity);
    const jobs = Math.round(st.employment);

    this.valAir.textContent = `${air}%`;
    this.fillAir.style.width = `${air}%`;
    this.fillAir.style.backgroundColor = air >= TARGET_AIR ? '#247ba0' : air >= 55 ? '#d98a2b' : '#c84b31';

    this.valWater.textContent = `${water}%`;
    this.fillWater.style.width = `${water}%`;
    this.fillWater.style.backgroundColor = water >= TARGET_WATER ? '#2e7d5b' : water >= 55 ? '#5c946e' : '#8a6f33';

    this.valJobs.textContent = `${jobs}%`;
    this.fillJobs.style.width = `${jobs}%`;
    this.fillJobs.style.backgroundColor = jobs >= 60 ? '#2e7d5b' : jobs >= EMPLOYMENT_FLOOR + 10 ? '#d98a2b' : '#b83227';

    this.valBudget.textContent = `$${Math.round(st.budget)}K`;
    this.valQuarter.textContent = formatQuarter(st.quarterIndex);

    // Speed buttons
    this.btnPause.classList.toggle('active', st.speed === 0);
    this.btnPause.textContent = st.speed === 0 ? '>' : 'II';
    this.btnSpeed1.classList.toggle('active', st.speed === 1);
    this.btnSpeed2.classList.toggle('active', st.speed === 2);

    // Policy buttons
    this.toolButtons.catalytic.classList.toggle('selected', st.selectedTool === 'catalytic');
    this.toolButtons.catalytic.classList.toggle('disabled', st.budget < COSTS.catalytic);

    this.toolButtons.wastewater.classList.toggle('selected', st.selectedTool === 'wastewater');
    this.toolButtons.wastewater.classList.toggle('disabled', st.budget < COSTS.wastewater);

    this.toolButtons.ddt.classList.toggle('selected', st.selectedTool === 'ddt');
    this.toolButtons.ddt.classList.toggle('disabled', st.budget < COSTS.ddt);

    // Crisis Banner
    if (st.activeCrisis) {
      this.crisisBanner.classList.remove('ui-hidden');
      this.crisisTitle.textContent = `PIPELINE RUPTURE: ${st.activeCrisis.site.name.toUpperCase()}`;
      this.crisisDesc.textContent = 'River clarity plummeting! Deploy containment booms immediately.';
      this.btnContainCrisis.textContent =
        st.budget >= COSTS.containCrisis ? `Contain ($${COSTS.containCrisis}K)` : 'Emergency Contain';
    } else {
      this.crisisBanner.classList.add('ui-hidden');
    }
  }
}
