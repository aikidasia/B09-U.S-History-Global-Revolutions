import { ELEVATION_FEET, GRID_COLS, TOOL_HINTS, VICTORY_TARGETS } from './config';
import { sound } from './audio';
import type { GameSimulation } from './simulation';
import type { GameSnapshot, ToolId } from './types';

export class UIController {
  private sim: GameSimulation;
  private ledgerCollapsed = false;

  private elTreasury = document.getElementById('stat-treasury')!;
  private elSeason = document.getElementById('stat-season')!;
  private elRate = document.getElementById('stat-rate')!;
  private elDays = document.getElementById('stat-days')!;
  private elGrain = document.getElementById('stat-grain')!;
  private elStockpile = document.getElementById('stat-stockpile')!;
  private elObjRate = document.getElementById('obj-rate')!;
  private elObjHubs = document.getElementById('obj-hubs')!;
  private elObjGrain = document.getElementById('obj-grain')!;
  private elAlertBanner = document.getElementById('alert-banner')!;
  private elAlertText = document.getElementById('alert-text')!;
  private elQuickRepair = document.getElementById('btn-quick-repair')!;
  private elToastArea = document.getElementById('toast-area')!;
  private elLedger = document.getElementById('ledger-panel')!;
  private elLedgerBonus = document.getElementById('ledger-bonus')!;
  private elHubList = document.getElementById('hub-list')!;
  private elBoomedCount = document.getElementById('boomed-count')!;
  private elCrossSvg = document.getElementById('cross-section-svg')!;
  private elCrossCaption = document.getElementById('cross-section-caption')!;
  private elElevReadout = document.getElementById('elev-readout')!;
  private elToolHint = document.getElementById('tool-hint')!;
  private elToolRail = document.getElementById('tool-rail') as HTMLButtonElement;
  private elTitleModal = document.getElementById('title-modal')!;
  private elVictoryModal = document.getElementById('victory-modal')!;
  private elVictorySummary = document.getElementById('victory-summary')!;
  private elBtnSpeed = document.getElementById('btn-speed')!;
  private elBtnPause = document.getElementById('btn-pause')!;
  private elBtnMute = document.getElementById('btn-mute')!;

  constructor(sim: GameSimulation) {
    this.sim = sim;
    this.bindEvents();
    this.autoCollapseLedgerIfNarrow();
    window.addEventListener('resize', () => this.autoCollapseLedgerIfNarrow());
  }

  private autoCollapseLedgerIfNarrow(): void {
    const narrow = window.innerWidth <= 960;
    if (narrow && !this.ledgerCollapsed) {
      this.ledgerCollapsed = true;
      this.elLedger.classList.add('collapsed');
    } else if (!narrow && this.ledgerCollapsed) {
      this.ledgerCollapsed = false;
      this.elLedger.classList.remove('collapsed');
    }
  }

