import Phaser from 'phaser';
import { AudioController } from './audio';
import { CITY_CONFIGS } from './data';
import { MapScene } from './MapScene';
import { GameSimulation } from './simulation';
import { UIController } from './ui';
import type { CityId, GameHandle, SimEvent } from './types';

async function bootstrap(): Promise<void> {
  // Wait for bundled Spectral OFL fonts before rendering Phaser text
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  const sim = new GameSimulation();
  const audio = new AudioController();
  void audio.preload();

  const mapScene = new MapScene();
  const ui = new UIController(
    sim,
    audio,
    () => {
      sim.reset('playing');
      ui.forceRefreshActions();
    },
    () => {
      sim.reset('playing');
      ui.forceRefreshActions();
    }
  );

  // Wire simulation audio & visual feedback events
  sim.onEvent((ev: SimEvent) => {
    switch (ev.type) {
      case 'telegraph':
        audio.playTelegraph();
        break;
      case 'spark_snap':
        audio.playSparkSnap();
        break;
      case 'static_hum':
        audio.playStaticHum();
        break;
      case 'connection_rip':
        audio.playConnectionRip();
        break;
      case 'charter_signed':
      case 'serfdom_ended':
        audio.playCharterSign();
        break;
      case 'courier_sent':
        audio.playCourierSend();
        break;
      case 'jam_cleared':
      case 'wire_repaired':
        audio.playJamCounter();
        break;
      case 'charter_ready':
        audio.playUiClick();
        break;
      default:
        break;
    }
  });

  mapScene.bind(
    sim,
    () => {
      ui.setReady();
      ui.sync();
    },
    () => {
      audio.unlockAndStartBgm();
      audio.playUiClick();
      ui.forceRefreshActions();
    }
  );

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1b150f',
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

  // Drive simulation from Phaser's main step so it stays synchronized with rAF & paused page clocks
  let uiSyncAccum = 0;
  game.events.on(Phaser.Core.Events.STEP, (_time: number, delta: number) => {
    sim.step(delta / 1000);
    uiSyncAccum += delta;
    if (uiSyncAccum >= 80) {
      uiSyncAccum = 0;
      ui.sync();
    }
  });

  // Graceful WebGL context loss handling
  const attachContextHandlers = (): void => {
    const canvas = game.canvas;
    if (!canvas) return;
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      sim.paused = true;
      ui.sync();
    });
    canvas.addEventListener('webglcontextrestored', () => {
      sim.paused = false;
      ui.sync();
    });
  };
  game.events.once(Phaser.Core.Events.READY, attachContextHandlers);

  // Keyboard shortcuts (1-5 select/dispatch capitals, Space pause, M mute)
  window.addEventListener('keydown', (e) => {
    if (e.key === ' ' && sim.screen === 'playing') {
      e.preventDefault();
      sim.paused = !sim.paused;
      ui.sync();
    } else if (e.key.toLowerCase() === 'm') {
      audio.toggleMute();
      ui.sync();
    } else if (sim.screen === 'playing' && !sim.paused) {
      const idx = parseInt(e.key, 10) - 1;
      if (idx >= 0 && idx < CITY_CONFIGS.length) {
        const cityId = CITY_CONFIGS[idx].id;
        const already = sim.selected?.kind === 'city' && sim.selected.id === cityId;
        sim.selectCity(cityId);
        if (already) sim.dispatchFromCity(cityId);
        audio.unlockAndStartBgm();
        ui.forceRefreshActions();
      }
    }
  });

  // Expose deterministic window.game handle for pf-inspect & pf-playtest
  const handle: GameHandle = {
    get state() {
      return sim.getSummary();
    },
    sim(seconds: number) {
      const stepSize = 1 / 60;
      let rem = Math.max(0, seconds);
      while (rem > 0) {
        const dt = Math.min(stepSize, rem);
        sim.step(dt);
        rem -= dt;
      }
      ui.sync();
    },
    pause() {
      sim.paused = true;
      ui.sync();
    },
    resume() {
      sim.paused = false;
      ui.sync();
    },
    startNewRun() {
      sim.reset('playing');
      ui.forceRefreshActions();
    },
    dispatchCity(cityId: CityId) {
      const ok = sim.dispatchFromCity(cityId);
      ui.forceRefreshActions();
      return ok;
    },
    repairWire(wireId: string) {
      const ok = sim.repairWire(wireId);
      ui.forceRefreshActions();
      return ok;
    },
    sendCourier(wireId: string) {
      const ok = sim.sendManualCourier(wireId);
      ui.forceRefreshActions();
      return ok;
    },
    clearJam(wireId: string) {
      const ok = sim.clearJamming(wireId);
      ui.forceRefreshActions();
      return ok;
    },
    chooseCharter(index: number) {
      const ok = sim.chooseCharterOption(index);
      ui.forceRefreshActions();
      return ok;
    },
    triggerTestHazard(kind) {
      sim.triggerHazard(kind);
      ui.forceRefreshActions();
    },
  };

  window.game = handle;
}

void bootstrap();
