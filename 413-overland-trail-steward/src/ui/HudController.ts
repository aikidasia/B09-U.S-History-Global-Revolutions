import {
  CARGO_ITEMS,
  DEPARTURE_OPTIONS,
  MAX_WAGON_CAPACITY_LB,
  REGIONS,
  TERRITORIES,
  TOTAL_TRAIL_MILES,
  TRAIL_MILESTONES,
  getElevationAtMile,
} from '../data/trailData';
import type { AudioController } from '../systems/audio';
import type { TrailSimulation } from '../systems/simulation';
import type { SavedLedger, TrailState } from '../types';

export class HudController {
  private sim: TrailSimulation;
  private audio: AudioController;
  private toastTimer: number | null = null;
  private lastEncounterId: string | null = null;
  private lastReportState = false;

  // Cached DOM elements
  private titleScreen = document.getElementById('title-screen')!;
  private outfitScreen = document.getElementById('outfit-screen')!;
  private trailHud = document.getElementById('trail-hud')!;
  private encounterModal = document.getElementById('encounter-modal')!;
  private reportModal = document.getElementById('report-modal')!;

  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnTitleMute = document.getElementById('btn-title-mute') as HTMLButtonElement;
  private titleLedger = document.getElementById('title-ledger')!;

  private outfitBudget = document.getElementById('outfit-budget')!;
  private outfitCargoList = document.getElementById('outfit-cargo-list')!;
  private outfitWeightLabel = document.getElementById('outfit-weight-label')!;
  private outfitWeightFill = document.getElementById('outfit-weight-fill')!;
  private outfitWeightHint = document.getElementById('outfit-weight-hint')!;
  private outfitDepartureList = document.getElementById('outfit-departure-list')!;
  private btnOutfitPreset = document.getElementById('btn-outfit-preset') as HTMLButtonElement;
  private btnDepartTrail = document.getElementById('btn-depart-trail') as HTMLButtonElement;

  private hudDate = document.getElementById('hud-date')!;
  private hudMiles = document.getElementById('hud-miles')!;
  private hudWeather = document.getElementById('hud-weather')!;
  private hudHealth = document.getElementById('hud-health')!;
  private hudMorale = document.getElementById('hud-morale')!;
  private hudWagon = document.getElementById('hud-wagon')!;

  private btnToggleOverlay = document.getElementById('btn-toggle-overlay') as HTMLButtonElement;
  private btnToggleCargo = document.getElementById('btn-toggle-cargo') as HTMLButtonElement;
  private btnHudMute = document.getElementById('btn-hud-mute') as HTMLButtonElement;

  private overlayLegend = document.getElementById('overlay-legend')!;
  private overlayTerritoryName = document.getElementById('overlay-territory-name')!;
  private overlayTerritoryNote = document.getElementById('overlay-territory-note')!;
  private ovTreaty = document.getElementById('ov-treaty')!;
  private ovBison = document.getElementById('ov-bison')!;
  private ovGrazing = document.getElementById('ov-grazing')!;
  private btnLogTerritory = document.getElementById('btn-log-territory') as HTMLButtonElement;

  private trailToast = document.getElementById('trail-toast')!;

  private cargoDrawer = document.getElementById('cargo-drawer')!;
  private cargoWeightSummary = document.getElementById('cargo-weight-summary')!;
  private cargoManifestRows = document.getElementById('cargo-manifest-rows')!;
  private btnQuickRepair = document.getElementById('btn-quick-repair') as HTMLButtonElement;
  private btnQuickBarter = document.getElementById('btn-quick-barter') as HTMLButtonElement;

  private topoRegionLabel = document.getElementById('topo-region-label')!;
  private topoSvg = document.getElementById('topo-svg') as unknown as SVGSVGElement;

  private btnPaceSteady = document.getElementById('btn-pace-steady') as HTMLButtonElement;
  private btnPaceGrueling = document.getElementById('btn-pace-grueling') as HTMLButtonElement;
  private btnPaceHalt = document.getElementById('btn-pace-halt') as HTMLButtonElement;

