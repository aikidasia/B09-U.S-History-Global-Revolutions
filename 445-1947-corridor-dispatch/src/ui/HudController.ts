import type { CorridorAudio } from '../audio';
import type { TooltipInfo } from '../scenes/CorridorScene';
import {
  CorridorSimulation,
  MAX_LIAISONS,
  MAX_TENTS,
  MAX_TRAINS,
  TOTAL_DAYS,
  TREATY_COST,
} from '../sim/Simulation';
import type { SaveRecord } from '../types';

function byId<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing DOM element: #${id}`);
  return el as T;
}

export class HudController {
  private sim: CorridorSimulation;
  private audio: CorridorAudio;
  private onStart: () => void;
  private onRestart: () => void;

  private topBar = byId<HTMLElement>('top-bar');
  private bottomBar = byId<HTMLElement>('bottom-bar');
  private bulletinWrap = byId<HTMLElement>('bulletin-wrap');
  private bulletinEl = byId<HTMLElement>('bulletin');
  private bulletinTag = byId<HTMLElement>('bulletin-tag');
  private bulletinText = byId<HTMLElement>('bulletin-text');

  private hudTrains = byId<HTMLElement>('hud-trains');
  private hudWaterW = byId<HTMLElement>('hud-water-w');
  private hudWaterE = byId<HTMLElement>('hud-water-e');
  private barWaterW = byId<HTMLElement>('bar-water-w');
  private barWaterE = byId<HTMLElement>('bar-water-e');
  private hudTents = byId<HTMLElement>('hud-tents');
  private hudLiaisons = byId<HTMLElement>('hud-liaisons');
  private hudStability = byId<HTMLElement>('hud-stability');
  private barStability = byId<HTMLElement>('bar-stability');
  private hudCleared = byId<HTMLElement>('hud-cleared');
  private hudClock = byId<HTMLElement>('hud-clock');

  private btnSpeed = byId<HTMLButtonElement>('btn-speed');
  private btnPause = byId<HTMLButtonElement>('btn-pause');
  private btnHelp = byId<HTMLButtonElement>('btn-help');
  private btnMute = byId<HTMLButtonElement>('btn-mute');

  private toolDispatch = byId<HTMLButtonElement>('tool-dispatch');
  private toolTent = byId<HTMLButtonElement>('tool-tent');
  private toolLiaison = byId<HTMLButtonElement>('tool-liaison');
  private badgeTrains = byId<HTMLElement>('badge-trains');
  private badgeTents = byId<HTMLElement>('badge-tents');
  private badgeLiaisons = byId<HTMLElement>('badge-liaisons');

  private sluiceWest = byId<HTMLButtonElement>('sluice-west');
  private sluiceEast = byId<HTMLButtonElement>('sluice-east');
  private sluiceReadout = byId<HTMLElement>('sluice-readout');

  private hudGoodwill = byId<HTMLElement>('hud-goodwill');
  private treatySchedule = byId<HTMLButtonElement>('treaty-schedule');
  private treatyCanal = byId<HTMLButtonElement>('treaty-canal');

  private tooltipEl = byId<HTMLElement>('map-tooltip');

  private titleModal = byId<HTMLElement>('title-modal');
  private titleBest = byId<HTMLElement>('title-best');
  private btnStart = byId<HTMLButtonElement>('btn-start');

  private helpModal = byId<HTMLElement>('help-modal');
  private btnHelpClose = byId<HTMLButtonElement>('btn-help-close');

  private summaryModal = byId<HTMLElement>('summary-modal');
  private summaryKicker = byId<HTMLElement>('summary-kicker');
  private summaryHeading = byId<HTMLElement>('summary-heading');
  private summaryDesc = byId<HTMLElement>('summary-desc');
  private sumPassengers = byId<HTMLElement>('sum-passengers');
  private sumStability = byId<HTMLElement>('sum-stability');
  private sumScore = byId<HTMLElement>('sum-score');
  private sumBest = byId<HTMLElement>('sum-best');
  private sumDays = byId<HTMLElement>('sum-days');
  private btnRestart = byId<HTMLButtonElement>('btn-restart');

  private wasPausedBeforeHelp = false;

