import { BRACE_HAZARD_COST, COALITION_COSTS, ENVOY_COST } from '../data/campaignData';
import { AudioSystem } from '../systems/AudioSystem';
import { CampaignSim } from '../systems/CampaignSim';
import { CoalitionType, ConstitutionalDecree } from '../types';

export class HudController {
  private sim: CampaignSim;
  private audio: AudioSystem;

  private hudTop: HTMLElement;
  private hudBottom: HTMLElement;
  private directiveBanner: HTMLElement;

  private elYear: HTMLElement;
  private elSupply: HTMLElement;
  private elCohesion: HTMLElement;
  private elCohesionBar: HTMLElement;
  private elCities: HTMLElement;

  private btnPause: HTMLButtonElement;
  private btnSpeed1: HTMLButtonElement;
  private btnSpeed2: HTMLButtonElement;
  private btnMute: HTMLButtonElement;

  private drawerCityName: HTMLElement;
  private drawerCityStatus: HTMLElement;
  private drawerMetrics: HTMLElement;
  private drawerMarchLabel: HTMLElement;
  private drawerMarchActions: HTMLElement;
  private drawerRegionActions: HTMLElement;

  private btnBrace: HTMLButtonElement;
  private btnCongress: HTMLButtonElement;

  private titleModal: HTMLElement;
  private btnStart: HTMLButtonElement;
  private titleHint: HTMLElement;

  private decreeModal: HTMLElement;
  private decreeYearLabel: HTMLElement;
  private decreeTitle: HTMLElement;
  private decreePrompt: HTMLElement;
  private decreeFedTitle: HTMLElement;
  private decreeFedDesc: HTMLElement;
  private decreeFedEffects: HTMLElement;
  private decreeCenTitle: HTMLElement;
  private decreeCenDesc: HTMLElement;
  private decreeCenEffects: HTMLElement;
  private btnChooseFederal: HTMLButtonElement;
  private btnChooseCentralized: HTMLButtonElement;

  private gameoverModal: HTMLElement;
  private gameoverCrest: HTMLElement;
  private gameoverSubtitle: HTMLElement;
  private gameoverTitle: HTMLElement;
  private gameoverBody: HTMLElement;
  private endYear: HTMLElement;
  private endCities: HTMLElement;
  private endCohesion: HTMLElement;
  private endScore: HTMLElement;
  private btnRestart: HTMLButtonElement;

  private toastStack: HTMLElement;

  constructor(sim: CampaignSim, audio: AudioSystem) {
    this.sim = sim;
    this.audio = audio;

    this.hudTop = document.getElementById('hud-top')!;
    this.hudBottom = document.getElementById('hud-bottom')!;
    this.directiveBanner = document.getElementById('directive-banner')!;

    this.elYear = document.getElementById('hud-year')!;
    this.elSupply = document.getElementById('hud-supply')!;
    this.elCohesion = document.getElementById('hud-cohesion')!;
    this.elCohesionBar = document.getElementById('hud-cohesion-bar')!;
    this.elCities = document.getElementById('hud-cities')!;

    this.btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
    this.btnSpeed1 = document.getElementById('btn-speed-1') as HTMLButtonElement;
    this.btnSpeed2 = document.getElementById('btn-speed-2') as HTMLButtonElement;
    this.btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

    this.drawerCityName = document.getElementById('drawer-city-name')!;
    this.drawerCityStatus = document.getElementById('drawer-city-status')!;
    this.drawerMetrics = document.getElementById('drawer-metrics')!;
    this.drawerMarchLabel = document.getElementById('drawer-march-label')!;
    this.drawerMarchActions = document.getElementById('drawer-march-actions')!;
    this.drawerRegionActions = document.getElementById('drawer-region-actions')!;

    this.btnBrace = document.getElementById('btn-brace-hazard') as HTMLButtonElement;
    this.btnCongress = document.getElementById('btn-congress') as HTMLButtonElement;

    this.titleModal = document.getElementById('title-modal')!;
    this.btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
    this.titleHint = document.getElementById('title-control-hint')!;

    this.decreeModal = document.getElementById('decree-modal')!;
    this.decreeYearLabel = document.getElementById('decree-year-label')!;
    this.decreeTitle = document.getElementById('decree-title')!;
    this.decreePrompt = document.getElementById('decree-prompt')!;
    this.decreeFedTitle = document.getElementById('decree-fed-title')!;
    this.decreeFedDesc = document.getElementById('decree-fed-desc')!;
    this.decreeFedEffects = document.getElementById('decree-fed-effects')!;
    this.decreeCenTitle = document.getElementById('decree-cen-title')!;
    this.decreeCenDesc = document.getElementById('decree-cen-desc')!;
    this.decreeCenEffects = document.getElementById('decree-cen-effects')!;
    this.btnChooseFederal = document.getElementById('btn-choose-federal') as HTMLButtonElement;
    this.btnChooseCentralized = document.getElementById('btn-choose-centralized') as HTMLButtonElement;

    this.gameoverModal = document.getElementById('gameover-modal')!;
    this.gameoverCrest = document.getElementById('gameover-crest')!;
    this.gameoverSubtitle = document.getElementById('gameover-subtitle')!;
    this.gameoverTitle = document.getElementById('gameover-title')!;
    this.gameoverBody = document.getElementById('gameover-body')!;
    this.endYear = document.getElementById('end-year')!;
    this.endCities = document.getElementById('end-cities')!;
    this.endCohesion = document.getElementById('end-cohesion')!;
    this.endScore = document.getElementById('end-score')!;
    this.btnRestart = document.getElementById('btn-restart-game') as HTMLButtonElement;

    this.toastStack = document.getElementById('toast-stack')!;

    this.setupControlHints();
    this.bindControls();
    this.bindSimEvents();
    this.render();
  }

