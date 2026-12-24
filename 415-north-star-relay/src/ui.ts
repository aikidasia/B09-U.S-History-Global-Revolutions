import { getStationDef, ROUTE_EDGES } from './mapData';
import type { RelayAudio } from './audio';
import type { RelaySimulation } from './simulation';
import type { BestRecord, FerryWindow, LanternSignal } from './types';

export class RelayUI {
  private sim: RelaySimulation;
  private audio: RelayAudio;
  private bestRecord: BestRecord;

  private hudBar = document.getElementById('hud-bar')!;
  private hudNightVal = document.getElementById('hud-night-val')!;
  private hudPhaseVal = document.getElementById('hud-phase-val')!;
  private hudSanctuaryVal = document.getElementById('hud-sanctuary-val')!;
  private hudSecrecyVal = document.getElementById('hud-secrecy-val')!;
  private hudSuppliesVal = document.getElementById('hud-supplies-val')!;
  private hudDecoysVal = document.getElementById('hud-decoys-val')!;

  private dispatchPanel = document.getElementById('dispatch-panel')!;
  private dispatchContent = document.getElementById('dispatch-content')!;

  private bottomBar = document.getElementById('bottom-bar')!;
  private guideBanner = document.getElementById('guide-banner')!;
  private guideText = document.getElementById('guide-text')!;
  private btnAdvance = document.getElementById('btn-advance') as HTMLButtonElement;
  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;

  private titleScreen = document.getElementById('title-screen')!;
  private titleBestRow = document.getElementById('title-best-row')!;
  private titleBestVal = document.getElementById('title-best-val')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;

  private dawnModal = document.getElementById('dawn-modal')!;
  private dawnEyebrow = document.getElementById('dawn-eyebrow')!;
  private dawnTitle = document.getElementById('dawn-title')!;
  private dawnEvents = document.getElementById('dawn-events')!;
  private dawnForecast = document.getElementById('dawn-forecast')!;
  private btnNextDusk = document.getElementById('btn-next-dusk') as HTMLButtonElement;

  private endModal = document.getElementById('end-modal')!;
  private endEmblem = document.getElementById('end-emblem')!;
  private endEyebrow = document.getElementById('end-eyebrow')!;
  private endTitle = document.getElementById('end-title')!;
  private endSummary = document.getElementById('end-summary')!;
  private endStats = document.getElementById('end-stats')!;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private helpModal = document.getElementById('help-modal')!;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnCloseHelp = document.getElementById('btn-close-help') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  constructor(sim: RelaySimulation, audio: RelayAudio, bestRecord: BestRecord) {
    this.sim = sim;
    this.audio = audio;
    this.bestRecord = bestRecord;

    this.bindStaticButtons();
    this.sim.on('change', () => this.render());
    this.render();
  }

  public setBestRecord(record: BestRecord): void {
    this.bestRecord = record;
    this.renderTitleBest();
  }

  private bindStaticButtons(): void {
    this.btnStart.addEventListener('click', () => {
      void this.audio.unlockAndStartBgm();
      this.sim.startNewCampaign();
    });

    this.btnAdvance.addEventListener('click', () => {
      void this.audio.unlockAndStartBgm();
      if (this.sim.phase === 'dusk') {
        this.sim.beginNightWatch();
      }
    });

    this.btnSpeed.addEventListener('click', () => {
      this.sim.toggleFastPace();
    });

    this.btnNextDusk.addEventListener('click', () => {
      this.sim.advanceToNextDusk();
    });

    this.btnRestart.addEventListener('click', () => {
      void this.audio.unlockAndStartBgm();
      this.sim.startNewCampaign();
    });

    this.btnHelp.addEventListener('click', () => {
      this.helpModal.classList.remove('hidden');
    });

    this.btnCloseHelp.addEventListener('click', () => {
      this.helpModal.classList.add('hidden');
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? '✕' : '♪';
      this.btnMute.setAttribute('aria-pressed', String(muted));
    });
  }

  private renderTitleBest(): void {
    if (this.bestRecord.victories > 0) {
      this.titleBestRow.classList.remove('hidden');
      this.titleBestVal.textContent = `${this.bestRecord.bestScore} pts (${this.bestRecord.bestNights} nights)`;
    } else {
      this.titleBestRow.classList.add('hidden');
    }
  }