  private btnRatFilling = document.getElementById('btn-rat-filling') as HTMLButtonElement;
  private btnRatMeager = document.getElementById('btn-rat-meager') as HTMLButtonElement;
  private btnRatBare = document.getElementById('btn-rat-bare') as HTMLButtonElement;

  private btnActScavenge = document.getElementById('btn-act-scavenge') as HTMLButtonElement;
  private btnActMedicine = document.getElementById('btn-act-medicine') as HTMLButtonElement;

  private encTag = document.getElementById('enc-tag')!;
  private encTitle = document.getElementById('enc-title')!;
  private encBody = document.getElementById('enc-body')!;
  private encChoices = document.getElementById('enc-choices')!;

  private repTag = document.getElementById('rep-tag')!;
  private repTitle = document.getElementById('rep-title')!;
  private repSummary = document.getElementById('rep-summary')!;
  private repGrid = document.getElementById('rep-grid')!;
  private repReflection = document.getElementById('rep-reflection')!;
  private btnRestart = document.getElementById('btn-restart-expedition') as HTMLButtonElement;

  constructor(sim: TrailSimulation, audio: AudioController) {
    this.sim = sim;
    this.audio = audio;

    this.bindEvents();
    this.render(this.sim.state);
    this.renderLedger(this.sim.ledger);
  }

  private bindEvents(): void {
    const unlockAudio = () => this.audio.unlockAndStartBgm();

    this.btnStart.addEventListener('click', () => {
      unlockAudio();
      this.sim.openOutfitting();
    });

    const handleMute = () => {
      unlockAudio();
      const muted = this.audio.toggleMute();
      this.updateMuteLabels(muted);
    };
    this.btnTitleMute.addEventListener('click', handleMute);
    this.btnHudMute.addEventListener('click', handleMute);

    this.btnOutfitPreset.addEventListener('click', () => {
      unlockAudio();
      this.sim.applyBalancedPreset();
    });

    this.btnDepartTrail.addEventListener('click', () => {
      unlockAudio();
      this.sim.departTrail();
    });

    this.btnToggleOverlay.addEventListener('click', () => {
      unlockAudio();
      this.sim.toggleOverlay();
    });

    this.btnToggleCargo.addEventListener('click', () => {
      unlockAudio();
      this.sim.toggleCargoDrawer();
    });

    this.btnLogTerritory.addEventListener('click', () => {
      unlockAudio();
      this.sim.logCurrentTerritory();
    });

    this.btnQuickRepair.addEventListener('click', () => {
      unlockAudio();
      this.sim.actionQuickRepair();
    });

    this.btnQuickBarter.addEventListener('click', () => {
      unlockAudio();
      this.sim.actionQuickBarter();
    });

    this.btnPaceSteady.addEventListener('click', () => this.sim.setPace('steady'));
    this.btnPaceGrueling.addEventListener('click', () => this.sim.setPace('grueling'));
    this.btnPaceHalt.addEventListener('click', () => this.sim.setPace('halt'));

    this.btnRatFilling.addEventListener('click', () => this.sim.setRations('filling'));
    this.btnRatMeager.addEventListener('click', () => this.sim.setRations('meager'));
    this.btnRatBare.addEventListener('click', () => this.sim.setRations('bare'));

    this.btnActScavenge.addEventListener('click', () => this.sim.actionScavenge());
    this.btnActMedicine.addEventListener('click', () => this.sim.actionBrewMedicine());

    this.btnRestart.addEventListener('click', () => {
      unlockAudio();
      this.sim.openOutfitting();
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.sim.state.screen !== 'playing') return;
      if (e.code === 'KeyO') {
        this.sim.toggleOverlay();
      } else if (e.code === 'KeyC') {
        this.sim.toggleCargoDrawer();
      } else if (e.code === 'KeyM') {
        handleMute();
      } else if (e.code === 'Space' && !this.sim.state.activeEncounter) {
        e.preventDefault();
        this.sim.setPace(this.sim.state.pace === 'halt' ? 'steady' : 'halt');
      }
    });

