import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { ENVOY_COST, SANITATION_COST } from './config';
import type { CampaignAudio } from './audio';
import type { CampaignSimulation } from './simulation';
import type { DepotId } from './types';

export class CampaignUI {
  private sim: CampaignSimulation;
  private audio: CampaignAudio;
  private toastTimeout: number | null = null;
  private bestScore = 0;

  private topBar = document.getElementById('top-bar')!;
  private middleStrip = document.getElementById('middle-strip')!;
  private bottomDock = document.getElementById('bottom-dock')!;
  private titleModal = document.getElementById('title-modal')!;
  private endModal = document.getElementById('end-modal')!;

  private hudDate = document.getElementById('hud-date')!;
  private hudTroops = document.getElementById('hud-troops')!;
  private hudFatigue = document.getElementById('hud-fatigue')!;

  private valMorale = document.getElementById('val-morale')!;
  private barMorale = document.getElementById('bar-morale')!;
  private valRations = document.getElementById('val-rations')!;
  private barRations = document.getElementById('bar-rations')!;
  private valSanitation = document.getElementById('val-sanitation')!;
  private barSanitation = document.getElementById('bar-sanitation')!;
  private valDrill = document.getElementById('val-drill')!;
  private barDrill = document.getElementById('bar-drill')!;
  private valAlliance = document.getElementById('val-alliance')!;
  private barAlliance = document.getElementById('bar-alliance')!;

  private disciplineBanner = document.getElementById('discipline-banner')!;
  private selectionHint = document.getElementById('selection-hint')!;
  private eventToast = document.getElementById('event-toast')!;

  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private btnDepotLancaster = document.getElementById('btn-depot-lancaster') as HTMLButtonElement;
  private btnDepotReading = document.getElementById('btn-depot-reading') as HTMLButtonElement;
  private btnDepotYork = document.getElementById('btn-depot-york') as HTMLButtonElement;

  private btnRationsMode = document.getElementById('btn-rations-mode') as HTMLButtonElement;
  private lblRationsMode = document.getElementById('lbl-rations-mode')!;
  private subRationsMode = document.getElementById('sub-rations-mode')!;
  private btnSanitation = document.getElementById('btn-sanitation') as HTMLButtonElement;
  private btnDrill = document.getElementById('btn-drill') as HTMLButtonElement;
  private btnEnvoy = document.getElementById('btn-envoy') as HTMLButtonElement;
  private subEnvoy = document.getElementById('sub-envoy')!;

  private endEyebrow = document.getElementById('end-eyebrow')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private endDate = document.getElementById('end-date')!;
  private endAlliance = document.getElementById('end-alliance')!;
  private endDelivered = document.getElementById('end-delivered')!;
  private endScore = document.getElementById('end-score')!;

  constructor(sim: CampaignSimulation, audio: CampaignAudio) {
    this.sim = sim;
    this.audio = audio;

    void loadState<{ bestScore: number }>('valley_forge_save_v1', { bestScore: 0 }).then((data) => {
      this.bestScore = data.bestScore || 0;
    });

    this.bindControls();
    this.bindSimEvents();
    this.render();
  }

  private bindControls(): void {
    const startGame = () => {
      void this.audio.unlockAndStartBgm();
      this.audio.playSfx('ui_click', 0.6);
      this.sim.start();
      this.render();
    };

    this.btnStart.addEventListener('click', startGame);
    this.btnRestart.addEventListener('click', startGame);

    this.btnPause.addEventListener('click', () => {
      this.audio.playSfx('ui_click', 0.5);
      this.sim.setPaused(!this.sim.paused);
      this.render();
    });

    this.btnMute.addEventListener('click', () => {
      void this.audio.unlockAndStartBgm();
      this.audio.toggleMute();
      this.render();
    });

    const wireDepot = (btn: HTMLButtonElement, id: DepotId) => {
      btn.addEventListener('click', () => {
        void this.audio.unlockAndStartBgm();
        this.sim.dispatchDepot(id);
        this.render();
      });
    };
    wireDepot(this.btnDepotLancaster, 'lancaster');
    wireDepot(this.btnDepotReading, 'reading');
    wireDepot(this.btnDepotYork, 'york');

    this.btnRationsMode.addEventListener('click', () => {
      this.audio.playSfx('ui_click', 0.5);
      this.sim.cycleRationsMode();
      this.render();
    });

    this.btnSanitation.addEventListener('click', () => {
      this.sim.orderSanitationSweep();
      this.render();
    });

    this.btnDrill.addEventListener('click', () => {
      this.sim.toggleDrill();
      this.render();
    });

    this.btnEnvoy.addEventListener('click', () => {
      this.sim.sendParisEnvoy();
      this.render();
    });
  }

  private bindSimEvents(): void {
    this.sim.on('toast', (msg: string) => {
      this.showToast(msg);
    });

    this.sim.on('game:over', (victory: boolean, reason: string) => {
      const snap = this.sim.getSnapshot();
      if (snap.score > this.bestScore) {
        this.bestScore = snap.score;
        void saveState('valley_forge_save_v1', { bestScore: this.bestScore });
      }
      this.endEyebrow.textContent = victory ? 'Victory • Road to Yorktown' : 'Campaign Lost';
      this.endTitle.textContent = victory
        ? 'Franco-American Alliance Secured!'
        : 'Valley Forge Winter Overwhelmed';
      this.endDesc.textContent = reason;
      this.endDate.textContent = snap.dateLabel;
      this.endAlliance.textContent = `${snap.alliance}%`;
      this.endDelivered.textContent = `${snap.convoysDelivered}`;
      this.endScore.textContent = `${snap.score} (Best: ${this.bestScore})`;
      this.render();
    });
  }