  public render(): void {
    const snap = this.sim.getSnapshot();
    const isTitle = snap.screen === 'title';
    const isPlaying = snap.screen === 'playing';
    const isGameOver = snap.screen === 'gameover';

    this.titleScreen.classList.toggle('hidden', !isTitle);
    this.hudBar.classList.toggle('hidden', !isPlaying);
    this.dispatchPanel.classList.toggle('hidden', !isPlaying);
    this.bottomBar.classList.toggle('hidden', !isPlaying);
    this.dawnModal.classList.toggle('hidden', !(isPlaying && snap.phase === 'dawn'));
    this.endModal.classList.toggle('hidden', !isGameOver);

    this.btnMute.textContent = this.audio.isMuted() ? '✕' : '♪';
    this.renderTitleBest();

    if (isPlaying) {
      this.renderHud();
      this.renderDispatchPanel();
      this.renderBottomBar();
      if (snap.phase === 'dawn') {
        this.renderDawnReport();
      }
    } else if (isGameOver) {
      this.renderEndScreen();
    }
  }

  private renderHud(): void {
    const snap = this.sim.getSnapshot();
    this.hudNightVal.textContent = `Night ${snap.night} / ${snap.maxNights}`;
    this.hudPhaseVal.textContent =
      snap.phase === 'dusk'
        ? 'Dusk Planning'
        : snap.phase === 'night'
          ? 'Night Watch'
          : 'Dawn Report';
    this.hudSanctuaryVal.textContent = `${snap.sanctuaryCount} / ${snap.totalTravelers}`;
    this.hudSecrecyVal.textContent = `${snap.secrecy}%`;
    this.hudSecrecyVal.style.color =
      snap.secrecy <= 30 ? '#ffb8b1' : snap.secrecy <= 60 ? '#ffd98a' : '#f3e9d6';
    this.hudSuppliesVal.textContent = String(snap.supplies);
    this.hudDecoysVal.textContent = String(snap.decoysRemaining);
  }

  private renderBottomBar(): void {
    const guide = this.sim.getNight1GuideText();
    if (guide) {
      this.guideBanner.classList.remove('hidden');
      this.guideText.textContent = guide;
    } else {
      this.guideBanner.classList.add('hidden');
    }

    if (this.sim.phase === 'dusk') {
      this.btnAdvance.disabled = false;
      this.btnAdvance.textContent = 'Begin Night Watch';
      this.btnSpeed.classList.add('hidden');
    } else if (this.sim.phase === 'night') {
      this.btnAdvance.disabled = true;
      this.btnAdvance.textContent = 'Watch in Progress…';
      this.btnSpeed.classList.remove('hidden');
      this.btnSpeed.classList.toggle('active', this.sim.fastPace);
      this.btnSpeed.textContent = this.sim.fastPace ? '2× Pace (On)' : '2× Pace';
    }
  }

