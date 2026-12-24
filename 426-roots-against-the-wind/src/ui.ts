import { MAX_HARDPAN_TILES, TARGET_FERTILITY, TOOLS, TRADES, WIND_VECTORS } from './config';
import type { FarmSimulation } from './simulation';
import type { GameAudio } from './audio';
import type { Resources, TileData, ToolId } from './types';

function formatCost(cost: Partial<Resources>): string {
  const parts: string[] = [];
  if (cost.hours) parts.push(`${cost.hours} Hrs`);
  if (cost.tractor) parts.push(`${cost.tractor} Trac`);
  if (cost.seeds) parts.push(`${cost.seeds} Seed`);
  if (cost.stalks) parts.push(`${cost.stalks} Stalk`);
  return parts.join(' • ');
}

const PRACTICE_LABELS: Record<string, string> = {
  bare: 'Bare Deep-Plowed',
  contour: 'Contour Plowed',
  strip: 'Strip Cropped',
  grass: 'Native Cover Grass',
  trees: 'Tree Shelterbelt',
  hardpan: 'Barren Hardpan',
};

export class GameUI {
  private sim: FarmSimulation;
  private audio: GameAudio;
  private exchangeOpen = false;
  private toastTimeout: number | null = null;
  private toolButtons = new Map<ToolId, HTMLButtonElement>();
  private tradeButtons = new Map<string, HTMLButtonElement>();

  // DOM Elements
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private exchangeModal = document.getElementById('exchange-modal')!;
  private endOverlay = document.getElementById('end-overlay')!;
  private seasonToast = document.getElementById('season-toast')!;
  private toastHeading = document.getElementById('toast-heading')!;
  private toastBody = document.getElementById('toast-body')!;

  private hudSeasonTitle = document.getElementById('hud-season-title')!;
  private hudSeasonSub = document.getElementById('hud-season-sub')!;
  private hudSeasonProgress = document.getElementById('hud-season-progress')!;
  private windArrow = document.getElementById('wind-arrow')!;
  private hudWind = document.getElementById('hud-wind')!;
  private hudWeather = document.getElementById('hud-weather')!;
  private hudFertility = document.getElementById('hud-fertility')!;
  private hudHardpan = document.getElementById('hud-hardpan')!;

  private resHours = document.getElementById('res-hours')!;
  private resTractor = document.getElementById('res-tractor')!;
  private resSeeds = document.getElementById('res-seeds')!;
  private resStalks = document.getElementById('res-stalks')!;
  private inspText = document.getElementById('insp-text')!;

  private btnStart = document.getElementById('btn-start')!;
  private btnRestart = document.getElementById('btn-restart')!;
  private btnExchange = document.getElementById('btn-exchange')!;
  private btnCloseExchange = document.getElementById('btn-close-exchange')!;
  private btnPause = document.getElementById('btn-pause')!;
  private btnSpeed = document.getElementById('btn-speed')!;
  private btnMute = document.getElementById('btn-mute')!;
  private toolBar = document.getElementById('tool-bar')!;
  private tradeList = document.getElementById('trade-list')!;
  private exchangeResRow = document.getElementById('exchange-res-row')!;

  constructor(sim: FarmSimulation, audio: GameAudio) {
    this.sim = sim;
    this.audio = audio;

    // Device-aware control hint
    const hint = document.getElementById('title-controls-hint');
    if (hint && window.matchMedia('(pointer: coarse)').matches) {
      hint.textContent = 'Tap a tool below, then tap or drag across farmland plots • Tap Exchange to trade';
    }

    this.buildToolBar();
    this.buildTradeList();
    this.bindEvents();
    this.sync();
  }

  private buildToolBar(): void {
    this.toolBar.innerHTML = '';
    for (const tool of TOOLS) {
      const btn = document.createElement('button');
      btn.className = 'tool-btn';
      btn.type = 'button';
      btn.innerHTML = `
        <div class="tool-header">
          <span>${tool.name}</span>
          <span class="tool-key">${tool.key}</span>
        </div>
        <div class="tool-cost">${formatCost(tool.cost)}</div>
        <div class="tool-desc">${tool.shortDesc}</div>
      `;
      btn.addEventListener('click', () => {
        this.audio.unlockAndStart();
        this.audio.play('click', 0.55);
        this.sim.setSelectedTool(tool.id);
      });
      this.toolBar.appendChild(btn);
      this.toolButtons.set(tool.id, btn);
    }
  }