  private setupControlHints(): void {
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    this.titleHint.textContent = isCoarse
      ? 'Tap cities to dispatch columns • Drag to pan map • Sign constitutional decrees'
      : 'Click cities to dispatch columns • Drag to pan • Press Space to brace hazards • P to pause';
  }

  private bindControls(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('decree', { volume: 0.6 });
      this.sim.startCampaign();
    });

    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('decree', { volume: 0.6 });
      this.sim.reset('playing');
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.playSfx('click', { volume: 0.45 });
      this.sim.setPaused(!this.sim.paused);
    });

    this.btnSpeed1.addEventListener('click', () => {
      this.audio.playSfx('click', { volume: 0.45 });
      this.sim.setSpeed(1);
    });

    this.btnSpeed2.addEventListener('click', () => {
      this.audio.playSfx('click', { volume: 0.45 });
      this.sim.setSpeed(2);
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'Sound';
    });

    this.btnBrace.addEventListener('click', () => {
      this.sim.braceHazard();
    });

    this.btnCongress.addEventListener('click', () => {
      if (this.sim.pendingDecree) {
        this.audio.playSfx('click', { volume: 0.5 });
        this.openDecreeModal(this.sim.pendingDecree);
      }
    });

    this.btnChooseFederal.addEventListener('click', () => {
      this.decreeModal.classList.add('hidden');
      this.sim.chooseDecree('federal');
    });

    this.btnChooseCentralized.addEventListener('click', () => {
      this.decreeModal.classList.add('hidden');
      this.sim.chooseDecree('centralized');
    });

    // Keyboard shortcuts for desktop accessibility
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing') return;
      if (e.code === 'KeyP') {
        this.sim.setPaused(!this.sim.paused);
      } else if (e.code === 'Space') {
        if (this.sim.getThreatenedColumn()) {
          e.preventDefault();
          this.sim.braceHazard();
        }
      }
    });
  }

  private bindSimEvents(): void {
    this.sim.on('state_change', () => this.render());
    this.sim.on('toast', (msg) => this.pushToast(msg));
    this.sim.on('decree_ready', ({ decree }) => {
      this.audio.playSfx('decree', { volume: 0.65 });
      this.openDecreeModal(decree);
    });
  }

  private openDecreeModal(decree: ConstitutionalDecree): void {
    this.decreeYearLabel.textContent = `Constitutional Congress • ${decree.year}`;
    this.decreeTitle.textContent = decree.title;
    this.decreePrompt.textContent = decree.prompt;

    this.decreeFedTitle.textContent = `Federal: ${decree.federal.title}`;
    this.decreeFedDesc.textContent = decree.federal.description;
    this.decreeFedEffects.textContent = decree.federal.effectsSummary;

    this.decreeCenTitle.textContent = `Centralized: ${decree.centralized.title}`;
    this.decreeCenDesc.textContent = decree.centralized.description;
    this.decreeCenEffects.textContent = decree.centralized.effectsSummary;

    this.decreeModal.classList.remove('hidden');
  }

  private pushToast(message: string): void {
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = message;
    this.toastStack.appendChild(el);
    while (this.toastStack.children.length > 3) {
      this.toastStack.firstChild?.remove();
    }
    window.setTimeout(() => {
      el.remove();
    }, 4400);
  }

  public render(): void {
    const snap = this.sim.getSnapshot();

    // Screen visibility
    const isTitle = snap.screen === 'title';
    const isPlaying = snap.screen === 'playing';
    const isGameOver = snap.screen === 'gameover';

    this.titleModal.classList.toggle('hidden', !isTitle);
    this.hudTop.classList.toggle('hidden', !isPlaying);
    this.hudBottom.classList.toggle('hidden', !isPlaying);
    this.directiveBanner.classList.toggle('hidden', !isPlaying);
    this.gameoverModal.classList.toggle('hidden', !isGameOver);

    if (isGameOver) {
      this.decreeModal.classList.add('hidden');
      this.gameoverCrest.textContent = snap.victory ? '☀' : '⚑';
      this.gameoverSubtitle.textContent = snap.victory
        ? 'Constitutional Victory'
        : 'Republic Fragmented';
      this.gameoverTitle.textContent = snap.victory
        ? 'Gran Colombia United!'
        : 'The Union Fractured';
      this.gameoverBody.textContent = snap.endReason;
      this.endYear.textContent = `${snap.year}`;
      this.endCities.textContent = `${snap.liberatedCount} / ${snap.totalCities}`;
      this.endCohesion.textContent = `${snap.cohesion}%`;
      this.endScore.textContent = `${snap.score}`;
      return;
    }

    if (!isPlaying) return;

    // Top HUD stats
    this.elYear.textContent = `${snap.year}`;
    this.elSupply.textContent = `${snap.supply}`;
    this.elCohesion.textContent = `${snap.cohesion}%`;
    this.elCohesionBar.style.width = `${snap.cohesion}%`;
    this.elCohesionBar.style.background =
      snap.cohesion >= 55
        ? 'linear-gradient(90deg, #b88424, #2d6a4f)'
        : snap.cohesion >= 30
        ? 'linear-gradient(90deg, #c77d1e, #d4a328)'
        : 'linear-gradient(90deg, #8c2824, #c0392b)';
    this.elCities.textContent = `${snap.liberatedCount} / ${snap.totalCities}`;

    this.btnPause.textContent = snap.paused ? 'Resume' : 'Pause';
    this.btnPause.classList.toggle('active', snap.paused);
    this.btnSpeed1.classList.toggle('active', !snap.paused && snap.speed === 1);
    this.btnSpeed2.classList.toggle('active', !snap.paused && snap.speed === 2);
    this.btnMute.textContent = this.audio.isMuted() ? 'Muted' : 'Sound';

    // Directive banner copy
    const threatenedCol = this.sim.getThreatenedColumn();
    if (snap.pendingDecree) {
      this.directiveBanner.textContent = `Congress Convened (${snap.pendingDecree.year})! Sign a Federal or Centralized decree.`;
    } else if (threatenedCol) {
      this.directiveBanner.textContent = `Andean Hazard! Click "Guide Through Hazard" (-${BRACE_HAZARD_COST} Supply) to shield column.`;
    } else if (snap.liberatedCount === 1) {
      this.directiveBanner.textContent =
        'Frontline Skirmish! Vanguard marches on Angostura — dispatch columns or rally coalitions.';
    } else if (snap.cohesion < 45) {
      this.directiveBanner.textContent =
        'Union Cohesion falling! Rally coalitions or send Diplomatic Envoys to calm unrest.';
    } else {
      this.directiveBanner.textContent =
        'Unite all 9 Andean seats from Caracas to Lima while preserving Gran Colombia.';
    }

    // Right dock buttons
    this.btnBrace.classList.toggle('hidden', !threatenedCol);
    this.btnBrace.disabled = snap.supply < BRACE_HAZARD_COST;

    const hasDecree = Boolean(snap.pendingDecree);
    this.btnCongress.classList.toggle('hidden', !hasDecree);
    this.btnCongress.classList.toggle('pulse', hasDecree);

    // Selected City / Region Drawer
    const city = this.sim.cities[snap.selectedCityId];
    const region = this.sim.regions[city.region];

    this.drawerCityName.textContent = city.name;
    this.drawerCityStatus.textContent =
      city.owner === 'republic'
        ? 'Republic Seat'
        : city.owner === 'rebel'
        ? 'Rival Uprising'
        : 'Royalist Held';
    this.drawerCityStatus.className =
      'drawer-sub ' +
      (city.owner === 'republic'
        ? ''
        : city.owner === 'rebel'
        ? 'contested'
        : 'royalist');

    this.drawerMetrics.innerHTML = `
      <span>Region: <strong>${region.name}</strong></span>
      <span>Garrison: <strong>${Math.round(city.garrison)}</strong></span>
      <span>Unrest: <strong>${Math.round(region.unrest)}%</strong></span>
    `;

    // Connected March Buttons
    this.drawerMarchActions.innerHTML = '';
    const routes = this.sim.getConnectedRoutes(city.id);
    if (city.owner === 'republic') {
      this.drawerMarchLabel.textContent = 'Dispatch Column Along Andean Pass';
      for (const route of routes) {
        const destId = route.from === city.id ? route.to : route.from;
        const dest = this.sim.cities[destId];
        const cost = region.coalitions.indigenous
          ? Math.round(route.supplyCost * 0.78)
          : route.supplyCost;

        const btn = document.createElement('button');
        btn.className =
          'btn-atlas ' + (dest.owner === 'republic' ? '' : 'primary');
        const tag =
          route.terrain === 'cliff_shortcut'
            ? ' ⚡'
            : route.terrain === 'high_pass'
            ? ' ❄'
            : '';
        btn.textContent = `→ ${dest.name}${tag} (${cost})`;
        btn.disabled = snap.supply < cost || city.garrison < 18;
        btn.addEventListener('click', () => {
          if (this.sim.dispatchColumn(city.id, destId)) {
            this.audio.playSfx('march');
          }
        });
        this.drawerMarchActions.appendChild(btn);
      }
    } else {
      this.drawerMarchLabel.textContent = 'Select a Republic city to march here';
      const hint = document.createElement('span');
      hint.style.fontSize = '13px';
      hint.style.color = '#5b4330';
      hint.textContent =
        city.owner === 'rebel'
          ? 'Send an Envoy below or march a column to restore unity.'
          : 'Click Caracas or another liberated city to launch an assault.';
      this.drawerMarchActions.appendChild(hint);
    }

    // Coalition & Envoy Actions
    this.drawerRegionActions.innerHTML = '';
    const coalitionDefs: { type: CoalitionType; label: string }[] = [
      { type: 'creole', label: 'Creole' },
      { type: 'mestizo', label: 'Mestizo' },
      { type: 'indigenous', label: 'Indigenous' },
    ];

    const holdsRegion = Object.values(this.sim.cities).some(
      (c) => c.region === region.id && c.owner === 'republic'
    );

    for (const cdef of coalitionDefs) {
      const btn = document.createElement('button');
      const active = region.coalitions[cdef.type];
      const cost = COALITION_COSTS[cdef.type];
      btn.className = 'btn-atlas' + (active ? ' active' : '');
      btn.textContent = active ? `✓ ${cdef.label}` : `${cdef.label} (${cost})`;
      btn.disabled = active || !holdsRegion || snap.supply < cost;
      btn.addEventListener('click', () => {
        this.sim.rallyCoalition(region.id, cdef.type);
      });
      this.drawerRegionActions.appendChild(btn);
    }

    const envoyBtn = document.createElement('button');
    envoyBtn.className = 'btn-atlas';
    const cd = Math.ceil(region.envoyCooldown);
    envoyBtn.textContent =
      cd > 0 ? `Envoy (${cd}s)` : `Send Envoy (${ENVOY_COST})`;
    envoyBtn.disabled = cd > 0 || snap.supply < ENVOY_COST;
    envoyBtn.addEventListener('click', () => {
      this.sim.sendEnvoy(region.id);
    });
    this.drawerRegionActions.appendChild(envoyBtn);
  }
}
