import EventEmitter from 'eventemitter3';
import {
  GRID_COLS,
  GRID_ROWS,
  REPAIR_COST_BASE,
  SEASON_DURATION_SEC,
  SEASONS,
  STARTING_TREASURY,
  TELEGRAPH_NEXT,
  TOOL_COSTS,
  VICTORY_TARGETS,
  createInitialHubs,
  getColumnElevation,
  getTerrainType,
  isEscarpmentCol,
  isInitialTurnpike,
} from './config';
import { findBestFreightRoute, type RouteResult } from './pathfinding';
import { sound } from './audio';
import type {
  FloatingPop,
  FreightVehicle,
  GameSnapshot,
  GridTile,
  HubCity,
  Season,
  TelegraphLink,
  ToolId,
  TransportMode,
} from './types';

export interface SimEvents {
  stateChanged: (snapshot: GameSnapshot) => void;
  toast: (msg: string) => void;
  gridChanged: () => void;
  victory: (snapshot: GameSnapshot) => void;
}

export class GameSimulation extends EventEmitter<SimEvents> {
  public grid: GridTile[][] = [];
  public hubs: HubCity[] = [];
  public vehicles: FreightVehicle[] = [];
  public telegraphs: TelegraphLink[] = [];
  public pops: FloatingPop[] = [];

  public screen: 'title' | 'playing' | 'gameover' | 'victory' = 'title';
  public selectedTool: ToolId = 'canal';
  public treasury = STARTING_TREASURY;
  public score = 0;
  public year = 1825;
  public seasonIndex = 0;
  public seasonTimer = 0;

  public activeRatePerTon = 100;
  public activeTransitDays = 14;
  public dominantMode: TransportMode = 'wagon';
  public grainDelivered = 0;
  public stockpile = 20;
  public stockpileCap = 80;

  public lakeSteamboats = 0;
  public riverSteamboats = 0;
  public railUnlocked = false;
  public paused = false;
  public speed: 1 | 2 = 1;
  public sandboxMode = false;

  public hoveredTile: { col: number; row: number } | null = null;
  public activeChicagoRoute: RouteResult | null = null;
  public activeBuffaloRoute: RouteResult | null = null;
  public activeDetroitRoute: RouteResult | null = null;

  private nextVehicleId = 1;
  private nextPopId = 1;
  private spawnTimer = 0;
  private winterSaleTimer = 0;
  private saboteurTimer = 34;
  private winterWarned = false;
  private uiEmitTimer = 0;

  constructor() {
    super();
    this.reset('title');
  }

  get season(): Season {
    return SEASONS[this.seasonIndex];
  }

  get isWinter(): boolean {
    return this.season === 'Winter';
  }

  reset(initialScreen: 'title' | 'playing' = 'playing'): void {
    this.screen = initialScreen;
    this.selectedTool = 'canal';
    this.treasury = STARTING_TREASURY;
    this.score = 0;
    this.year = 1825;
    this.seasonIndex = 0;
    this.seasonTimer = 0;
    this.grainDelivered = 0;
    this.stockpile = 24;
    this.lakeSteamboats = 0;
    this.riverSteamboats = 0;
    this.railUnlocked = false;
    this.paused = false;
    this.speed = 1;
    this.sandboxMode = false;
    this.vehicles = [];
    this.telegraphs = [];
    this.pops = [];
    this.spawnTimer = 1.2;
    this.winterSaleTimer = 0;
    this.saboteurTimer = 36;
    this.winterWarned = false;

    this.hubs = createInitialHubs();
    this.grid = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      const row: GridTile[] = [];
      for (let c = 0; c < GRID_COLS; c++) {
        const terrain = getTerrainType(c, r);
        const elevation = getColumnElevation(c);
        const hub = this.hubs.find((h) => h.col === c && h.row === r) ?? null;
        row.push({
          col: c,
          row: r,
          terrain,
          elevation,
          isStepBorder: isEscarpmentCol(c) && terrain === 'land',
          hasTurnpike: isInitialTurnpike(c, r),
          hasCanal: false,
          hasLock: false,
          lockDamaged: false,
          lockGateOpen: 0,
          hasRail: false,
          hubId: hub ? hub.id : null,
        });
      }
      this.grid.push(row);
    }