    // Simulation listeners
    this.sim.on('stateChanged', (st) => this.render(st));
    this.sim.on('toast', (msg) => this.showToast(msg));
    this.sim.on('sfx', (key) => this.audio.playSfx(key));
    this.sim.on('ledgerLoaded', (ledger) => this.renderLedger(ledger));
  }

  private updateMuteLabels(muted: boolean): void {
    this.btnTitleMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    this.btnHudMute.textContent = muted ? 'Muted' : 'Sound';
  }

  private renderLedger(ledger: SavedLedger): void {
    if (ledger.expeditionsCompleted > 0 || ledger.bestScore > 0) {
      this.titleLedger.textContent = `Steward's Ledger: ${ledger.expeditionsCompleted} completed • Best Score ${ledger.bestScore} (${ledger.bestGrade})`;
    } else {
      this.titleLedger.textContent = '1846 Independence, Missouri to Oregon Valley • 2,000 Miles';
    }
  }

  private showToast(message: string): void {
    this.trailToast.textContent = message;
    this.trailToast.classList.remove('hidden');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.trailToast.classList.add('hidden');
      this.toastTimer = null;
    }, 3600);
  }

  public render(st: TrailState): void {
    this.titleScreen.classList.toggle('hidden', st.screen !== 'title');
    this.outfitScreen.classList.toggle('hidden', st.screen !== 'outfitting');
    this.trailHud.classList.toggle('hidden', st.screen !== 'playing' && st.screen !== 'gameover');

    this.updateMuteLabels(this.audio.isMuted());

    if (st.screen === 'outfitting') {
      this.renderOutfitting(st);
    }

    if (st.screen === 'playing' || st.screen === 'gameover') {
      this.renderTrailHud(st);
      this.renderTopoSvg(st);
    }

    // Encounter modal
    if (st.activeEncounter && st.screen === 'playing') {
      this.encounterModal.classList.remove('hidden');
      if (this.lastEncounterId !== st.activeEncounter.id) {
        this.lastEncounterId = st.activeEncounter.id;
        this.renderEncounterModal(st);
      }
    } else {
      this.encounterModal.classList.add('hidden');
      this.lastEncounterId = null;
    }

    // Final Steward's Report
    if (st.screen === 'gameover' && st.report) {
      this.reportModal.classList.remove('hidden');
      if (!this.lastReportState) {
        this.lastReportState = true;
        this.renderReportModal(st);
      }
    } else {
      this.reportModal.classList.add('hidden');
      this.lastReportState = false;
    }
  }

  private renderOutfitting(st: TrailState): void {
    this.outfitBudget.textContent = `Outfitting Funds: $${st.budgetRemaining}`;
    this.outfitCargoList.innerHTML = '';

    for (const def of CARGO_ITEMS) {
      const qty = st.cargo[def.key];
      const weight = Math.round(qty * def.weightPerUnit);
      const row = document.createElement('div');
      row.className = 'cargo-row';
      row.innerHTML = `
        <div class="cargo-info">
          <strong>${def.label}</strong>
          <small>${def.hint}</small>
        </div>
        <div style="font-size:12px; color:var(--ink-muted); text-align:right; min-width:56px;">${weight} lb</div>
        <div class="stepper">
          <button class="btn btn-sm" data-key="${def.key}" data-dir="-1">−</button>
          <span>${qty} ${def.unit}</span>
          <button class="btn btn-sm" data-key="${def.key}" data-dir="1">+</button>
        </div>
      `;
      row.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          const dir = Number(btn.getAttribute('data-dir'));
          this.sim.adjustCargo(def.key, dir);
        });
      });
      this.outfitCargoList.appendChild(row);
    }

    const pct = Math.min(100, Math.round((st.payloadWeight / MAX_WAGON_CAPACITY_LB) * 100));
    this.outfitWeightLabel.textContent = `${st.payloadWeight.toLocaleString()} / ${MAX_WAGON_CAPACITY_LB.toLocaleString()} lb (${pct}%)`;
    this.outfitWeightFill.style.width = `${pct}%`;
    this.outfitWeightFill.style.background =
      pct > 85 ? 'var(--crimson)' : pct > 68 ? 'var(--sienna)' : 'var(--sage)';
    this.outfitWeightHint.textContent =
      pct > 85
        ? 'Heavy load: slower daily miles & elevated river-fording swamping risk.'
        : pct > 62
          ? 'Balanced load: steady travel pace with solid supply margin.'
          : 'Light load: fast daily travel & safer river crossings, watch provisions.';

    this.outfitDepartureList.innerHTML = '';
    for (const opt of DEPARTURE_OPTIONS) {
      const btn = document.createElement('button');
      btn.className = `departure-option${st.departureWindow === opt.id ? ' selected' : ''}`;
      btn.innerHTML = `<strong>${opt.label}</strong><small>${opt.description}</small>`;
      btn.addEventListener('click', () => this.sim.setDepartureWindow(opt.id));
      this.outfitDepartureList.appendChild(btn);
    }
  }

  private renderTrailHud(st: TrailState): void {
    this.hudDate.textContent = st.dateLabel;
    this.hudDate.className = `stat-value${st.season === 'october_snow' ? ' danger' : st.season === 'autumn' ? ' warn' : ''}`;

    this.hudMiles.textContent = `${Math.round(st.player.miles).toLocaleString()} / 2,000 mi`;
    this.hudWeather.textContent = st.weather;
    this.hudWeather.className = `stat-value${st.weather === 'October Snow' ? ' danger' : st.weather === 'Dust Squall' || st.weather === 'Spring Rain' ? ' warn' : ''}`;

    const setPct = (el: HTMLElement, val: number) => {
      const v = Math.round(val);
      el.textContent = `${v}%`;
      el.className = `stat-value ${v >= 65 ? 'good' : v >= 35 ? 'warn' : 'danger'}`;
    };
    setPct(this.hudHealth, st.player.health);
    setPct(this.hudMorale, st.player.morale);
    setPct(this.hudWagon, st.player.wagonCondition);

    // Overlay toggle & legend
    this.btnToggleOverlay.classList.toggle('btn-active', st.overlayEnabled);
    this.overlayLegend.classList.toggle('hidden', !st.overlayEnabled);
    if (st.overlayEnabled) {
      this.overlayTerritoryName.textContent = st.territory.name;
      this.overlayTerritoryNote.textContent = st.territory.treatyNote;
      this.ovTreaty.textContent = `${Math.round(st.impact.treatyRespect)}%`;
      this.ovBison.textContent =
        st.impact.bisonDisruption < 28
          ? 'Low'
          : st.impact.bisonDisruption < 58
            ? 'Moderate'
            : 'High';
      this.ovGrazing.textContent =
        st.impact.grazingFootprint < 30
          ? 'Light'
          : st.impact.grazingFootprint < 62
            ? 'Noticeable'
            : 'Heavy';

      const alreadyLogged = st.impact.loggedTerritories.includes(st.territory.id);
      this.btnLogTerritory.disabled = alreadyLogged;
      this.btnLogTerritory.textContent = alreadyLogged
        ? `✓ Logged (${st.impact.loggedTerritories.length}/${TERRITORIES.length})`
        : 'Log Treaty & Grazing Survey';
    }

    // Cargo drawer
    this.btnToggleCargo.classList.toggle('btn-active', st.cargoDrawerOpen);
    this.cargoDrawer.classList.toggle('hidden', !st.cargoDrawerOpen);
    if (st.cargoDrawerOpen) {
      this.cargoWeightSummary.textContent = `${st.payloadWeight} / ${st.maxCapacity} lb`;
      this.cargoManifestRows.innerHTML = `
        <div class="manifest-line"><span>Flour &amp; Provisions</span><strong>${Math.round(st.cargo.flour)} lb</strong></div>
        <div class="manifest-line"><span>Water Barrels</span><strong>${Math.round(st.cargo.water)} gal</strong></div>
        <div class="manifest-line"><span>Spare Axles</span><strong>${st.cargo.axles} sets</strong></div>
        <div class="manifest-line"><span>Trade Goods</span><strong>${st.cargo.tradeGoods} crates</strong></div>
        <div class="manifest-line"><span>Medicinal Herbs</span><strong>${st.cargo.herbs} bundles</strong></div>
        ${st.fragilePatch ? '<div class="manifest-line" style="color:var(--crimson);"><span>Axle Status</span><strong>Fragile Patch</strong></div>' : ''}
      `;
      this.btnQuickBarter.disabled = st.cargo.tradeGoods <= 0;
    }

    // Pace & Rations active buttons
    this.btnPaceSteady.classList.toggle('btn-active', st.pace === 'steady');
    this.btnPaceGrueling.classList.toggle('btn-active', st.pace === 'grueling');
    this.btnPaceHalt.classList.toggle('btn-active', st.pace === 'halt');

    this.btnRatFilling.classList.toggle('btn-active', st.rations === 'filling');
    this.btnRatMeager.classList.toggle('btn-active', st.rations === 'meager');
    this.btnRatBare.classList.toggle('btn-active', st.rations === 'bare');

    this.btnActMedicine.disabled = st.cargo.herbs <= 0;
    this.btnActMedicine.textContent = `Brew Medicine (${st.cargo.herbs})`;

    this.topoRegionLabel.innerHTML = `<strong>${st.region.name}</strong> • ${st.player.elevation.toLocaleString()} ft • ${st.territory.nations}`;
  }

  private renderTopoSvg(st: TrailState): void {
    const W = 1000;
    const H = 56;
    const baseY = 44;
    const maxElev = 8600;

    // Build elevation polyline points
    const pts: string[] = [`0,${baseY}`];
    for (let i = 0; i <= 40; i++) {
      const m = (i / 40) * TOTAL_TRAIL_MILES;
      const e = getElevationAtMile(m);
      const x = (m / TOTAL_TRAIL_MILES) * W;
      const y = baseY - (e / maxElev) * 34;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    pts.push(`${W},${baseY}`);

    // Region dividers & labels
    const regionSpans = REGIONS.map((r) => {
      const x0 = (r.startMile / TOTAL_TRAIL_MILES) * W;
      const x1 = (r.endMile / TOTAL_TRAIL_MILES) * W;
      const cx = (x0 + x1) / 2;
      return `
        <line x1="${x0}" y1="4" x2="${x0}" y2="${baseY}" stroke="rgba(92,73,56,0.22)" stroke-dasharray="2,2" />
        <text x="${cx}" y="11" text-anchor="middle" font-size="9.5" fill="#5c4938" font-family="Spectral, serif" font-weight="700">${r.name}</text>
      `;
    }).join('');

    // Seasonal weather band strip at bottom (Spring -> Summer -> Autumn -> Oct Snow)
    const seasonBar = `
      <rect x="0" y="46" width="260" height="8" fill="#5c8f6c" opacity="0.85" />
      <rect x="260" y="46" width="380" height="8" fill="#d9a441" opacity="0.85" />
      <rect x="640" y="46" width="180" height="8" fill="#c46a34" opacity="0.85" />
      <rect x="820" y="46" width="180" height="8" fill="#7a9eb8" opacity="0.9" />
    `;

    // Territory treaty bands when overlay is active
    const territoryOverlay = st.overlayEnabled
      ? TERRITORIES.map((t) => {
          const x0 = (t.startMile / TOTAL_TRAIL_MILES) * W;
          const w = ((t.endMile - t.startMile) / TOTAL_TRAIL_MILES) * W;
          const logged = st.impact.loggedTerritories.includes(t.id);
          return `<rect x="${x0}" y="14" width="${w}" height="30" fill="${t.color}" opacity="${logged ? 0.28 : 0.16}" stroke="${t.color}" stroke-width="1" />`;
        }).join('')
      : '';

    // River crossing markers
    const rivers = TRAIL_MILESTONES.filter((m) => m.type === 'river')
      .map((r) => {
        const rx = (r.mile / TOTAL_TRAIL_MILES) * W;
        return `<circle cx="${rx}" cy="${baseY - 3}" r="3.2" fill="#2c5e7a" stroke="#f5ebd6" stroke-width="1" />`;
      })
      .join('');

    // Live wagon pin
    const wx = (st.player.miles / TOTAL_TRAIL_MILES) * W;
    const wy = baseY - (st.player.elevation / maxElev) * 34;

    this.topoSvg.innerHTML = `
      ${territoryOverlay}
      <polygon points="${pts.join(' ')}" fill="rgba(155,107,47,0.22)" stroke="#875a26" stroke-width="1.8" />
      ${regionSpans}
      ${seasonBar}
      ${rivers}
      <line x1="${wx.toFixed(1)}" y1="4" x2="${wx.toFixed(1)}" y2="${baseY}" stroke="#9c4221" stroke-width="2" />
      <circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="5" fill="#9c4221" stroke="#fff8eb" stroke-width="1.8" />
    `;
  }

  private renderEncounterModal(st: TrailState): void {
    const enc = st.activeEncounter;
    if (!enc) return;

    this.encTag.className = `modal-tag ${enc.category}`;
    this.encTag.textContent =
      enc.category === 'river'
        ? 'River Crossing'
        : enc.category === 'diplomacy'
          ? 'Diplomatic Encounter'
          : enc.category === 'ecology'
            ? 'Ecological Survey'
            : enc.category === 'hazard'
              ? 'Trail Hazard'
              : 'Survival Decision';

    this.encTitle.textContent = enc.title;
    this.encBody.textContent = enc.body;
    this.encChoices.innerHTML = '';

    for (const ch of enc.choices) {
      const btn = document.createElement('button');
      btn.className = 'btn choice-btn';
      btn.disabled = Boolean(ch.disabled);
      btn.innerHTML = `
        <span style="text-align:left; flex:1; min-width:180px;">
          <span class="choice-title">${ch.label}</span>
          <span class="choice-desc">${ch.disabled && ch.disabledReason ? ch.disabledReason : ch.description}</span>
        </span>
        ${ch.costBadge ? `<span class="choice-cost">${ch.costBadge}</span>` : ''}
      `;
      btn.addEventListener('click', () => {
        this.sim.resolveEncounter(ch.id);
      });
      this.encChoices.appendChild(btn);
    }
  }

  private renderReportModal(st: TrailState): void {
    const rep = st.report;
    if (!rep) return;

    this.repTag.className = `modal-tag ${rep.won ? 'ecology' : ''}`;
    this.repTag.textContent = rep.won ? 'Steward’s Final Report • Victory' : 'Steward’s Final Report • Halted';
    this.repTitle.textContent = rep.headline;
    this.repSummary.textContent = `${rep.reason} Final Date: ${rep.arrivalDate} (${rep.daysElapsed} days on trail).`;

    const bisonLabel =
      st.impact.bisonDisruption < 28
        ? 'Minimal Disruption'
        : st.impact.bisonDisruption < 58
          ? 'Moderate Disruption'
          : 'Severe Disruption';

    const grazingLabel =
      st.impact.grazingFootprint < 32
        ? 'Light Footprint'
        : st.impact.grazingFootprint < 64
          ? 'Moderate Strain'
          : 'Heavy Overgrazing';

    this.repGrid.innerHTML = `
      <div class="report-box">
        <small>Distance &amp; Arrival</small>
        <strong>${rep.milesTraveled.toLocaleString()} / 2,000 mi</strong>
      </div>
      <div class="report-box">
        <small>Stewardship Grade</small>
        <strong>${rep.grade}</strong>
      </div>
      <div class="report-box">
        <small>Treaty Respect &amp; Surveys</small>
        <strong>${Math.round(st.impact.treatyRespect)}% (${st.impact.loggedTerritories.length}/${TERRITORIES.length})</strong>
      </div>
      <div class="report-box">
        <small>Bison &amp; Grazing Impact</small>
        <strong style="font-size:15px;">${bisonLabel} • ${grazingLabel}</strong>
      </div>
    `;

    this.repReflection.textContent = rep.reflection;
  }
}
