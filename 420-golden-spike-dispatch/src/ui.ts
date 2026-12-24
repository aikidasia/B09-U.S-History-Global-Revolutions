import { GameStateSnapshot, LineId, SavedRecords, TimeZoneDial, ToolId } from './types';

export interface UICallbacks {
  onStart: () => void;
  onRestart: () => void;
  onDispatch: (line: LineId) => void;
  onSelectTool: (tool: ToolId) => void;
  onToggleDials: (open: boolean) => void;
  onAdjustDial: (id: TimeZoneDial['id'], deltaMinutes: number) => void;
  onSnapDial: (id: TimeZoneDial['id']) => void;
  onTogglePause: () => void;
  onToggleMute: () => void;
}

function formatClock(totalMinutes: number): string {
  const norm = ((totalMinutes % 1440) + 1440) % 1440;
  let h = Math.floor(norm / 60);
  const m = norm % 60;
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  if (h === 0) h = 12;
  return `${h}:${m.toString().padStart(2, '0')} ${ampm}`;
}

function formatElapsed(sec: number): string {
  const total = Math.max(0, Math.floor(sec));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export class GameUI {
  private callbacks: UICallbacks;
  private topHud: HTMLElement;
  private bottomHud: HTMLElement;
  private titleOverlay: HTMLElement;
  private dialOverlay: HTMLElement;
  private endOverlay: HTMLElement;
  private alertBanner: HTMLElement;
  private alertHideTimeout: number | null = null;

  private cpProgText: HTMLElement;
  private cpProgFill: HTMLElement;
  private upProgText: HTMLElement;
  private upProgFill: HTMLElement;
  private moraleVal: HTMLElement;
  private scoreVal: HTMLElement;
  private zonesVal: HTMLElement;
  private btnPause: HTMLButtonElement;
  private btnMute: HTMLButtonElement;

  private btnDispatchCp: HTMLButtonElement;
  private btnDispatchUp: HTMLButtonElement;
  private cpSupplySub: HTMLElement;
  private upSupplySub: HTMLElement;

  private countDynamite: HTMLElement;
  private countTimber: HTMLElement;
  private btnOpenDials: HTMLButtonElement;
  private dialBtnSub: HTMLElement;
  private toolButtons: Map<ToolId, HTMLButtonElement> = new Map();

  private dialsGrid: HTMLElement;
  private dialStatusText: HTMLElement;
  private titleBestRecord: HTMLElement;

  private endEyebrow: HTMLElement;
  private endHeading: HTMLElement;
  private endDesc: HTMLElement;
  private endScore: HTMLElement;
  private endTime: HTMLElement;
  private endBest: HTMLElement;

  constructor(callbacks: UICallbacks) {
    this.callbacks = callbacks;

    this.topHud = document.getElementById('top-hud')!;
    this.bottomHud = document.getElementById('bottom-hud')!;
    this.titleOverlay = document.getElementById('title-overlay')!;
    this.dialOverlay = document.getElementById('dial-overlay')!;
    this.endOverlay = document.getElementById('end-overlay')!;
    this.alertBanner = document.getElementById('alert-banner')!;

    this.cpProgText = document.getElementById('cp-progress-text')!;
    this.cpProgFill = document.getElementById('cp-progress-fill')!;
    this.upProgText = document.getElementById('up-progress-text')!;
    this.upProgFill = document.getElementById('up-progress-fill')!;
    this.moraleVal = document.getElementById('morale-val')!;
    this.scoreVal = document.getElementById('score-val')!;
    this.zonesVal = document.getElementById('zones-val')!;
    this.btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
    this.btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

    this.btnDispatchCp = document.getElementById('btn-dispatch-cp') as HTMLButtonElement;
    this.btnDispatchUp = document.getElementById('btn-dispatch-up') as HTMLButtonElement;
    this.cpSupplySub = document.getElementById('cp-supply-sub')!;
    this.upSupplySub = document.getElementById('up-supply-sub')!;

    this.countDynamite = document.getElementById('count-dynamite')!;
    this.countTimber = document.getElementById('count-timber')!;
    this.btnOpenDials = document.getElementById('btn-open-dials') as HTMLButtonElement;
    this.dialBtnSub = document.getElementById('dial-btn-sub')!;

    this.dialsGrid = document.getElementById('dials-grid')!;
    this.dialStatusText = document.getElementById('dial-status-text')!;
    this.titleBestRecord = document.getElementById('title-best-record')!;

    this.endEyebrow = document.getElementById('end-eyebrow')!;
    this.endHeading = document.getElementById('end-heading')!;
    this.endDesc = document.getElementById('end-desc')!;
    this.endScore = document.getElementById('end-score')!;
    this.endTime = document.getElementById('end-time')!;
    this.endBest = document.getElementById('end-best')!;

    this.bindEvents();
  }

  private bindEvents(): void {
    document.getElementById('btn-start-game')!.addEventListener('click', () => {
      this.callbacks.onStart();
    });

    document.getElementById('btn-restart-game')!.addEventListener('click', () => {
      this.callbacks.onRestart();
    });

    this.btnDispatchCp.addEventListener('click', () => this.callbacks.onDispatch('cp'));
    this.btnDispatchUp.addEventListener('click', () => this.callbacks.onDispatch('up'));
    this.btnPause.addEventListener('click', () => this.callbacks.onTogglePause());
    this.btnMute.addEventListener('click', () => this.callbacks.onToggleMute());

    this.btnOpenDials.addEventListener('click', () => this.callbacks.onToggleDials(true));
    document.getElementById('btn-close-dials')!.addEventListener('click', () => this.callbacks.onToggleDials(false));
    document.getElementById('btn-done-dials')!.addEventListener('click', () => this.callbacks.onToggleDials(false));

    const tools: ToolId[] = ['dynamite', 'shovel', 'snowshed', 'gauge'];
    for (const t of tools) {
      const btn = document.getElementById(`tool-${t}`) as HTMLButtonElement | null;
      if (btn) {
        this.toolButtons.set(t, btn);
        btn.addEventListener('click', () => {
          this.callbacks.onSelectTool(t);
        });
      }
    }
  }

  public setRecords(records: SavedRecords): void {
    if (records.bestScore > 0) {
      const fastText = records.fastestWinSec !== null ? ` • Fastest Golden Spike: ${formatElapsed(records.fastestWinSec)}` : '';
      this.titleBestRecord.textContent = `Best Survey Score: ${records.bestScore}${fastText}`;
    } else {
      this.titleBestRecord.textContent = 'Tip: Click obstacles directly on the map or pick a tool below.';
    }
  }

  public setMuteState(muted: boolean): void {
    this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
  }

  public showAlert(message: string, variant: 'info' | 'danger' | 'bonus' = 'info', durationMs = 4200): void {
    this.alertBanner.textContent = message;
    this.alertBanner.className = `alert-banner visible ${variant === 'info' ? '' : variant}`;
    if (this.alertHideTimeout !== null) {
      window.clearTimeout(this.alertHideTimeout);
    }
    this.alertHideTimeout = window.setTimeout(() => {
      this.alertBanner.classList.remove('visible');
    }, durationMs);
  }

  public sync(
    state: GameStateSnapshot,
    dials: TimeZoneDial[],
    cooldowns: { cp: number; up: number },
    records: SavedRecords,
  ): void {
    const isPlayingOrPaused = state.screen === 'playing' || state.screen === 'paused';

    this.titleOverlay.classList.toggle('hud-hidden', state.screen !== 'title');
    this.topHud.classList.toggle('hud-hidden', !isPlayingOrPaused);
    this.bottomHud.classList.toggle('hud-hidden', !isPlayingOrPaused);
    this.dialOverlay.classList.toggle('hud-hidden', !state.dialsOpen || !isPlayingOrPaused);

    const isEnded = state.screen === 'victory' || state.screen === 'gameover';
    this.endOverlay.classList.toggle('hud-hidden', !isEnded);

    if (isEnded) {
      if (state.screen === 'victory') {
        this.endEyebrow.textContent = 'Promontory Summit — May 10, 1869';
        this.endHeading.textContent = 'Golden Spike Driven!';
        this.endDesc.textContent =
          'Central Pacific and Union Pacific have joined rails across the continent, and all four American time zones run on standardized 1-hour railroad time!';
      } else {
        this.endEyebrow.textContent = 'Dispatch Halted';
        this.endHeading.textContent = 'Survey Morale Depleted';
        this.endDesc.textContent =
          'Too many stalled trains and mountain setbacks halted construction. Clear snowdrifts, fix crooked gauges, and use siding switches to keep supplies moving!';
      }
      this.endScore.textContent = String(state.score);
      this.endTime.textContent = formatElapsed(state.elapsedSec);
      this.endBest.textContent = String(Math.max(records.bestScore, state.score));
    }

    // Progress Bars
    const cpPct = Math.round((state.cpBuilt / state.totalSegmentsPerLine) * 100);
    const upPct = Math.round((state.upBuilt / state.totalSegmentsPerLine) * 100);
    this.cpProgText.textContent = `${state.cpBuilt}/${state.totalSegmentsPerLine}`;
    this.cpProgFill.style.width = `${cpPct}%`;
    this.upProgText.textContent = `${state.upBuilt}/${state.totalSegmentsPerLine}`;
    this.upProgFill.style.width = `${upPct}%`;

    // Center Stats
    this.moraleVal.textContent = `${Math.round(state.morale)}%`;
    this.moraleVal.classList.toggle('low', state.morale <= 30);
    this.scoreVal.textContent = String(state.score);
    this.zonesVal.textContent = `${state.unifiedZones}/4`;
    this.btnPause.textContent = state.screen === 'paused' ? 'PLAY' : 'II';

    // Dispatch Buttons
    this.btnDispatchCp.disabled = cooldowns.cp > 0 || state.cpBuilt === 0;
    this.btnDispatchUp.disabled = cooldowns.up > 0 || state.upBuilt === 0;
    this.cpSupplySub.textContent =
      cooldowns.cp > 0 ? `Ready: ${Math.ceil(cooldowns.cp)}s` : `Crew: ${Math.round(state.cpSupply)}%`;
    this.upSupplySub.textContent =
      cooldowns.up > 0 ? `Ready: ${Math.ceil(cooldowns.up)}s` : `Crew: ${Math.round(state.upSupply)}%`;

    // Resources & Tools
    this.countDynamite.textContent = `x${state.dynamite}`;
    this.countTimber.textContent = `x${state.timber}`;

    for (const [tool, btn] of this.toolButtons.entries()) {
      btn.classList.toggle('active', state.activeTool === tool);
    }

    // Dial toggle button
    const urgentDials = !state.allZonesUnified && (state.cpBuilt + state.upBuilt >= 10);
    this.btnOpenDials.classList.toggle('urgent', urgentDials);
    this.btnOpenDials.classList.toggle('unified', state.allZonesUnified);
    this.dialBtnSub.textContent = state.allZonesUnified ? 'Standardized!' : `${state.unifiedZones}/4 Unified`;

    if (state.dialsOpen) {
      this.renderDials(dials);
    }
  }

  public renderDials(dials: TimeZoneDial[]): void {
    const unified = dials.filter((d) => d.locked).length;
    this.dialStatusText.textContent =
      unified === 4
        ? 'All 4 National Time Zones Unified! (+25% Train Speed & Safe Timetables)'
        : `${unified} of 4 National Time Zones Unified — Match each clock to its 1-hour meridian`;

    this.dialsGrid.innerHTML = '';
    for (const dial of dials) {
      const card = document.createElement('div');
      card.className = `dial-card${dial.locked ? ' locked' : ''}`;

      const normMin = ((dial.currentMinutes % 720) + 720) % 720;
      const minAngle = (normMin % 60) * 6;
      const hourAngle = (normMin / 60) * 30;

      card.innerHTML = `
        <div class="dial-zone-name">${dial.label}</div>
        <div class="dial-city">${dial.city}</div>
        <svg class="watch-svg" viewBox="0 0 100 100" aria-label="${dial.label} clock">
          <circle cx="50" cy="50" r="46" fill="#2b1a0e" stroke="${dial.locked ? '#4ade80' : '#d4a446'}" stroke-width="5"/>
          <circle cx="50" cy="50" r="39" fill="#f7ebd2" stroke="#8c6520" stroke-width="2"/>
          ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
            .map(
              (deg) =>
                `<line x1="50" y1="14" x2="50" y2="${deg % 90 === 0 ? 21 : 18}" stroke="#3a2212" stroke-width="${deg % 90 === 0 ? 2.5 : 1.3}" transform="rotate(${deg} 50 50)"/>`,
            )
            .join('')}
          <line x1="50" y1="50" x2="50" y2="27" stroke="#26140a" stroke-width="4" stroke-linecap="round" transform="rotate(${hourAngle} 50 50)"/>
          <line x1="50" y1="50" x2="50" y2="18" stroke="${dial.locked ? '#15803d' : '#a82e24'}" stroke-width="2.5" stroke-linecap="round" transform="rotate(${minAngle} 50 50)"/>
          <circle cx="50" cy="50" r="4" fill="#b88428"/>
        </svg>
        <div class="dial-readout">${formatClock(dial.currentMinutes)}</div>
        <div class="dial-target">${dial.locked ? 'LOCKED MERIDIAN' : `Target: ${formatClock(dial.targetMinutes)}`}</div>
      `;

      const controls = document.createElement('div');
      controls.className = 'dial-controls';

      const steps: Array<{ label: string; delta: number }> = [
        { label: '-15m', delta: -15 },
        { label: '+15m', delta: 15 },
        { label: '-1m', delta: -1 },
        { label: '+1m', delta: 1 },
      ];

      for (const s of steps) {
        const btn = document.createElement('button');
        btn.className = 'dial-step-btn';
        btn.textContent = s.label;
        btn.disabled = dial.locked;
        btn.addEventListener('click', () => this.callbacks.onAdjustDial(dial.id, s.delta));
        controls.appendChild(btn);
      }

      const snapBtn = document.createElement('button');
      snapBtn.className = 'dial-snap-btn';
      snapBtn.textContent = dial.locked ? 'Unified ✓' : 'Align Meridian';
      snapBtn.disabled = dial.locked;
      snapBtn.addEventListener('click', () => this.callbacks.onSnapDial(dial.id));
      controls.appendChild(snapBtn);

      card.appendChild(controls);
      this.dialsGrid.appendChild(card);
    }
  }
}
