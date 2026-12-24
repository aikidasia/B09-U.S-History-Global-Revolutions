import Phaser from 'phaser';
import { MapScene } from './scenes/MapScene';
import { SoundController } from './systems/audio';
import { isCheckpointId, isCityId, TransitionSimulation } from './systems/simulation';
import { ActionId, NodeId, SimFeedbackEvent } from './types';
import { HudController } from './ui/hud';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed cleanly if fonts promise rejects
    }
  }

  const sim = new TransitionSimulation();
  const sound = new SoundController();
  const audioPreloadPromise = sound.preload();

  let sceneRef: MapScene | null = null;
  let pendingVisualEvents: SimFeedbackEvent[] = [];

  const handleEventsAudioAndQueue = (): void => {
    const events = sim.drainEvents();
    for (const ev of events) {
      pendingVisualEvents.push(ev);
      switch (ev.type) {
        case 'march':
          sound.playMarch();
          break;
        case 'breakthrough':
        case 'diplomacy':
          sound.playDiplomacy();
          break;
        case 'reroute':
          sound.playReroute();
          break;
        case 'freeze':
        case 'stall':
          sound.playFreeze();
          break;
        case 'gate_open':
        case 'win':
          sound.playOpen();
          break;
      }
    }
  };

  const syncAll = (): void => {
    handleEventsAudioAndQueue();
    const snap = sim.getSnapshot();
    hud.render(snap);
    if (window.game) {
      window.game.state = snap;
    }
  };

  const triggerAction = (action: ActionId): boolean => {
    sound.unlockAndStartBgm();
    const ok = sim.triggerAction(action);
    if (ok) {
      syncAll();
    }
    return ok;
  };

  const selectNode = (id: NodeId): void => {
    sound.unlockAndStartBgm();
    sound.playClick();
    sim.selectNode(id);
    syncAll();
  };

  const startGame = (): void => {
    sound.unlockAndStartBgm();
    sound.playDiplomacy();
    sim.start();
    syncAll();
  };

  const restartGame = (): void => {
    sound.unlockAndStartBgm();
    sound.playClick();
    sim.start();
    syncAll();
  };

  const hud = new HudController({
    onStart: startGame,
    onRestart: restartGame,
    onAction: triggerAction,
    onToggleMute: () => {
      sound.unlockAndStartBgm();
      return sound.toggleMute();
    },
  });

  const mapScene = new MapScene({
    getSnapshot: () => sim.getSnapshot(),
    drainEvents: () => {
      if (pendingVisualEvents.length === 0) return [];
      const out = pendingVisualEvents;
      pendingVisualEvents = [];
      return out;
    },
    onStep: (dt) => {
      sim.step(dt);
      syncAll();
    },
    onSelectNode: selectNode,
    onReady: () => {
      audioPreloadPromise.finally(() => {
        hud.setReady(sound.isMuted());
        syncAll();
      });
    },
  });
  sceneRef = mapScene;

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#0b111e',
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
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Keyboard shortcuts for desktop players
  window.addEventListener('keydown', (e) => {
    const snap = sim.getSnapshot();
    if (snap.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      startGame();
      return;
    }
    if (snap.screen !== 'playing') return;

    const key = e.key.toLowerCase();
    const keyMap: Record<string, NodeId> = {
      '1': 'bornholmer',
      '2': 'charlie',
      '3': 'oberbaum',
      '4': 'warsaw',
      '5': 'budapest',
      '6': 'prague',
      '7': 'leipzig',
    };
    if (keyMap[key]) {
      selectNode(keyMap[key]);
      return;
    }

    if (key === 'm') {
      sound.toggleMute();
      return;
    }

    if (isCityId(snap.selectedNode)) {
      if (key === 'q') triggerAction('coordinate_march');
      else if (key === 'w' || key === 'e' || key === ' ') triggerAction('spark_breakthrough');
    } else if (isCheckpointId(snap.selectedNode)) {
      if (key === 'q') triggerAction('reroute_marchers');
      else if (key === 'e' || key === 'w' || key === ' ') triggerAction('diplomatic_gesture');
    }
  });

  // Expose deterministic window.game handle for pf-inspect / pf-playtest
  window.game = {
    state: sim.getSnapshot(),
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      syncAll();
      sceneRef?.syncVisuals(dt);
    },
    pause() {
      sceneRef?.setPaused(true);
    },
    resume() {
      sceneRef?.setPaused(false);
    },
    startGame,
    restartGame,
    selectNode,
    triggerAction,
  };
}

bootstrap();
