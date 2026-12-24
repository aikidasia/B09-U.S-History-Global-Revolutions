import type { BoycottSim } from '../sim/BoycottSim';
import type { DispatchMode, FeedMessage, PortState, StageConfig } from '../types';
import { DISPATCH_COSTS, STAGES } from '../data/colonies';
import { gameAudio } from '../audio';

export class BroadsideUI {
  private sim: BoycottSim;

  private titleOverlay: HTMLElement;
  private btnStart: HTMLButtonElement;
  private titleHint: HTMLElement;

  private hudTop: HTMLElement;
  private hudBottom: HTMLElement;
  private hudStageKicker: HTMLElement;
  private hudStageName: HTMLElement;
  private hudBoycottPct: HTMLElement;
  private hudThresholdPct: HTMLElement;
  private hudBoycottFill: HTMLElement;
  private hudThresholdMarker: HTMLElement;
  private hudSupportVal: HTMLElement;
  private hudInkPips: HTMLElement;
  private btnMute: HTMLButtonElement;

  private feedPortrait: HTMLElement;
  private feedSpeaker: HTMLElement;
  private feedMsg: HTMLElement;

  private modeButtons: Record<DispatchMode, HTMLButtonElement>;
  private tooltipEl: HTMLElement;

  private modalOverlay: HTMLElement;
  private modalKicker: HTMLElement;
  private modalTitle: HTMLElement;
  private modalBody: HTMLElement;
  private modalStats: HTMLElement;
  private btnModalAction: HTMLButtonElement;

  private modalActionKind: 'next_stage' | 'restart' = 'next_stage';

  constructor(sim: BoycottSim) {
    this.sim = sim;

    this.titleOverlay = document.getElementById('title-overlay')!;
    this.btnStart = document.getElementById('btn-start') as HTMLButtonElement;
    this.titleHint = document.getElementById('title-hint-text')!;

    this.hudTop = document.getElementById('hud-top')!;
    this.hudBottom = document.getElementById('hud-bottom')!;
    this.hudStageKicker = document.getElementById('hud-stage-kicker')!;
    this.hudStageName = document.getElementById('hud-stage-name')!;
    this.hudBoycottPct = document.getElementById('hud-boycott-pct')!;
    this.hudThresholdPct = document.getElementById('hud-threshold-pct')!;
    this.hudBoycottFill = document.getElementById('hud-boycott-fill')!;
    this.hudThresholdMarker = document.getElementById('hud-threshold-marker')!;
    this.hudSupportVal = document.getElementById('hud-support-val')!;
    this.hudInkPips = document.getElementById('hud-ink-pips')!;
    this.btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

    this.feedPortrait = document.getElementById('feed-portrait')!;
    this.feedSpeaker = document.getElementById('feed-speaker')!;
    this.feedMsg = document.getElementById('feed-msg')!;

    this.modeButtons = {
      standard: document.getElementById('mode-standard') as HTMLButtonElement,
      cipher: document.getElementById('mode-cipher') as HTMLButtonElement,
      decoy: document.getElementById('mode-decoy') as HTMLButtonElement,
    };

    this.tooltipEl = document.getElementById('port-tooltip')!;

    this.modalOverlay = document.getElementById('modal-overlay')!;
    this.modalKicker = document.getElementById('modal-kicker')!;
    this.modalTitle = document.getElementById('modal-title')!;
    this.modalBody = document.getElementById('modal-body')!;
    this.modalStats = document.getElementById('modal-stats')!;
    this.btnModalAction = document.getElementById('btn-modal-action') as HTMLButtonElement;

    this.adaptTouchCopy();
    this.bindDomEvents();
    this.bindSimEvents();
    this.syncHud();
  }

  private adaptTouchCopy(): void {
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (isCoarse) {
      this.titleHint.textContent =
        'Tap or drag between colonial ports to dispatch express riders, sustain homespun boycotts, and cross Parliament’s repeal threshold.';
    }
  }

