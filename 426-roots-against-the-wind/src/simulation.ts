import EventEmitter from 'eventemitter3';
import {
  GRID_COLS,
  GRID_ROWS,
  MAX_HARDPAN_TILES,
  MULCH_DURATION,
  SEASONS,
  TARGET_FERTILITY,
  TOOLS,
  TOTAL_TILES,
  TRADES,
  WIND_VECTORS,
} from './config';
import type {
  GameStateSnapshot,
  PracticeType,
  Resources,
  SeasonDef,
  SimEventMap,
  TileData,
  ToolId,
  WeatherEventType,
} from './types';

export class FarmSimulation extends EventEmitter<SimEventMap> {
  public screen: 'title' | 'playing' | 'gameover' = 'title';
  public won = false;
  public paused = false;
  public speed: 1 | 2 = 1;
  public selectedTool: ToolId = 'trees';

  public tiles: TileData[] = [];
  public resources: Resources = { hours: 16, tractor: 8, seeds: 16, stalks: 8 };

  public seasonIdx = 0; // 0..4
  public seasonElapsed = 0;
  public totalElapsed = 0;
  public activeWeather: WeatherEventType = 'clear';
  public currentWindMph = 18;
  public playerPos = { col: 2, row: 4 };

  private triggeredHazards = new Set<string>();
  private stalkAcc = 0;
  private locustTickAcc = 0;
  private floodTickAcc = 0;
  private stateEmitAcc = 0;
  private rngState = 19350414;

  constructor() {
    super();
    this.initGrid();
  }

  private rand(): number {
    // Deterministic mulberry32-like LCG for reproducible simulations
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 4294967296;
  }

  public get currentSeason(): SeasonDef {
    return SEASONS[Math.min(this.seasonIdx, SEASONS.length - 1)];
  }

  public getTile(col: number, row: number): TileData | undefined {
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return undefined;
    return this.tiles[row * GRID_COLS + col];
  }

