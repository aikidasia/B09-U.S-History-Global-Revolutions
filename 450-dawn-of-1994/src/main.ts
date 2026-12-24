import Phaser from 'phaser';
import { ACTIONS } from './data/content';
import { MapScene } from './scenes/MapScene';
import { AudioController } from './systems/AudioController';
import { Simulation } from './systems/Simulation';
import { UIOverlay } from './ui/UIOverlay';
import type { ActionType, RegionId, SimStateSnapshot } from './types';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed if font loading fails in headless environments
    }
  }

  const sim = new Simulation();
  const audio = new AudioController();
  const uiRoot = document.getElementById('ui-root')!;

  let selectedAction: ActionType | null = null;
  let focusedRegion: RegionId | null = null;

  const mapScene = new MapScene();

  const syncSelection = () => {
    mapScene.setSelection(selectedAction, focusedRegion);
    ui.update(sim.getSnapshot(), selectedAction, focusedRegion);
  };

  const handleRegionClick = (regionId: RegionId) => {
    const snap = sim.getSnapshot();
    if (snap.screen !== 'playing') return;
    void audio.initAndUnlock();

    if (selectedAction) {
      const ok = sim.deploy(selectedAction, regionId);
      if (ok) {
        selectedAction = null;
        focusedRegion = null;
        syncSelection();
        return;
      }
    }

    // Otherwise focus this region (clicking again clears focus)
    focusedRegion = focusedRegion === regionId ? null : regionId;
    audio.playSfx('click');
    syncSelection();
  };

  const handleSelectAction = (action: ActionType) => {
    const snap = sim.getSnapshot();
    if (snap.screen !== 'playing') return;
    void audio.initAndUnlock();

    // If a region is already focused, deploy immediately!
    if (focusedRegion) {
      const ok = sim.deploy(action, focusedRegion);
      if (ok) {
        selectedAction = null;
        focusedRegion = null;
        syncSelection();
        return;
      }
    }

    selectedAction = selectedAction === action ? null : action;
    audio.playSfx('click');
    syncSelection();
  };

  const startGame = () => {
    void audio.initAndUnlock();
    audio.playSfx('click');
    selectedAction = null;
    focusedRegion = null;
    sim.start();
    syncSelection();
  };

  const ui = new UIOverlay(uiRoot, {
    onStart: startGame,
    onRestart: startGame,
    onSelectAction: handleSelectAction,
    onResolveDilemma: (idx) => {
      void audio.initAndUnlock();
      sim.resolveDilemma(idx);
    },
    onTogglePause: () => {
      void audio.initAndUnlock();
      audio.playSfx('click');
      sim.togglePause();
    },
    onToggleSpeed: () => {
      void audio.initAndUnlock();
      audio.playSfx('click');
      sim.toggleSpeed();
    },
    onToggleMute: () => {
      const muted = audio.toggleMute();
      ui.setMuted(muted);
    },
  });

  ui.setMuted(audio.isMuted());

  mapScene.bindSimulation(sim, handleRegionClick, () => {
    ui.setReady(true);
  });

  // Wire Simulation events to UI & Audio
  const updateWindowHandle = (snap: SimStateSnapshot) => {
    const lives = Math.max(0, Math.round(snap.metrics.stability));
    window.game = {
      state: {
        screen: snap.screen === 'victory' ? 'gameover' : snap.screen,
        score: snap.score,
        lives,
        month: snap.month,
        metrics: snap.metrics,
        tokens: snap.tokens,
        activeFlashpoints: snap.flashpoints.length,
        securedPillars: snap.securedPillars,
        player: {
          selectedAction,
          focusedRegion,
        },
      },
      sim(seconds: number) {
        const stepSize = 0.1;
        let rem = seconds;
        while (rem > 0) {
          const dt = Math.min(stepSize, rem);
          sim.step(dt);
          rem -= dt;
        }
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      start() {
        startGame();
      },
      deploy(action: ActionType, regionId: RegionId) {
        return sim.deploy(action, regionId);
      },
      resolveDilemma(choiceIndex: number) {
        return sim.resolveDilemma(choiceIndex);
      },
    };
  };

  sim.on('stateChanged', (snap) => {
    ui.update(snap, selectedAction, focusedRegion);
    updateWindowHandle(snap);
  });

  sim.on('deployed', (ev) => {
    audio.playSfx(ev.resolved ? 'resolve' : 'deploy');
    if (navigator.vibrate) navigator.vibrate(15);
  });

  sim.on('flashpointSpawned', () => {
    audio.playSfx('alert');
  });

  sim.on('dilemmaOpened', () => {
    audio.playSfx('alert');
  });

  sim.on('dilemmaResolved', (ev) => {
    audio.playSfx(ev.positive ? 'dial_up' : 'dial_down');
  });

  sim.on('ended', (ev) => {
    audio.playSfx(ev.victory ? 'victory' : 'dial_down');
  });

  // Initialize title state
  sim.reset(false);
  updateWindowHandle(sim.getSnapshot());

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    const snap = sim.getSnapshot();
    if (e.key === 'm' || e.key === 'M') {
      const muted = audio.toggleMute();
      ui.setMuted(muted);
      return;
    }
    if (snap.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      startGame();
      return;
    }
    if (snap.screen === 'playing') {
      if (e.key === ' ') {
        e.preventDefault();
        sim.togglePause();
        return;
      }
      const act = ACTIONS.find((a) => a.hotkey === e.key);
      if (act) {
        handleSelectAction(act.id);
      }
    }
  });

  // Boot Phaser 4 with responsive full-viewport scaling & trilinear mipmaps
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#151c33',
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

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (ev) => {
        ev.preventDefault();
        sim.setPaused(true);
      });
      canvas.addEventListener('webglcontextrestored', () => {
        sim.setPaused(false);
      });
    }
  });
}

void bootstrap();
