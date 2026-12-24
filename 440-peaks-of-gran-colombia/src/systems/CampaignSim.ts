import EventEmitter from 'eventemitter3';
import {
  BRACE_HAZARD_COST,
  CITIES,
  COALITION_COSTS,
  DECREES,
  ENVOY_COST,
  INITIAL_REGIONS,
  ROUTES,
} from '../data/campaignData';
import {
  ActiveHazard,
  CityId,
  CityState,
  CoalitionType,
  ColumnUnit,
  ConstitutionalDecree,
  GameSnapshot,
  HazardType,
  RegionId,
  RegionState,
  RouteDef,
  ScreenMode,
} from '../types';

export interface SimEvents {
  state_change: () => void;
  liberate: (payload: { cityId: CityId; region: RegionId; nx: number; ny: number }) => void;
  skirmish: (payload: { cityId: CityId; nx: number; ny: number; won: boolean }) => void;
  march: (payload: { column: ColumnUnit }) => void;
  envoy: (payload: { region: RegionId; cityId: CityId; nx: number; ny: number }) => void;
  hazard: (payload: { hazard: ActiveHazard; route: RouteDef }) => void;
  brace: (payload: { columnId: string }) => void;
  decree_ready: (payload: { decree: ConstitutionalDecree }) => void;
  decree_signed: (payload: { choice: 'federal' | 'centralized'; title: string }) => void;
  uprising: (payload: { cityId: CityId; region: RegionId }) => void;
  toast: (message: string) => void;
  gameover: (payload: { victory: boolean; reason: string }) => void;
}

export class CampaignSim extends EventEmitter<SimEvents> {
  public screen: ScreenMode = 'title';
  public year = 1810.0;
  public supply = 125;
  public cohesion = 80;
  public score = 0;
  public paused = false;
  public speed: 1 | 2 = 1;
  public victory = false;
  public endReason = '';
  public federalBalance = 0; // positive = federal, negative = centralized
  public supplyRateMult = 1.0;
  public combatMult = 1.0;

  public cities: Record<CityId, CityState> = {} as Record<CityId, CityState>;
  public regions: Record<RegionId, RegionState> = {} as Record<RegionId, RegionState>;
  public columns: ColumnUnit[] = [];
  public hazards: ActiveHazard[] = [];
  public selectedCityId: CityId = 'caracas';
  public pendingDecree: ConstitutionalDecree | null = null;

  private decreeIndex = 0;
  private nextId = 1;
  private hazardTimer = 8.5;
  private royalistTimer = 16.0;
  private stateEmitAccum = 0;
  private rngState = 18100720;

  constructor() {
    super();
    this.reset('title');
  }

