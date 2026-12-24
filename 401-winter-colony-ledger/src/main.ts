import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { ColonyAudio } from './audio';
import { ColonyScene } from './scenes/ColonyScene';
import {
  adjustLabor,
  advanceMonth,
  createInitialState,
  setLaborCount,
  toggleEmergencyRationing,
  toggleScoutingParty,
} from './simulation';
import type { ColonyState, LifetimeRecord, TaskKey } from './types';
import { LedgerUI } from './ui/LedgerUI';

const RECORD_STORAGE_KEY = 'winter_colony_ledger_record_v1';
const DEFAULT_RECORD: LifetimeRecord = {
  bestScore: 0,
  victories: 0,
  runsPlayed: 0,
};

let state: ColonyState = createInitialState();
let record: LifetimeRecord = { ...DEFAULT_RECORD };
const audio = new ColonyAudio();
let colonyScene: ColonyScene | null = null;
let ui: LedgerUI | null = null;
let phaserGame: Phaser.Game | null = null;
let paused = false;

function syncAll(): void {
  colonyScene?.syncState(state);
  ui?.render(state, record);
  updateWindowHandle();
}

function updateWindowHandle(): void {
  if (!window.game) return;
  window.game.state = {
    screen: state.screen,
    score: state.score,
    lives: state.settlers,
    month: state.monthIndex + 1,
    season: state.season,
    settlers: state.settlers,
    meters: { ...state.meters },
    inkBlotCount: state.inkBlotCount,
    victory: state.victory,
    player: { x: 960, y: 455 },
  };
}

async function hydrateRecord(): Promise<void> {
  try {
    const loaded = await loadState<Partial<LifetimeRecord>>(RECORD_STORAGE_KEY, DEFAULT_RECORD);
    if (loaded && typeof loaded === 'object') {
      record = {
        bestScore: Number.isFinite(loaded.bestScore) ? Number(loaded.bestScore) : 0,
        victories: Number.isFinite(loaded.victories) ? Number(loaded.victories) : 0,
        runsPlayed: Number.isFinite(loaded.runsPlayed) ? Number(loaded.runsPlayed) : 0,
      };
      ui?.setLifetimeRecord(record);
    }
  } catch {
    // Fallback to defaults if storage unavailable
  }
}

async function persistRecordOnEnd(): Promise<void> {
  record = {
    bestScore: Math.max(record.bestScore, state.score),
    victories: record.victories + (state.victory ? 1 : 0),
    runsPlayed: record.runsPlayed + 1,
  };
  try {
    await saveState(RECORD_STORAGE_KEY, record);
  } catch {
    // Ignore storage quota errors
  }
}

function handleStartGame(): void {
  void audio.unlockAndStart();
  audio.playQuill();
  state = createInitialState();
  state.screen = 'playing';
  syncAll();
}

function handleRestartGame(): void {
  void audio.unlockAndStart();
  audio.playQuill();
  state = createInitialState();
  state.screen = 'playing';
  syncAll();
}

function handleAdjustLabor(task: TaskKey, delta: number): void {
  if (adjustLabor(state, task, delta)) {
    void audio.unlockAndStart();
    audio.playQuill();
    syncAll();
  }
}

function handleStationClick(task: TaskKey): void {
  if (state.screen !== 'playing') return;
  ui?.highlightTask(task);
  if (adjustLabor(state, task, 1)) {
    void audio.unlockAndStart();
    audio.playQuill();
    syncAll();
  } else {
    audio.playQuill();
  }
}

function handleToggleRationing(): void {
  if (toggleEmergencyRationing(state)) {
    void audio.unlockAndStart();
    audio.playQuill();
    syncAll();
  }
}

function handleToggleScouting(): void {
  if (toggleScoutingParty(state)) {
    void audio.unlockAndStart();
    audio.playQuill();
    syncAll();
  }
}

