import EventEmitter from 'eventemitter3';
import { ENCOUNTERS, TOTAL_MILES, WAYPOINTS } from '../data/campaignData';
import type { CampaignState, EncounterEvent, PaceMode, WeatherType } from '../types';

const SECONDS_PER_DAY = 9.0;

export class CampaignSim extends EventEmitter {
  public state: CampaignState;
  private triggeredEncounters = new Set<string>();
  private dayAccumulator = 0;

  constructor() {
    super();
    this.state = this.createInitialState('title');
  }

  private createInitialState(screen: CampaignState['screen']): CampaignState {
    return {
      screen,
      day: 1,
      miles: 0,
      targetMiles: TOTAL_MILES,
      pace: 'steady',
      weather: 'clear',
      weatherTimer: 26,
      morale: 86,
      discipline: 92,
      rations: 14,
      maxRations: 24,
      khadi: 10,
      press: 16,
      coalition: 78,
      spinningCircles: 1,
      maxCircles: 8,
      scoutActive: false,
      scoutCooldown: 0,
      forageCooldown: 0,
      spinPulseCooldown: 0,
      currentWaypointIndex: 0,
      activeEncounter: null,
      blockadeVisible: false,
      defeatReason: '',
      score: 0,
      wheelAngle: 0,
      lastToast: '',
    };
  }

  public startNewGame(): void {
    this.triggeredEncounters.clear();
    this.dayAccumulator = 0;
    this.state = this.createInitialState('playing');
    this.emitToast('Sabarmati Ashram: 78 volunteers begin the 240-mile march to Dandi.');
    this.emit('sfx', 'milestone');
    this.emit('change', this.state);
  }

  public setPace(pace: PaceMode): void {
    if (this.state.screen !== 'playing') return;
    if (this.state.pace === pace) return;
    this.state.pace = pace;
    this.emit('sfx', 'ui');
    if (pace === 'camp') {
      this.emitToast('Setting up overnight camp to restore morale and discipline.');
    } else if (pace === 'brisk') {
      this.emitToast('Brisk pace ordered: faster progress, heavier strain on morale.');
    } else {
      this.emitToast('Steady pace resumed along the coastal Gujarat road.');
    }
    this.emit('change', this.state);
  }

  public sendScout(): void {
    if (this.state.screen !== 'playing') return;
    if (this.state.scoutActive) {
      this.emitToast('Advance scout is already negotiating safe camps ahead.');
      return;
    }
    if (this.state.scoutCooldown > 0) return;
    if (this.state.rations < 2) {
      this.emitToast('Need at least 2 rations to provision an advance scout.');
      return;
    }
    this.state.rations = Math.max(0, this.state.rations - 2);
    this.state.scoutActive = true;
    this.state.scoutCooldown = 14;
    this.state.morale = this.clamp(this.state.morale + 4, 0, 100);
    this.emit('sfx', 'ui');
    this.emitToast('Scout dispatched ahead: safe overnight shelter & storm warning secured.');
    this.emit('change', this.state);
  }

  public foodDrive(): void {
    if (this.state.screen !== 'playing') return;
    if (this.state.forageCooldown > 0) return;
    const bonus = this.state.scoutActive ? 7 : 5;
    this.state.rations = Math.min(this.state.maxRations, this.state.rations + bonus);
    this.state.coalition += 6;
    this.state.morale = this.clamp(this.state.morale + 3, 0, 100);
    this.state.forageCooldown = 11;
    this.emit('sfx', 'milestone');
    this.emitToast(`Village food drive gathered +${bonus} days of grain and water.`);
    this.emit('change', this.state);
  }

  public organizeCircle(): void {
    if (this.state.screen !== 'playing') return;
    if (this.state.spinningCircles >= this.state.maxCircles) {
      this.emitToast('All 8 coastal village spinning networks are already active!');
      return;
    }
    if (this.state.rations < 2) {
      this.emitToast('Need 2 rations to support a new secret village spinning circle.');
      return;
    }
    this.state.rations = Math.max(0, this.state.rations - 2);
    this.state.spinningCircles += 1;
    this.state.khadi = this.clamp(this.state.khadi + 5, 0, 100);
    this.state.press = this.clamp(this.state.press + 3, 0, 100);
    this.state.coalition += 12;
    this.emit('sfx', 'wheel');
    this.emit('circleAdded', this.state.spinningCircles);
    this.emitToast(
      `Secret village spinning circle #${this.state.spinningCircles} established! (+Khadi & Press)`
    );
    this.emit('change', this.state);
  }

  public spinWheel(): void {
    if (this.state.screen !== 'playing') return;
    if (this.state.spinPulseCooldown > 0) return;
    this.state.spinPulseCooldown = 0.25;
    this.state.khadi = this.clamp(this.state.khadi + 0.85, 0, 100);
    this.state.discipline = this.clamp(this.state.discipline + 0.35, 0, 100);
    this.state.wheelAngle = (this.state.wheelAngle + 52) % 360;
    this.emit('sfx', 'wheel');
    this.emit('spinPulse');
    this.emit('change', this.state);
  }