    this.recomputeStockpileCap();
    this.recomputeRoutes();
    // Spawn 2 initial wagons so the map is immediately alive on title screen!
    this.spawnFreightVehicle('chicago');
    this.spawnFreightVehicle('buffalo');
    this.emit('gridChanged');
    this.emit('stateChanged', this.getSnapshot());
  }

  startGame(): void {
    if (this.screen === 'title') {
      this.screen = 'playing';
      this.paused = false;
      sound.initAndUnlock();
      this.emit('toast', 'Survey begun! Dig canals from Buffalo to Albany and place Locks on dashed steps.');
      this.emit('stateChanged', this.getSnapshot());
    }
  }

  continueSandbox(): void {
    this.sandboxMode = true;
    this.screen = 'playing';
    this.paused = false;
    this.emit('toast', 'Sandbox mode active — expand your rail & steam network across the continent!');
    this.emit('stateChanged', this.getSnapshot());
  }

  setTool(tool: ToolId): void {
    if (tool === 'rail' && !this.railUnlocked) {
      this.emit('toast', 'Railroad unlocks once freight drops ≤ $35/ton or by 1827!');
      return;
    }
    this.selectedTool = tool;
    this.emit('stateChanged', this.getSnapshot());
  }

  togglePause(): void {
    if (this.screen !== 'playing') return;
    this.paused = !this.paused;
    this.emit('stateChanged', this.getSnapshot());
  }

  toggleSpeed(): void {
    this.speed = this.speed === 1 ? 2 : 1;
    this.emit('stateChanged', this.getSnapshot());
  }

  getDamagedLock(): GridTile | null {
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (this.grid[r][c].hasLock && this.grid[r][c].lockDamaged) {
          return this.grid[r][c];
        }
      }
    }
    return null;
  }

  getRepairCost(): number {
    return this.telegraphs.length >= 2 ? Math.round(REPAIR_COST_BASE * 0.5) : REPAIR_COST_BASE;
  }

  repairDamagedLock(): boolean {
    const lock = this.getDamagedLock();
    if (!lock) return false;
    const cost = this.getRepairCost();
    if (this.treasury < cost) {
      this.emit('toast', `Need $${cost} to dispatch lock repair crew.`);
      return false;
    }
    this.treasury -= cost;
    lock.lockDamaged = false;
    sound.play('repair');
    this.addPop(lock.col, lock.row, 'Lock Repaired!', '#2E6B3E');
    this.recomputeRoutes();
    this.emit('gridChanged');
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  clickTile(col: number, row: number): boolean {
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return false;
    const tile = this.grid[row][col];

    // Clicking a damaged lock with ANY tool immediately repairs it for convenience!
    if (tile.hasLock && tile.lockDamaged) {
      return this.repairDamagedLock();
    }

    if (this.screen !== 'playing') return false;

    const tool = this.selectedTool;
    const cost = TOOL_COSTS[tool];

    if (tool === 'inspect') {
      const hub = tile.hubId ? this.hubs.find((h) => h.id === tile.hubId) : null;
      if (hub) {
        this.emit(
          'toast',
          `${hub.name} (Tier ${hub.tier}): Pop ${hub.population.toLocaleString()}, Rate $${hub.bestCostToNY}/t, Warehouses ${hub.warehouses}`
        );
      } else {
        this.emit(
          'toast',
          `Tile (${col},${row}) — Elev Tier ${tile.elevation}${tile.isStepBorder ? ' (Escarpment Step — needs Canal Lock)' : ''}`
        );
      }
      return true;
    }

    if (tool === 'canal') {
      if (tile.terrain !== 'land' || tile.hubId !== null) {
        this.emit('toast', 'Canals can only be dug on land tiles between hubs.');
        return false;
      }
      if (tile.hasCanal || tile.hasLock) {
        this.emit('toast', 'Canal already dug here.');
        return false;
      }
      if (this.treasury < cost) {
        this.emit('toast', `Insufficient treasury (need $${cost}).`);
        return false;
      }
      this.treasury -= cost;
      tile.hasCanal = true;
      sound.play('dig');
      this.addPop(col, row, `-$${cost}`, '#5C4B3B');
      if (tile.isStepBorder) {
        this.emit('toast', 'Elevation step! Upgrade this tile with a Canal Lock ($260) so barges can descend.');
      }
      this.recomputeRoutes();
      this.emit('gridChanged');
      this.emit('stateChanged', this.getSnapshot());
      return true;
    }

    if (tool === 'lock') {
      if (tile.terrain !== 'land' || tile.hubId !== null) {
        this.emit('toast', 'Place Canal Locks on land tiles along dashed elevation steps.');
        return false;
      }
      if (tile.hasLock) {
        this.emit('toast', 'Stepped wooden lock already built here.');
        return false;
      }
      if (!tile.isStepBorder) {
        this.emit('toast', 'Locks belong on dashed escarpment steps (columns 6, 10, or 13).');
        return false;
      }
      const discount = tile.hasCanal ? 80 : 0;
      const finalCost = cost - discount;
      if (this.treasury < finalCost) {
        this.emit('toast', `Insufficient treasury (need $${finalCost}).`);
        return false;
      }
      this.treasury -= finalCost;
      tile.hasCanal = true;
      tile.hasLock = true;
      tile.lockDamaged = false;
      sound.play('lock');
      this.addPop(col, row, 'Lock Built!', '#2E6B3E');
      this.recomputeRoutes();
      this.emit('gridChanged');
      this.emit('stateChanged', this.getSnapshot());
      return true;
    }

    if (tool === 'steamboat') {
      if (tile.terrain !== 'lake' && tile.terrain !== 'river') {
        this.emit('toast', 'Click Lake Erie (west) or the Hudson River (east) to deploy a Steamboat fleet.');
        return false;
      }
      const isRiver = tile.terrain === 'river';
      if (isRiver && this.riverSteamboats >= 2) {
        this.emit('toast', 'Hudson River already has maximum Steamboat fleets (2).');
        return false;
      }
      if (!isRiver && this.lakeSteamboats >= 2) {
        this.emit('toast', 'Great Lakes already have maximum Steamboat fleets (2).');
        return false;
      }
      if (this.treasury < cost) {
        this.emit('toast', `Insufficient treasury (need $${cost}).`);
        return false;
      }
      this.treasury -= cost;
      if (isRiver) {
        this.riverSteamboats++;
        this.emit('toast', 'Hudson River Steamboat fleet launched! Fast $8/t river transit active.');
      } else {
        this.lakeSteamboats++;
        this.emit('toast', 'Lake Erie Steamboat fleet launched! Chicago & Detroit link to Buffalo at $8/t.');
      }
      sound.play('steamboat');
      this.addPop(col, row, 'Steamboat!', '#4A6B82');
      this.recomputeRoutes();
      this.spawnFreightVehicle(isRiver ? 'albany' : 'chicago');
      this.emit('gridChanged');
      this.emit('stateChanged', this.getSnapshot());
      return true;
    }

    if (tool === 'warehouse') {
      // Find hub on tile or adjacent (Manhattan distance <= 1)
      const hub = this.hubs.find(
        (h) => Math.abs(h.col - col) + Math.abs(h.row - row) <= 1
      );
      if (!hub) {
        this.emit('toast', 'Build Stone Warehouses on or beside a hub city.');
        return false;
      }
      if (hub.warehouses >= 3) {
        this.emit('toast', `${hub.name} already has maximum stone warehouses (3).`);
        return false;
      }
      if (this.treasury < cost) {
        this.emit('toast', `Insufficient treasury (need $${cost}).`);
        return false;
      }
      this.treasury -= cost;
      hub.warehouses++;
      this.recomputeStockpileCap();
      sound.play('repair');
      this.addPop(hub.col, hub.row, '+120t Storage', '#9B651D');
      this.emit('toast', `Stone Warehouse built in ${hub.name}! Winter stockpile cap now ${this.stockpileCap}t.`);
      this.emit('gridChanged');
      this.emit('stateChanged', this.getSnapshot());
      return true;
    }

    if (tool === 'telegraph') {
      // Find nearest hub within distance 1
      const hub = this.hubs.find(
        (h) => Math.abs(h.col - col) + Math.abs(h.row - row) <= 1 && TELEGRAPH_NEXT[h.id] !== null
      );
      if (!hub) {
        this.emit('toast', 'Click an inland hub (Chicago, Detroit, Buffalo, Syracuse, or Albany) to string Telegraph east.');
        return false;
      }
      if (hub.telegraphEast) {
        this.emit('toast', `${hub.name} already wired with Morse telegraph east.`);
        return false;
      }
      if (this.treasury < cost) {
        this.emit('toast', `Insufficient treasury (need $${cost}).`);
        return false;
      }
      const targetId = TELEGRAPH_NEXT[hub.id]!;
      const targetHub = this.hubs.find((h) => h.id === targetId)!;
      this.treasury -= cost;
      hub.telegraphEast = true;
      this.telegraphs.push({
        fromHubId: hub.id,
        toHubId: targetHub.id,
        zapTimer: 0.4,
        zapProgress: 0,
      });
      sound.play('telegraph');
      this.addPop(hub.col, hub.row, 'Morse Line!', '#C88A36');
      this.emit('toast', `Telegraph strung: ${hub.name} → ${targetHub.name}! Market intelligence & alerts boosted.`);
      this.emit('gridChanged');
      this.emit('stateChanged', this.getSnapshot());
      return true;
    }

    if (tool === 'rail') {
      if (!this.railUnlocked) {
        this.emit('toast', 'Railroad unlocks once freight rate drops ≤ $35/t or in Year 1827.');
        return false;
      }
      if (tile.terrain !== 'land' || tile.hubId !== null) {
        this.emit('toast', 'Lay Railroad tracks on land tiles.');
        return false;
      }
      if (tile.hasRail) {
        this.emit('toast', 'Railroad already laid here.');
        return false;
      }
      if (this.treasury < cost) {
        this.emit('toast', `Insufficient treasury (need $${cost}).`);
        return false;
      }
      this.treasury -= cost;
      tile.hasRail = true;
      sound.play('steamboat', { volume: 0.5 });
      this.addPop(col, row, 'Rail Laid!', '#2B2118');
      this.recomputeRoutes();
      this.emit('gridChanged');
      this.emit('stateChanged', this.getSnapshot());
      return true;
    }

    return false;
  }

  recomputeStockpileCap(): void {
    const totalWh = this.hubs.reduce((sum, h) => sum + h.warehouses, 0);
    this.stockpileCap = 40 + totalWh * 120;
    if (this.stockpile > this.stockpileCap) {
      this.stockpile = this.stockpileCap;
    }
  }

  recomputeRoutes(): void {
    const ny = this.hubs.find((h) => h.id === 'newyork')!;
    const winter = this.isWinter;

    for (const hub of this.hubs) {
      if (hub.id === 'newyork') {
        hub.bestCostToNY = 0;
        hub.bestDaysToNY = 0;
        continue;
      }
      const res = findBestFreightRoute(
        this.grid,
        hub.col,
        hub.row,
        ny.col,
        ny.row,
        this.lakeSteamboats,
        this.riverSteamboats,
        winter
      );
      hub.bestCostToNY = res.costPerTon;
      hub.bestDaysToNY = res.transitDays;

      if (hub.id === 'chicago') this.activeChicagoRoute = res;
      if (hub.id === 'buffalo') this.activeBuffaloRoute = res;
      if (hub.id === 'detroit') this.activeDetroitRoute = res;
    }

    // Active corridor rate reflects Chicago -> NY (or non-winter structural rate when checking progress)
    const chicagoRoute = findBestFreightRoute(
      this.grid,
      1,
      4,
      ny.col,
      ny.row,
      this.lakeSteamboats,
      this.riverSteamboats,
      false
    );
    this.activeRatePerTon = chicagoRoute.costPerTon;
    this.activeTransitDays = chicagoRoute.transitDays;
    this.dominantMode = chicagoRoute.dominantMode;

    // Unlock Railroad when freight drops <= $35/t or Year >= 1827
    if (!this.railUnlocked && (this.activeRatePerTon <= 35 || this.year >= 1827)) {
      this.railUnlocked = true;
      this.emit('toast', 'Iron Horse Unlocked! You can now build all-weather Railroad tracks ($450).');
      sound.play('boom', { volume: 0.55 });
    }
  }

  private spawnFreightVehicle(originId: string): void {
    if (this.vehicles.length >= 14) return;
    const ny = this.hubs.find((h) => h.id === 'newyork')!;
    const origin = this.hubs.find((h) => h.id === originId);
    if (!origin) return;

    const route = findBestFreightRoute(
      this.grid,
      origin.col,
      origin.row,
      ny.col,
      ny.row,
      this.lakeSteamboats,
      this.riverSteamboats,
      this.isWinter
    );
    if (!route.found || route.path.length < 2) return;

    const firstMode = route.path[1].mode;
    // Higher cargo volume when freight costs drop!
    const volumeScale = Math.max(1, Math.min(5, Math.round(100 / Math.max(10, route.costPerTon))));
    const cargoTons = 8 + volumeScale * 5;

    this.vehicles.push({
      id: this.nextVehicleId++,
      mode: firstMode,
      originHubId: origin.id,
      path: route.path,
      stepIndex: 0,
      progress: 0,
      lockWaitTimer: 0,
      cargoTons,
      ratePerTon: route.costPerTon,
      x: origin.col,
      y: origin.row,
      angle: 0,
      frozen: false,
    });
  }

  private addPop(col: number, row: number, text: string, color: string): void {
    this.pops.push({
      id: this.nextPopId++,
      col,
      row,
      text,
      color,
      age: 0,
      duration: 1.4,
    });
  }

  step(rawDt: number): void {
    const dt = Math.min(0.1, rawDt) * (this.screen === 'playing' ? this.speed : 1);

    // Animate telegraph zaps & lock gates even on title screen
    for (const link of this.telegraphs) {
      link.zapTimer -= dt;
      if (link.zapTimer <= 0) {
        link.zapProgress += dt * 1.4;
        if (link.zapProgress >= 1) {
          link.zapProgress = 0;
          link.zapTimer = 1.6 + Math.random() * 1.8;
        }
      }
    }

    // Animate floating pops
    for (let i = this.pops.length - 1; i >= 0; i--) {
      this.pops[i].age += dt;
      if (this.pops[i].age >= this.pops[i].duration) {
        this.pops.splice(i, 1);
      }
    }

    // Relax lock gates toward closed when no barge is waiting
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        if (t.hasLock && t.lockGateOpen > 0) {
          t.lockGateOpen = Math.max(0, t.lockGateOpen - dt * 1.1);
        }
      }
    }

    if (this.paused) return;

    // On title screen, just keep ambient wagons moving slowly
    if (this.screen === 'title') {
      this.updateVehicles(dt * 0.6, true);
      return;
    }

    if (this.screen !== 'playing') return;

    // 1. Seasonal Clock
    this.seasonTimer += dt;
    if (!this.winterWarned && this.season === 'Fall' && this.seasonTimer >= (this.telegraphs.length > 0 ? 8 : 13)) {
      this.winterWarned = true;
      this.emit(
        'toast',
        this.telegraphs.length > 0
          ? 'Telegraph Dispatch: Winter freeze approaching! Stockpile grain in Stone Warehouses.'
          : 'Winter frost approaching soon — waterways will freeze!'
      );
    }

    if (this.seasonTimer >= SEASON_DURATION_SEC) {
      this.seasonTimer -= SEASON_DURATION_SEC;
      this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
      if (this.seasonIndex === 0) {
        this.year++;
        this.winterWarned = false;
      }
      this.recomputeRoutes();
      if (this.isWinter) {
        sound.play('alert', { volume: 0.45 });
        this.emit('toast', `Winter ${this.year}: Canals & lakes frozen! Selling stockpiled grain (+35% winter price).`);
      } else if (this.season === 'Spring') {
        this.emit('toast', `Spring ${this.year}: Ice melts! Canal barges & steamboats resume full traffic.`);
      }
      this.emit('gridChanged');
    }

    // 2. Winter Warehouse Stockpile Sales
    if (this.isWinter && this.stockpile > 0) {
      this.winterSaleTimer += dt;
      if (this.winterSaleTimer >= 2.2) {
        this.winterSaleTimer = 0;
        const sold = Math.min(this.stockpile, 16);
        this.stockpile -= sold;
        const telegraphBonus = 1 + this.telegraphs.length * 0.06;
        const revenue = Math.round(sold * 7.5 * 1.35 * telegraphBonus);
        this.treasury += revenue;
        this.grainDelivered += sold;
        this.score += revenue;
        sound.play('coin', { volume: 0.45 });
        this.addPop(14, 7, `+$${revenue} (Winter)`, '#2E6B3E');
      }
    }

    // 3. Rival Toll Saboteurs (only if at least 1 undamaged lock exists and not winter)
    if (!this.isWinter) {
      const locks: GridTile[] = [];
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          if (this.grid[r][c].hasLock && !this.grid[r][c].lockDamaged) {
            locks.push(this.grid[r][c]);
          }
        }
      }
      if (locks.length > 0 && !this.getDamagedLock()) {
        this.saboteurTimer -= dt;
        if (this.saboteurTimer <= 0) {
          this.saboteurTimer = 38 + Math.random() * 14;
          const target = locks[Math.floor(Math.random() * locks.length)];
          target.lockDamaged = true;
          sound.play('alert');
          this.addPop(target.col, target.row, 'Sabotaged!', '#9E3329');
          this.emit(
            'toast',
            this.telegraphs.length > 0
              ? `Telegraph Warning! Rival turnpike saboteurs jammed Lock (${target.col},${target.row}). Repair half-price!`
              : `Rival turnpike saboteurs damaged a Canal Lock! Click it to repair ($${this.getRepairCost()}).`
          );
          this.recomputeRoutes();
          this.emit('gridChanged');
        }
      }
    }

    // 4. Spawn Freight Vehicles
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      // Lower freight costs stimulate booming shipment frequency!
      const rateFactor = Math.max(0.45, this.activeRatePerTon / 100);
      this.spawnTimer = 1.9 + rateFactor * 2.4;
      const origins = ['chicago', 'detroit', 'buffalo'];
      const pick = origins[Math.floor(Math.random() * origins.length)];
      this.spawnFreightVehicle(pick);
    }

    // 5. Update Vehicles
    this.updateVehicles(dt, false);

    // 6. Check Victory
    if (!this.sandboxMode && this.checkVictory()) {
      this.screen = 'victory';
      this.paused = true;
      sound.play('boom');
      this.emit('victory', this.getSnapshot());
    }

    // 7. Throttled HUD refresh
    this.uiEmitTimer += dt;
    if (this.uiEmitTimer >= 0.2) {
      this.uiEmitTimer = 0;
      this.emit('stateChanged', this.getSnapshot());
    }
  }

  private updateVehicles(dt: number, ambientOnly: boolean): void {
    const modeSpeeds: Record<TransportMode, number> = {
      wagon: 0.72,
      canal: 1.55,
      steamboat: 2.15,
      rail: 2.85,
    };

    for (let i = this.vehicles.length - 1; i >= 0; i--) {
      const v = this.vehicles[i];
      const nextStep = v.path[v.stepIndex + 1];
      if (!nextStep) {
        if (!ambientOnly) {
          this.onVehicleArrived(v);
        } else {
          // Loop ambient vehicle on title screen
          v.stepIndex = 0;
          v.progress = 0;
          continue;
        }
        this.vehicles.splice(i, 1);
        continue;
      }

      v.mode = nextStep.mode;
      const tile = this.grid[nextStep.row][nextStep.col];

      // Freeze waterborne vehicles in Winter
      if (this.isWinter && (v.mode === 'canal' || v.mode === 'steamboat')) {
        v.frozen = true;
        continue;
      }
      v.frozen = false;

      // Pause briefly at wooden canal locks as gates open/close
      if (v.lockWaitTimer > 0) {
        v.lockWaitTimer -= dt;
        const curTile = this.grid[v.path[v.stepIndex].row][v.path[v.stepIndex].col];
        if (curTile.hasLock) {
          curTile.lockGateOpen = Math.min(1, curTile.lockGateOpen + dt * 2.6);
        }
        continue;
      }

      // If approaching a damaged lock, stall until repaired
      if (v.mode === 'canal' && tile.hasLock && tile.lockDamaged) {
        continue;
      }

      const spd = modeSpeeds[v.mode];
      v.progress += dt * spd;
      const from = v.path[v.stepIndex];
      const dx = nextStep.col - from.col;
      const dy = nextStep.row - from.row;
      v.angle = Math.atan2(dy, dx);

      if (v.progress >= 1) {
        v.progress -= 1;
        v.stepIndex++;
        v.x = nextStep.col;
        v.y = nextStep.row;

        // If we just entered a Canal Lock, pause for gate cycle!
        if (v.mode === 'canal' && tile.hasLock) {
          v.lockWaitTimer = 0.75;
          tile.lockGateOpen = 1;
          if (!ambientOnly) {
            sound.play('lock', { volume: 0.25 });
          }
        }
      } else {
        v.x = from.col + dx * v.progress;
        v.y = from.row + dy * v.progress;
      }
    }
  }

  private onVehicleArrived(v: FreightVehicle): void {
    const telegraphMult = 1 + this.telegraphs.length * 0.06;
    // Lower freight costs mean dramatically higher margin & farmer surplus!
    const marginPerTon = Math.max(3.5, (120 - v.ratePerTon) * 0.14);
    const revenue = Math.round(v.cargoTons * marginPerTon * telegraphMult);

    this.treasury += revenue;
    this.grainDelivered += v.cargoTons;
    this.score += revenue;

    // Automatically stockpile 25% of non-winter grain into warehouses up to cap
    if (!this.isWinter && this.stockpile < this.stockpileCap) {
      const stored = Math.min(this.stockpileCap - this.stockpile, Math.round(v.cargoTons * 0.35));
      this.stockpile += stored;
    }

    sound.play('coin', { volume: 0.38 });
    this.addPop(14, 7, `+$${revenue}`, '#2E6B3E');

    // Grow origin & intermediate inland hubs along the vehicle's path!
    const touchedHubIds = new Set<string>();
    touchedHubIds.add(v.originHubId);
    for (const step of v.path) {
      const hid = this.grid[step.row][step.col].hubId;
      if (hid && hid !== 'newyork') touchedHubIds.add(hid);
    }

    for (const hid of touchedHubIds) {
      const hub = this.hubs.find((h) => h.id === hid);
      if (!hub || hub.role === 'atlantic') continue;
      hub.grainDelivered += Math.round(v.cargoTons * 0.5);
      // Booming population accelerates strongly when freight cost drops!
      const growthFactor = v.ratePerTon <= 20 ? 18 : v.ratePerTon <= 45 ? 8 : 2;
      hub.population += v.cargoTons * growthFactor;

      const prevTier = hub.tier;
      if (hub.tier === 1 && hub.grainDelivered >= 38 && hub.bestCostToNY <= 45) {
        hub.tier = 2;
      } else if (hub.tier === 2 && hub.grainDelivered >= 110 && hub.bestCostToNY <= 20) {
        hub.tier = 3;
      }

      if (hub.tier > prevTier) {
        sound.play('boom');
        this.addPop(hub.col, hub.row, `${hub.name} Booms!`, '#C88A36');
        this.emit(
          'toast',
          `${hub.name} boomed to Tier ${hub.tier} (${hub.tier === 2 ? 'Canal Boomtown' : 'Bustling Metropolis'})!`
        );
        this.emit('gridChanged');
      }
    }
  }

  getBoomedHubCount(): number {
    return this.hubs.filter((h) => h.role !== 'atlantic' && h.tier >= 2).length;
  }

  checkVictory(): boolean {
    return (
      this.activeRatePerTon <= VICTORY_TARGETS.maxFreightRate &&
      this.getBoomedHubCount() >= VICTORY_TARGETS.minBoomedHubs &&
      this.grainDelivered >= VICTORY_TARGETS.minGrainDelivered
    );
  }

  getSnapshot(): GameSnapshot {
    const damaged = this.getDamagedLock();
    return {
      screen: this.screen,
      treasury: this.treasury,
      score: this.score,
      year: this.year,
      season: this.season,
      seasonProgress: this.seasonTimer / SEASON_DURATION_SEC,
      activeRatePerTon: this.activeRatePerTon,
      activeTransitDays: this.activeTransitDays,
      dominantMode: this.dominantMode,
      grainDelivered: this.grainDelivered,
      stockpile: this.stockpile,
      stockpileCap: this.stockpileCap,
      boomedHubs: this.getBoomedHubCount(),
      lakeSteamboats: this.lakeSteamboats,
      riverSteamboats: this.riverSteamboats,
      railUnlocked: this.railUnlocked,
      telegraphCount: this.telegraphs.length,
      damagedLock: damaged ? { col: damaged.col, row: damaged.row } : null,
      paused: this.paused,
      speed: this.speed,
      sandboxMode: this.sandboxMode,
    };
  }
}
