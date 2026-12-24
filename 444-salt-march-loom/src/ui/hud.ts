import { WAYPOINTS } from '../data/campaignData';
import type { CampaignSim } from '../systems/simulation';
import type { MarchAudio } from '../systems/audio';
import type { CampaignState, EncounterEvent } from '../types';

export class HudController {
  private sim: CampaignSim;
  private audio: MarchAudio;
  private toastTimeout: number | null = null;
  private ready = false;

  // Cached DOM nodes
  private topHud = document.getElementById('top-hud')!;
  private bottomDock = document.getElementById('bottom-dock')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private encounterOverlay = document.getElementById('encounter-overlay')!;
  private guideOverlay = document.getElementById('guide-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;
  private toastBanner = document.getElementById('toast-banner')!;

  private routeStageLabel = document.getElementById('route-stage-label')!;
  private dayMilesLabel = document.getElementById('day-miles-label')!;
  private weatherPill = document.getElementById('weather-pill')!;
  private scoutPill = document.getElementById('scout-pill')!;
  private waypointFill = document.getElementById('waypoint-fill')!;
  private waypointMarker = document.getElementById('waypoint-marker')!;
  private waypointDots = document.getElementById('waypoint-dots')!;

  private valMorale = document.getElementById('val-morale')!;
  private barMorale = document.getElementById('bar-morale')!;
  private cardMorale = document.getElementById('card-morale')!;
  private valDiscipline = document.getElementById('val-discipline')!;
  private barDiscipline = document.getElementById('bar-discipline')!;
  private cardDiscipline = document.getElementById('card-discipline')!;
  private valRations = document.getElementById('val-rations')!;
  private barRations = document.getElementById('bar-rations')!;
  private cardRations = document.getElementById('card-rations')!;
  private valKhadi = document.getElementById('val-khadi')!;
  private barKhadi = document.getElementById('bar-khadi')!;
  private valPress = document.getElementById('val-press')!;
  private barPress = document.getElementById('bar-press')!;

  private btnSteady = document.getElementById('btn-pace-steady') as HTMLButtonElement;
  private btnBrisk = document.getElementById('btn-pace-brisk') as HTMLButtonElement;
  private btnCamp = document.getElementById('btn-pace-camp') as HTMLButtonElement;
  private btnScout = document.getElementById('btn-scout') as HTMLButtonElement;
  private subScout = document.getElementById('sub-scout')!;
  private btnForage = document.getElementById('btn-forage') as HTMLButtonElement;
  private subForage = document.getElementById('sub-forage')!;
  private btnSpinWheel = document.getElementById('btn-spin-wheel') as HTMLButtonElement;
  private charkhaIcon = document.getElementById('charkha-icon') as HTMLImageElement;
  private btnNewCircle = document.getElementById('btn-new-circle') as HTMLButtonElement;
  private subCircle = document.getElementById('sub-circle')!;
  private loomRateLabel = document.getElementById('loom-rate-label')!;

  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnResume = document.getElementById('btn-resume-game') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart-game') as HTMLButtonElement;

  private encTag = document.getElementById('enc-tag')!;
  private encTitle = document.getElementById('enc-title')!;
  private encDesc = document.getElementById('enc-desc')!;
  private encChoices = document.getElementById('enc-choices')!;

  private endTag = document.getElementById('end-tag')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private endSummary = document.getElementById('end-summary')!;

  private wpNodes: HTMLElement[] = [];

  constructor(sim: CampaignSim, audio: MarchAudio) {
    this.sim = sim;
    this.audio = audio;
    this.buildWaypoints();
    this.applyTouchCopy();
    this.bindControls();
    this.bindSimEvents();
    this.render(this.sim.state);
  }

  public setSceneReady(): void {
    this.ready = true;
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Begin the March';
  }

  private buildWaypoints(): void {
    this.waypointDots.innerHTML = '';
    this.wpNodes = [];
    for (const wp of WAYPOINTS) {
      const pct = (wp.mile / 240) * 100;
      const node = document.createElement('div');
      node.className = 'wp-node';
      node.style.left = `calc(6px + (100% - 12px) * ${pct / 100})`;
      node.innerHTML = `<div class="wp-dot"></div><span class="wp-label">${wp.name}</span>`;
      this.waypointDots.appendChild(node);
      this.wpNodes.push(node);
    }
  }

  private applyTouchCopy(): void {
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (isCoarse) {
      const paceHint = document.getElementById('pace-hint');
      const logHint = document.getElementById('logistics-hint');
      const guideHint = document.getElementById('guide-controls-hint');
      if (paceHint) paceHint.textContent = 'Tap pace';
      if (logHint) logHint.textContent = 'Tap action';
      if (guideHint) {
        guideHint.innerHTML =
          '<strong>Controls:</strong> Tap pace buttons, logistics actions, and tap the wooden spinning wheel to accelerate khadi cloth production.';
      }
    }
  }

  private bindControls(): void {
    const startAction = () => {
      if (!this.ready) return;
      this.audio.unlockAndStartBgm();
      this.sim.startNewGame();
    };

    this.btnStart.addEventListener('click', startAction);
    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.startNewGame();
    });