  public togglePause(): void {
    if (this.state.screen === 'playing') {
      this.state.screen = 'paused';
      this.emit('change', this.state);
    } else if (this.state.screen === 'paused') {
      this.state.screen = 'playing';
      this.emit('change', this.state);
    }
  }

  public pause(): void {
    if (this.state.screen === 'playing') {
      this.state.screen = 'paused';
      this.emit('change', this.state);
    }
  }

  public resume(): void {
    if (this.state.screen === 'paused') {
      this.state.screen = 'playing';
      this.emit('change', this.state);
    }
  }

  public resolveChoice(choiceId: string): void {
    if (this.state.screen !== 'encounter' || !this.state.activeEncounter) return;
    const encounter = this.state.activeEncounter;
    const choice = encounter.choices.find((c) => c.id === choiceId);
    if (!choice) return;
    if (choice.requiresScout && !this.state.scoutActive) return;

    const fx = choice.effects;
    if (fx.morale) this.state.morale = this.clamp(this.state.morale + fx.morale, 0, 100);
    if (fx.discipline) this.state.discipline = this.clamp(this.state.discipline + fx.discipline, 0, 100);
    if (fx.rations) this.state.rations = this.clamp(this.state.rations + fx.rations, 0, this.state.maxRations);
    if (fx.khadi) this.state.khadi = this.clamp(this.state.khadi + fx.khadi, 0, 100);
    if (fx.press) this.state.press = this.clamp(this.state.press + fx.press, 0, 100);
    if (fx.coalition) this.state.coalition = Math.max(12, Math.round(this.state.coalition + fx.coalition));
    if (fx.circles) {
      this.state.spinningCircles = Math.min(this.state.maxCircles, this.state.spinningCircles + fx.circles);
    }
    if (fx.miles) this.state.miles = Math.min(this.state.targetMiles, this.state.miles + fx.miles);
    if (fx.clearWeather) {
      this.state.weather = 'clear';
      this.state.weatherTimer = 28;
    }
    if (fx.consumeScout) {
      this.state.scoutActive = false;
    }

    this.state.activeEncounter = null;
    this.state.blockadeVisible = false;
    this.state.screen = 'playing';

    this.emit('sfx', choice.isDisciplineBreach ? 'blockade' : 'milestone');
    this.emitToast(choice.outcomeText);
    this.checkEndConditions();
    this.recomputeScore();
    this.emit('change', this.state);
  }

  public step(dt: number): void {
    if (dt <= 0) return;
    const clampedDt = Math.min(dt, 0.25);

    // Gentle idle wheel rotation on title screen too
    if (this.state.screen === 'title') {
      this.state.wheelAngle = (this.state.wheelAngle + clampedDt * 24) % 360;
      return;
    }

    if (this.state.screen !== 'playing') return;

    const s = this.state;
    const dayFraction = clampedDt / SECONDS_PER_DAY;
    this.dayAccumulator += clampedDt;
    if (this.dayAccumulator >= SECONDS_PER_DAY) {
      this.dayAccumulator -= SECONDS_PER_DAY;
      s.day += 1;
    }

    // Cooldowns
    if (s.scoutCooldown > 0) s.scoutCooldown = Math.max(0, s.scoutCooldown - clampedDt);
    if (s.forageCooldown > 0) s.forageCooldown = Math.max(0, s.forageCooldown - clampedDt);
    if (s.spinPulseCooldown > 0) s.spinPulseCooldown = Math.max(0, s.spinPulseCooldown - clampedDt);

    // Weather cycle
    s.weatherTimer -= clampedDt;
    if (s.weatherTimer <= 0) {
      this.cycleWeather();
    }

    // Visual spinning wheel rotation proportional to circles
    const spinSpeed = 28 + s.spinningCircles * 22;
    s.wheelAngle = (s.wheelAngle + clampedDt * spinSpeed) % 360;

    // Pace rates per in-game day
    let milesPerDay = 10.5;
    let moralePerDay = -1.6;
    let disciplinePerDay = 0.6;
    let rationsPerDay = 1.05;

    if (s.pace === 'brisk') {
      milesPerDay = 15.8;
      moralePerDay = -6.2;
      disciplinePerDay = -1.8;
      rationsPerDay = 1.55;
    } else if (s.pace === 'camp') {
      milesPerDay = 0;
      moralePerDay = s.scoutActive ? 13.5 : 9.5;
      disciplinePerDay = 6.5;
      rationsPerDay = s.scoutActive ? 0.65 : 1.0;
    }

    // Weather modifiers
    if (s.weather === 'monsoon') {
      milesPerDay *= 0.68;
      if (s.pace !== 'camp') {
        moralePerDay -= s.scoutActive ? 1.8 : 4.2;
        rationsPerDay += 0.35;
      }
    } else if (s.weather === 'heat') {
      if (s.pace === 'brisk') {
        moralePerDay -= 2.5;
      }
      rationsPerDay += 0.2;
    }

    // Rations shortage penalty
    if (s.rations <= 0.05) {
      moralePerDay -= 9.5;
      disciplinePerDay -= 4.2;
    }

    // Parallel Khadi Spinning Network continuous output
    const khadiPerDay = 1.2 + s.spinningCircles * 1.45;
    const pressPerDay =
      (s.discipline >= 70 ? 0.9 : -0.8) + s.spinningCircles * 0.45 + (s.khadi >= 50 ? 0.6 : 0);
    const coalitionPerDay = (s.morale >= 50 && s.discipline >= 60 ? 3.5 : 0.5) + s.spinningCircles * 1.1;

    s.miles = Math.min(s.targetMiles, s.miles + milesPerDay * dayFraction);
    s.morale = this.clamp(s.morale + moralePerDay * dayFraction, 0, 100);
    s.discipline = this.clamp(s.discipline + disciplinePerDay * dayFraction, 0, 100);
    s.rations = this.clamp(s.rations - rationsPerDay * dayFraction, 0, s.maxRations);
    s.khadi = this.clamp(s.khadi + khadiPerDay * dayFraction, 0, 100);
    s.press = this.clamp(s.press + pressPerDay * dayFraction, 0, 100);
    s.coalition = Math.round(Math.max(20, s.coalition + coalitionPerDay * dayFraction));

    // Check waypoint milestones
    let nextWpIdx = s.currentWaypointIndex;
    for (let i = WAYPOINTS.length - 1; i >= 0; i--) {
      if (s.miles >= WAYPOINTS[i].mile) {
        nextWpIdx = i;
        break;
      }
    }
    if (nextWpIdx > s.currentWaypointIndex) {
      s.currentWaypointIndex = nextWpIdx;
      const wp = WAYPOINTS[nextWpIdx];
      s.coalition += 18;
      s.morale = this.clamp(s.morale + 5, 0, 100);
      if (s.scoutActive && nextWpIdx < WAYPOINTS.length - 1) {
        s.rations = Math.min(s.maxRations, s.rations + 3);
        s.scoutActive = false;
        this.emitToast(`Reached ${wp.region}! Advance scout secured +3 village rations.`);
      } else {
        this.emitToast(`Reached ${wp.region}: ${wp.flavor}`);
      }
      this.emit('sfx', 'milestone');
      this.emit('waypoint', wp);
    }

    // Check scripted encounters
    for (const enc of ENCOUNTERS) {
      if (!this.triggeredEncounters.has(enc.id) && s.miles >= enc.triggerMile) {
        this.triggeredEncounters.add(enc.id);
        this.triggerEncounter(enc);
        break;
      }
    }

    this.checkEndConditions();
    this.recomputeScore();
    this.emit('change', s);
  }

