export type ProgramPhase = 'MERCURY' | 'GEMINI' | 'APOLLO';

export type ArchitectureId = 'direct' | 'eor' | 'lor';

export type PillarId = 'heatShields' | 'guidance' | 'safety';

export type ScreenMode =
  | 'title'
  | 'playing'
  | 'architecture'
  | 'setback'
  | 'launching'
  | 'debrief'
  | 'gameover';

export interface MissionDef {
  id: string;
  index: number;
  name: string;
  phase: ProgramPhase;
  subtitle: string;
  description: string;
  spriteKey: 'mercury_rocket' | 'gemini_capsule' | 'saturn_v' | 'lunar_module';
  flightProfile: 'suborbital' | 'leo' | 'rendezvous' | 'docking' | 'lunar_orbit' | 'lunar_landing';
  baseMonths: number;
  baseCost: number;
  grantReward: number;
  scoreReward: number;
  reqHeat: number;
  reqGuidance: number;
  reqSafety: number;
}

export interface ArchitectureDef {
  id: ArchitectureId;
  name: string;
  shortName: string;
  tag: string;
  payloadTons: number;
  devMonths: number;
  rdCost: number;
  reliabilityBonus: number;
  recommended: boolean;
  description: string;
}

export interface SpinoffDef {
  id: string;
  name: string;
  pillar: PillarId;
  reqLevel: number;
  yearNote: string;
  description: string;
}

export interface SetbackDef {
  id: string;
  phase: ProgramPhase;
  pillar: PillarId;
  title: string;
  description: string;
  reviewMonths: number;
  reviewCost: number;
  skipFailChance: number;
  redesignDelayMonths: number;
}

export interface LaunchTelemetryState {
  missionId: string;
  profile: MissionDef['flightProfile'];
  progress: number; // 0..1
  durationSec: number;
  elapsedSec: number;
  willSucceed: boolean;
  skippedSafety: boolean;
  failAtProgress: number;
  stageLabel: string;
  altitudeKm: number;
  velocityMs: number;
  downrangeKm: number;
  statusText: string;
  fastForward: boolean;
}

export interface DebriefData {
  success: boolean;
  missionName: string;
  title: string;
  summary: string;
  monthsElapsed: number;
  scoreDelta: number;
  budgetGrant: number;
  newlyUnlockedSpinoffs: SpinoffDef[];
  redesignDelayMonths: number;
}

export interface ProgramState {
  screen: ScreenMode;
  monthIndex: number; // 0 = May 1961, 103 = Dec 1969
  deadlineMonth: number;
  budget: number;
  score: number;
  lives: number; // Remaining crew safety margin (2 -> 0 triggers catastrophic termination)
  missionIndex: number;
  completedMissions: string[];
  geminiDockingMastered: boolean;
  architecture: ArchitectureId | null;
  rd: Record<PillarId, number>; // 0..5
  unlockedSpinoffs: string[];
  activeSetback: SetbackDef | null;
  lastSetbackResolvedSafetyBonus: number;
  launch: LaunchTelemetryState | null;
  debrief: DebriefData | null;
  victory: boolean;
  endReason: string;
  highScore: number;
  bestLandingDate: string | null;
  setbacksTriggeredCount: number;
  player: {
    phase: ProgramPhase;
    missionIndex: number;
    reliability: number;
  };
}

export interface GameHandle {
  state: ProgramState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectArchitecture(id: ArchitectureId): void;
  resolveSetback(runReview: boolean): void;
  launchCurrentMission(): void;
  investPillar(pillar: PillarId): boolean;
  advanceResearchQuarter(): void;
  continueDebrief(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
