import { ACTION_COSTS } from '../data/campaign';
import { isCheckpointId, isCityId } from '../systems/simulation';
import { ActionId, GameSnapshot } from '../types';

export interface HudCallbacks {
  onStart: () => void;
  onRestart: () => void;
  onAction: (action: ActionId) => void;
  onToggleMute: () => boolean;
}

export class HudController {
  private hudLayer = document.getElementById('hud-layer')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private hudDate = document.getElementById('hud-date')!;
  private hudPhase = document.getElementById('hud-phase')!;
  private hudMomentumVal = document.getElementById('hud-momentum-val')!;
  private hudMomentumBar = document.getElementById('hud-momentum-bar')!;
  private hudTensionVal = document.getElementById('hud-tension-val')!;
  private hudTensionBar = document.getElementById('hud-tension-bar')!;
  private hudDiplomacyVal = document.getElementById('hud-diplomacy-val')!;
  private hudDiplomacyBar = document.getElementById('hud-diplomacy-bar')!;
  private hudVigils = document.getElementById('hud-vigils')!;

  private tickerTag = document.getElementById('ticker-tag')!;
  private tickerText = document.getElementById('ticker-text')!;

  private dockTitle = document.getElementById('dock-title')!;
  private dockStatus = document.getElementById('dock-status')!;
  private dockMeta = document.getElementById('dock-meta')!;
  private dockActions = document.getElementById('dock-actions')!;

  private endKicker = document.getElementById('end-kicker')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private endVigils = document.getElementById('end-vigils')!;
  private endGates = document.getElementById('end-gates')!;
  private endDeesc = document.getElementById('end-deesc')!;

  private lastDockMode = '';
  private isTouch = window.matchMedia('(pointer: coarse)').matches;
  private callbacks: HudCallbacks;

  constructor(callbacks: HudCallbacks) {
    this.callbacks = callbacks;

    this.btnStart.addEventListener('click', () => {
      if (!this.btnStart.disabled) {
        this.callbacks.onStart();
      }
    });

    this.btnRestart.addEventListener('click', () => {
      this.callbacks.onRestart();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.callbacks.onToggleMute();
      this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
    });
  }