  private cycleWeather(): void {
    const s = this.state;
    const nextMap: Record<WeatherType, WeatherType> = {
      clear: s.miles > 40 ? 'monsoon' : 'heat',
      heat: 'clear',
      monsoon: 'clear',
    };
    const next = nextMap[s.weather];
    s.weather = next;
    s.weatherTimer = next === 'monsoon' ? 16 : 24;
    if (next === 'monsoon') {
      this.emitToast('Heavy monsoon rain rolls in from the coast—pace slows and morale drains faster.');
    } else if (next === 'heat') {
      this.emitToast('Dry coastal heat rises over Gujarat—watch rations on Brisk pace.');
    } else {
      this.emitToast('Skies clear into warm golden ochre along the road.');
    }
  }

  private triggerEncounter(enc: EncounterEvent): void {
    this.state.activeEncounter = enc;
    this.state.screen = 'encounter';
    this.state.blockadeVisible = enc.kind === 'blockade';
    if (enc.kind === 'monsoon') {
      this.state.weather = 'monsoon';
      this.state.weatherTimer = 18;
    }
    this.emit('sfx', enc.kind === 'blockade' ? 'blockade' : 'milestone');
    this.emit('encounter', enc);
  }

  private checkEndConditions(): void {
    const s = this.state;
    if (s.screen === 'victory' || s.screen === 'gameover') return;

    if (s.morale <= 0) {
      s.morale = 0;
      s.screen = 'gameover';
      s.defeatReason =
        'Exhaustion and ration shortages broke the column’s spirit before reaching Dandi. Balance resting camps, scouts, and village grain drives.';
      this.emit('sfx', 'blockade');
      this.emit('end', s);
      return;
    }

    if (s.discipline <= 0) {
      s.discipline = 0;
      s.screen = 'gameover';
      s.defeatReason =
        'Nonviolent Satyagraha discipline collapsed at the blockades, costing global moral support and dispersing the march.';
      this.emit('sfx', 'blockade');
      this.emit('end', s);
      return;
    }

    if (s.miles >= s.targetMiles) {
      s.miles = s.targetMiles;
      s.screen = 'victory';
      this.recomputeScore();
      this.emit('sfx', 'victory');
      this.emit('end', s);
    }
  }

  private recomputeScore(): void {
    const s = this.state;
    s.score = Math.round(
      s.miles * 4 +
        s.press * 8 +
        s.khadi * 6 +
        s.discipline * 5 +
        s.coalition * 1.5
    );
  }

  private emitToast(msg: string): void {
    this.state.lastToast = msg;
    this.emit('toast', msg);
  }

  private clamp(v: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, v));
  }
}
