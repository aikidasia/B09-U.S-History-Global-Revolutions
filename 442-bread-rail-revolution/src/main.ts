import Phaser from 'phaser';
import { GameAudio } from './audio';
import { MapScene } from './scenes/MapScene';
import { Simulation } from './simulation';
import { UIController } from './ui';
import type { AllocationKey, LandReformPolicy } from './types';

async function bootstrap(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Proceed even if font API is unavailable
  }

  const sim = new Simulation();
  const ui = new UIController();
  const audio = new GameAudio();
  const mapScene = new MapScene();

  const syncAll = () => {
    const snap = sim.getSnapshot();
    ui.render(snap);
    if (mapScene.scene && mapScene.scene.isActive()) {
      mapScene.syncState(snap);
    }
    if (window.game) {
      window.game.state = snap;
    }
  };

  mapScene.bindCallbacks(
    sim.getSnapshot(),
    (nodeId: string) => {
      audio.playClick();
      sim.selectNode(nodeId);
      ui.showNodeInspector(nodeId);
      syncAll();
    },
    () => {
      syncAll();
    }
  );

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#F5F0E6',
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

  // Wire UI Events
  ui.on('start', () => {
    void audio.unlockAndStartBgm();
    audio.playStamp();
    sim.startGame();
    syncAll();
  });

  ui.on('restart', () => {
    void audio.unlockAndStartBgm();
    audio.playStamp();
    sim.reset(true);
    syncAll();
  });

  ui.on('allocChange', (key: AllocationKey, delta: number) => {
    void audio.unlockAndStartBgm();
    if (sim.adjustAllocation(key, delta)) {
      audio.playClick();
      syncAll();
    }
  });

  ui.on('policyChange', (policy: LandReformPolicy) => {
    void audio.unlockAndStartBgm();
    audio.playClick();
    sim.setLandReform(policy);
    syncAll();
  });

  ui.on('choiceSelect', (choiceId: string) => {
    void audio.unlockAndStartBgm();
    audio.playTelegraph();
    sim.selectTelegramChoice(choiceId);
    syncAll();
  });

  const handleDispatch = () => {
    void audio.unlockAndStartBgm();
    const report = sim.dispatchTurn();
    if (!report) return;

    const snap = sim.getSnapshot();
    if (snap.screen === 'gameover' && snap.ending) {
      if (snap.ending.victory) {
        audio.playVictory();
      } else {
        audio.playCollapse();
      }
    } else if (report.fuelStrikeStarted) {
      audio.playAlarm();
    } else if (report.militiaSeizedCars > 0) {
      audio.playMilitia();
    } else {
      audio.playTrain();
    }

    ui.render(snap);
    if (mapScene.scene && mapScene.scene.isActive()) {
      mapScene.syncState(snap, report);
    }
    if (window.game) {
      window.game.state = snap;
    }
  };

  ui.on('dispatch', handleDispatch);

  ui.on('toggleMute', () => {
    void audio.unlockAndStartBgm();
    const muted = audio.toggleMute();
    ui.setMutedIcon(muted);
  });

  // Keyboard shortcuts for snappy play
  window.addEventListener('keydown', (e) => {
    const snap = sim.getSnapshot();
    if (e.key === 'm' || e.key === 'M') {
      const muted = audio.toggleMute();
      ui.setMutedIcon(muted);
      return;
    }
    if (snap.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      ui.emit('start');
      return;
    }
    if (snap.screen === 'playing' && e.key === 'Enter') {
      e.preventDefault();
      handleDispatch();
    }
  });

  // Initial UI render
  ui.setMutedIcon(audio.isMuted());
  ui.render(sim.getSnapshot());

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    state: sim.getSnapshot(),
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        if (mapScene.scene && mapScene.scene.isActive()) {
          mapScene.stepSimulationVisuals(dt);
        }
      }
      window.game!.state = sim.getSnapshot();
    },
    pause() {
      game.loop.sleep();
    },
    resume() {
      game.loop.wake();
    },
    dispatchTurn: handleDispatch,
    startGame() {
      ui.emit('start');
    },
  };
}

void bootstrap();