  private showToast(msg: string): void {
    this.eventToast.textContent = msg;
    this.eventToast.classList.remove('hud-hidden');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.eventToast.classList.add('hud-hidden');
    }, 3600);
  }

  public render(): void {
    const s = this.sim.getSnapshot();
    const isPlaying = s.screen === 'playing';

    this.titleModal.classList.toggle('hud-hidden', s.screen !== 'title');
    this.endModal.classList.toggle('hud-hidden', s.screen !== 'gameover');

    this.topBar.classList.toggle('hud-hidden', !isPlaying);
    this.middleStrip.classList.toggle('hud-hidden', !isPlaying);
    this.bottomDock.classList.toggle('hud-hidden', !isPlaying);

    if (!isPlaying) return;

    this.hudDate.textContent = s.dateLabel;
    this.hudTroops.textContent = `Troops: ${s.troops.toLocaleString()}`;
    this.hudFatigue.textContent = `Fatigue: ${s.fatigue}%`;

    this.valMorale.textContent = `${s.morale}%`;
    this.barMorale.style.width = `${s.morale}%`;
    this.barMorale.classList.toggle('warn', s.morale < 55 && s.morale >= 35);
    this.barMorale.classList.toggle('danger', s.morale < 35);

    this.valRations.textContent = `${s.rations}`;
    this.barRations.style.width = `${s.rations}%`;

    this.valSanitation.textContent = `${s.sanitation}%`;
    this.barSanitation.style.width = `${s.sanitation}%`;

    this.valDrill.textContent = `${s.drill}%`;
    this.barDrill.style.width = `${s.drill}%`;

    this.valAlliance.textContent = `${s.alliance}%`;
    this.barAlliance.style.width = `${s.alliance}%`;

    this.disciplineBanner.classList.toggle('hud-hidden', !s.disciplineBreakdown);
    this.selectionHint.classList.toggle('hud-hidden', s.selectedWagonId === null);

    this.btnPause.textContent = s.paused ? 'Resume' : 'Pause';
    this.btnMute.textContent = this.audio.isMuted() ? 'Muted' : 'Sound';

    // Depot dispatch buttons
    const updateDepotBtn = (btn: HTMLButtonElement, id: DepotId, cargo: string) => {
      const cd = s.depotCooldowns[id];
      btn.disabled = cd > 0 || s.paused;
      const sub = btn.querySelector('.btn-sub');
      if (sub) {
        sub.textContent = cd > 0 ? `Ready in ${Math.ceil(cd)}s` : `${cargo} (${s.depotRoutes[id]})`;
      }
    };
    updateDepotBtn(this.btnDepotLancaster, 'lancaster', 'Rations');
    updateDepotBtn(this.btnDepotReading, 'reading', 'Wood');
    updateDepotBtn(this.btnDepotYork, 'york', 'Gear');

    // Rations mode button
    if (s.rationsMode === 'half') {
      this.lblRationsMode.textContent = 'Half Rations';
      this.subRationsMode.textContent = 'Saves food';
      this.btnRationsMode.classList.remove('active');
    } else if (s.rationsMode === 'standard') {
      this.lblRationsMode.textContent = 'Standard Rations';
      this.subRationsMode.textContent = 'Balanced';
      this.btnRationsMode.classList.remove('active');
    } else {
      this.lblRationsMode.textContent = 'Boost Rations';
      this.subRationsMode.textContent = 'Quells unrest';
      this.btnRationsMode.classList.add('active');
    }
    this.btnRationsMode.classList.toggle('btn-alert', s.disciplineBreakdown && s.rationsMode !== 'boost');

    // Sanitation button
    this.btnSanitation.disabled = s.sanitationCooldown > 0 || s.rations < SANITATION_COST || s.paused;
    const sanSub = this.btnSanitation.querySelector('.btn-sub');
    if (sanSub) {
      sanSub.textContent =
        s.sanitationCooldown > 0 ? `Wait ${Math.ceil(s.sanitationCooldown)}s` : `-${SANITATION_COST} Rations`;
    }

    // Drill button
    this.btnDrill.classList.toggle('active', s.drillActive);
    const drillSub = this.btnDrill.querySelector('.btn-sub');
    if (drillSub) {
      drillSub.textContent = s.drillActive ? 'Drilling (Tap stop)' : '+Drill / +Fatigue';
    }

    // Envoy button
    const expectedGain = this.sim.getExpectedEnvoyGain();
    this.btnEnvoy.disabled = s.envoyCooldown > 0 || s.rations < ENVOY_COST || s.paused;
    this.subEnvoy.textContent =
      s.envoyCooldown > 0
        ? `Next in ${Math.ceil(s.envoyCooldown)}s`
        : `+${expectedGain}% (-${ENVOY_COST} Rations)`;
  }
}