  public markSceneReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Begin Correspondence';
  }

  private bindDomEvents(): void {
    this.btnStart.addEventListener('click', () => {
      if (this.btnStart.disabled) return;
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx('press');
      this.startFromTitle();
    });

    this.btnMute.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      const muted = gameAudio.toggleMute();
      this.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    for (const mode of ['standard', 'cipher', 'decoy'] as DispatchMode[]) {
      this.modeButtons[mode].addEventListener('click', () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.playSfx('press', { volume: 0.55 });
        this.sim.setDispatchMode(mode);
      });
    }

    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing') return;
      if (e.key === '1') this.sim.setDispatchMode('standard');
      if (e.key === '2') this.sim.setDispatchMode('cipher');
      if (e.key === '3') this.sim.setDispatchMode('decoy');
      if (e.key === 'm' || e.key === 'M') {
        const muted = gameAudio.toggleMute();
        this.btnMute.textContent = muted ? '🔇' : '🔊';
      }
    });

    this.btnModalAction.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx('press');
      this.modalOverlay.classList.add('hidden');
      if (this.modalActionKind === 'next_stage') {
        this.sim.startStage(this.sim.stageIndex + 1);
      } else {
        this.sim.startNewGame();
      }
      this.syncHud();
    });
  }

  private bindSimEvents(): void {
    this.sim.on('state_changed', () => this.syncHud());
    this.sim.on('feed', (msg) => this.showFeed(msg));
    this.sim.on('stage_cleared', (stage) => {
      gameAudio.playSfx('repeal');
      this.showStageModal(stage, false);
    });
    this.sim.on('victory', () => {
      gameAudio.playSfx('repeal');
      this.showStageModal(STAGES[STAGES.length - 1], true);
    });
    this.sim.on('gameover', (reason) => {
      gameAudio.playSfx('collapse');
      this.showLossModal(reason);
    });
  }

  public startFromTitle(): void {
    this.titleOverlay.classList.add('hidden');
    this.modalOverlay.classList.add('hidden');
    this.hudTop.classList.remove('hidden');
    this.hudBottom.classList.remove('hidden');
    this.sim.startNewGame();
    this.syncHud();
  }

  private showFeed(msg: FeedMessage): void {
    const pct = msg.portrait * 33.3333;
    this.feedPortrait.style.backgroundPosition = `${pct}% 0%`;
    this.feedSpeaker.textContent = msg.speaker;
    this.feedSpeaker.style.color = msg.urgent ? '#9b2626' : '#2e485c';
    this.feedMsg.textContent = msg.text;
  }

  public syncHud(): void {
    const snap = this.sim.getSnapshot();

    if (snap.screen === 'title') {
      this.titleOverlay.classList.remove('hidden');
      this.hudTop.classList.add('hidden');
      this.hudBottom.classList.add('hidden');
      return;
    }

    this.titleOverlay.classList.add('hidden');
    this.hudTop.classList.remove('hidden');
    this.hudBottom.classList.remove('hidden');

    this.hudStageKicker.textContent = `Stage ${snap.stageIndex + 1} of ${STAGES.length} · ${snap.yearLabel}`;
    this.hudStageName.textContent = snap.stageName;
    this.hudBoycottPct.textContent = `${snap.boycottVolume}%`;
    this.hudThresholdPct.textContent = `${snap.threshold}%`;
    this.hudBoycottFill.style.width = `${snap.boycottVolume}%`;
    this.hudThresholdMarker.style.left = `${snap.threshold}%`;

    this.hudSupportVal.textContent = `${snap.tradeSupport}%`;
    this.hudSupportVal.className = `stat-val ${snap.tradeSupport <= 35 ? 'danger' : 'good'}`;

    // Ink pips
    if (this.hudInkPips.childElementCount !== snap.maxInk) {
      this.hudInkPips.innerHTML = '';
      for (let i = 0; i < snap.maxInk; i++) {
        const pip = document.createElement('span');
        pip.className = 'ink-pip';
        this.hudInkPips.appendChild(pip);
      }
    }
    Array.from(this.hudInkPips.children).forEach((el, idx) => {
      el.classList.toggle('filled', idx < snap.ink);
    });

    // Mode buttons
    for (const mode of ['standard', 'cipher', 'decoy'] as DispatchMode[]) {
      const btn = this.modeButtons[mode];
      btn.classList.toggle('active', snap.dispatchMode === mode);
      btn.classList.toggle('disabled', snap.ink < DISPATCH_COSTS[mode]);
    }
  }

  public showTooltip(port: PortState | null, screenX: number, screenY: number): void {
    if (!port || this.sim.screen !== 'playing') {
      this.tooltipEl.classList.add('hidden');
      return;
    }

    // Check connected road hazards
    const neighbors = this.sim.adjacency.get(port.id) ?? [];
    let hasPatrol = false;
    let hasWeather = false;
    for (const nId of neighbors) {
      const r = this.sim.getRoadBetween(port.id, nId);
      if (r?.hazard === 'patrol') hasPatrol = true;
      if (r?.hazard === 'weather') hasWeather = true;
    }

    const statusLabel =
      port.status === 'active'
        ? 'Active Boycott'
        : port.status === 'pressured'
          ? 'Pressured / Wavering'
          : 'Collapsed';

    const roadStatus = hasPatrol
      ? 'Royal Patrol Nearby!'
      : hasWeather
        ? 'Storm Delay on Road'
        : 'Post Roads Clear';

    const blockadeLine =
      port.blockadedTimer > 0
        ? `<div class="tt-row" style="color:#9b2626;font-weight:700;"><span>Governor Blockade</span><span>${Math.ceil(port.blockadedTimer)}s</span></div>`
        : '';

    this.tooltipEl.innerHTML = `
      <div class="tt-head">
        <span class="tt-name">${port.name}</span>
        <span class="tt-colony">${port.colony}</span>
      </div>
      <div class="tt-badge ${port.status}">${statusLabel}</div>
      <div class="tt-row"><span>Boycott / Homespun</span><strong>${Math.round(port.boycott)}%</strong></div>
      <div class="tt-row"><span>Customs Pressure</span><strong>${Math.round(port.pressure)}%</strong></div>
      <div class="tt-row"><span>Synced Neighbors</span><strong>${port.activeNeighbors}</strong></div>
      <div class="tt-row"><span>Roads</span><strong>${roadStatus}</strong></div>
      ${blockadeLine}
      <div class="tt-hint">Click or drag to dispatch rider</div>
    `;

    this.tooltipEl.classList.remove('hidden');

    // Clamp tooltip cleanly inside viewport
    const ttW = 228;
    const ttH = this.tooltipEl.offsetHeight || 150;
    const left = Math.min(window.innerWidth - ttW - 12, Math.max(12, screenX + 18));
    const top = Math.min(window.innerHeight - ttH - 12, Math.max(70, screenY - ttH * 0.4));
    this.tooltipEl.style.left = `${left}px`;
    this.tooltipEl.style.top = `${top}px`;
  }

  private showStageModal(stage: StageConfig, isFinalVictory: boolean): void {
    const snap = this.sim.getSnapshot();
    this.tooltipEl.classList.add('hidden');
    this.modalOverlay.classList.remove('hidden');
    this.modalKicker.textContent = isFinalVictory
      ? '1765–1775 · Full Colonial Solidarity'
      : `Stage ${stage.index + 1} Complete · ${stage.yearLabel}`;
    this.modalTitle.textContent = stage.repealHeadline;
    this.modalBody.textContent = stage.repealSummary;
    this.modalStats.innerHTML = `
      <span>Boycott: ${snap.boycottVolume}%</span>
      <span>Trade Support: ${snap.tradeSupport}%</span>
      <span>Dispatches: ${snap.dispatchesCompleted}</span>
    `;
    this.modalActionKind = isFinalVictory ? 'restart' : 'next_stage';
    this.btnModalAction.textContent = isFinalVictory
      ? 'Play Again'
      : `Next Act: ${STAGES[stage.index + 1].actName}`;
  }

  private showLossModal(reason: string): void {
    const snap = this.sim.getSnapshot();
    this.tooltipEl.classList.add('hidden');
    this.modalOverlay.classList.remove('hidden');
    this.modalKicker.textContent = `${snap.yearLabel} · Boycott Fractured`;
    this.modalTitle.textContent = 'Correspondence Network Collapsed';
    this.modalBody.textContent = reason;
    this.modalStats.innerHTML = `
      <span>Active Ports: ${snap.activePorts}/13</span>
      <span>Collapsed: ${snap.collapsedPorts}</span>
      <span>Leaks: ${snap.leaksTriggered}</span>
    `;
    this.modalActionKind = 'restart';
    this.btnModalAction.textContent = 'Retry Correspondence';
  }
}