  public initGrid(): void {
    this.rngState = 19350414;
    this.tiles = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        // Mostly bare deep-plowed Dust Bowl fields, with a couple existing demonstration plots
        let practice: PracticeType = 'bare';
        let topsoil = 36 + Math.floor(this.rand() * 22); // 36..57
        let moisture = 24 + Math.floor(this.rand() * 20); // 24..43

        if (c === 1 && (r === 2 || r === 3)) {
          practice = 'trees';
          topsoil = 66;
          moisture = 55;
        } else if (c === 2 && r === 2) {
          practice = 'contour';
          topsoil = 58;
          moisture = 48;
        } else if (c === 2 && r === 3) {
          practice = 'strip';
          topsoil = 60;
          moisture = 46;
        } else if (c >= 6 && r >= 4 && this.rand() < 0.35) {
          // Extra parched eastern patch
          topsoil = 24 + Math.floor(this.rand() * 12);
          moisture = 15 + Math.floor(this.rand() * 12);
        }

        this.tiles.push({
          col: c,
          row: r,
          practice,
          topsoil,
          moisture,
          mulchTimer: 0,
          windExposure: 1,
          shelterLevel: 0,
          erodingRate: 0,
          locustFlash: 0,
          floodFlash: 0,
        });
      }
    }

    this.seasonIdx = 0;
    this.seasonElapsed = 0;
    this.totalElapsed = 0;
    this.activeWeather = 'clear';
    this.currentWindMph = this.currentSeason.baseWindMph;
    this.resources = { ...SEASONS[0].allotment };
    this.triggeredHazards.clear();
    this.stalkAcc = 0;
    this.locustTickAcc = 0;
    this.floodTickAcc = 0;
    this.won = false;
    this.paused = false;
    this.speed = 1;
    this.playerPos = { col: 2, row: 3 };
    this.recomputeWindShadows();
  }

  public startGame(): void {
    this.initGrid();
    this.screen = 'playing';
    this.emit(
      'toast',
      `SEASON 1: ${this.currentSeason.name.toUpperCase()}`,
      'Westerly winds are rising. Plant upwind Tree Shelterbelts and Contour Plow bare fields!',
      'normal'
    );
    this.emit('seasonChanged', 1);
    this.emit('stateChanged');
  }

  public restartGame(): void {
    this.startGame();
  }

  public setSelectedTool(tool: ToolId): void {
    this.selectedTool = tool;
    this.emit('stateChanged');
  }

  public togglePause(force?: boolean): void {
    this.paused = force !== undefined ? force : !this.paused;
    this.emit('stateChanged');
  }

  public toggleSpeed(): void {
    this.speed = this.speed === 1 ? 2 : 1;
    this.emit('stateChanged');
  }

  public canAfford(cost: Partial<Resources>): boolean {
    if ((cost.hours ?? 0) > this.resources.hours) return false;
    if ((cost.tractor ?? 0) > this.resources.tractor) return false;
    if ((cost.seeds ?? 0) > this.resources.seeds) return false;
    if ((cost.stalks ?? 0) > this.resources.stalks) return false;
    return true;
  }

  private spend(cost: Partial<Resources>): void {
    this.resources.hours -= cost.hours ?? 0;
    this.resources.tractor -= cost.tractor ?? 0;
    this.resources.seeds -= cost.seeds ?? 0;
    this.resources.stalks -= cost.stalks ?? 0;
  }

  private addResources(gain: Partial<Resources>): void {
    this.resources.hours += gain.hours ?? 0;
    this.resources.tractor += gain.tractor ?? 0;
    this.resources.seeds += gain.seeds ?? 0;
    this.resources.stalks += gain.stalks ?? 0;
  }

  public applyTool(col: number, row: number, toolOverride?: ToolId): boolean {
    if (this.screen !== 'playing') return false;
    const tile = this.getTile(col, row);
    if (!tile) return false;

    const toolId = toolOverride ?? this.selectedTool;
    const def = TOOLS.find((t) => t.id === toolId);
    if (!def) return false;

    // Validate meaningful action so player never wastes resources
    if (toolId === 'mulch') {
      if (tile.practice === 'trees' || tile.mulchTimer > MULCH_DURATION * 0.65) {
        return false;
      }
      if (!this.canAfford(def.cost)) return false;
      this.spend(def.cost);
      tile.mulchTimer = MULCH_DURATION;
      tile.topsoil = Math.min(100, tile.topsoil + 6);
      if (tile.practice === 'hardpan' && tile.topsoil >= 5) {
        tile.practice = 'bare';
      }
      this.playerPos = { col, row };
      this.emit('tileWorked', col, row, toolId);
      this.emit('floatingText', col, row, 'MULCHED!', '#f2d06b');
      this.emit('stateChanged');
      return true;
    }

    // Don't re-apply identical practice
    if (tile.practice === toolId) return false;

    // Hardpan can only be reclaimed by Cover Grass (or Mulched first)
    if (tile.practice === 'hardpan' && toolId !== 'grass') {
      this.emit('floatingText', col, row, 'USE GRASS OR MULCH', '#ff8b5a');
      return false;
    }

    if (!this.canAfford(def.cost)) {
      this.emit('floatingText', col, row, 'NEED RESOURCES', '#ff8b5a');
      return false;
    }

    this.spend(def.cost);
    tile.practice = toolId;

    if (toolId === 'contour') {
      tile.moisture = Math.min(100, tile.moisture + 10);
      tile.topsoil = Math.min(100, tile.topsoil + 4);
      this.emit('floatingText', col, row, 'CONTOURED', '#e8d5ad');
    } else if (toolId === 'strip') {
      tile.topsoil = Math.min(100, tile.topsoil + 6);
      this.emit('floatingText', col, row, 'STRIP CROPPED', '#a8e07c');
    } else if (toolId === 'grass') {
      tile.topsoil = Math.min(100, Math.max(tile.topsoil + 10, 18));
      tile.moisture = Math.min(100, tile.moisture + 6);
      this.emit('floatingText', col, row, 'COVER GRASS', '#6bd48a');
    } else if (toolId === 'trees') {
      tile.topsoil = Math.min(100, Math.max(tile.topsoil + 14, 52));
      tile.moisture = Math.min(100, tile.moisture + 12);
      tile.mulchTimer = 0;
      this.recomputeWindShadows();
      this.emit('floatingText', col, row, 'SHELTERBELT!', '#5ee38c');
    }

    this.playerPos = { col, row };
    this.emit('tileWorked', col, row, toolId);
    this.emit('stateChanged');
    return true;
  }

  public executeTrade(tradeId: string): boolean {
    if (this.screen !== 'playing') return false;
    const trade = TRADES.find((t) => t.id === tradeId);
    if (!trade || !this.canAfford(trade.give)) return false;
    this.spend(trade.give);
    this.addResources(trade.receive);
    this.emit('stateChanged');
    return true;
  }

  public recomputeWindShadows(): void {
    const vec = WIND_VECTORS[this.currentSeason.windDir];
    for (const tile of this.tiles) {
      tile.windExposure = 1.0;
      tile.shelterLevel = 0;
    }

    for (const tile of this.tiles) {
      if (tile.practice === 'trees') {
        tile.windExposure = 0.15;
        tile.shelterLevel = 3;
        // Cast 3-tile downwind shadow
        const reductions = [0.22, 0.42, 0.65];
        for (let dist = 1; dist <= 3; dist++) {
          const tc = tile.col + vec.dx * dist;
          const tr = tile.row + vec.dy * dist;
          const target = this.getTile(tc, tr);
          if (target) {
            const newExp = reductions[dist - 1];
            if (newExp < target.windExposure) {
              target.windExposure = newExp;
              target.shelterLevel = Math.max(target.shelterLevel, 4 - dist);
            }
          }
        }
      }
    }
  }

  public step(rawDt: number): void {
    if (this.screen !== 'playing' || this.paused) return;
    const dt = Math.min(rawDt, 0.1) * this.speed;
    this.totalElapsed += dt;
    this.seasonElapsed += dt;

    const season = this.currentSeason;

    // 1. Check hazards for this season
    let weather: WeatherEventType = 'clear';
    for (const h of season.hazards) {
      if (this.seasonElapsed >= h.startAt && this.seasonElapsed < h.startAt + h.duration) {
        weather = h.type;
        const key = `${season.index}:${h.type}:${h.startAt}`;
        if (!this.triggeredHazards.has(key)) {
          this.triggeredHazards.add(key);
          this.emit('toast', h.headline, h.detail, 'hazard');
          this.emit('hazardStarted', h.type);
        }
        break;
      }
    }
    this.activeWeather = weather;

    // 2. Wind speed calculation
    const gustWave = Math.sin(this.totalElapsed * 1.4) * 4 + Math.cos(this.totalElapsed * 0.6) * 3;
    const stormBonus = weather === 'blizzard' ? 34 : weather === 'flood' ? 10 : 0;
    this.currentWindMph = Math.max(8, Math.round(season.baseWindMph + stormBonus + gustWave));
    const windNorm = this.currentWindMph / 24; // ~1.0 normal, ~2.4 during Black Blizzard

    // 3. Per-tile agro-ecology physics
    let stripCount = 0;
    for (const tile of this.tiles) {
      if (tile.mulchTimer > 0) {
        tile.mulchTimer = Math.max(0, tile.mulchTimer - dt);
      }
      if (tile.locustFlash > 0) tile.locustFlash = Math.max(0, tile.locustFlash - dt);
      if (tile.floodFlash > 0) tile.floodFlash = Math.max(0, tile.floodFlash - dt);

      if (tile.practice === 'strip') stripCount++;

      // Moisture dynamics
      let evap = 1.15 * season.droughtFactor * (0.5 + 0.5 * tile.windExposure);
      if (weather === 'blizzard') evap *= 1.5;
      if (tile.practice === 'contour') evap *= 0.42;
      else if (tile.practice === 'strip') evap *= 0.62;
      else if (tile.practice === 'grass') evap *= 0.55;
      else if (tile.practice === 'trees') evap *= 0.3;
      if (tile.mulchTimer > 0) evap *= 0.48;

      // Shelterbelt shadow traps dew/moisture
      const dewGain = tile.shelterLevel > 0 ? 0.85 * tile.shelterLevel : 0.35;
      let rainGain = 0;
      if (weather === 'flood') {
        rainGain = tile.practice === 'contour' ? 16 : tile.practice === 'strip' ? 11 : 7;
      }
      tile.moisture = Math.max(0, Math.min(100, tile.moisture + (dewGain + rainGain - evap) * dt));

      // Wind erosion physics (exponential on bare plowed soil during high-wind droughts!)
      const dryness = 0.85 + ((100 - tile.moisture) / 100) * 0.95;
      let vuln = 1.0;
      if (tile.practice === 'bare') vuln = 1.0;
      else if (tile.practice === 'hardpan') vuln = 0.0;
      else if (tile.practice === 'contour') vuln = 0.34;
      else if (tile.practice === 'strip') vuln = 0.38;
      else if (tile.practice === 'grass') vuln = 0.14;
      else if (tile.practice === 'trees') vuln = 0.02;

      const mulchFactor = tile.mulchTimer > 0 ? 0.1 : 1.0;
      const windPower = Math.pow(windNorm * tile.windExposure, 2.05);
      let erosion = 0.24 * windPower * dryness * vuln * mulchFactor;

      // Extra flash flood runoff washout on bare soil
      if (weather === 'flood') {
        if (tile.practice === 'bare' && tile.mulchTimer <= 0) {
          erosion += 1.85;
        }
      }

      // Fertility regeneration
      let regen = 0;
      const moistBonus = tile.moisture >= 35 ? 1.0 : 0.45;
      if (tile.practice === 'grass') {
        regen = 2.0 * moistBonus;
      } else if (tile.practice === 'trees') {
        regen = 1.25;
      } else if (tile.practice === 'strip') {
        regen = 1.15 * moistBonus;
      } else if (tile.practice === 'contour') {
        regen = (weather === 'flood' ? 2.4 : 0.65) * moistBonus;
      }
      if (tile.mulchTimer > 0) {
        regen += 0.35;
      }

      tile.erodingRate = Math.max(0, erosion - regen);
      tile.topsoil = Math.max(0, Math.min(100, tile.topsoil + (regen - erosion) * dt));

      if (tile.topsoil <= 0.05 && tile.practice !== 'trees') {
        tile.topsoil = 0;
        tile.practice = 'hardpan';
        tile.mulchTimer = 0;
      }
    }

    // 4. Periodic Strip Crop stalk generation
    if (stripCount > 0) {
      this.stalkAcc += dt * (0.14 * Math.min(stripCount, 12));
      if (this.stalkAcc >= 1) {
        const gained = Math.floor(this.stalkAcc);
        this.stalkAcc -= gained;
        this.resources.stalks += gained;
      }
    }

    // 5. Periodic Locust Swarm nibbling
    if (weather === 'locust') {
      this.locustTickAcc += dt;
      if (this.locustTickAcc >= 1.25) {
        this.locustTickAcc -= 1.25;
        const targets = this.tiles.filter(
          (t) => t.practice === 'strip' || t.practice === 'grass'
        );
        if (targets.length > 0) {
          const hits = Math.min(2, targets.length);
          for (let i = 0; i < hits; i++) {
            const pick = targets[Math.floor(this.rand() * targets.length)];
            // Sheltered or mulched tiles resist locusts better
            const resist = pick.shelterLevel >= 2 || pick.mulchTimer > 0 ? 0.45 : 1.0;
            const dmg = (7 + this.rand() * 5) * resist;
            pick.topsoil = Math.max(4, pick.topsoil - dmg);
            pick.locustFlash = 0.8;
            if (pick.topsoil < 22 && resist === 1.0 && this.rand() < 0.35) {
              pick.practice = 'bare';
              this.emit('floatingText', pick.col, pick.row, 'LOCUST STRIPPED!', '#e8d24c');
            }
          }
        }
      }
    }

    // 6. Periodic Flash Flood callouts
    if (weather === 'flood') {
      this.floodTickAcc += dt;
      if (this.floodTickAcc >= 1.8) {
        this.floodTickAcc -= 1.8;
        const bareTiles = this.tiles.filter((t) => t.practice === 'bare' && t.mulchTimer <= 0);
        if (bareTiles.length > 0) {
          const pick = bareTiles[Math.floor(this.rand() * bareTiles.length)];
          pick.floodFlash = 0.7;
        }
      }
    }

    // 7. Check early hardpan failure
    const hardpan = this.getHardpanCount();
    if (hardpan >= MAX_HARDPAN_TILES) {
      this.endGame(false);
      return;
    }

    // 8. Check season advance
    if (this.seasonElapsed >= season.duration) {
      this.advanceSeason();
      return;
    }

    // Throttled UI state sync (~10 Hz)
    this.stateEmitAcc += rawDt;
    if (this.stateEmitAcc >= 0.1) {
      this.stateEmitAcc = 0;
      this.emit('stateChanged');
    }
  }

  private advanceSeason(): void {
    if (this.seasonIdx >= SEASONS.length - 1) {
      const avg = this.getAverageFertility();
      this.endGame(avg >= TARGET_FERTILITY && this.getHardpanCount() < MAX_HARDPAN_TILES);
      return;
    }

    // Harvest dividends from healthy Strip Crops and Contour plots
    let stripBonus = 0;
    let contourBonus = 0;
    for (const tile of this.tiles) {
      if (tile.practice === 'strip' && tile.topsoil >= 45) stripBonus++;
      if (tile.practice === 'contour' && tile.topsoil >= 45) contourBonus++;
    }

    this.seasonIdx++;
    this.seasonElapsed = 0;
    this.activeWeather = 'clear';
    const next = this.currentSeason;

    const seedDividend = Math.min(8, Math.floor(stripBonus * 0.6));
    const stalkDividend = Math.min(8, Math.floor(stripBonus * 0.7));
    const tractorDividend = Math.min(4, Math.floor(contourBonus * 0.35));

    this.addResources({
      hours: next.allotment.hours,
      tractor: next.allotment.tractor + tractorDividend,
      seeds: next.allotment.seeds + seedDividend,
      stalks: next.allotment.stalks + stalkDividend,
    });

    this.recomputeWindShadows();
    this.emit('seasonChanged', next.index);
    this.emit(
      'toast',
      `SEASON ${next.index}: ${next.name.toUpperCase()} — ${next.subtitle.toUpperCase()}`,
      `Wind shifts to ${next.windDir}. SCS & harvest grant: +${next.allotment.hours} Hrs, +${
        next.allotment.tractor + tractorDividend
      } Trac, +${next.allotment.seeds + seedDividend} Seeds, +${
        next.allotment.stalks + stalkDividend
      } Stalks.`,
      'good'
    );
    this.emit('stateChanged');
  }

  private endGame(won: boolean): void {
    this.screen = 'gameover';
    this.won = won;
    this.paused = true;
    this.emit('gameEnded', won);
    this.emit('stateChanged');
  }

  public getAverageFertility(): number {
    let sum = 0;
    for (const t of this.tiles) sum += t.topsoil;
    return Math.round(sum / TOTAL_TILES);
  }

  public getHardpanCount(): number {
    let count = 0;
    for (const t of this.tiles) {
      if (t.practice === 'hardpan') count++;
    }
    return count;
  }

  public getShelterbeltCount(): number {
    let count = 0;
    for (const t of this.tiles) {
      if (t.practice === 'trees') count++;
    }
    return count;
  }

  public getSnapshot(): GameStateSnapshot {
    const avgFertility = this.getAverageFertility();
    const hardpanCount = this.getHardpanCount();
    const shelterbeltCount = this.getShelterbeltCount();
    const season = this.currentSeason;
    const score = Math.max(0, avgFertility * 10 + shelterbeltCount * 25 - hardpanCount * 15);
    return {
      screen: this.screen,
      won: this.won,
      score,
      season: season.index,
      seasonName: `${season.name} • ${season.subtitle}`,
      seasonProgress: Math.min(1, this.seasonElapsed / season.duration),
      avgFertility,
      hardpanCount,
      shelterbeltCount,
      weather: this.activeWeather,
      windDir: season.windDir,
      windMph: this.currentWindMph,
      paused: this.paused,
      speed: this.speed,
      selectedTool: this.selectedTool,
      resources: { ...this.resources },
      player: { ...this.playerPos },
    };
  }
}