  private bindEvents(): void {
    document.getElementById('btn-start-game')!.addEventListener('click', () => {
      this.sim.startGame();
      this.elTitleModal.classList.add('hidden');
    });

    document.getElementById('btn-sandbox')!.addEventListener('click', () => {
      this.elVictoryModal.classList.add('hidden');
      this.sim.continueSandbox();
    });

    document.getElementById('btn-restart')!.addEventListener('click', () => {
      this.elVictoryModal.classList.add('hidden');
      this.sim.reset('playing');
    });

    this.elBtnSpeed.addEventListener('click', () => this.sim.toggleSpeed());
    this.elBtnPause.addEventListener('click', () => this.sim.togglePause());
    this.elBtnMute.addEventListener('click', () => {
      const muted = sound.toggleMute();
      this.elBtnMute.textContent = muted ? 'Muted' : 'Sound';
      this.elBtnMute.classList.toggle('active', muted);
    });

    document.getElementById('ledger-toggle-btn')!.addEventListener('click', () => {
      this.ledgerCollapsed = !this.ledgerCollapsed;
      this.elLedger.classList.toggle('collapsed', this.ledgerCollapsed);
    });

    this.elQuickRepair.addEventListener('click', () => {
      this.sim.repairDamagedLock();
    });

    // Tool buttons
    const toolBtns = document.querySelectorAll<HTMLButtonElement>('#tool-buttons .tool-btn');
    toolBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tool = btn.dataset.tool as ToolId;
        this.sim.setTool(tool);
      });
    });

    // Keyboard shortcuts 1-7 & Space
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.sim.startGame();
        this.elTitleModal.classList.add('hidden');
        return;
      }
      if (this.sim.screen !== 'playing') return;
      const map: Record<string, ToolId> = {
        '1': 'canal',
        '2': 'lock',
        '3': 'steamboat',
        '4': 'warehouse',
        '5': 'telegraph',
        '6': 'rail',
        '7': 'inspect',
      };
      if (map[e.key]) {
        this.sim.setTool(map[e.key]);
      } else if (e.key === ' ') {
        e.preventDefault();
        this.sim.togglePause();
      } else if (e.key === 'r' || e.key === 'R') {
        this.sim.repairDamagedLock();
      }
    });

    this.sim.on('stateChanged', (snap) => this.render(snap));
    this.sim.on('toast', (msg) => this.showToast(msg));
    this.sim.on('victory', (snap) => this.showVictory(snap));
  }

  showToast(msg: string): void {
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    this.elToastArea.appendChild(el);
    const maxToasts = window.innerHeight <= 480 ? 1 : 2;
    while (this.elToastArea.children.length > maxToasts) {
      this.elToastArea.firstChild?.remove();
    }
    setTimeout(() => {
      el.remove();
    }, 4200);
  }

  private showVictory(snap: GameSnapshot): void {
    this.elVictorySummary.innerHTML =
      `You slashed Great Lakes-to-Atlantic freight from <strong>$100/ton</strong> down to ` +
      `<strong>$${snap.activeRatePerTon}/ton</strong> (${snap.activeTransitDays} days), ` +
      `boomed <strong>${snap.boomedHubs} inland cities</strong>, and delivered ` +
      `<strong>${snap.grainDelivered} tons</strong> of grain by ${snap.season} ${snap.year}!`;
    this.elVictoryModal.classList.remove('hidden');
  }

  render(snap: GameSnapshot): void {
    const isTitle = snap.screen === 'title';
    this.elTitleModal.classList.toggle('hidden', !isTitle);
    document.getElementById('hud-layer')!.classList.toggle('hidden', isTitle);

    this.elTreasury.textContent = `$${snap.treasury.toLocaleString()}`;
    this.elSeason.textContent = `${snap.season} ${snap.year}`;
    this.elSeason.classList.toggle('winter', snap.season === 'Winter');

    this.elRate.textContent = `$${snap.activeRatePerTon}/ton`;
    this.elRate.className =
      'stat-val ' + (snap.activeRatePerTon <= 15 ? 'highlight-good' : snap.activeRatePerTon <= 40 ? 'highlight-brass' : 'highlight-warn');
    this.elDays.textContent = `${snap.activeTransitDays}d`;
    this.elGrain.textContent = `${snap.grainDelivered}t`;
    this.elStockpile.textContent = `${snap.stockpile}/${snap.stockpileCap}t`;

    this.elBtnSpeed.textContent = `${snap.speed}×`;
    this.elBtnPause.textContent = snap.paused ? 'Resume' : 'Pause';
    this.elBtnPause.classList.toggle('active', snap.paused);

    // Objectives
    const rateDone = snap.activeRatePerTon <= VICTORY_TARGETS.maxFreightRate;
    const hubsDone = snap.boomedHubs >= VICTORY_TARGETS.minBoomedHubs;
    const grainDone = snap.grainDelivered >= VICTORY_TARGETS.minGrainDelivered;
    this.elObjRate.textContent = `${rateDone ? '✓' : '○'} Freight ≤ $${VICTORY_TARGETS.maxFreightRate}/t`;
    this.elObjRate.classList.toggle('done', rateDone);
    this.elObjHubs.textContent = `${hubsDone ? '✓' : '○'} Boom ${VICTORY_TARGETS.minBoomedHubs} Hubs (${snap.boomedHubs}/${VICTORY_TARGETS.minBoomedHubs})`;
    this.elObjHubs.classList.toggle('done', hubsDone);
    this.elObjGrain.textContent = `${grainDone ? '✓' : '○'} ${VICTORY_TARGETS.minGrainDelivered}t Grain (${snap.grainDelivered}/${VICTORY_TARGETS.minGrainDelivered})`;
    this.elObjGrain.classList.toggle('done', grainDone);

    // Saboteur alert banner
    if (snap.damagedLock) {
      const repairCost = this.sim.getRepairCost();
      this.elAlertText.textContent = `Saboteurs jammed Lock (${snap.damagedLock.col},${snap.damagedLock.row})!`;
      this.elQuickRepair.textContent = `Repair ($${repairCost})`;
      this.elAlertBanner.classList.add('visible');
    } else {
      this.elAlertBanner.classList.remove('visible');
    }

    // Tool buttons & hint
    this.elToolRail.disabled = !snap.railUnlocked;
    const toolBtns = document.querySelectorAll<HTMLButtonElement>('#tool-buttons .tool-btn');
    toolBtns.forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.tool === this.sim.selectedTool);
    });
    this.elToolHint.textContent = TOOL_HINTS[this.sim.selectedTool];

    // Ledger mode comparison table
    const bonusPct = snap.telegraphCount * 6;
    this.elLedgerBonus.textContent = bonusPct > 0 ? `+${bonusPct}% Morse Bonus` : '';

    const modeIds = ['wagon', 'canal', 'steam', 'rail'] as const;
    const modeMap: Record<string, string> = {
      wagon: 'wagon',
      canal: 'canal',
      steamboat: 'steam',
      rail: 'rail',
    };
    for (const m of modeIds) {
      document
        .getElementById(`mode-row-${m}`)
        ?.classList.toggle('active-mode', modeMap[snap.dominantMode] === m);
    }
    const canalCount = this.countLocks();
    document.getElementById('mode-st-wagon')!.textContent = 'Turnpike';
    document.getElementById('mode-st-canal')!.textContent =
      snap.season === 'Winter' ? 'Frozen' : canalCount > 0 ? `${canalCount} Locks` : 'Needs Locks';
    document.getElementById('mode-st-steam')!.textContent =
      snap.season === 'Winter'
        ? 'Frozen'
        : `${snap.lakeSteamboats + snap.riverSteamboats} Fleets`;
    document.getElementById('mode-st-rail')!.textContent = snap.railUnlocked ? 'All-Weather' : 'Locked';

    // Hubs list
    this.elBoomedCount.textContent = `${snap.boomedHubs} / ${VICTORY_TARGETS.minBoomedHubs} Boomed`;
    this.elHubList.innerHTML = this.sim.hubs
      .map((h) => {
        const stars = '★'.repeat(h.tier) + '☆'.repeat(3 - h.tier);
        const boomed = h.role !== 'atlantic' && h.tier >= 2;
        const rateStr = h.role === 'atlantic' ? 'Atlantic' : `$${h.bestCostToNY}/t`;
        return `<div class="hub-chip ${boomed ? 'boomed' : ''}">
          <div class="hub-chip-name"><span>${h.name}</span><span>${stars}</span></div>
          <div class="hub-chip-sub">${rateStr} • WH:${h.warehouses}${h.telegraphEast ? ' • ⚡' : ''}</div>
        </div>`;
      })
      .join('');

    this.renderCrossSection();
  }

  private countLocks(): number {
    let n = 0;
    for (const row of this.sim.grid) {
      for (const t of row) {
        if (t.hasLock) n++;
      }
    }
    return n;
  }

  renderCrossSection(): void {
    const hover = this.sim.hoveredTile;
    const row = hover ? hover.row : 4; // Default to main Erie Canal corridor (row 4)

    // Elevation steps across columns 0..15
    // Elev 3 (cols 0-5): y=18, Elev 2 (cols 6-9): y=34, Elev 1 (cols 10-12): y=50, Elev 0 (cols 13-15): y=66
    const yForElev = (e: number) => 66 - e * 16;
    const colW = 240 / GRID_COLS;

    let terrainPath = `M 0 82 L 0 ${yForElev(3)} `;
    for (let c = 0; c < GRID_COLS; c++) {
      const e = this.sim.grid[row][c].elevation;
      const x1 = c * colW;
      const x2 = (c + 1) * colW;
      const y = yForElev(e);
      terrainPath += `L ${x1} ${y} L ${x2} ${y} `;
    }
    terrainPath += `L 240 82 Z`;

    // Water / Canal / Lock overlays
    let overlays = '';
    for (let c = 0; c < GRID_COLS; c++) {
      const tile = this.sim.grid[row][c];
      const x = c * colW;
      const y = yForElev(tile.elevation);
      if (tile.terrain === 'lake' || tile.terrain === 'river' || tile.hasCanal || tile.hasLock) {
        const fill = this.sim.isWinter ? '#CBE0EC' : '#4A6B82';
        overlays += `<rect x="${x}" y="${y - 4}" width="${colW + 0.5}" height="6" fill="${fill}" />`;
      }
      if (tile.hasLock) {
        const lockColor = tile.lockDamaged ? '#9E3329' : '#7C502B';
        overlays += `<rect x="${x + 2}" y="${y - 12}" width="${colW - 4}" height="14" fill="${lockColor}" stroke="#2B2118" stroke-width="1"/>`;
        // Mitre gate V-line
        overlays += `<line x1="${x + colW / 2}" y1="${y - 12}" x2="${x + colW / 2}" y2="${y + 2}" stroke="#F4ECD8" stroke-width="1.2"/>`;
      } else if (tile.isStepBorder) {
        // Dashed lock-needed marker
        overlays += `<line x1="${x}" y1="${y - 16}" x2="${x}" y2="${y + 4}" stroke="#C88A36" stroke-width="1.2" stroke-dasharray="2,2"/>`;
      }
    }

    // Hover column cursor
    let cursor = '';
    if (hover) {
      const hx = hover.col * colW;
      const tile = this.sim.grid[hover.row][hover.col];
      cursor = `<rect x="${hx}" y="2" width="${colW}" height="78" fill="rgba(200,138,54,0.22)" stroke="#C88A36" stroke-width="1.2"/>`;
      const ft = ELEVATION_FEET[tile.elevation];
      this.elElevReadout.textContent = `Col ${hover.col} • ${ft} ft`;
      if (tile.hasLock) {
        this.elCrossCaption.textContent = tile.lockDamaged
          ? 'Damaged Wooden Lock Gate — Click to repair!'
          : `Stepped Wooden Lock (${ft} ft): lifts/lowers barges safely.`;
      } else if (tile.isStepBorder) {
        this.elCrossCaption.textContent = `Escarpment Drop to ${ft} ft — Place a Canal Lock here!`;
      } else if (tile.terrain === 'lake' || tile.terrain === 'river') {
        this.elCrossCaption.textContent = `Navigable Waterway (${ft} ft) — Ideal for Steamboats.`;
      } else {
        this.elCrossCaption.textContent = `Elevation ${ft} ft — Dig flat Canal or lay Railroad.`;
      }
    } else {
      this.elElevReadout.textContent = '570ft → 0ft';
      this.elCrossCaption.textContent = 'Row 4 Erie Canal profile: 3 stepped drops from Lake Erie to Hudson.';
    }

    this.elCrossSvg.innerHTML = `
      <rect x="0" y="0" width="240" height="82" fill="#F4ECD8"/>
      <path d="${terrainPath}" fill="#9AA984" stroke="#2B2118" stroke-width="1.4"/>
      ${overlays}
      ${cursor}
      <text x="4" y="11" font-size="8" font-family="Spectral, serif" fill="#2B2118" font-weight="700">Lake Erie 570ft</text>
      <text x="176" y="36" font-size="8" font-family="Spectral, serif" fill="#2B2118" font-weight="700">Hudson 0ft</text>
    `;
  }
}