  private rand(): number {
    // Deterministic Mulberry32-style step
    let t = (this.rngState += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  public reset(targetScreen: ScreenMode = 'playing'): void {
    this.screen = targetScreen;
    this.year = 1810.0;
    this.supply = 125;
    this.cohesion = 80;
    this.score = 0;
    this.paused = false;
    this.speed = 1;
    this.victory = false;
    this.endReason = '';
    this.federalBalance = 0;
    this.supplyRateMult = 1.0;
    this.combatMult = 1.0;
    this.columns = [];
    this.hazards = [];
    this.selectedCityId = 'caracas';
    this.pendingDecree = null;
    this.decreeIndex = 0;
    this.nextId = 1;
    this.hazardTimer = 7.0;
    this.royalistTimer = 18.0;
    this.rngState = 18100720;

    this.cities = {} as Record<CityId, CityState>;
    for (const def of CITIES) {
      this.cities[def.id] = {
        ...def,
        owner: def.initialOwner,
        garrison: def.initialGarrison,
        skirmishTimer: 0,
        inkPulse: 0,
      };
    }

    this.regions = {} as Record<RegionId, RegionState>;
    for (const key of Object.keys(INITIAL_REGIONS) as RegionId[]) {
      const r = INITIAL_REGIONS[key];
      this.regions[key] = {
        ...r,
        coalitions: { ...r.coalitions },
      };
    }

    // Immediate frontline skirmish in the Venezuelan valleys!
    // A vanguard column is already marching from Caracas toward Angostura,
    // while Angostura is actively contested so gameplay feels alive immediately.
    this.cities.angostura.skirmishTimer = 2.6;
    const openingRoute = this.findRoute('caracas', 'angostura');
    if (openingRoute) {
      this.columns.push({
        id: `col_${this.nextId++}`,
        faction: 'republic',
        from: 'caracas',
        to: 'angostura',
        routeId: openingRoute.id,
        progress: 0.35,
        duration: openingRoute.travelTime,
        strength: 46,
        supply: 100,
        maxSupply: 100,
        hazardHit: null,
        braced: false,
      });
    }

    // Spawn an early blizzard on Páramo de Pisba so high-altitude hazards are immediately visible
    const pisba = ROUTES.find((r) => r.id === 'angostura-tunja');
    if (pisba) {
      this.hazards.push({
        id: `haz_${this.nextId++}`,
        routeId: pisba.id,
        type: 'blizzard',
        remaining: 18,
        duration: 18,
      });
    }

    this.emit('state_change');
  }

  public startCampaign(): void {
    if (this.screen === 'playing') return;
    this.reset('playing');
    this.emit('toast', '1810: Frontline vanguard engages in the Orinoco valley!');
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emit('state_change');
  }

  public setSpeed(s: 1 | 2): void {
    this.speed = s;
    this.paused = false;
    this.emit('state_change');
  }

  public selectCity(id: CityId): void {
    if (!this.cities[id]) return;
    this.selectedCityId = id;
    this.emit('state_change');
  }

  public getConnectedRoutes(cityId: CityId): RouteDef[] {
    return ROUTES.filter((r) => r.from === cityId || r.to === cityId);
  }

  public findRoute(a: CityId, b: CityId): RouteDef | undefined {
    return ROUTES.find(
      (r) => (r.from === a && r.to === b) || (r.from === b && r.to === a)
    );
  }

  public dispatchColumn(from: CityId, to: CityId): boolean {
    if (this.screen !== 'playing') return false;
    const origin = this.cities[from];
    const dest = this.cities[to];
    const route = this.findRoute(from, to);
    if (!origin || !dest || !route) return false;
    if (origin.owner !== 'republic') return false;
    if (origin.garrison < 18) {
      this.emit('toast', `${origin.name} garrison is too low to march.`);
      return false;
    }

    const region = this.regions[origin.region];
    const effectiveCost = region.coalitions.indigenous
      ? Math.round(route.supplyCost * 0.78)
      : route.supplyCost;

    if (this.supply < effectiveCost) {
      this.emit('toast', `Need ${effectiveCost} Supply to cross ${route.name}.`);
      return false;
    }

    this.supply -= effectiveCost;
    const sendStrength = Math.max(16, Math.round(origin.garrison * 0.62));
    origin.garrison = Math.max(12, origin.garrison - Math.round(sendStrength * 0.55));

    const mestizoBonus = region.coalitions.mestizo ? 1.18 : 1.0;
    const finalStrength = Math.round(sendStrength * this.combatMult * mestizoBonus);

    const duration =
      route.terrain === 'cliff_shortcut'
        ? route.travelTime * 0.88
        : route.travelTime;

    const column: ColumnUnit = {
      id: `col_${this.nextId++}`,
      faction: 'republic',
      from,
      to,
      routeId: route.id,
      progress: 0,
      duration,
      strength: finalStrength,
      supply: 100,
      maxSupply: 100,
      hazardHit: null,
      braced: false,
    };

    this.columns.push(column);
    this.emit('march', { column });
    this.emit('toast', `Column dispatched along ${route.name} to ${dest.name}.`);
    this.emit('state_change');
    return true;
  }

  public rallyCoalition(regionId: RegionId, type: CoalitionType): boolean {
    if (this.screen !== 'playing') return false;
    const region = this.regions[regionId];
    if (!region || region.coalitions[type]) return false;

    // Must hold at least one city in that region
    const hasCity = Object.values(this.cities).some(
      (c) => c.region === regionId && c.owner === 'republic'
    );
    if (!hasCity) {
      this.emit('toast', `Liberate a city in ${region.name} first.`);
      return false;
    }

    const cost = COALITION_COSTS[type];
    if (this.supply < cost) {
      this.emit('toast', `Need ${cost} Supply to rally ${type} coalition.`);
      return false;
    }

    this.supply -= cost;
    region.coalitions[type] = true;
    region.unrest = Math.max(0, region.unrest - 16);
    this.cohesion = Math.min(100, this.cohesion + 5);
    this.score += 180;

    // Trigger ink pulse on a liberated city in that region
    const repCity = Object.values(this.cities).find(
      (c) => c.region === regionId && c.owner === 'republic'
    );
    if (repCity) {
      repCity.inkPulse = 1.0;
      this.emit('envoy', {
        region: regionId,
        cityId: repCity.id,
        nx: repCity.nx,
        ny: repCity.ny,
      });
    }

    const labels: Record<CoalitionType, string> = {
      creole: 'Creole Assembly (+Supply)',
      mestizo: 'Mestizo Militia (+Combat)',
      indigenous: 'Indigenous Guides (-Mountain Attrition)',
    };
    this.emit('toast', `${region.name}: ${labels[type]} rallied!`);
    this.emit('state_change');
    return true;
  }

  public sendEnvoy(regionId: RegionId): boolean {
    if (this.screen !== 'playing') return false;
    const region = this.regions[regionId];
    if (!region || region.envoyCooldown > 0) return false;
    if (this.supply < ENVOY_COST) {
      this.emit('toast', `Need ${ENVOY_COST} Supply to dispatch a diplomatic envoy.`);
      return false;
    }

    this.supply -= ENVOY_COST;
    region.envoyCooldown = 14;
    region.unrest = Math.max(0, region.unrest - 26);
    this.cohesion = Math.min(100, this.cohesion + 6);
    this.score += 120;

    // If a city in this region is in rebel uprising, envoy calms it back to republic
    const rebelCity = Object.values(this.cities).find(
      (c) => c.region === regionId && c.owner === 'rebel'
    );
    if (rebelCity) {
      rebelCity.owner = 'republic';
      rebelCity.garrison = Math.max(30, rebelCity.garrison);
      rebelCity.inkPulse = 1.0;
      this.emit('liberate', {
        cityId: rebelCity.id,
        region: regionId,
        nx: rebelCity.nx,
        ny: rebelCity.ny,
      });
      this.emit('toast', `Envoy negotiated peace in ${rebelCity.name}!`);
    } else {
      const targetCity =
        Object.values(this.cities).find(
          (c) => c.region === regionId && c.owner === 'republic'
        ) ?? Object.values(this.cities).find((c) => c.region === regionId);
      if (targetCity) {
        targetCity.inkPulse = 1.0;
        this.emit('envoy', {
          region: regionId,
          cityId: targetCity.id,
          nx: targetCity.nx,
          ny: targetCity.ny,
        });
      }
      this.emit('toast', `Diplomatic envoy calms ${region.name} (-26 Unrest).`);
    }

    this.emit('state_change');
    return true;
  }

  public getThreatenedColumn(): ColumnUnit | undefined {
    return this.columns.find(
      (c) => c.faction === 'republic' && c.hazardHit !== null && !c.braced
    );
  }

  public braceHazard(): boolean {
    if (this.screen !== 'playing') return false;
    const col = this.getThreatenedColumn();
    if (!col) return false;
    if (this.supply < BRACE_HAZARD_COST) {
      this.emit('toast', `Need ${BRACE_HAZARD_COST} Supply to guide column.`);
      return false;
    }

    this.supply -= BRACE_HAZARD_COST;
    col.braced = true;
    col.hazardHit = null;
    col.supply = Math.min(col.maxSupply, col.supply + 30);
    this.score += 90;
    this.emit('brace', { columnId: col.id });
    this.emit('toast', 'Mountain guides shielded the column from attrition!');
    this.emit('state_change');
    return true;
  }

  public chooseDecree(choice: 'federal' | 'centralized'): boolean {
    if (!this.pendingDecree) return false;
    const decree = this.pendingDecree;
    const opt = choice === 'federal' ? decree.federal : decree.centralized;

    this.cohesion = Math.max(0, Math.min(100, this.cohesion + opt.cohesionDelta));
    this.supply = Math.max(0, this.supply + opt.supplyDelta);
    this.supplyRateMult = Math.max(0.65, this.supplyRateMult + opt.supplyRateBonus);
    this.combatMult = Math.max(0.8, this.combatMult + opt.combatBonus);
    this.federalBalance += opt.federalShift;

    for (const r of Object.values(this.regions)) {
      const scaledDelta =
        opt.unrestDelta > 0
          ? Math.round(opt.unrestDelta * r.mountainIsolation)
          : opt.unrestDelta;
      r.unrest = Math.max(0, Math.min(100, r.unrest + scaledDelta));
    }

    // Visual ink wash across all liberated capitals
    for (const c of Object.values(this.cities)) {
      if (c.owner === 'republic') {
        c.inkPulse = 1.0;
      }
    }

    this.score += 250;
    this.pendingDecree = null;
    this.paused = false;
    this.emit('decree_signed', { choice, title: opt.title });
    this.emit('toast', `Signed: ${opt.title}`);
    this.emit('state_change');
    return true;
  }

  public step(rawDt: number): void {
    if (this.screen !== 'playing' || this.paused || this.pendingDecree) return;

    const dt = Math.min(rawDt, 0.1) * this.speed;

    // 1. Advance historical year (1810 -> 1830 over ~5.5 minutes at 1x)
    this.year += dt * 0.062;

    // 2. Supply income, garrison recovery, and ink/skirmish decay
    let supplyPerSec = 0;
    let liberatedCount = 0;

    for (const city of Object.values(this.cities)) {
      if (city.skirmishTimer > 0) {
        city.skirmishTimer = Math.max(0, city.skirmishTimer - dt);
      }
      if (city.inkPulse > 0) {
        city.inkPulse = Math.max(0, city.inkPulse - dt * 0.65);
      }

      if (city.owner === 'republic') {
        liberatedCount++;
        const reg = this.regions[city.region];
        const creoleBonus = reg.coalitions.creole ? 1.35 : 1.0;
        const isolationPenalty =
          this.federalBalance < 0 ? 1 / (1 + reg.mountainIsolation * 0.14) : 1.0;
        supplyPerSec += city.supplyYield * 0.44 * creoleBonus * isolationPenalty;

        // Garrison slowly replenishes up to 75
        if (city.garrison < 75) {
          city.garrison = Math.min(75, city.garrison + dt * 2.4);
        }
      } else if (city.owner === 'royalist') {
        // Royalists slowly fortify up to initial garrison
        if (city.garrison < city.initialGarrison) {
          city.garrison = Math.min(city.initialGarrison, city.garrison + dt * 0.85);
        }
      }
    }

    this.supply = Math.min(450, this.supply + supplyPerSec * this.supplyRateMult * dt);

    // 3. Regional unrest & cohesion dynamics
    let highUnrestRegions = 0;
    for (const region of Object.values(this.regions)) {
      if (region.envoyCooldown > 0) {
        region.envoyCooldown = Math.max(0, region.envoyCooldown - dt);
      }

      const holdsRegion = Object.values(this.cities).some(
        (c) => c.region === region.id && c.owner === 'republic'
      );
      if (!holdsRegion) continue;

      // Mountain isolation slowly raises unrest if centralized or lacking coalitions
      const coalitionCount =
        (region.coalitions.creole ? 1 : 0) +
        (region.coalitions.mestizo ? 1 : 0) +
        (region.coalitions.indigenous ? 1 : 0);

      const centralPressure = this.federalBalance < 0 ? Math.abs(this.federalBalance) * 0.55 : -this.federalBalance * 0.25;
      const unrestRate =
        (region.mountainIsolation * 0.65 + centralPressure - coalitionCount * 0.45) * dt;

      region.unrest = Math.max(0, Math.min(100, region.unrest + unrestRate));

      if (region.unrest >= 65) {
        highUnrestRegions++;
      }

      // Rival General Uprising if unrest hits 92+
      if (region.unrest >= 92) {
        const candidate = Object.values(this.cities).find(
          (c) => c.region === region.id && c.owner === 'republic' && c.id !== 'caracas'
        );
        if (candidate) {
          candidate.owner = 'rebel';
          candidate.garrison = 36;
          candidate.skirmishTimer = 2.0;
          region.unrest = 64;
          this.cohesion = Math.max(0, this.cohesion - 10);
          this.emit('uprising', { cityId: candidate.id, region: region.id });
          this.emit(
            'toast',
            `Rival General Uprising in ${candidate.name}! Send an Envoy or Column!`
          );
        }
      }
    }

    // Cohesion drifts based on unrest & federation balance
    if (highUnrestRegions > 0) {
      this.cohesion = Math.max(0, this.cohesion - highUnrestRegions * 1.15 * dt);
    } else if (this.cohesion < 92) {
      this.cohesion = Math.min(92, this.cohesion + 0.45 * dt);
    }

    // 4. Hazards lifecycle
    this.hazardTimer -= dt;
    if (this.hazardTimer <= 0) {
      this.hazardTimer = 11 + this.rand() * 8;
      if (this.hazards.length < 3) {
        const idx = Math.floor(this.rand() * ROUTES.length);
        const route = ROUTES[idx];
        const exists = this.hazards.some((h) => h.routeId === route.id);
        if (!exists) {
          const hazard: ActiveHazard = {
            id: `haz_${this.nextId++}`,
            routeId: route.id,
            type: route.hazardRisk,
            remaining: 16,
            duration: 16,
          };
          this.hazards.push(hazard);
          this.emit('hazard', { hazard, route });
        }
      }
    }

    for (let i = this.hazards.length - 1; i >= 0; i--) {
      this.hazards[i].remaining -= dt;
      if (this.hazards[i].remaining <= 0) {
        this.hazards.splice(i, 1);
      }
    }

    // 5. Royalist counter-march AI
    this.royalistTimer -= dt;
    if (this.royalistTimer <= 0) {
      this.royalistTimer = 22 + this.rand() * 10;
      this.tryRoyalistCounterMarch();
    }

    // 6. Advance marching columns
    for (let i = this.columns.length - 1; i >= 0; i--) {
      const col = this.columns[i];
      const activeHaz = this.hazards.find((h) => h.routeId === col.routeId);
      const route = ROUTES.find((r) => r.id === col.routeId);

      // Check hazard attrition for Republic columns
      if (col.faction === 'republic' && activeHaz && !col.braced) {
        const originRegion = this.regions[this.cities[col.from].region];
        const guided = originRegion.coalitions.indigenous || this.federalBalance >= 2;
        if (!col.hazardHit) {
          col.hazardHit = activeHaz.type;
          const hazNames: Record<HazardType, string> = {
            blizzard: 'Andean Blizzard',
            flood: 'Flooded River',
            cliff: 'Cliff Rockslide',
          };
          this.emit(
            'toast',
            `${hazNames[activeHaz.type]} on ${route?.name ?? 'mountain pass'}! Click Guide to shield column.`
          );
        }
        const attrition = guided ? 2.2 : 5.5;
        col.supply = Math.max(10, col.supply - attrition * dt * 2.2);
        col.strength = Math.max(10, col.strength - attrition * dt * 0.75);
      } else if (!activeHaz) {
        col.hazardHit = null;
      }

      const slowFactor = col.hazardHit && !col.braced ? 0.62 : 1.0;
      col.progress += (dt * slowFactor) / col.duration;

      if (col.progress >= 1) {
        this.resolveColumnArrival(col);
        this.columns.splice(i, 1);
      }
    }

    // 7. Trigger Constitutional Congress decrees at key years
    if (
      this.decreeIndex < DECREES.length &&
      this.year >= DECREES[this.decreeIndex].year
    ) {
      this.pendingDecree = DECREES[this.decreeIndex];
      this.decreeIndex++;
      this.paused = true;
      this.emit('decree_ready', { decree: this.pendingDecree });
      this.emit('state_change');
      return;
    }

    // 8. Check Victory / Defeat conditions
    if (liberatedCount === CITIES.length && this.cohesion >= 40) {
      this.endGame(
        true,
        'From Caracas across the Páramo de Pisba to Lima, your coalitions and constitutional charter united Gran Colombia!'
      );
      return;
    }

    if (this.cohesion <= 0) {
      this.endGame(
        false,
        'Regional unrest and mountain transport barriers fractured Gran Colombia into separate republics.'
      );
      return;
    }

    if (liberatedCount === 0) {
      this.endGame(
        false,
        'All liberation strongholds have fallen to royalist garrisons.'
      );
      return;
    }

    if (this.year >= 1830.0) {
      if (liberatedCount >= 7 && this.cohesion >= 45) {
        this.endGame(
          true,
          'By 1830, a resilient Andean federation endures across the liberated cordilleras!'
        );
      } else {
        this.endGame(
          false,
          'By 1830, the independence campaign stalled before uniting and stabilizing the Andean republics.'
        );
      }
      return;
    }

    this.stateEmitAccum += dt;
    if (this.stateEmitAccum >= 0.2) {
      this.stateEmitAccum = 0;
      this.emit('state_change');
    }
  }

  private tryRoyalistCounterMarch(): void {
    const royalistCities = Object.values(this.cities).filter(
      (c) => c.owner === 'royalist' && c.garrison >= 45
    );
    if (royalistCities.length === 0) return;

    // Pick a royalist city adjacent to a republic city
    const candidates: { from: CityState; to: CityState; route: RouteDef }[] = [];
    for (const rc of royalistCities) {
      for (const route of this.getConnectedRoutes(rc.id)) {
        const otherId = route.from === rc.id ? route.to : route.from;
        const other = this.cities[otherId];
        if (other.owner === 'republic') {
          candidates.push({ from: rc, to: other, route });
        }
      }
    }
    if (candidates.length === 0) return;

    const pick = candidates[Math.floor(this.rand() * candidates.length)];
    const send = Math.round(pick.from.garrison * 0.45);
    pick.from.garrison = Math.max(20, pick.from.garrison - Math.round(send * 0.4));

    const col: ColumnUnit = {
      id: `col_${this.nextId++}`,
      faction: 'royalist',
      from: pick.from.id,
      to: pick.to.id,
      routeId: pick.route.id,
      progress: 0,
      duration: pick.route.travelTime * 1.25,
      strength: send,
      supply: 100,
      maxSupply: 100,
      hazardHit: null,
      braced: false,
    };
    this.columns.push(col);
    this.emit('toast', `Royalist column advancing from ${pick.from.name} toward ${pick.to.name}!`);
  }

  private resolveColumnArrival(col: ColumnUnit): void {
    const dest = this.cities[col.to];
    if (!dest) return;

    const route = ROUTES.find((r) => r.id === col.routeId);
    const shortcutSurprise =
      col.faction === 'republic' && route?.terrain === 'cliff_shortcut' ? 1.15 : 1.0;

    if (col.faction === 'republic') {
      if (dest.owner === 'republic') {
        dest.garrison = Math.min(95, dest.garrison + Math.round(col.strength * 0.85));
        dest.inkPulse = 0.6;
        this.emit('toast', `Reinforcements arrived at ${dest.name}.`);
      } else {
        // Frontline skirmish!
        const attackPower = col.strength * shortcutSurprise;
        dest.skirmishTimer = 2.4;

        if (attackPower >= dest.garrison) {
          const remaining = Math.max(22, Math.round(attackPower - dest.garrison * 0.55));
          dest.owner = 'republic';
          dest.garrison = remaining;
          dest.inkPulse = 1.0;
          this.score += dest.isCapital ? 450 : 280;
          this.cohesion = Math.min(100, this.cohesion + 4);
          this.supply = Math.min(450, this.supply + 20);
          this.emit('skirmish', { cityId: dest.id, nx: dest.nx, ny: dest.ny, won: true });
          this.emit('liberate', {
            cityId: dest.id,
            region: dest.region,
            nx: dest.nx,
            ny: dest.ny,
          });
          this.emit('toast', `${dest.name} liberated! Regional assembly seat secured.`);
        } else {
          dest.garrison = Math.max(10, Math.round(dest.garrison - attackPower * 0.72));
          this.emit('skirmish', { cityId: dest.id, nx: dest.nx, ny: dest.ny, won: false });
          this.emit(
            'toast',
            `Skirmish at ${dest.name} weakened enemy garrison to ${Math.round(dest.garrison)}!`
          );
        }
      }
    } else if (col.faction === 'royalist') {
      if (dest.owner === 'royalist') {
        dest.garrison = Math.min(90, dest.garrison + Math.round(col.strength * 0.7));
      } else {
        dest.skirmishTimer = 2.2;
        if (col.strength > dest.garrison) {
          dest.owner = 'royalist';
          dest.garrison = Math.max(24, Math.round(col.strength - dest.garrison * 0.5));
          this.cohesion = Math.max(0, this.cohesion - 7);
          this.emit('skirmish', { cityId: dest.id, nx: dest.nx, ny: dest.ny, won: false });
          this.emit('toast', `Royalists recaptured ${dest.name}!`);
        } else {
          dest.garrison = Math.max(14, Math.round(dest.garrison - col.strength * 0.6));
          this.score += 110;
          this.emit('skirmish', { cityId: dest.id, nx: dest.nx, ny: dest.ny, won: true });
          this.emit('toast', `${dest.name} repelled a royalist assault!`);
        }
      }
    }

    this.emit('state_change');
  }

  private endGame(victory: boolean, reason: string): void {
    this.screen = 'gameover';
    this.victory = victory;
    this.endReason = reason;
    this.paused = true;
    if (victory) {
      this.score += Math.round(this.cohesion * 15);
    }
    this.emit('gameover', { victory, reason });
    this.emit('state_change');
  }

  public getSnapshot(): GameSnapshot {
    const liberatedCount = Object.values(this.cities).filter(
      (c) => c.owner === 'republic'
    ).length;
    const sel = this.cities[this.selectedCityId] ?? this.cities.caracas;
    return {
      screen: this.screen,
      year: Math.floor(this.year),
      supply: Math.round(this.supply),
      cohesion: Math.round(this.cohesion),
      score: Math.round(this.score),
      lives: Math.max(0, Math.ceil(this.cohesion / 25)),
      liberatedCount,
      totalCities: CITIES.length,
      paused: this.paused,
      speed: this.speed,
      victory: this.victory,
      endReason: this.endReason,
      federalBalance: this.federalBalance,
      selectedCityId: this.selectedCityId,
      pendingDecree: this.pendingDecree,
      activeHazardCount: this.hazards.length,
      columnCount: this.columns.length,
      player: {
        x: Math.round(sel.nx * 2048),
        y: Math.round(sel.ny * 1024),
        city: sel.id,
      },
    };
  }
}
