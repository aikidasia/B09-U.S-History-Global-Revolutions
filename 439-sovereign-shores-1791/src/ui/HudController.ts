import { FACTION_META, TERRAIN_DEFENSE_BONUS, TERRAIN_LABELS } from '../data/campaignData';
import { StrategyAudio } from '../systems/audio';
import { CampaignSimulation } from '../systems/simulation';
import { CampaignState, DiplomaticEvent, EmpireState, FactionId } from '../types';

export class HudController {
  private sim: CampaignSimulation;
  private audio: StrategyAudio;
  private diplomacyOpen = false;
  private mapReady = false;

  // DOM references
  private topHud = document.getElementById('top-hud')!;
  private midLayer = document.getElementById('mid-layer')!;
  private bottomHud = document.getElementById('bottom-hud')!;
  private titleModal = document.getElementById('title-modal')!;
  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;

  private hudYear = document.getElementById('hud-year')!;
  private valFood = document.getElementById('val-food')!;
  private deltaFood = document.getElementById('delta-food')!;
  private valMorale = document.getElementById('val-morale')!;
  private valLeverage = document.getElementById('val-leverage')!;
  private valObjective = document.getElementById('val-objective')!;

  private marchBanner = document.getElementById('march-banner')!;
  private marchBannerText = document.getElementById('march-banner-text')!;
  private btnCancelMarch = document.getElementById('btn-cancel-march') as HTMLButtonElement;

  private regionPanel = document.getElementById('region-panel')!;
  private regName = document.getElementById('reg-name')!;
  private regSub = document.getElementById('reg-sub')!;
  private regGarrison = document.getElementById('reg-garrison')!;
  private regDefense = document.getElementById('reg-defense')!;
  private regFood = document.getElementById('reg-food')!;
  private regCrops = document.getElementById('reg-crops')!;
  private regNote = document.getElementById('reg-note')!;
  private regActions = document.getElementById('reg-actions')!;

  private diplomacyPanel = document.getElementById('diplomacy-panel')!;
  private diplomacyList = document.getElementById('diplomacy-list')!;
  private btnToggleDiplomacy = document.getElementById('btn-toggle-diplomacy') as HTMLButtonElement;
  private btnCloseDiplomacy = document.getElementById('btn-close-diplomacy') as HTMLButtonElement;
  private btnCloseRegion = document.getElementById('btn-close-region') as HTMLButtonElement;

  private btnOpenGuide = document.getElementById('btn-open-guide') as HTMLButtonElement;
  private btnCloseGuide = document.getElementById('btn-close-guide') as HTMLButtonElement;
  private guideModal = document.getElementById('guide-modal')!;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private chronicleBox = document.getElementById('chronicle-box')!;
  private chronicleText = document.getElementById('chronicle-text')!;
  private btnEndTurn = document.getElementById('btn-end-turn') as HTMLButtonElement;
  private btnDeclare = document.getElementById('btn-declare') as HTMLButtonElement;

  private eventModal = document.getElementById('event-modal')!;
  private eventYear = document.getElementById('event-year')!;
  private eventTitle = document.getElementById('event-title')!;
  private eventDesc = document.getElementById('event-desc')!;
  private eventChoices = document.getElementById('event-choices')!;

  private endModal = document.getElementById('end-modal')!;
  private endKicker = document.getElementById('end-kicker')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private endStats = document.getElementById('end-stats')!;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  constructor(sim: CampaignSimulation, audio: StrategyAudio) {
    this.sim = sim;
    this.audio = audio;
    this.bindEvents();
    this.render(this.sim.state);
  }