    this.btnSteady.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.setPace('steady');
    });
    this.btnBrisk.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.setPace('brisk');
    });
    this.btnCamp.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.setPace('camp');
    });

    this.btnScout.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.sendScout();
    });
    this.btnForage.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.foodDrive();
    });
    this.btnSpinWheel.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.spinWheel();
    });
    this.btnNewCircle.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.organizeCircle();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'Sound';
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.togglePause();
    });

    this.btnResume.addEventListener('click', () => {
      this.sim.resume();
    });

    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      const key = e.key.toLowerCase();
      if (this.sim.state.screen === 'title' && (key === 'enter' || key === ' ')) {
        e.preventDefault();
        startAction();
        return;
      }
      if ((this.sim.state.screen === 'victory' || this.sim.state.screen === 'gameover') && key === 'enter') {
        e.preventDefault();
        this.audio.unlockAndStartBgm();
        this.sim.startNewGame();
        return;
      }
      if (key === 'm') {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? 'Muted' : 'Sound';
        return;
      }
      if (key === 'p' || key === 'escape') {
        this.sim.togglePause();
        return;
      }
      if (this.sim.state.screen !== 'playing') return;

      this.audio.unlockAndStartBgm();
      if (key === '1') this.sim.setPace('steady');
      else if (key === '2') this.sim.setPace('brisk');
      else if (key === '3') this.sim.setPace('camp');
      else if (key === '4') this.sim.sendScout();
      else if (key === '5') this.sim.foodDrive();
      else if (key === '6') this.sim.organizeCircle();
      else if (key === ' ') {
        e.preventDefault();
        this.sim.spinWheel();
      }
    });
  }

  private bindSimEvents(): void {
    this.sim.on('change', (state: CampaignState) => this.render(state));
    this.sim.on('toast', (msg: string) => this.showToast(msg));
    this.sim.on('encounter', (enc: EncounterEvent) => this.renderEncounter(enc));
    this.sim.on('sfx', (name: string) => this.audio.playSfx(name));
    this.sim.on('end', (state: CampaignState) => this.renderEndScreen(state));
  }

  private showToast(msg: string): void {
    this.toastBanner.textContent = msg;
    this.toastBanner.classList.add('show');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.toastBanner.classList.remove('show');
    }, 4200);
  }

  private renderEncounter(enc: EncounterEvent): void {
    this.encTag.className = 'encounter-tag';
    if (enc.kind === 'monsoon') {
      this.encTag.classList.add('monsoon');
      this.encTag.textContent = 'Monsoon Disruption';
    } else if (enc.kind === 'village') {
      this.encTag.classList.add('village');
      this.encTag.textContent = 'Village Khadi Network';
    } else {
      this.encTag.textContent = 'Police Blockade · Satyagraha Test';
    }

    this.encTitle.textContent = enc.title;
    this.encDesc.textContent = enc.description;
    this.encChoices.innerHTML = '';

    for (const choice of enc.choices) {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      const locked = Boolean(choice.requiresScout && !this.sim.state.scoutActive);
      btn.disabled = locked;
      if (locked) btn.style.opacity = '0.5';

      btn.innerHTML = `
        <span class="choice-label">${choice.label}${locked ? ' (No Scout Ahead)' : ''}</span>
        <span class="choice-effect">${choice.hint}</span>
      `;
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.sim.resolveChoice(choice.id);
      });
      this.encChoices.appendChild(btn);
    }
  }

  private renderEndScreen(s: CampaignState): void {
    if (s.screen === 'victory') {
      this.endTag.className = 'encounter-tag village';
      this.endTag.textContent = 'Dandi Seashore Reached · April 1930';
      const strongWin = s.press >= 65 && s.khadi >= 55;
      this.endTitle.textContent = strongWin
        ? 'The Salt Monopoly Is Broken!'
        : 'Dandi Reached Against the Odds';
      this.endDesc.textContent = strongWin
        ? 'Your column wades to the coastal flats and lifts natural sea salt into the morning air. Parallel village khadi looms and unbroken nonviolent discipline have sparked a nationwide awakening and captured the world’s conscience.'
        : 'Your organizers reached the Dandi seashore and gathered natural sea salt. Strengthening village spinning circles and holding discipline through police blockades will amplify global support even further.';
    } else {
      this.endTag.className = 'encounter-tag';
      this.endTag.textContent = 'Campaign Halted';
      this.endTitle.textContent = 'The March Could Not Continue';
      this.endDesc.textContent = s.defeatReason;
    }

    this.endSummary.innerHTML = `
      <div class="summary-cell"><div class="summary-label">Distance Covered</div><div class="summary-val">${Math.round(s.miles)} / 240 mi</div></div>
      <div class="summary-cell"><div class="summary-label">Global Press Pressure</div><div class="summary-val">${Math.round(s.press)}%</div></div>
      <div class="summary-cell"><div class="summary-label">Khadi Cloth Boycott</div><div class="summary-val">${Math.round(s.khadi)}% (${s.spinningCircles} Circles)</div></div>
      <div class="summary-cell"><div class="summary-label">Coalition &amp; Discipline</div><div class="summary-val">${s.coalition} · ${Math.round(s.discipline)}%</div></div>
    `;
  }

  public render(s: CampaignState): void {
    const showHud = s.screen === 'playing' || s.screen === 'paused' || s.screen === 'encounter';
    this.topHud.classList.toggle('hidden', !showHud);
    this.bottomDock.classList.toggle('hidden', !showHud);

    this.titleOverlay.classList.toggle('hidden', s.screen !== 'title');
    this.encounterOverlay.classList.toggle('hidden', s.screen !== 'encounter');
    this.guideOverlay.classList.toggle('hidden', s.screen !== 'paused');
    this.endOverlay.classList.toggle('hidden', s.screen !== 'victory' && s.screen !== 'gameover');

    // Waypoint & Route header
    const pct = Math.min(100, Math.max(0, (s.miles / s.targetMiles) * 100));
    const wp = WAYPOINTS[s.currentWaypointIndex] ?? WAYPOINTS[0];
    this.routeStageLabel.textContent = `${wp.region} → Dandi Seashore`;
    this.dayMilesLabel.textContent = `Day ${s.day} · ${Math.floor(s.miles)} / ${s.targetMiles} mi`;
    this.waypointFill.style.width = `calc((100% - 12px) * ${pct / 100})`;
    this.waypointMarker.style.left = `calc(6px + (100% - 12px) * ${pct / 100})`;

    for (let i = 0; i < this.wpNodes.length; i++) {
      this.wpNodes[i].classList.toggle('reached', i <= s.currentWaypointIndex);
    }

    // Weather & Scout pills
    this.weatherPill.className = 'weather-pill';
    if (s.weather === 'monsoon') {
      this.weatherPill.classList.add('monsoon');
      this.weatherPill.textContent = 'Monsoon Rain';
    } else if (s.weather === 'heat') {
      this.weatherPill.textContent = 'Coastal Heat';
    } else {
      this.weatherPill.textContent = 'Clear Sky';
    }
    this.scoutPill.classList.toggle('hidden', !s.scoutActive);

    // 5 Civic Gauges
    const moraleInt = Math.round(s.morale);
    const discInt = Math.round(s.discipline);
    const rationsInt = Math.ceil(s.rations);
    const khadiInt = Math.round(s.khadi);
    const pressInt = Math.round(s.press);

    this.valMorale.textContent = `${moraleInt}`;
    this.barMorale.style.width = `${moraleInt}%`;
    this.cardMorale.classList.toggle('danger', moraleInt <= 25);

    this.valDiscipline.textContent = `${discInt}`;
    this.barDiscipline.style.width = `${discInt}%`;
    this.cardDiscipline.classList.toggle('danger', discInt <= 25);

    this.valRations.textContent = `${rationsInt} d`;
    this.barRations.style.width = `${Math.min(100, (s.rations / s.maxRations) * 100)}%`;
    this.cardRations.classList.toggle('danger', s.rations <= 3);

    this.valKhadi.textContent = `${khadiInt}%`;
    this.barKhadi.style.width = `${khadiInt}%`;

    this.valPress.textContent = `${pressInt}% · ${s.coalition}`;
    this.barPress.style.width = `${pressInt}%`;

    // Pace buttons
    this.btnSteady.classList.toggle('active', s.pace === 'steady');
    this.btnBrisk.classList.toggle('active', s.pace === 'brisk');
    this.btnCamp.classList.toggle('active', s.pace === 'camp');

    // Logistics buttons
    this.btnScout.disabled = s.scoutActive || s.scoutCooldown > 0 || s.rations < 2;
    this.subScout.textContent = s.scoutActive
      ? 'Safe Camp Ready'
      : s.scoutCooldown > 0
        ? `Ready in ${Math.ceil(s.scoutCooldown)}s`
        : 'Safe Camp (-2 R)';

    this.btnForage.disabled = s.forageCooldown > 0;
    this.subForage.textContent =
      s.forageCooldown > 0 ? `Ready in ${Math.ceil(s.forageCooldown)}s` : '+Village Grain';

    // Khadi Loom controls
    const dailyRate = Math.round((1.2 + s.spinningCircles * 1.45) * 10) / 10;
    this.loomRateLabel.textContent = `${s.spinningCircles} Circle${s.spinningCircles === 1 ? '' : 's'} · +${dailyRate}%/d`;
    this.charkhaIcon.style.transform = `rotate(${s.wheelAngle}deg)`;

    this.btnNewCircle.disabled = s.spinningCircles >= s.maxCircles || s.rations < 2;
    this.subCircle.textContent =
      s.spinningCircles >= s.maxCircles
        ? 'Network Complete (Max 8)'
        : 'Secret Home Loom (-2 R)';

    this.btnMute.textContent = this.audio.isMuted() ? 'Muted' : 'Sound';
  }
}