  setReady(muted: boolean): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'BEGIN WATCH';
    this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
  }

  render(snap: GameSnapshot): void {
    const isTitle = snap.screen === 'title';
    const isEnd = snap.screen === 'gameover';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.hudLayer.classList.toggle('hidden', isTitle);
    this.endOverlay.classList.toggle('hidden', !isEnd);

    if (isTitle) return;

    this.hudDate.textContent = snap.dateLabel;
    this.hudPhase.textContent = snap.phaseLabel;

    const momPct = Math.round(snap.momentum);
    const tenPct = Math.round(snap.tension);
    const dipVal = Math.round(snap.diplomacy);

    this.hudMomentumVal.textContent = `${momPct}%`;
    this.hudMomentumBar.style.width = `${momPct}%`;

    this.hudTensionVal.textContent = `${tenPct}%`;
    this.hudTensionBar.style.width = `${tenPct}%`;

    this.hudDiplomacyVal.textContent = `${dipVal}`;
    this.hudDiplomacyBar.style.width = `${dipVal}%`;

    this.hudVigils.textContent = snap.score.toLocaleString('en-US');

    this.tickerTag.textContent = snap.ticker.tag;
    this.tickerTag.classList.toggle('urgent', snap.ticker.urgent);
    this.tickerText.textContent = snap.ticker.text;

    this.renderDock(snap);

    if (isEnd) {
      if (snap.won) {
        this.endKicker.textContent = 'NOVEMBER 9, 1989 · PEACEFUL REUNIFICATION';
        this.endTitle.textContent = 'The Wall Opens';
        this.endDesc.textContent =
          'Candlelight vigils from Warsaw, Budapest, Prague, and Leipzig converged in peace. Berlin’s border gates lifted without bloodshed as dawn broke over a united city.';
        this.btnRestart.textContent = 'PLAY AGAIN';
      } else {
        this.endKicker.textContent = `${snap.dateLabel} · TRANSITION HALTED`;
        this.endTitle.textContent = 'Border Deadlock';
        this.endDesc.textContent = snap.lossReason;
        this.btnRestart.textContent = 'RETRY WATCH';
      }
      this.endVigils.textContent = snap.score.toLocaleString('en-US');
      this.endGates.textContent = `${snap.gatesOpened} / 3`;
      this.endDeesc.textContent = `${snap.deescalations}`;
    }
  }

  private renderDock(snap: GameSnapshot): void {
    const id = snap.selectedNode;

    if (isCityId(id)) {
      const city = snap.cities[id];
      this.dockTitle.textContent = city.name;
      this.dockStatus.textContent = city.stalled ? 'STALLED' : 'ACTIVE';
      this.dockStatus.className = `dock-status ${city.stalled ? 'warn' : ''}`;
      this.dockMeta.textContent = `${city.subtitle} · Pressure ${Math.round(city.pressure)}% · ${city.demonstrators.toLocaleString('en-US')} vigils`;

      const modeKey = `city:${id}`;
      if (this.lastDockMode !== modeKey) {
        this.lastDockMode = modeKey;
        this.dockActions.innerHTML = '';
        this.addActionBtn(
          'coordinate_march',
          this.isTouch ? 'Coordinate March' : 'Coordinate March [Q]',
          `Cost ${ACTION_COSTS.coordinate_march} Dip · Send column`
        );
        this.addActionBtn(
          'spark_breakthrough',
          this.isTouch ? 'Spark Breakthrough' : 'Spark Breakthrough [W]',
          `Cost ${ACTION_COSTS.spark_breakthrough} Dip · Clear stall`
        );
      }

      const buttons = this.dockActions.querySelectorAll('button');
      const marchBtn = buttons[0] as HTMLButtonElement | undefined;
      const breakBtn = buttons[1] as HTMLButtonElement | undefined;
      if (marchBtn) {
        marchBtn.disabled = snap.diplomacy < ACTION_COSTS.coordinate_march || city.cooldown > 0;
      }
      if (breakBtn) {
        breakBtn.disabled = snap.diplomacy < ACTION_COSTS.spark_breakthrough || city.cooldown > 0;
        breakBtn.classList.toggle('urgent-action', city.stalled && !breakBtn.disabled);
      }
    } else if (isCheckpointId(id)) {
      const cp = snap.checkpoints[id];
      this.dockTitle.textContent = cp.name;

      if (cp.opened) {
        this.dockStatus.textContent = 'GATE OPEN';
        this.dockStatus.className = 'dock-status open';
      } else if (cp.frozen) {
        this.dockStatus.textContent = 'GUARDS FROZEN';
        this.dockStatus.className = 'dock-status danger';
      } else if (cp.queue > 75) {
        this.dockStatus.textContent = 'CROWDED';
        this.dockStatus.className = 'dock-status warn';
      } else {
        this.dockStatus.textContent = 'MONITORING';
        this.dockStatus.className = 'dock-status';
      }

      this.dockMeta.textContent = cp.opened
        ? 'Barrier raised! Citizens cross freely beneath candlelight.'
        : `Queue ${Math.round(cp.queue)}% · Opening Progress ${Math.round(cp.peacefulProgress)}%`;

      const modeKey = `cp:${id}`;
      if (this.lastDockMode !== modeKey) {
        this.lastDockMode = modeKey;
        this.dockActions.innerHTML = '';
        this.addActionBtn(
          'reroute_marchers',
          this.isTouch ? 'Reroute Marchers' : 'Reroute Marchers [Q]',
          `Cost ${ACTION_COSTS.reroute_marchers} Dip · Ease queue`
        );
        this.addActionBtn(
          'diplomatic_gesture',
          this.isTouch ? 'Diplomatic Gesture' : 'Diplomatic Gesture [E]',
          `Cost ${ACTION_COSTS.diplomatic_gesture} Dip · Calm guards`
        );
      }

      const buttons = this.dockActions.querySelectorAll('button');
      const rerouteBtn = buttons[0] as HTMLButtonElement | undefined;
      const dipBtn = buttons[1] as HTMLButtonElement | undefined;
      if (rerouteBtn) {
        rerouteBtn.disabled =
          cp.opened || cp.queue < 10 || snap.diplomacy < ACTION_COSTS.reroute_marchers || cp.cooldown > 0;
        rerouteBtn.classList.toggle('urgent-action', !cp.frozen && cp.queue > 75 && !rerouteBtn.disabled);
      }
      if (dipBtn) {
        dipBtn.disabled = cp.opened || snap.diplomacy < ACTION_COSTS.diplomatic_gesture || cp.cooldown > 0;
        dipBtn.classList.toggle('urgent-action', cp.frozen && !dipBtn.disabled);
      }
    }
  }

  private addActionBtn(action: ActionId, name: string, sub: string): void {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'action-btn';
    btn.innerHTML = `<span class="btn-name">${name}</span><span class="btn-sub">${sub}</span>`;
    btn.addEventListener('click', () => {
      this.callbacks.onAction(action);
    });
    this.dockActions.appendChild(btn);
  }
}