  public setMapReady(): void {
    this.mapReady = true;
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Begin Revolution';
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      if (!this.mapReady) return;
      void this.audio.unlockAndStart();
      this.audio.playSeal();
      this.diplomacyOpen = false;
      this.sim.startNewCampaign();
    });

    this.btnRestart.addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.audio.playSeal();
      this.diplomacyOpen = false;
      this.sim.startNewCampaign();
    });

    this.btnEndTurn.addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.audio.playClick();
      this.sim.endTurn();
    });

    this.btnDeclare.addEventListener('click', () => {
      void this.audio.unlockAndStart();
      if (this.sim.proclaimIndependence()) {
        this.audio.playFanfare();
      }
    });

    this.btnToggleDiplomacy.addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.audio.playClick();
      this.diplomacyOpen = !this.diplomacyOpen;
      if (this.diplomacyOpen && window.innerWidth <= 920) {
        this.sim.selectRegion(null);
      }
      this.render(this.sim.state);
    });

    this.btnCloseDiplomacy.addEventListener('click', () => {
      this.audio.playClick();
      this.diplomacyOpen = false;
      this.render(this.sim.state);
    });

    this.btnCloseRegion.addEventListener('click', () => {
      this.audio.playClick();
      this.sim.selectRegion(null);
    });

    this.btnCancelMarch.addEventListener('click', () => {
      this.audio.playClick();
      this.sim.cancelMarchMode();
    });

    this.btnOpenGuide.addEventListener('click', () => {
      this.audio.playClick();
      this.guideModal.classList.remove('hidden');
    });

    this.btnCloseGuide.addEventListener('click', () => {
      this.audio.playClick();
      this.guideModal.classList.add('hidden');
    });

    this.btnMute.addEventListener('click', () => {
      void this.audio.unlockAndStart();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    // Keyboard shortcuts (Escape cancels march/modals, Space/Enter ends year if playing)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.guideModal.classList.add('hidden');
        this.sim.cancelMarchMode();
      }
    });

    // Simulation hooks
    this.sim.on('stateChanged', (st) => this.render(st));
    this.sim.on('troopsMarched', () => this.audio.playMarch());
    this.sim.on('battleResolved', () => this.audio.playDrums());
    this.sim.on('cropsDiversified', () => this.audio.playHarvest());
    this.sim.on('regionFortified', () => this.audio.playSeal());
    this.sim.on('diplomacyChanged', () => this.audio.playSeal());
    this.sim.on('eventTriggered', (ev) => {
      this.audio.playAlert();
      this.renderEventModal(ev);
    });
    this.sim.on('gameOver', (victory) => {
      if (victory) this.audio.playFanfare();
      else this.audio.playAlert();
    });
  }

  private render(st: CampaignState): void {
    const isPlaying = st.screen === 'playing';
    this.titleModal.classList.toggle('hidden', st.screen !== 'title');
    this.topHud.classList.toggle('hidden', !isPlaying);
    this.midLayer.classList.toggle('hidden', !isPlaying);
    this.bottomHud.classList.toggle('hidden', !isPlaying);
    this.endModal.classList.toggle('hidden', st.screen !== 'gameover');

    if (st.screen === 'gameover') {
      this.renderEndModal(st);
      return;
    }
    if (!isPlaying) return;

    // Top HUD values
    this.hudYear.textContent = `${st.year} · ${st.ap}/${st.maxAp} AP`;
    this.valFood.textContent = String(st.food);
    this.deltaFood.textContent = `${st.netFoodPerYear >= 0 ? '+' : ''}${st.netFoodPerYear}/yr`;
    this.deltaFood.className = `delta ${st.netFoodPerYear >= 0 ? 'pos' : 'neg'}`;
    this.valMorale.textContent = `${st.morale}%`;
    this.valLeverage.textContent = String(st.leverage);

    const controlled = this.sim.getControlledRegions('liberation').length;
    const diversified = this.sim.getDiversifiedCount();
    this.valObjective.textContent = `${controlled}/6 Regions · ${diversified}/3 Crops`;

    // Chronicle
    const tagEl = this.chronicleBox.querySelector('.chronicle-tag');
    if (tagEl) tagEl.textContent = String(st.year);
    this.chronicleText.textContent = st.lastChronicle;

    // Final Declaration button
    this.btnDeclare.disabled = !st.canProclaimIndependence;
    this.btnDeclare.title = st.independenceHint;
    this.btnDeclare.classList.toggle('ready-pulse', st.canProclaimIndependence);
    this.btnDeclare.textContent = st.canProclaimIndependence ? 'Proclaim 1804!' : 'Proclaim 1804';

    // March banner
    if (st.marchSourceId) {
      const src = st.regions[st.marchSourceId];
      this.marchBannerText.textContent = `March from ${src.name}: Tap an adjacent highlighted region`;
      this.marchBanner.classList.remove('hidden');
    } else {
      this.marchBanner.classList.add('hidden');
    }

    // Region inspector card
    if (st.selectedRegionId && st.regions[st.selectedRegionId]) {
      this.renderRegionPanel(st, st.selectedRegionId);
      this.regionPanel.classList.remove('hidden');
    } else {
      this.regionPanel.classList.add('hidden');
    }

    // Diplomacy drawer
    this.diplomacyPanel.classList.toggle('hidden', !this.diplomacyOpen);
    if (this.diplomacyOpen) {
      this.renderDiplomacyPanel(st);
    }

    // Event modal
    if (st.activeEvent) {
      this.renderEventModal(st.activeEvent);
    } else {
      this.eventModal.classList.add('hidden');
    }

    this.btnMute.textContent = this.audio.isMuted() ? 'Sound: Off' : 'Sound: On';
  }

  private renderRegionPanel(st: CampaignState, regionId: string): void {
    const reg = st.regions[regionId];
    const ownerMeta = FACTION_META[reg.owner];
    const defPct = Math.round((this.sim.getRegionDefenseMultiplier(reg) - 1) * 100);
    const foodOut = reg.baseFood + reg.cropLevel * 12;

    this.regName.textContent = reg.name;
    this.regSub.textContent = `${TERRAIN_LABELS[reg.terrain]} · ${ownerMeta.name}`;
    this.regGarrison.textContent = `${reg.garrison} Regiments`;
    this.regDefense.textContent = `+${defPct}%`;
    this.regFood.textContent = `+${foodOut} / yr`;
    this.regCrops.textContent = `Lv ${reg.cropLevel} / 2`;
    this.regNote.textContent = reg.description;

    this.regActions.innerHTML = '';

    if (reg.owner === 'liberation') {
      const canMarch = st.ap >= 1 && reg.garrison > 1;
      const btnMarch = this.makeActionButton(
        st.marchSourceId === reg.id ? 'Select Target on Map…' : 'March / Attack',
        '1 AP',
        canMarch,
        'btn-crimson',
        () => {
          this.audio.playClick();
          this.sim.startMarchMode(reg.id);
        },
      );

      const canCrops = st.ap >= 1 && reg.cropLevel < 2 && st.food >= 14;
      const btnCrops = this.makeActionButton(
        reg.cropLevel >= 2 ? 'Crops Maximized' : 'Diversify Crops (+12/yr)',
        reg.cropLevel >= 2 ? 'Max' : '1 AP · 14 Food',
        canCrops,
        'btn-primary',
        () => this.sim.diversifyCrops(reg.id),
      );

      const canRally = st.ap >= 1 && st.food >= 16;
      const rallyGain = st.morale >= 70 ? 4 : 3;
      const btnRally = this.makeActionButton(
        `Rally +${rallyGain} Regiments`,
        '1 AP · 16 Food',
        canRally,
        '',
        () => {
          this.audio.playMarch();
          this.sim.rallyRegiments(reg.id);
        },
      );

      const canFortify = st.ap >= 1 && !reg.fortified && st.food >= 10;
      const btnFortify = this.makeActionButton(
        reg.fortified ? 'Ridge Fortified (+25%)' : 'Fortify Ridge (+25%)',
        reg.fortified ? 'Built' : '1 AP · 10 Food',
        canFortify,
        '',
        () => this.sim.fortifyRegion(reg.id),
      );

      this.regActions.append(btnMarch, btnCrops, btnRally, btnFortify);
    } else {
      const baseDef = Math.round(TERRAIN_DEFENSE_BONUS[reg.terrain] * 100);
      const hint = document.createElement('div');
      hint.className = 'card-subtitle';
      hint.style.lineHeight = '1.35';
      hint.textContent = `Held by ${ownerMeta.name} (+${baseDef}% terrain defense). Select an adjacent Liberation region and click March / Attack to strike here.`;
      this.regActions.append(hint);
    }
  }

  private makeActionButton(
    label: string,
    cost: string,
    enabled: boolean,
    extraClass: string,
    onClick: () => void,
  ): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn-brass ${extraClass}`.trim();
    btn.disabled = !enabled;
    btn.innerHTML = `<span>${label}</span><span class="btn-cost">${cost}</span>`;
    btn.addEventListener('click', () => {
      void this.audio.unlockAndStart();
      onClick();
    });
    return btn;
  }

  private renderDiplomacyPanel(st: CampaignState): void {
    this.diplomacyList.innerHTML = '';
    const order: Array<Exclude<FactionId, 'liberation'>> = ['france', 'spain', 'britain'];

    for (const id of order) {
      const emp: EmpireState = st.empires[id];
      const meta = FACTION_META[id];

      const row = document.createElement('div');
      row.className = 'empire-row';

      const statusClass = `status-${emp.status}`;
      const pactNote = emp.status === 'allied' ? ` (${emp.pactTurnsLeft}yr)` : '';

      row.innerHTML = `
        <div class="empire-top">
          <img class="empire-crest" src="assets/sprites/${meta.textureKey}.png" alt="${emp.name} Crest" />
          <div class="empire-meta">
            <div class="empire-name-row">
              <span class="empire-name">${emp.name}</span>
              <span class="status-badge ${statusClass}">${emp.status}${pactNote}</span>
            </div>
            <div class="attitude-bar">
              <div class="attitude-fill" style="width:${emp.attitude}%; background:${emp.colorHex};"></div>
            </div>
          </div>
        </div>
      `;

      const actions = document.createElement('div');
      actions.className = 'empire-actions';

      const btnPact = document.createElement('button');
      btnPact.type = 'button';
      btnPact.className = 'btn-brass btn-primary';
      btnPact.disabled = st.ap < 1 || st.leverage < 20 || emp.status === 'allied';
      btnPact.textContent = emp.status === 'allied' ? 'Pact Active' : 'Sign Pact (20)';
      btnPact.addEventListener('click', () => this.sim.conductDiplomacy(id, 'pact'));

      const btnRivalry = document.createElement('button');
      btnRivalry.type = 'button';
      btnRivalry.className = 'btn-brass btn-gold';
      btnRivalry.disabled = st.ap < 1 || st.leverage < 18 || emp.rivalryCooldown > 0;
      btnRivalry.textContent = emp.rivalryCooldown > 0 ? 'Cooling...' : 'Sow Rivalry (18)';
      btnRivalry.addEventListener('click', () => this.sim.conductDiplomacy(id, 'rivalry'));

      const btnDefy = document.createElement('button');
      btnDefy.type = 'button';
      btnDefy.className = 'btn-brass btn-crimson';
      btnDefy.style.gridColumn = '1 / -1';
      btnDefy.disabled = st.ap < 1;
      btnDefy.textContent = 'Defy Tribute (+10% Morale, +16 Lev)';
      btnDefy.addEventListener('click', () => this.sim.conductDiplomacy(id, 'defy'));

      actions.append(btnPact, btnRivalry, btnDefy);
      row.append(actions);
      this.diplomacyList.append(row);
    }
  }

  private renderEventModal(ev: DiplomaticEvent): void {
    this.eventYear.textContent = ev.kicker;
    this.eventTitle.textContent = ev.title;
    this.eventDesc.textContent = ev.description;
    this.eventChoices.innerHTML = '';

    for (const choice of ev.choices) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-brass choice-btn';
      btn.innerHTML = `<span>${choice.label}</span><span class="choice-effect">${choice.effectText}</span>`;
      btn.addEventListener('click', () => {
        this.audio.playSeal();
        this.sim.resolveEventChoice(choice.id);
      });
      this.eventChoices.append(btn);
    }

    this.eventModal.classList.remove('hidden');
  }

  private renderEndModal(st: CampaignState): void {
    this.endKicker.textContent = st.victory
      ? `January 1, ${st.year} · Gonaïves`
      : `Campaign Ended · ${st.year}`;
    this.endTitle.textContent = st.victory
      ? 'Republic of Haiti Proclaimed!'
      : 'The Revolution Stalled';
    this.endDesc.textContent = st.endReason;

    const controlled = this.sim.getControlledRegions('liberation').length;
    const diversified = this.sim.getDiversifiedCount();
    this.endStats.innerHTML = `
      <div class="stat-box"><div class="k">Regions Held</div><div class="v">${controlled} / 9</div></div>
      <div class="stat-box"><div class="k">Diversified Crops</div><div class="v">${diversified} Regions</div></div>
      <div class="stat-box"><div class="k">Battles Won</div><div class="v">${st.battlesWon}</div></div>
      <div class="stat-box"><div class="k">Campaign Score</div><div class="v">${st.score}</div></div>
    `;
  }
}