  private renderDispatchPanel(): void {
    const stationId = this.sim.selectedStationId;
    if (!stationId) {
      this.renderOverviewDispatch();
      return;
    }

    const def = getStationDef(stationId);
    const st = this.sim.stations[stationId];
    const groupsHere = this.sim.getGroupsAtStation(stationId);
    const occ = this.sim.getStationOccupancy(stationId);
    const cap = this.sim.getEffectiveCapacity(stationId);
    const incoming = this.sim.getPlannedIncomingCount(stationId);
    const outgoing = this.sim.getOutgoingForStation(stationId);
    const isDusk = this.sim.phase === 'dusk';

    const typeLabel =
      def.type === 'sanctuary'
        ? 'Northern Sanctuary'
        : def.type === 'church'
          ? 'Rural Church'
          : def.type === 'ferry'
            ? 'River-Ferry Dock'
            : 'Safe-House Waystation';

    let html = `
      <p class="dispatch-eyebrow">${typeLabel}</p>
      <h3 class="dispatch-title">${def.name}</h3>
      <div class="dispatch-meta">
        <span class="tag-badge">Shelter ${occ}/${cap}${incoming > 0 ? ` (+${incoming})` : ''}</span>
        ${st.flooded ? '<span class="tag-badge tag-warn">Sudden River Rise</span>' : ''}
        ${st.bookDropAvailable ? '<span class="tag-badge tag-good">Book Drop (+2)</span>' : ''}
        ${st.backupShelterActive ? '<span class="tag-badge tag-info">Backup Open</span>' : ''}
      </div>
      <p class="dispatch-desc">${def.lore}</p>
    `;

    // Travelers & Route Assignment
    if (groupsHere.length > 0 && def.type !== 'sanctuary') {
      html += `<div class="dispatch-section"><h4>Travelers Present</h4>`;
      for (const grp of groupsHere) {
        html += `
          <div class="group-card">
            <div class="group-card-head">
              <span class="group-name">${grp.name} (${grp.size})</span>
              <span class="group-stamina">Stamina ${grp.stamina}/${grp.maxStamina}</span>
            </div>
        `;

        if (isDusk && grp.status === 'waiting') {
          if (grp.stamina < grp.maxStamina) {
            html += `
              <button class="chip-btn" data-action="supply" data-group="${grp.id}" ${this.sim.supplies <= 0 ? 'disabled' : ''}>
                Share Blankets &amp; Rations (+2 Stamina)
              </button>
            `;
          }
          html += `<div class="route-list">`;
          for (const { edge, targetId } of outgoing) {
            const targetDef = getStationDef(targetId);
            const patrol = this.sim.getPatrolOnEdge(edge.id);
            const isFog = this.sim.fogEdgeIds.has(edge.id);
            const isSelected = grp.plannedTargetId === targetId;
            const blockedByFlood = st.flooded && edge.isRiverCrossing;

            let badge = '';
            if (blockedByFlood) {
              badge = '<span class="route-badge tag-warn">Flooded</span>';
            } else if (patrol && !patrol.distracted) {
              const winTag = patrol.window === 'all' ? 'Patrol' : `${patrol.window} Patrol`;
              badge = `<span class="route-badge tag-warn">${winTag}</span>`;
            } else if (patrol && patrol.distracted) {
              badge = '<span class="route-badge tag-info">Decoyed</span>';
            } else if (isFog) {
              badge = '<span class="route-badge tag-info">Fog Cover</span>';
            } else if (targetDef.type === 'sanctuary') {
              badge = '<span class="route-badge tag-good">Sanctuary ★</span>';
            }

            html += `
              <button class="route-btn ${isSelected ? 'selected' : ''}" data-action="route" data-group="${grp.id}" data-target="${targetId}" ${blockedByFlood ? 'disabled' : ''}>
                <span>→ ${targetDef.name}</span>
                ${badge}
              </button>
            `;
          }
          html += `
            <button class="route-btn ${grp.plannedTargetId === null ? 'selected' : ''}" data-action="route" data-group="${grp.id}" data-target="">
              <span>Hold &amp; Rest Here (+1 Stamina)</span>
            </button>
          </div>`;
        }
        html += `</div>`;
      }
      html += `</div>`;
    }

    // Coded Lantern Signal
    if (def.type !== 'sanctuary') {
      html += `
        <div class="dispatch-section">
          <h4>Coded Lantern Signal</h4>
          <div class="btn-row">
            <button class="chip-btn ${st.lantern === 'amber' ? 'active-amber' : ''}" data-action="lantern" data-val="amber" ${!isDusk ? 'disabled' : ''}>Amber · Go</button>
            <button class="chip-btn ${st.lantern === 'blue' ? 'active-blue' : ''}" data-action="lantern" data-val="blue" ${!isDusk ? 'disabled' : ''}>Blue · Hold</button>
            <button class="chip-btn ${st.lantern === 'red' ? 'active-red' : ''}" data-action="lantern" data-val="red" ${!isDusk ? 'disabled' : ''}>Red · Shutter</button>
          </div>
        </div>
      `;
    }

    // River-Ferry Timetable
    if (def.type === 'ferry') {
      html += `
        <div class="dispatch-section">
          <h4>River-Ferry Timetable</h4>
          <p class="dispatch-desc">Choose crossing window opposite riverbank patrols.</p>
          <div class="btn-row">
            <button class="chip-btn ${st.ferryWindow === 'early' ? 'active-amber' : ''}" data-action="ferry" data-val="early" ${!isDusk ? 'disabled' : ''}>Early Dusk</button>
            <button class="chip-btn ${st.ferryWindow === 'late' ? 'active-blue' : ''}" data-action="ferry" data-val="late" ${!isDusk ? 'disabled' : ''}>Late Night</button>
          </div>
        </div>
      `;
    }

    // Coded Laundry Signal
    if (def.hasLaundry) {
      const isWarn = st.laundry === 'coat_warn';
      html += `
        <div class="dispatch-section">
          <h4>Coded Washline Signal</h4>
          <button class="chip-btn ${isWarn ? 'active-amber' : ''}" data-action="laundry" ${!isDusk ? 'disabled' : ''}>
            ${isWarn ? 'Dark Coat · Patrol Warning Active' : 'Star Quilt · Hang Patrol Warning'}
          </button>
        </div>
      `;
    }

    // Emergency Backup Shelter
    if (def.hasBackupShelter && !st.backupShelterUsed) {
      html += `
        <div class="dispatch-section">
          <h4>Emergency Backup Shelter</h4>
          <button class="chip-btn" data-action="backup" ${!isDusk || this.sim.supplies <= 0 ? 'disabled' : ''}>
            Open Backup Shelter (+3 Cap, 1 Supply)
          </button>
        </div>
      `;
    }

    // Active Patrol Decoys on adjacent routes
    const adjacentPatrols = outgoing
      .map((o) => ({ edge: o.edge, patrol: this.sim.getPatrolOnEdge(o.edge.id) }))
      .filter((item) => item.patrol && !item.patrol.distracted);

    if (adjacentPatrols.length > 0 && isDusk) {
      html += `<div class="dispatch-section"><h4>Decoy Schedule (${this.sim.decoysRemaining} left)</h4>`;
      for (const { edge, patrol } of adjacentPatrols) {
        if (!patrol) continue;
        html += `
          <button class="chip-btn" data-action="decoy" data-edge="${edge.id}" ${this.sim.decoysRemaining <= 0 ? 'disabled' : ''}>
            Send Decoy → ${patrol.label}
          </button>
        `;
      }
      html += `</div>`;
    }

    // Night Forecast Summary
    const scenario = this.sim.getScenario();
    html += `
      <div class="dispatch-section">
        <h4>Night ${scenario.night} Forecast</h4>
        <p class="dispatch-desc">${scenario.forecast}</p>
      </div>
    `;

    this.dispatchContent.innerHTML = html;
    this.wireDispatchActions(stationId);
  }

