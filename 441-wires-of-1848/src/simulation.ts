import {
  AMBIENT_TICKER_HEADLINES,
  CHARTER_DILEMMAS,
  CITY_CONFIGS,
  EXTRA_CRISES,
  MONTHS_1848,
  SECONDS_PER_MONTH,
  TOTAL_CAMPAIGN_SECONDS,
  WIRE_CONFIGS,
} from './data';
import type {
  CharterDilemma,
  CityId,
  CityState,
  CourierEntity,
  GameStateSummary,
  PulseEntity,
  ScreenState,
  SelectionTarget,
  SimEvent,
  StormEntity,
  WireState,
} from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export class GameSimulation {
  public screen: ScreenState = 'title';
  public paused = false;
  public victory = false;
  public defeatReason = '';

  public elapsed = 0;
  public score = 0;
  public unity = 76;          // 0..100 Coalition Unity
  public threat = 16;         // 0..100 Conservative Regrouping Threat
  public bandwidth = 82;      // 0..100 Telegraph Bandwidth / Capital
  public serfdomAbolished = false;
  public chartersRatified = 0;

  public cities: Record<CityId, CityState> = {} as Record<CityId, CityState>;
  public wires: WireState[] = [];
  public pulses: PulseEntity[] = [];
  public couriers: CourierEntity[] = [];
  public storms: StormEntity[] = [];

  public selected: SelectionTarget | null = null;
  public activeCharter: CharterDilemma | null = null;
  public alertMessage: string | null = null;
  public alertTimer = 0;

  public tickerHeadline =
    'MARCH 1848: BARRICADES RISE IN PARIS — TELEGRAPH WIRES HUM ACROSS EUROPE';
  public tickerScrambled = false;

  private rngState = 18480315;
  private nextEntityId = 1;
  private ambientPulseTimer = 0.8;
  private sabotageTimer = 7.5;
  private jamTimer = 14.0;
  private stormTimer = 19.0;
  private crisisTimer = 34.0;
  private crisisIndex = 0;
  private tickerTimer = 9.0;
  private tickerIndex = 0;
  private staticHumTimer = 0;

  private eventListeners: Array<(ev: SimEvent) => void> = [];

  constructor() {
    this.reset('title');
  }

  public onEvent(cb: (ev: SimEvent) => void): () => void {
    this.eventListeners.push(cb);
    return () => {
      this.eventListeners = this.eventListeners.filter((fn) => fn !== cb);
    };
  }

  private emit(ev: SimEvent): void {
    for (const fn of this.eventListeners) fn(ev);
  }

  private rand(): number {
    // Mulberry32 deterministic PRNG
    this.rngState |= 0;
    this.rngState = (this.rngState + 0x6d2b79f5) | 0;
    let t = Math.imul(this.rngState ^ (this.rngState >>> 15), 1 | this.rngState);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  public reset(targetScreen: ScreenState = 'playing'): void {
    this.screen = targetScreen;
    this.paused = false;
    this.victory = false;
    this.defeatReason = '';
    this.elapsed = 0;
    this.score = 0;
    this.unity = 76;
    this.threat = 16;
    this.bandwidth = 82;
    this.serfdomAbolished = false;
    this.chartersRatified = 0;
    this.rngState = 18480315;
    this.nextEntityId = 1;

    this.cities = {} as Record<CityId, CityState>;
    for (const cfg of CITY_CONFIGS) {
      this.cities[cfg.id] = {
        id: cfg.id,
        name: cfg.name,
        subtitle: cfg.subtitle,
        u: cfg.u,
        v: cfg.v,
        signal: 82 + Math.floor(this.rand() * 14),
        momentum: 38,
        charterProgress: cfg.id === 'paris' ? 52 : 24 + Math.floor(this.rand() * 20),
        charterRatified: false,
        liberals: cfg.initialLiberals,
        artisans: cfg.initialArtisans,
        nationalists: cfg.initialNationalists,
        isFading: false,
        isOffline: false,
        offlineAlertCooldown: 0,
        dispatchFlash: 0,
      };
    }

    this.wires = WIRE_CONFIGS.map((w) => ({
      id: w.id,
      from: w.from,
      to: w.to,
      name: w.name,
      status: 'intact',
      repairProgress: 0,
      sparkTimer: 0,
      jamTimer: 0,
    }));

    this.pulses = [];
    this.couriers = [];
    this.storms = [];
    this.selected = { kind: 'city', id: 'paris' };
    this.activeCharter = null;
    this.alertMessage = null;
    this.alertTimer = 0;

    this.ambientPulseTimer = 0.6;
    this.sabotageTimer = 7.5;
    this.jamTimer = 14.0;
    this.stormTimer = 19.0;
    this.crisisTimer = 36.0;
    this.crisisIndex = 0;
    this.tickerTimer = 8.0;
    this.tickerIndex = 0;
    this.staticHumTimer = 0;
    this.tickerScrambled = false;
    this.tickerHeadline =
      'MARCH 1848: BARRICADES RISE IN PARIS — TELEGRAPH WIRES HUM ACROSS EUROPE';

    // Seed initial glowing pulses for immediate visual life
    this.spawnPulse('paris-vienna', 'paris', 'vienna', 'ambient');
    this.spawnPulse('paris-berlin', 'paris', 'berlin', 'ambient');
    this.spawnPulse('vienna-budapest', 'vienna', 'budapest', 'ambient');
  }

  public getMonthIndex(): number {
    return clamp(Math.floor(this.elapsed / SECONDS_PER_MONTH), 0, MONTHS_1848.length - 1);
  }

  public getMonthLabel(): string {
    return MONTHS_1848[this.getMonthIndex()];
  }

  public getWire(id: string): WireState | undefined {
    return this.wires.find((w) => w.id === id);
  }

  public getCityList(): CityState[] {
    return CITY_CONFIGS.map((c) => this.cities[c.id]);
  }

  public isPointInStorm(u: number, v: number): boolean {
    for (const s of this.storms) {
      const du = u - s.u;
      const dv = (v - s.v) * 0.56; // account for 16:9 map aspect
      if (Math.hypot(du, dv) <= s.radiusU) return true;
    }
    return false;
  }

  public isWireInStorm(wire: WireState): boolean {
    const a = this.cities[wire.from];
    const b = this.cities[wire.to];
    return (
      this.isPointInStorm((a.u + b.u) * 0.5, (a.v + b.v) * 0.5) ||
      this.isPointInStorm(a.u, a.v) ||
      this.isPointInStorm(b.u, b.v)
    );
  }

  private spawnPulse(
    wireId: string,
    from: CityId,
    to: CityId,
    kind: PulseEntity['kind']
  ): void {
    if (this.pulses.length > 48) return;
    const wire = this.getWire(wireId);
    if (!wire || wire.status === 'cut' || wire.status === 'repairing') return;
    const jammed = wire.status === 'jammed';
    const inStorm = this.isWireInStorm(wire);
    const baseSpeed = kind === 'dispatch' ? 0.58 : 0.34;
    const speed = baseSpeed * (jammed ? 0.25 : 1) * (inStorm ? 0.55 : 1);
    this.pulses.push({
      id: this.nextEntityId++,
      wireId,
      from,
      to,
      t: 0,
      speed,
      kind: jammed ? 'jammed' : kind,
    });
  }

  public selectCity(cityId: CityId): void {
    this.selected = { kind: 'city', id: cityId };
  }

  public selectWire(wireId: string): void {
    this.selected = { kind: 'wire', id: wireId };
  }

  public dispatchFromCity(cityId: CityId): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    const city = this.cities[cityId];
    if (!city) return false;
    const cost = 12;
    if (this.bandwidth < cost) return false;

    this.bandwidth = clamp(this.bandwidth - cost, 0, 100);
    city.signal = clamp(city.signal + 16, 0, 100);
    city.isOffline = false;
    city.isFading = city.signal < 35;
    city.dispatchFlash = 1.0;

    if (!city.charterRatified) {
      city.charterProgress = clamp(city.charterProgress + 19, 0, 100);
    }
    this.score += 35;

    // Cascade glowing pulses along all intact/jammed connected lines
    let sentCount = 0;
    for (const wire of this.wires) {
      if (wire.from === cityId || wire.to === cityId) {
        if (wire.status === 'intact' || wire.status === 'jammed') {
          const target = wire.from === cityId ? wire.to : wire.from;
          this.spawnPulse(wire.id, cityId, target, 'dispatch');
          sentCount++;
        }
      }
    }

    this.setTicker(
      `${city.name.toUpperCase()} TRANSMITS CONSTITUTIONAL DISPATCH TO ${sentCount} LINKED CAPITAL${sentCount === 1 ? '' : 'S'}`
    );
    this.emit({ type: 'telegraph', cityId });

    if (!city.charterRatified && city.charterProgress >= 100) {
      this.openCharterForCity(cityId);
    }
    return true;
  }

  public boostCitySignal(cityId: CityId): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    const city = this.cities[cityId];
    if (!city) return false;
    const cost = 10;
    if (this.bandwidth < cost) return false;

    this.bandwidth = clamp(this.bandwidth - cost, 0, 100);
    const wasOffline = city.isOffline;
    city.signal = clamp(city.signal + 36, 0, 100);
    city.isOffline = false;
    city.isFading = city.signal < 35;
    city.dispatchFlash = 0.85;
    this.score += wasOffline ? 50 : 20;

    this.setTicker(
      `${city.name.toUpperCase()} RELAY BOOSTED — TELEGRAPH SIGNAL RESTORED TO ${Math.round(city.signal)}%`
    );
    this.emit({ type: 'telegraph', cityId });
    return true;
  }

  public repairWire(wireId: string): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    const wire = this.getWire(wireId);
    if (!wire || wire.status !== 'cut') return false;
    const cost = 16;
    if (this.bandwidth < cost) return false;

    this.bandwidth = clamp(this.bandwidth - cost, 0, 100);
    wire.status = 'repairing';
    wire.repairProgress = 0;
    this.score += 45;
    this.setTicker(`LINE CREWS SPLICING ${wire.name.toUpperCase()} TELEGRAPH COPPER`);
    this.emit({ type: 'telegraph', wireId });
    return true;
  }

  public sendManualCourier(wireId: string): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    const wire = this.getWire(wireId);
    if (!wire || (wire.status !== 'cut' && wire.status !== 'repairing')) return false;
    const cost = 8;
    if (this.bandwidth < cost) return false;

    this.bandwidth = clamp(this.bandwidth - cost, 0, 100);
    const a = this.cities[wire.from];
    const b = this.cities[wire.to];
    // Send toward whichever city needs signal more
    const from = a.signal >= b.signal ? wire.from : wire.to;
    const to = from === wire.from ? wire.to : wire.from;
    this.couriers.push({
      id: this.nextEntityId++,
      wireId: wire.id,
      from,
      to,
      t: 0,
      speed: 0.24,
    });
    this.score += 30;
    this.setTicker(
      `MANUAL COURIER RIDES ${this.cities[from].name.toUpperCase()} → ${this.cities[to].name.toUpperCase()} BYPASSING CUT LINE`
    );
    this.emit({ type: 'courier_sent', wireId });
    return true;
  }

  public clearJamming(wireId: string): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    const wire = this.getWire(wireId);
    if (!wire || wire.status !== 'jammed') return false;
    const cost = 12;
    if (this.bandwidth < cost) return false;

    this.bandwidth = clamp(this.bandwidth - cost, 0, 100);
    wire.status = 'intact';
    this.threat = clamp(this.threat - 3, 0, 100);
    this.score += 55;
    this.setTicker(`IMPERIAL JAMMING CLEARED ON ${wire.name.toUpperCase()} — FULL SPEED RESTORED`);
    this.emit({ type: 'jam_cleared', wireId });
    return true;
  }

  public openCharterForCity(cityId: CityId): boolean {
    if (this.screen !== 'playing') return false;
    const city = this.cities[cityId];
    if (!city || city.charterRatified || city.charterProgress < 100) return false;
    this.activeCharter = CHARTER_DILEMMAS[cityId];
    this.screen = 'charter';
    this.emit({ type: 'charter_ready', cityId });
    return true;
  }

  public chooseCharterOption(choiceIndex: number): boolean {
    if (this.screen !== 'charter' || !this.activeCharter) return false;
    const dilemma = this.activeCharter;
    const choice = dilemma.choices[choiceIndex];
    if (!choice) return false;
    if (this.bandwidth < choice.bandwidthCost) {
      // Allow fallback if player can't afford, clamp to 0 so modal never soft-locks
      this.bandwidth = 0;
    } else {
      this.bandwidth = clamp(this.bandwidth - choice.bandwidthCost, 0, 100);
    }

    this.unity = clamp(this.unity + choice.unityDelta, 0, 100);
    this.threat = clamp(this.threat + choice.threatDelta, 0, 100);

    const city = this.cities[dilemma.cityId];
    if (city) {
      city.signal = clamp(city.signal + choice.signalDelta, 0, 100);
      city.isOffline = false;
      city.isFading = city.signal < 35;
      city.dispatchFlash = 1.0;

      if (choice.ratifies && !city.charterRatified) {
        city.charterRatified = true;
        city.charterProgress = 100;
        this.chartersRatified++;
        this.score += 250;

        // Celebrate with outgoing pulses
        for (const wire of this.wires) {
          if ((wire.from === city.id || wire.to === city.id) && wire.status === 'intact') {
            const target = wire.from === city.id ? wire.to : wire.from;
            this.spawnPulse(wire.id, city.id, target, 'dispatch');
          }
        }
      } else if (!choice.ratifies && !city.charterRatified) {
        city.charterProgress = 55;
      }
    }

    // Historical milestone: Serfdom ends permanently on Vienna ratification or 2nd ratified charter
    if (!this.serfdomAbolished && ((dilemma.endsSerfdom && choice.ratifies) || this.chartersRatified >= 2)) {
      this.serfdomAbolished = true;
      this.score += 200;
      this.emit({ type: 'serfdom_ended' });
    }

    this.setTicker(choice.tickerLine);
    this.activeCharter = null;
    this.screen = 'playing';
    this.emit({ type: 'charter_signed', cityId: dilemma.cityId });

    this.checkEndConditions();
    return true;
  }

  public triggerHazard(kind: 'cut' | 'jam' | 'storm' | 'fade'): void {
    if (kind === 'cut') {
      const intact = this.wires.filter((w) => w.status === 'intact');
      if (intact.length > 0) {
        const w = intact[Math.floor(this.rand() * intact.length)];
        w.status = 'cut';
        w.sparkTimer = 0;
        this.setTicker(`SABOTEURS CUT ${w.name.toUpperCase()} — SPARKS FLYING! REPAIR OR SEND COURIER`);
        this.emit({ type: 'spark_snap', wireId: w.id });
      }
    } else if (kind === 'jam') {
      const intact = this.wires.filter((w) => w.status === 'intact');
      if (intact.length > 0) {
        const w = intact[Math.floor(this.rand() * intact.length)];
        w.status = 'jammed';
        this.setTicker(`IMPERIAL AUTHORITIES JAMMING ${w.name.toUpperCase()} — SEVERE SIGNAL DELAY`);
        this.emit({ type: 'static_hum', wireId: w.id });
      }
    } else if (kind === 'storm') {
      if (this.storms.length < 2) {
        const fromLeft = this.rand() > 0.45;
        this.storms.push({
          id: this.nextEntityId++,
          u: fromLeft ? 0.12 : 0.88,
          v: 0.25 + this.rand() * 0.48,
          vx: fromLeft ? 0.022 : -0.022,
          vy: (this.rand() - 0.5) * 0.012,
          radiusU: 0.135,
          life: 0,
          maxLife: 24,
          rotation: 0,
        });
        this.setTicker('SEVERE STORM SWEEPS ACROSS EUROPE — TELEGRAPH TICKER SCRAMBLING');
        this.emit({ type: 'storm_spawned' });
      }
    } else if (kind === 'fade') {
      const cities = this.getCityList();
      const target = cities.find((c) => !c.isOffline) ?? cities[0];
      target.signal = 22;
      target.isFading = true;
      this.emit({ type: 'static_hum', cityId: target.id });
    }
  }

  private triggerConnectionFailure(city: CityState): void {
    city.isOffline = true;
    city.offlineAlertCooldown = 8.0;
    this.threat = clamp(this.threat + 6.5, 0, 100);
    this.unity = clamp(this.unity - 4.5, 0, 100);
    this.alertMessage = `CONNECTION LOST: ${city.name.toUpperCase()} — IMPERIAL REACTION SURGING`;
    this.alertTimer = 4.8;
    this.setTicker(`*** CONNECTION FAILURE: ${city.name.toUpperCase()} TELEGRAPH SILENCED ***`);
    this.emit({ type: 'connection_rip', cityId: city.id, message: this.alertMessage });
  }

  private setTicker(msg: string): void {
    this.tickerHeadline = msg;
    this.tickerTimer = 11.0;
  }

  public step(dt: number): void {
    const safeDt = Math.min(dt, 0.1);

    // Keep pulses gently animating on the title screen so the map feels alive
    if (this.screen === 'title') {
      this.updateAmbientPulses(safeDt);
      this.updatePulses(safeDt, false);
      return;
    }

    if (this.screen !== 'playing' || this.paused) return;

    this.elapsed += safeDt;

    // Alert banner timer
    if (this.alertTimer > 0) {
      this.alertTimer = Math.max(0, this.alertTimer - safeDt);
      if (this.alertTimer === 0) this.alertMessage = null;
    }

    // Regenerate telegraph bandwidth (slightly slower when many wires are broken)
    const disruptedCount = this.wires.filter((w) => w.status === 'cut' || w.status === 'jammed').length;
    const regenRate = Math.max(3.6, 6.4 - disruptedCount * 0.7);
    this.bandwidth = clamp(this.bandwidth + regenRate * safeDt, 0, 100);

    // Update wire repairs & timers
    for (const w of this.wires) {
      if (w.status === 'repairing') {
        w.repairProgress += safeDt / 2.4;
        if (w.repairProgress >= 1) {
          w.status = 'intact';
          w.repairProgress = 0;
          this.score += 40;
          this.setTicker(`${w.name.toUpperCase()} RESTORED — TELEGRAPH PULSES RESUME`);
          this.emit({ type: 'wire_repaired', wireId: w.id });
        }
      } else if (w.status === 'cut') {
        w.sparkTimer += safeDt;
      } else if (w.status === 'jammed') {
        w.jamTimer += safeDt;
      }
    }

    // Update storms
    let anyCityInStorm = false;
    for (let i = this.storms.length - 1; i >= 0; i--) {
      const s = this.storms[i];
      s.life += safeDt;
      s.u += s.vx * safeDt;
      s.v += s.vy * safeDt;
      s.rotation += safeDt * 0.55;
      if (s.life >= s.maxLife || s.u < -0.15 || s.u > 1.15) {
        this.storms.splice(i, 1);
      }
    }

    // Update cities
    let offlineCities = 0;
    let fadingCities = 0;
    const difficultyScale = 1 + (this.elapsed / TOTAL_CAMPAIGN_SECONDS) * 0.45;

    for (const city of this.getCityList()) {
      if (city.dispatchFlash > 0) {
        city.dispatchFlash = Math.max(0, city.dispatchFlash - safeDt * 1.8);
      }
      if (city.offlineAlertCooldown > 0) {
        city.offlineAlertCooldown = Math.max(0, city.offlineAlertCooldown - safeDt);
      }

      const inStorm = this.isPointInStorm(city.u, city.v);
      if (inStorm) anyCityInStorm = true;

      // Count intact connections to this city
      const intactLinks = this.wires.filter(
        (w) => (w.from === city.id || w.to === city.id) && w.status === 'intact'
      ).length;

      const decayBase = (1.85 + (intactLinks === 0 ? 1.8 : 0) + (inStorm ? 1.2 : 0)) * difficultyScale;
      const ratifiedShield = city.charterRatified ? 0.52 : 1.0;
      city.signal = clamp(city.signal - decayBase * ratifiedShield * safeDt, 0, 100);

      city.isFading = city.signal > 0 && city.signal < 35;
      if (city.isFading) fadingCities++;

      if (city.signal <= 0) {
        offlineCities++;
        if (!city.isOffline) {
          this.triggerConnectionFailure(city);
        }
      } else {
        city.isOffline = false;
        if (!city.charterRatified && intactLinks > 0) {
          city.charterProgress = clamp(city.charterProgress + (1.35 + intactLinks * 0.35) * safeDt, 0, 100);
        }
      }
    }

    this.tickerScrambled = anyCityInStorm || this.storms.length > 0;

    // Periodic low static hum when any city node is fading
    if (fadingCities > 0) {
      this.staticHumTimer -= safeDt;
      if (this.staticHumTimer <= 0) {
        this.staticHumTimer = 3.2;
        this.emit({ type: 'static_hum' });
      }
    } else {
      this.staticHumTimer = 0.5;
    }

    // Coalition Unity & Conservative Regrouping Threat
    const serfdomRelief = this.serfdomAbolished ? 0.68 : 1.0;
    const threatRise =
      (0.55 + disruptedCount * 0.42 + offlineCities * 1.35 + (this.unity < 45 ? 0.85 : 0)) *
      serfdomRelief *
      difficultyScale;
    const threatCounter = this.chartersRatified * 0.22;
    this.threat = clamp(this.threat + (threatRise - threatCounter) * safeDt, 0, 100);

    const unityDrift =
      (offlineCities * -0.95) +
      (fadingCities * -0.22) +
      (this.chartersRatified >= 2 && offlineCities === 0 ? 0.28 : 0);
    this.unity = clamp(this.unity + unityDrift * safeDt, 0, 100);

    // Passive correspondent score
    this.score += safeDt * (3 + this.chartersRatified * 2);

    // Pulses & Couriers
    this.updateAmbientPulses(safeDt);
    this.updatePulses(safeDt, true);
    this.updateCouriers(safeDt);

    // Hazard Director
    this.sabotageTimer -= safeDt;
    if (this.sabotageTimer <= 0) {
      this.sabotageTimer = 15.5 + this.rand() * 6.5;
      const cutCount = this.wires.filter((w) => w.status === 'cut').length;
      if (cutCount < 2) this.triggerHazard('cut');
    }

    this.jamTimer -= safeDt;
    if (this.jamTimer <= 0) {
      this.jamTimer = 18.0 + this.rand() * 7.0;
      const jamCount = this.wires.filter((w) => w.status === 'jammed').length;
      if (jamCount < 2) this.triggerHazard('jam');
    }

    this.stormTimer -= safeDt;
    if (this.stormTimer <= 0) {
      this.stormTimer = 23.0 + this.rand() * 8.0;
      this.triggerHazard('storm');
    }

    // Periodic coalition crisis if no charter modal is open
    this.crisisTimer -= safeDt;
    if (this.crisisTimer <= 0 && this.screen === 'playing') {
      this.crisisTimer = 38.0;
      const readyCity = this.getCityList().find((c) => !c.charterRatified && c.charterProgress >= 100);
      if (readyCity) {
        this.openCharterForCity(readyCity.id);
      } else if (this.crisisIndex < EXTRA_CRISES.length) {
        this.activeCharter = EXTRA_CRISES[this.crisisIndex++];
        this.screen = 'charter';
        this.emit({ type: 'charter_ready', cityId: this.activeCharter.cityId });
      }
    }

    // Rotate ambient ticker headlines
    this.tickerTimer -= safeDt;
    if (this.tickerTimer <= 0) {
      this.tickerTimer = 10.5;
      this.tickerHeadline = AMBIENT_TICKER_HEADLINES[this.tickerIndex % AMBIENT_TICKER_HEADLINES.length];
      this.tickerIndex++;
    }

    this.checkEndConditions();
  }

  private updateAmbientPulses(dt: number): void {
    this.ambientPulseTimer -= dt;
    if (this.ambientPulseTimer <= 0) {
      this.ambientPulseTimer = 1.45;
      const usable = this.wires.filter((w) => w.status === 'intact' || w.status === 'jammed');
      if (usable.length > 0) {
        const w = usable[Math.floor(this.rand() * usable.length)];
        const flip = this.rand() > 0.5;
        this.spawnPulse(w.id, flip ? w.to : w.from, flip ? w.from : w.to, 'ambient');
      }
    }
  }

  private updatePulses(dt: number, applyEffects: boolean): void {
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const p = this.pulses[i];
      const wire = this.getWire(p.wireId);
      if (!wire || wire.status === 'cut' || wire.status === 'repairing') {
        this.pulses.splice(i, 1);
        continue;
      }
      const speedMult = wire.status === 'jammed' ? 0.35 : 1.0;
      p.t += p.speed * speedMult * dt;
      if (p.t >= 1) {
        if (applyEffects && p.kind === 'dispatch') {
          const dest = this.cities[p.to];
          if (dest) {
            dest.signal = clamp(dest.signal + 11, 0, 100);
            dest.isOffline = false;
            dest.isFading = dest.signal < 35;
            dest.dispatchFlash = 0.7;
            if (!dest.charterRatified) {
              dest.charterProgress = clamp(dest.charterProgress + 10, 0, 100);
            }
            this.score += 15;
          }
        }
        this.pulses.splice(i, 1);
      }
    }
  }

  private updateCouriers(dt: number): void {
    for (let i = this.couriers.length - 1; i >= 0; i--) {
      const c = this.couriers[i];
      c.t += c.speed * dt;
      if (c.t >= 1) {
        const dest = this.cities[c.to];
        if (dest) {
          dest.signal = clamp(dest.signal + 22, 0, 100);
          dest.isOffline = false;
          dest.isFading = dest.signal < 35;
          dest.dispatchFlash = 0.9;
          if (!dest.charterRatified) {
            dest.charterProgress = clamp(dest.charterProgress + 16, 0, 100);
          }
          this.score += 45;
          this.setTicker(`COURIER ARRIVES IN ${dest.name.toUpperCase()} — ASSEMBLY SIGNAL STEADIED`);
          this.emit({ type: 'telegraph', cityId: dest.id });
        }
        this.couriers.splice(i, 1);
      }
    }
  }

  private checkEndConditions(): void {
    if (this.screen === 'gameover') return;
    const allOffline = this.getCityList().every((c) => c.isOffline);

    if (this.chartersRatified >= CITY_CONFIGS.length) {
      this.victory = true;
      this.screen = 'gameover';
      this.score += 500 + Math.round(this.unity * 5);
      this.emit({ type: 'gameover' });
      return;
    }

    if (this.threat >= 100) {
      this.victory = false;
      this.defeatReason = 'Conservative monarchies regrouped and dissolved the constitutional assemblies.';
      this.screen = 'gameover';
      this.emit({ type: 'gameover' });
      return;
    }

    if (this.unity <= 0) {
      this.victory = false;
      this.defeatReason = 'The fragile coalition fractured over voting franchises and rival national borders.';
      this.screen = 'gameover';
      this.emit({ type: 'gameover' });
      return;
    }

    if (allOffline) {
      this.victory = false;
      this.defeatReason = 'All five European telegraph hubs went dark simultaneously.';
      this.screen = 'gameover';
      this.emit({ type: 'gameover' });
      return;
    }

    if (this.elapsed >= TOTAL_CAMPAIGN_SECONDS) {
      this.victory = this.chartersRatified >= 3;
      this.defeatReason = this.victory
        ? ''
        : 'Autumn arrived before enough constitutional charters could be ratified.';
      this.screen = 'gameover';
      if (this.victory) this.score += 300 + Math.round(this.unity * 4);
      this.emit({ type: 'gameover' });
    }
  }

  public getSummary(): GameStateSummary {
    const onlineCities = this.getCityList().filter((c) => !c.isOffline).length;
    return {
      screen: this.screen,
      score: Math.round(this.score),
      lives: onlineCities,
      unity: Math.round(this.unity),
      threat: Math.round(this.threat),
      bandwidth: Math.round(this.bandwidth),
      monthIndex: this.getMonthIndex(),
      monthLabel: this.getMonthLabel(),
      chartersRatified: this.chartersRatified,
      serfdomAbolished: this.serfdomAbolished,
      victory: this.victory,
      paused: this.paused,
      stormActive: this.tickerScrambled,
      alertMessage: this.alertMessage,
      activeCharterId: this.activeCharter?.id ?? null,
      player: {
        selectedKind: this.selected?.kind ?? null,
        selectedId: this.selected?.id ?? null,
      },
    };
  }
}
