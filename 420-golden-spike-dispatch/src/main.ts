import Phaser from 'phaser';
import { loadState, saveState, registerAutoSave } from '@pillowfort/web-kit/platform';
import { GameAudio } from './audio';
import { GameUI } from './ui';
import { MapScene } from './scenes/MapScene';
import { SavedRecords } from './types';

const DEFAULT_RECORDS: SavedRecords = {
  bestScore: 0,
  fastestWinSec: null,
  victories: 0,
};

async function bootstrap(): Promise<void> {
  // Wait for bundled OFL fonts before rendering Canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if fonts check rejects
    }
  }

  const loadedRaw = await loadState<Partial<SavedRecords>>('golden_spike_records', DEFAULT_RECORDS);
  const records: SavedRecords = {
    bestScore: Number.isFinite(loadedRaw?.bestScore) ? Number(loadedRaw.bestScore) : 0,
    fastestWinSec:
      loadedRaw?.fastestWinSec !== null && Number.isFinite(loadedRaw?.fastestWinSec)
        ? Number(loadedRaw.fastestWinSec)
        : null,
    victories: Number.isFinite(loadedRaw?.victories) ? Number(loadedRaw.victories) : 0,
  };

  const audio = new GameAudio();
  void audio.init();

  const mapScene = new MapScene();

  const ui = new GameUI({
    onStart: () => mapScene.startGame(),
    onRestart: () => mapScene.restartGame(),
    onDispatch: (line) => {
      mapScene.dispatchTrain(line);
    },
    onSelectTool: (tool) => mapScene.selectTool(tool),
    onToggleDials: (open) => mapScene.setDialsOpen(open),
    onAdjustDial: (id, delta) => mapScene.adjustDial(id, delta),
    onSnapDial: (id) => mapScene.snapDial(id),
    onTogglePause: () => mapScene.togglePause(),
    onToggleMute: () => {
      const muted = audio.toggleMute();
      ui.setMuteState(muted);
    },
  });

  ui.setRecords(records);
  ui.setMuteState(audio.isMuted());

  mapScene.setHooks({
    audio,
    onSyncUI: (state, dials, cooldowns) => {
      ui.sync(state, dials, cooldowns, records);
    },
    onAlert: (msg, variant = 'info', durationMs) => {
      ui.showAlert(msg, variant, durationMs);
    },
    onGameEnded: (victory, score, elapsedSec) => {
      if (score > records.bestScore) {
        records.bestScore = score;
      }
      if (victory) {
        records.victories += 1;
        if (records.fastestWinSec === null || elapsedSec < records.fastestWinSec) {
          records.fastestWinSec = Math.round(elapsedSec);
        }
      }
      ui.setRecords(records);
      void saveState('golden_spike_records', records);
    },
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1c120c',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
  });

  // WebGL context loss recovery safeguard
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Keyboard shortcuts (1-4 tools, Q/E dispatch, T time-zone dials, Space pause, M mute)
  window.addEventListener('keydown', (ev) => {
    const key = ev.key.toLowerCase();
    const snap = mapScene.getStateSnapshot();
    if (snap.screen === 'title' && (key === 'enter' || key === ' ')) {
      ev.preventDefault();
      mapScene.startGame();
      return;
    }
    if (snap.screen !== 'playing' && snap.screen !== 'paused') return;

    if (key === '1') mapScene.selectTool('dynamite');
    else if (key === '2') mapScene.selectTool('shovel');
    else if (key === '3') mapScene.selectTool('snowshed');
    else if (key === '4') mapScene.selectTool('gauge');
    else if (key === 'q') mapScene.dispatchTrain('cp');
    else if (key === 'e') mapScene.dispatchTrain('up');
    else if (key === 't') mapScene.setDialsOpen(!snap.dialsOpen);
    else if (key === 'escape' && snap.dialsOpen) mapScene.setDialsOpen(false);
    else if (key === ' ') {
      ev.preventDefault();
      mapScene.togglePause();
    } else if (key === 'm') {
      const muted = audio.toggleMute();
      ui.setMuteState(muted);
    }
  });

  // Auto-save lifetime records on tab close
  registerAutoSave(() => ({ golden_spike_records: records }), { intervalMs: 15000 });

  // Expose typed window.game handle for deterministic playtesting
  window.game = {
    get state() {
      return mapScene.getStateSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 30));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        mapScene.stepSimulation(dt);
      }
    },
    pause() {
      if (mapScene.getStateSnapshot().screen === 'playing') {
        mapScene.togglePause();
      }
    },
    resume() {
      if (mapScene.getStateSnapshot().screen === 'paused') {
        mapScene.togglePause();
      }
    },
    start() {
      mapScene.startGame();
    },
    restart() {
      mapScene.restartGame();
    },
    dispatchTrain(line) {
      return mapScene.dispatchTrain(line);
    },
    openDials(open) {
      mapScene.setDialsOpen(open);
    },
    alignAllDials() {
      mapScene.alignAllDials();
    },
    selectTool(tool) {
      mapScene.selectTool(tool);
    },
  };
}

void bootstrap();