  private renderOverviewDispatch(): void {
    const scenario = this.sim.getScenario();
    const activePatrols = this.sim.patrols.filter((p) => !p.distracted);
    let html = `
      <p class="dispatch-eyebrow">Night ${scenario.night} Dispatch</p>
      <h3 class="dispatch-title">${scenario.title}</h3>
      <p class="dispatch-desc">${scenario.forecast}</p>
    `;
    if (activePatrols.length > 0 && this.sim.phase === 'dusk') {
      html += `<div class="dispatch-section"><h4>Active Patrols</h4>`;
      for (const p of activePatrols) {
        const e = ROUTE_EDGES.find((ed) => ed.id === p.edgeId);
        const label = e
          ? `${getStationDef(e.from).name} → ${getStationDef(e.to).name}`
          : p.label;
        html += `
          <button class="chip-btn" data-action="decoy" data-edge="${p.edgeId}" ${this.sim.decoysRemaining <= 0 ? 'disabled' : ''}>
            Decoy: ${label}
          </button>
        `;
      }
      html += `</div>`;
    }
    this.dispatchContent.innerHTML = html;
    this.wireDispatchActions('');
  }

  private wireDispatchActions(stationId: string): void {
    this.dispatchContent.querySelectorAll<HTMLButtonElement>('button[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        if (action === 'route') {
          const groupId = btn.dataset.group ?? '';
          const target = btn.dataset.target || null;
          this.sim.assignRoute(groupId, target);
        } else if (action === 'lantern' && stationId) {
          this.sim.setLanternSignal(stationId, btn.dataset.val as LanternSignal);
        } else if (action === 'ferry' && stationId) {
          this.sim.setFerryWindow(stationId, btn.dataset.val as FerryWindow);
        } else if (action === 'laundry' && stationId) {
          this.sim.toggleLaundrySignal(stationId);
        } else if (action === 'supply') {
          this.sim.shareSupplies(btn.dataset.group ?? '');
        } else if (action === 'backup' && stationId) {
          this.sim.activateBackupShelter(stationId);
        } else if (action === 'decoy') {
          this.sim.deployDecoy(btn.dataset.edge ?? '');
        }
      });
    });
  }

  private renderDawnReport(): void {
    const nextScenario = this.sim.getScenario(this.sim.night + 1);
    this.dawnEyebrow.textContent = `Dawn Report · Night ${this.sim.night}`;
    this.dawnTitle.textContent = `${this.sim.getSanctuaryCount()} / ${this.sim.getSnapshot().totalTravelers} Travelers in Sanctuary`;

    this.dawnEvents.innerHTML = this.sim.dawnEvents
      .map((ev) => `<li>${ev.text}</li>`)
      .join('');

    this.dawnForecast.innerHTML = `<strong>Next Dusk (Night ${nextScenario.night} — ${nextScenario.title}):</strong> ${nextScenario.forecast}`;
  }

  private renderEndScreen(): void {
    const snap = this.sim.getSnapshot();
    this.endEmblem.textContent = snap.victory ? '★' : '◐';
    this.endEyebrow.textContent = snap.victory ? 'Dawn Over the Border' : 'Watch Interrupted';
    this.endTitle.textContent = snap.victory ? 'All Travelers Reached Sanctuary' : 'Network Compromised';
    this.endSummary.textContent = snap.endReason;

    this.endStats.innerHTML = `
      <div class="stat-box">
        <span class="stat-box-label">Sanctuary</span>
        <span class="stat-box-val">${snap.sanctuaryCount}/${snap.totalTravelers}</span>
      </div>
      <div class="stat-box">
        <span class="stat-box-label">Secrecy</span>
        <span class="stat-box-val">${snap.secrecy}%</span>
      </div>
      <div class="stat-box">
        <span class="stat-box-label">Score</span>
        <span class="stat-box-val">${snap.score}</span>
      </div>
    `;
  }
}