  constructor(
    sim: CorridorSimulation,
    audio: CorridorAudio,
    onStart: () => void,
    onRestart: () => void
  ) {
    this.sim = sim;
    this.audio = audio;
    this.onStart = onStart;
    this.onRestart = onRestart;

    // Device-aware copy
    if (window.matchMedia?.('(pointer: coarse)').matches) {
      const copyEl = document.getElementById('copy-dispatch');
      if (copyEl) copyEl.textContent = 'Tap any station';
    }

    this.bindEvents();
    this.sync();
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      this.onStart();
      this.sync();
    });

    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      this.onRestart();
      this.sync();
    });

    this.btnSpeed.addEventListener('click', () => {
      this.sim.toggleSpeed();
      this.sync();
    });

    this.btnPause.addEventListener('click', () => {
      this.sim.togglePause();
      this.sync();
    });

    this.btnHelp.addEventListener('click', () => {
      if (this.sim.screen !== 'playing') return;
      this.wasPausedBeforeHelp = this.sim.paused;
      this.sim.paused = true;
      this.helpModal.classList.remove('hud-hidden');
      this.audio.play('click');
      this.sync();
    });

    this.btnHelpClose.addEventListener('click', () => {
      this.helpModal.classList.add('hud-hidden');
      this.sim.paused = this.wasPausedBeforeHelp;
      this.audio.play('click');
      this.sync();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.toggleMute();
      this.sync();
    });

    this.toolDispatch.addEventListener('click', () => {
      this.sim.setTool('dispatch');
      this.sync();
    });
    this.toolTent.addEventListener('click', () => {
      this.sim.setTool('tent');
      this.sync();
    });
    this.toolLiaison.addEventListener('click', () => {
      this.sim.setTool('liaison');
      this.sync();
    });

    this.sluiceWest.addEventListener('click', () => {
      this.sim.shiftSluice(0.1);
      this.sync();
    });
    this.sluiceEast.addEventListener('click', () => {
      this.sim.shiftSluice(-0.1);
      this.sync();
    });

    this.treatySchedule.addEventListener('click', () => {
      this.sim.enactTreaty('schedule');
      this.sync();
    });
    this.treatyCanal.addEventListener('click', () => {
      this.sim.enactTreaty('canal');
      this.sync();
    });
  }

  setRecord(record: SaveRecord): void {
    this.titleBest.textContent = `Best Score: ${record.bestScore} · Shifts Cleared: ${record.shiftsCompleted}`;
  }

  showSummary(victory: boolean, record: SaveRecord): void {
    this.summaryKicker.textContent = victory
      ? 'August 19, 1947 · Handover Complete'
      : 'Corridor Disruption · Shift Halted';
    this.summaryHeading.textContent = victory ? 'Transition Stabilized' : 'Regional Gridlock';
    this.summaryDesc.textContent = victory
      ? 'Express passenger corridors and Verana River irrigation canals remained operational throughout the five-day boundary transition.'
      : 'Sustained transit congestion or dry irrigation canals eroded public trust. Rebalance sluice gates and border routing on your next shift.';

    this.sumPassengers.textContent = String(this.sim.passengersCleared);
    this.sumStability.textContent = `${Math.round(this.sim.stability)}%`;
    this.sumScore.textContent = String(this.sim.score);
    this.sumBest.textContent = String(record.bestScore);
    this.sumDays.textContent = `Days Completed: ${victory ? TOTAL_DAYS : this.sim.day} / ${TOTAL_DAYS}`;
    this.summaryModal.classList.remove('hud-hidden');
    this.sync();
  }

  setTooltip(info: TooltipInfo | null): void {
    if (!info || this.sim.screen !== 'playing') {
      this.tooltipEl.style.display = 'none';
      return;
    }
    this.tooltipEl.innerHTML = `<strong>${info.title}</strong>${info.body}`;
    this.tooltipEl.style.display = 'block';
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = this.tooltipEl.getBoundingClientRect();
    const x = Math.min(vw - rect.width - 12, Math.max(12, info.screenX + 14));
    const y = Math.min(vh - rect.height - 12, Math.max(12, info.screenY - rect.height - 14));
    this.tooltipEl.style.left = `${x}px`;
    this.tooltipEl.style.top = `${y}px`;
  }

  sync(): void {
    const isPlaying = this.sim.screen === 'playing';
    const isTitle = this.sim.screen === 'title';

    this.titleModal.classList.toggle('hud-hidden', !isTitle);
    this.topBar.classList.toggle('hud-hidden', !isPlaying);
    this.bottomBar.classList.toggle('hud-hidden', !isPlaying);
    this.bulletinWrap.classList.toggle('hud-hidden', !isPlaying);
    if (isPlaying || isTitle) {
      this.summaryModal.classList.add('hud-hidden');
    }

    if (!isPlaying) return;

    // Top meters
    this.hudTrains.textContent = `${this.sim.availableTrains}/${MAX_TRAINS}`;
    this.hudTents.textContent = `${this.sim.availableTents}/${MAX_TENTS}`;
    this.hudLiaisons.textContent = `${this.sim.availableLiaisons}/${MAX_LIAISONS}`;
    this.hudCleared.textContent = String(this.sim.passengersCleared);
    this.hudClock.textContent = this.sim.getClockLabel();

    const wWater = Math.round(this.sim.headworks.westWater);
    const eWater = Math.round(this.sim.headworks.eastWater);
    this.hudWaterW.textContent = `${wWater}%`;
    this.hudWaterE.textContent = `${eWater}%`;
    this.barWaterW.style.width = `${wWater}%`;
    this.barWaterE.style.width = `${eWater}%`;
    this.barWaterW.classList.toggle('low', wWater < 28);
    this.barWaterE.classList.toggle('low', eWater < 28);

    const stab = Math.round(this.sim.stability);
    this.hudStability.textContent = `${stab}%`;
    this.barStability.style.width = `${stab}%`;
    this.barStability.classList.toggle('warn', stab < 55 && stab >= 30);
    this.barStability.classList.toggle('crit', stab < 30);

    // Controls
    this.btnSpeed.textContent = `${this.sim.speedMultiplier}x`;
    this.btnSpeed.classList.toggle('active', this.sim.speedMultiplier === 2);
    this.btnPause.textContent = this.sim.paused ? '▶' : 'II';
    this.btnPause.classList.toggle('active', this.sim.paused);
    this.btnMute.textContent = this.audio.isMuted() ? 'MUTE' : 'SFX';
    this.btnMute.classList.toggle('active', this.audio.isMuted());

    // Bulletin
    this.bulletinTag.textContent = this.sim.bulletin.tag;
    this.bulletinText.textContent = this.sim.bulletin.text;
    this.bulletinEl.className = `bulletin ${this.sim.bulletin.tone}`;

    // Bottom tools
    this.toolDispatch.classList.toggle('active', this.sim.tool === 'dispatch');
    this.toolTent.classList.toggle('active', this.sim.tool === 'tent');
    this.toolLiaison.classList.toggle('active', this.sim.tool === 'liaison');
    this.badgeTrains.textContent = String(this.sim.availableTrains);
    this.badgeTents.textContent = String(this.sim.availableTents);
    this.badgeLiaisons.textContent = String(this.sim.availableLiaisons);

    const wPct = Math.round(this.sim.headworks.westRatio * 100);
    this.sluiceReadout.textContent = `W${wPct} / E${100 - wPct}`;

    const gw = Math.floor(this.sim.goodwill);
    this.hudGoodwill.textContent = `DIPLOMACY ${gw}`;

    // Treaties
    if (this.sim.advanceScheduleTimer > 0) {
      this.treatySchedule.className = 'tool-btn treaty active-treaty';
      this.treatySchedule.disabled = false;
      this.treatySchedule.innerHTML = `Schedule Active <span class="badge-num">${Math.ceil(this.sim.advanceScheduleTimer)}s</span>`;
    } else {
      const can = gw >= TREATY_COST;
      this.treatySchedule.className = `tool-btn treaty ${can ? 'ready' : ''}`;
      this.treatySchedule.disabled = !can;
      this.treatySchedule.innerHTML = `Advance Schedule <span class="badge-num">${TREATY_COST}</span>`;
    }

    if (this.sim.jointCanalTimer > 0) {
      this.treatyCanal.className = 'tool-btn treaty active-treaty';
      this.treatyCanal.disabled = false;
      this.treatyCanal.innerHTML = `Canal Accord <span class="badge-num">${Math.ceil(this.sim.jointCanalTimer)}s</span>`;
    } else {
      const can = gw >= TREATY_COST;
      this.treatyCanal.className = `tool-btn treaty ${can ? 'ready' : ''}`;
      this.treatyCanal.disabled = !can;
      this.treatyCanal.innerHTML = `Joint Canal Treaty <span class="badge-num">${TREATY_COST}</span>`;
    }
  }
}
