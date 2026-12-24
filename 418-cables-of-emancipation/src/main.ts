import { WarRoomAudio } from './audio';
import { GameEngine } from './engine';
import { WarRoomMapRenderer } from './mapRenderer';
import { WarRoomUI } from './ui';
import type { MapNodeId } from './types';

function boot(): void {
  const canvas = document.getElementById('war-room-canvas') as HTMLCanvasElement | null;
  if (!canvas) throw new Error('Missing #war-room-canvas');

  const audio = new WarRoomAudio();
  let ui!: WarRoomUI;
  let renderer!: WarRoomMapRenderer;

  const engine = new GameEngine({
    onStateChange: (state) => {
      ui.render(state);
    },
    onOutcomeToast: (title, body, delta, origin, isGood) => {
      ui.showToast(title, body, delta);
      renderer.spawnStampBurst(origin, isGood ? '#69e09d' : '#ff7a7a');
    },
    onCrisisAlert: () => {
      audio.playAlert();
    },
    onFanfare: () => {
      audio.playFanfare();
    },
  });

  renderer = new WarRoomMapRenderer(canvas, (nodeId: MapNodeId) => {
    audio.unlockAndStartBgm();
    const opened = engine.inspectByNode(nodeId);
    if (opened) {
      const d = engine.state.activeDispatches.find(
        (item) => item.id === engine.state.inspectedDispatchId
      );
      if (d?.kind === 'cable') {
        audio.playTelegraph();
      } else {
        audio.playParchment();
      }
    }
  });

  ui = new WarRoomUI({
    onStart: () => {
      audio.unlockAndStartBgm();
      audio.playStamp();
      engine.start();
    },
    onRestart: () => {
      audio.unlockAndStartBgm();
      audio.playStamp();
      engine.restart();
    },
    onToggleMute: () => {
      audio.unlockAndStartBgm();
      return audio.toggleMute();
    },
    onInspectDispatch: (id) => {
      audio.unlockAndStartBgm();
      if (id) {
        const d = engine.state.activeDispatches.find((item) => item.id === id);
        if (d?.kind === 'cable') {
          audio.playTelegraph();
        } else {
          audio.playParchment();
        }
      }
      engine.inspectDispatch(id);
    },
    onChoosePolicy: (dispatchId, choiceId) => {
      audio.unlockAndStartBgm();
      audio.playStamp();
      engine.choosePolicy(dispatchId, choiceId);
    },
    onIssueEarlyProclamation: () => {
      audio.unlockAndStartBgm();
      audio.playStamp();
      engine.issueEarlyProclamation();
    },
  });

  ui.syncMuteButton(audio.isMuted());
  ui.render(engine.state);

  window.addEventListener('resize', () => renderer.resize());

  // Register deterministic window.game handle for inspection & playtest
  window.game = {
    get state() {
      return engine.state;
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        engine.sim(dt);
        renderer.update(dt);
      }
      renderer.render(engine.state);
    },
    pause() {
      engine.pause();
    },
    resume() {
      engine.resume();
    },
    start() {
      engine.start();
    },
    restart() {
      engine.restart();
    },
    inspectDispatch(id: string | null) {
      engine.inspectDispatch(id);
    },
    choosePolicy(dispatchId: string, choiceId: string) {
      engine.choosePolicy(dispatchId, choiceId);
    },
    issueEarlyProclamation() {
      engine.issueEarlyProclamation();
    },
  };

  let lastTs = performance.now();
  const loop = (ts: number) => {
    const dt = Math.min(0.1, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    if (!engine.state.paused) {
      engine.sim(dt);
      renderer.update(dt);
    }
    renderer.render(engine.state);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