  private buildTradeList(): void {
    this.tradeList.innerHTML = '';
    for (const trade of TRADES) {
      const row = document.createElement('div');
      row.className = 'trade-row';
      row.innerHTML = `
        <div class="trade-info">
          <div class="trade-title">${trade.title}</div>
          <div class="trade-detail">${trade.detail}</div>
        </div>
      `;
      const btn = document.createElement('button');
      btn.className = 'wpa-btn primary trade-btn';
      btn.type = 'button';
      btn.textContent = 'Trade';
      btn.addEventListener('click', () => {
        this.audio.unlockAndStart();
        if (this.sim.executeTrade(trade.id)) {
          this.audio.play('trade', 0.72);
          this.sync();
        }
      });
      row.appendChild(btn);
      this.tradeList.appendChild(row);
      this.tradeButtons.set(trade.id, btn);
    }
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.audio.play('season', 0.75);
      this.sim.startGame();
    });

    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.audio.play('season', 0.75);
      this.exchangeOpen = false;
      this.sim.restartGame();
    });

    this.btnExchange.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.audio.play('click', 0.55);
      this.toggleExchange();
    });

    this.btnCloseExchange.addEventListener('click', () => {
      this.audio.play('click', 0.5);
      this.toggleExchange(false);
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.play('click', 0.5);
      this.sim.togglePause();
    });

    this.btnSpeed.addEventListener('click', () => {
      this.audio.play('click', 0.5);
      this.sim.toggleSpeed();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.audio.toggleMute();
      this.sync();
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen === 'title' && (e.code === 'Space' || e.code === 'Enter')) {
        e.preventDefault();
        this.audio.unlockAndStart();
        this.audio.play('season', 0.75);
        this.sim.startGame();
        return;
      }
      if (this.sim.screen !== 'playing') return;

      if (e.key >= '1' && e.key <= '5') {
        const idx = Number(e.key) - 1;
        if (TOOLS[idx]) {
          this.audio.play('click', 0.5);
          this.sim.setSelectedTool(TOOLS[idx].id);
        }
      } else if (e.code === 'Space') {
        e.preventDefault();
        this.sim.togglePause();
      } else if (e.key === 'e' || e.key === 'E') {
        this.toggleExchange();
      } else if (e.key === 'Escape' && this.exchangeOpen) {
        this.toggleExchange(false);
      } else if (e.key === 'f' || e.key === 'F') {
        this.sim.toggleSpeed();
      } else if (e.key === 'm' || e.key === 'M') {
        this.audio.toggleMute();
        this.sync();
      }
    });

    this.sim.on('stateChanged', () => this.sync());
    this.sim.on('seasonChanged', (idx) => {
      if (idx > 1) this.audio.play('season', 0.75);
    });
    this.sim.on('toast', (heading, body, tone) => this.showToast(heading, body, tone));
    this.sim.on('gameEnded', (won) => {
      this.exchangeOpen = false;
      this.audio.play(won ? 'victory' : 'defeat', 0.85);
      this.renderEndScreen(won);
    });
  }

  public toggleExchange(force?: boolean): void {
    if (this.sim.screen !== 'playing') return;
    this.exchangeOpen = force !== undefined ? force : !this.exchangeOpen;
    this.exchangeModal.classList.toggle('hidden', !this.exchangeOpen);
    if (this.exchangeOpen) {
      this.syncExchange();
    }
  }

  public updateHoverInspector(tile: TileData | null): void {
    if (!tile) {
      this.inspText.innerHTML =
        'Select a conservation practice below, then click or drag across farmland plots.';
      return;
    }
    const shelterPct = Math.round((1 - tile.windExposure) * 100);
    const mulchTag =
      tile.mulchTimer > 0 ? ` • <strong>Mulched (${Math.ceil(tile.mulchTimer)}s)</strong>` : '';
    this.inspText.innerHTML = `
      <strong>${PRACTICE_LABELS[tile.practice] ?? tile.practice}</strong>
      <span>Topsoil: <strong>${Math.round(tile.topsoil)}%</strong></span>
      <span>Moisture: <strong>${Math.round(tile.moisture)}%</strong></span>
      <span>Wind Shelter: <strong>${shelterPct}%</strong></span>
      ${mulchTag}
    `;
  }

  private showToast(heading: string, body: string, tone: 'normal' | 'hazard' | 'good' = 'normal'): void {
    this.toastHeading.textContent = heading;
    this.toastBody.textContent = body;
    this.seasonToast.style.borderLeftColor =
      tone === 'hazard' ? '#ff624d' : tone === 'good' ? '#5ee38c' : '#c88a36';
    this.seasonToast.classList.remove('toast-hidden');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.seasonToast.classList.add('toast-hidden');
    }, 5200);
  }

  private renderEndScreen(won: boolean): void {
    const snap = this.sim.getSnapshot();
    const kicker = document.getElementById('end-kicker')!;
    const title = document.getElementById('end-title')!;
    const summary = document.getElementById('end-summary')!;
    document.getElementById('end-stat-fertility')!.textContent = `${snap.avgFertility}%`;
    document.getElementById('end-stat-trees')!.textContent = String(snap.shelterbeltCount);
    document.getElementById('end-stat-hardpan')!.textContent = String(snap.hardpanCount);

    if (won) {
      kicker.textContent = 'U.S. Soil Conservation Service • Recovery Achieved';
      title.textContent = 'The Plains Endure';
      summary.textContent =
        'Through shelterbelts, terraced contours, native cover grasses, and neighborly cooperation, your community held the soil against five punishing seasons. The emerald plain is alive again.';
    } else {
      kicker.textContent = 'U.S. Soil Conservation Service • Emergency Dispatch';
      title.textContent = 'Dust Claims the Homestead';
      summary.textContent =
        snap.hardpanCount >= MAX_HARDPAN_TILES
          ? 'Too many plots were stripped down to barren hardpan before the wind could be broken. Plant upwind shelterbelts early and use Stubble Mulch during Black Blizzards!'
          : `Average soil health reached ${snap.avgFertility}% (target: ${TARGET_FERTILITY}%). Combine Cover Grass, Contour Plows, and Shelterbelts to rebuild fertility faster.`;
    }
    this.endOverlay.classList.remove('hidden');
  }

  private syncExchange(): void {
    const r = this.sim.resources;
    this.exchangeResRow.innerHTML = `
      <div class="res-item"><span class="res-name">Hours</span><span class="res-num">${r.hours}</span></div>
      <div class="res-item"><span class="res-name">Tractor</span><span class="res-num">${r.tractor}</span></div>
      <div class="res-item"><span class="res-name">Seeds</span><span class="res-num">${r.seeds}</span></div>
      <div class="res-item"><span class="res-name">Stalks</span><span class="res-num">${r.stalks}</span></div>
    `;
    for (const trade of TRADES) {
      const btn = this.tradeButtons.get(trade.id);
      if (btn) {
        btn.disabled = !this.sim.canAfford(trade.give);
      }
    }
  }

  public sync(): void {
    const snap = this.sim.getSnapshot();

    // Screen visibility
    const isPlaying = snap.screen === 'playing';
    this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
    this.hudTop.classList.toggle('hidden', !isPlaying);
    this.hudBottom.classList.toggle('hidden', !isPlaying);
    if (snap.screen !== 'gameover') {
      this.endOverlay.classList.add('hidden');
    }
    if (!isPlaying && this.exchangeOpen) {
      this.exchangeOpen = false;
      this.exchangeModal.classList.add('hidden');
    }

    // Season & Wind
    this.hudSeasonTitle.textContent = `Season ${snap.season}/5`;
    this.hudSeasonSub.textContent = snap.seasonName;
    this.hudSeasonProgress.style.width = `${Math.round(snap.seasonProgress * 100)}%`;

    const vec = WIND_VECTORS[snap.windDir];
    this.windArrow.style.transform = `rotate(${vec.deg}deg)`;
    this.hudWind.textContent = `${snap.windDir} ${snap.windMph} MPH`;

    this.hudWeather.className = 'weather-status';
    if (snap.weather === 'blizzard') {
      this.hudWeather.textContent = 'BLACK BLIZZARD';
      this.hudWeather.classList.add('hazard-blizzard');
    } else if (snap.weather === 'locust') {
      this.hudWeather.textContent = 'LOCUST SWARM';
      this.hudWeather.classList.add('hazard-locust');
    } else if (snap.weather === 'flood') {
      this.hudWeather.textContent = 'FLASH FLOOD';
      this.hudWeather.classList.add('hazard-flood');
    } else {
      this.hudWeather.textContent = 'DRY PLAINS WIND';
    }

    // Soil Health & Hardpan
    this.hudFertility.textContent = `${snap.avgFertility}% / ${TARGET_FERTILITY}%`;
    this.hudFertility.className =
      'stat-val ' + (snap.avgFertility >= TARGET_FERTILITY ? 'good' : snap.avgFertility < 35 ? 'danger' : '');

    this.hudHardpan.textContent = `${snap.hardpanCount} / ${MAX_HARDPAN_TILES}`;
    this.hudHardpan.className =
      'stat-val ' +
      (snap.hardpanCount >= MAX_HARDPAN_TILES - 6
        ? 'danger'
        : snap.hardpanCount >= 8
          ? 'warn'
          : '');

    // Resources
    this.resHours.textContent = String(snap.resources.hours);
    this.resTractor.textContent = String(snap.resources.tractor);
    this.resSeeds.textContent = String(snap.resources.seeds);
    this.resStalks.textContent = String(snap.resources.stalks);

    // Controls
    this.btnPause.textContent = snap.paused ? 'Resume' : 'Pause';
    this.btnPause.classList.toggle('active', snap.paused);
    this.btnSpeed.textContent = `${snap.speed}×`;
    this.btnSpeed.classList.toggle('active', snap.speed === 2);
    this.btnMute.textContent = this.audio.isMuted() ? 'Muted' : 'Audio';

    // Tool Buttons
    for (const tool of TOOLS) {
      const btn = this.toolButtons.get(tool.id);
      if (!btn) continue;
      btn.classList.toggle('selected', snap.selectedTool === tool.id);
      btn.classList.toggle('unaffordable', !this.sim.canAfford(tool.cost));
      btn.classList.toggle('urgent', tool.id === 'mulch' && snap.weather === 'blizzard');
    }

    if (this.exchangeOpen) {
      this.syncExchange();
    }
  }
}
