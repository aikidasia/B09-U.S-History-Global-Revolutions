import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { CorridorAudio } from './audio';
import { CorridorScene } from './scenes/CorridorScene';
import { CorridorSimulation } from './sim/Simulation';
import type { GameHandle, SaveRecord } from './types';
import { HudController } from './ui/HudController';

const SAVE_KEY = 'corridor1947_record';
const DEFAULT_RECORD: SaveRecord = { bestScore: 0, shiftsCompleted: 0 };

async function boot(): Promise<void> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed if font loading fails in headless mode.
    }
  }

  const audio = new CorridorAudio();
  void audio.preload();

  let record: SaveRecord = { ...DEFAULT_RECORD };
  try {
    const loaded = await loadState<SaveRecord>(SAVE_KEY, DEFAULT_RECORD);
    record = {
      bestScore: Number.isFinite(loaded?.bestScore) ? loaded.bestScore : 0,
      shiftsCompleted: Number.isFinite(loaded?.shiftsCompleted) ? loaded.shiftsCompleted : 0,
    };
  } catch {
    record = { ...DEFAULT_RECORD };
  }

  let sceneRef: CorridorScene | null = null;
  let hudRef: HudController | null = null;

  const sim = new CorridorSimulation({
    onSfx: (name) => audio.play(name),
    onFloat: (x, y, text, color) => {
      sceneRef?.spawnFloatingNote(x, y, text, color);
    },
    onShiftEnd: (victory) => {
      const nextRecord: SaveRecord = {
        bestScore: Math.max(record.bestScore, sim.score),
        shiftsCompleted: record.shiftsCompleted + (victory ? 1 : 0),
      };
      record = nextRecord;
      void saveState(SAVE_KEY, record);
      hudRef?.setRecord(record);
      hudRef?.showSummary(victory, record);
      if (victory) {
        audio.play('treaty');
      } else {
        audio.play('alert');
      }
    },
  });

  const scene = new CorridorScene();
  sceneRef = scene;

  const hud = new HudController(
    sim,
    audio,
    () => {
      sim.startNewShift();
      hud.sync();
    },
    () => {
      sim.startNewShift();
      hud.sync();
    }
  );
  hudRef = hud;
  hud.setRecord(record);

  scene.configure(
    sim,
    (info) => hud.setTooltip(info),
    () => hud.sync()
  );

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-root',
    backgroundColor: '#F4EFE6',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Keep HUD smoothly synchronized with simulation state (~10 Hz)
  window.setInterval(() => {
    hud.sync();
  }, 100);

  // Keyboard shortcuts for desktop coordinators
  window.addEventListener('keydown', (e) => {
    if (sim.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      audio.unlockAndStartBgm();
      sim.startNewShift();
      hud.sync();
      return;
    }
    if (sim.screen !== 'playing') return;
    const k = e.key.toLowerCase();
    if (k === '1') {
      sim.setTool('dispatch');
      hud.sync();
    } else if (k === '2') {
      sim.setTool('tent');
      hud.sync();
    } else if (k === '3') {
      sim.setTool('liaison');
      hud.sync();
    } else if (k === 'q') {
      sim.shiftSluice(0.1);
      hud.sync();
    } else if (k === 'e') {
      sim.shiftSluice(-0.1);
      hud.sync();
    } else if (k === 'a') {
      sim.enactTreaty('schedule');
      hud.sync();
    } else if (k === 's') {
      sim.enactTreaty('canal');
      hud.sync();
    } else if (k === ' ') {
      e.preventDefault();
      sim.togglePause();
      hud.sync();
    } else if (k === 'f') {
      sim.toggleSpeed();
      hud.sync();
    } else if (k === 'm') {
      audio.toggleMute();
      hud.sync();
    }
  });

  // Expose deterministic window.game handle for playtesting and inspection
  const handle: GameHandle = {
    get state() {
      return {
        screen: sim.screen,
        score: sim.score,
        lives: Math.ceil(sim.stability / 20),
        day: sim.day,
        stability: Math.round(sim.stability),
        passengersCleared: sim.passengersCleared,
        availableTrains: sim.availableTrains,
        westWater: Math.round(sim.headworks.westWater),
        eastWater: Math.round(sim.headworks.eastWater),
        player: {
          tool: sim.tool,
          goodwill: Math.round(sim.goodwill),
        },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const stepDt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(stepDt);
      }
      hud.sync();
    },
    pause() {
      sim.paused = true;
      hud.sync();
    },
    resume() {
      sim.paused = false;
      hud.sync();
    },
    start() {
      sim.startNewShift();
      hud.sync();
    },
    dispatchStation(id) {
      const ok = sim.dispatchStation(id);
      hud.sync();
      return ok;
    },
    toggleJunction(id) {
      sim.toggleJunction(id);
      hud.sync();
    },
    shiftSluice(deltaWest) {
      sim.shiftSluice(deltaWest);
      hud.sync();
    },
    enactTreaty(kind) {
      const ok = sim.enactTreaty(kind);
      hud.sync();
      return ok;
    },
  };

  window.game = handle;
}

void boot();