function handleEndTurn(): void {
  if (state.screen !== 'playing') return;
  void audio.unlockAndStart();

  const report = advanceMonth(state);
  colonyScene?.playTurnFeedback(report);

  // Play crisp contextual sound effects
  const hasInkBlot = report.events.some((e) => e.inkBlots > 0);
  const hasFreeze = report.events.some((e) => e.sfx === 'wind');
  const hasChime = report.events.some((e) => e.sfx === 'chime');
  const hasCoin = report.events.some((e) => e.sfx === 'coin');
  const hasAlert = report.events.some((e) => e.sfx === 'alert');

  if (hasInkBlot) {
    audio.playInkBlot();
  } else if (hasFreeze || state.season === 'winter') {
    audio.playWind();
  } else if (hasChime) {
    audio.playChime();
  } else if (hasCoin || state.labor.gold >= 3) {
    audio.playCoin();
  } else if (hasAlert) {
    audio.playAlert();
  } else {
    audio.playHammer();
  }

  const postScreen: string = state.screen;
  if (postScreen === 'gameover') {
    if (state.victory) {
      audio.playChime();
    } else {
      audio.playInkBlot();
    }
    void persistRecordOnEnd().then(() => ui?.render(state, record));
  }

  syncAll();
}

function handleToggleMute(): void {
  void audio.unlockAndStart();
  const muted = audio.toggleMute();
  ui?.setMutedLabel(muted);
}

async function boot(): Promise<void> {
  // Wait for bundled Spectral OFL fonts before first canvas text draw
  try {
    await document.fonts.ready;
  } catch {
    // Continue even if font readiness rejects
  }

  ui = new LedgerUI({
    onStart: handleStartGame,
    onRestart: handleRestartGame,
    onAdjustLabor: handleAdjustLabor,
    onToggleRationing: handleToggleRationing,
    onToggleScouting: handleToggleScouting,
    onEndTurn: handleEndTurn,
    onToggleMute: handleToggleMute,
  });
  ui.setMutedLabel(audio.isMuted());

  colonyScene = new ColonyScene();
  colonyScene.setCallbacks(handleStationClick, () => {
    syncAll();
  });

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#231911',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      powerPreference: 'default',
    },
    scene: [colonyScene],
  };

  phaserGame = new Phaser.Game(config);

  // Handle WebGL context loss gracefully
  const container = document.getElementById('game-container');
  container?.addEventListener(
    'webglcontextlost',
    (ev) => {
      ev.preventDefault();
    },
    false
  );

  // Keyboard shortcuts
  window.addEventListener('keydown', (ev) => {
    if (ev.code === 'KeyM') {
      handleToggleMute();
    } else if (ev.code === 'Enter' || ev.code === 'Space') {
      if (state.screen === 'title') {
        ev.preventDefault();
        handleStartGame();
      }
    }
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    state: {
      screen: state.screen,
      score: state.score,
      lives: state.settlers,
      month: state.monthIndex + 1,
      season: state.season,
      settlers: state.settlers,
      meters: { ...state.meters },
      inkBlotCount: state.inkBlotCount,
      victory: state.victory,
      player: { x: 960, y: 455 },
    },
    sim(seconds: number): void {
      const steps = Math.max(1, Math.round(seconds * 30));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        colonyScene?.stepSimulation(dt);
      }
    },
    pause(): void {
      paused = true;
      phaserGame?.scene.pause('ColonyScene');
    },
    resume(): void {
      if (!paused) return;
      paused = false;
      phaserGame?.scene.resume('ColonyScene');
    },
    startGame(): void {
      handleStartGame();
    },
    advanceTurn(): void {
      handleEndTurn();
    },
    setAllocation(task: TaskKey, count: number): void {
      if (setLaborCount(state, task, count)) {
        syncAll();
      }
    },
    toggleRationing(): void {
      handleToggleRationing();
    },
    toggleScouting(): void {
      handleToggleScouting();
    },
  };

  void hydrateRecord();
  syncAll();
}

void boot();
