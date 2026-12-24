export type ScreenState = 'title' | 'playing' | 'paused' | 'encounter' | 'victory' | 'gameover';

export type PaceMode = 'steady' | 'brisk' | 'camp';

export type WeatherType = 'clear' | 'heat' | 'monsoon';

export type EncounterKind = 'blockade' | 'monsoon' | 'village';

export interface Waypoint {
  id: string;
  name: string;
  mile: number;
  region: string;
  flavor: string;
}

export interface EncounterChoice {
  id: string;
  label: string;
  hint: string;
  requiresScout?: boolean;
  effects: {
    morale?: number;
    discipline?: number;
    rations?: number;
    khadi?: number;
    press?: number;
    coalition?: number;
    circles?: number;
    miles?: number;
    clearWeather?: boolean;
    consumeScout?: boolean;
  };
  outcomeText: string;
  isDisciplineBreach?: boolean;
}

export interface EncounterEvent {
  id: string;
  triggerMile: number;
  kind: EncounterKind;
  title: string;
  description: string;
  choices: EncounterChoice[];
}

export interface CampaignState {
  screen: ScreenState;
  day: number;
  miles: number;
  targetMiles: number;
  pace: PaceMode;
  weather: WeatherType;
  weatherTimer: number;
  morale: number;
  discipline: number;
  rations: number;
  maxRations: number;
  khadi: number;
  press: number;
  coalition: number;
  spinningCircles: number;
  maxCircles: number;
  scoutActive: boolean;
  scoutCooldown: number;
  forageCooldown: number;
  spinPulseCooldown: number;
  currentWaypointIndex: number;
  activeEncounter: EncounterEvent | null;
  blockadeVisible: boolean;
  defeatReason: string;
  score: number;
  wheelAngle: number;
  lastToast: string;
}

export interface GameHandle {
  state: {
    screen: string;
    score: number;
    lives: number;
    player: { x: number; y: number; miles: number };
    day: number;
    morale: number;
    discipline: number;
    rations: number;
    khadi: number;
    press: number;
    coalition: number;
    spinningCircles: number;
    pace: PaceMode;
    weather: WeatherType;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
