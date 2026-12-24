import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { IndustrialAudio } from './audio/sfx';
import { FactoryScene } from './scenes/FactoryScene';
import { ArsenalSimulation } from './sim/simulation';
import { PersistedRecord, ProductType, RationLevel } from './types';
import { HudController } from './ui/hud';

const RECORD_KEY = 'arsenal_democracy_record_v1';
const DEFAULT_RECORD: PersistedRecord = {
  bestScore: 0,
  bestGrade: 'D',
  campaignsWon: 0,
};

const GRADE_RANK: Record<string, number> = { S: 5, A: 4, B: 3, C: 2, D: 1 };

async function bootstrap(): Promise<void> {
  // Wait for bundled offline OFL fonts before rendering canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  const audio = new IndustrialAudio();
  void audio.preload();

  const sim = new ArsenalSimulation();
  const hud = new HudController(sim, audio);
  const scene = new FactoryScene();

  const rawRecord = await loadState<PersistedRecord>(RECORD_KEY, DEFAULT_RECORD);
  const record: PersistedRecord = {
    bestScore: Number.isFinite(rawRecord?.bestScore) ? rawRecord.bestScore : 0,
    bestGrade: typeof rawRecord?.bestGrade === 'string' ? rawRecord.bestGrade : 'D',
    campaignsWon: Number.isFinite(rawRecord?.campaignsWon) ? rawRecord.campaignsWon : 0,
  };

  sim.on('gameover', (st) => {
    const updated: PersistedRecord = {
      bestScore: Math.max(record.bestScore, st.score),
      bestGrade:
        (GRADE_RANK[st.grade] ?? 0) > (GRADE_RANK[record.bestGrade] ?? 0)
          ? st.grade
          : record.bestGrade,
      campaignsWon: record.campaignsWon + (st.outcome === 'victory' ? 1 : 0),
    };
    record.bestScore = updated.bestScore;
    record.bestGrade = updated.bestGrade;
    record.campaignsWon = updated.campaignsWon;
    void saveState(RECORD_KEY, updated);
  });

  scene.bindSimulation(sim, () => {
    hud.enableStartButton(record);
    hud.render(sim.state);
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#101B33',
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

  // Keyboard shortcuts for desktop players
  window.addEventListener('keydown', (e) => {
    if (sim.state.screen !== 'playing') return;
    if (e.code === 'Space') {
      e.preventDefault();
      audio.playUiClick();
      sim.togglePause();
    } else if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
      audio.playUiClick();
      sim.selectBay(Number(e.key) - 1);
    } else if (e.key === 'Escape') {
      sim.selectBay(null);
    } else if (e.key.toLowerCase() === 'm') {
      audio.toggleMute();
      hud.render(sim.state);
    }
  });

  // Expose deterministic window.game handle for automated playtesting
  window.game = {
    get state() {
      const s = sim.state;
      return {
        screen: s.screen,
        score: s.score,
        lives: Math.max(0, Math.round(s.morale)),
        player: { x: s.selectedBayId ?? 0, y: s.currentMonth },
        year: s.year,
        month: s.monthIndex + 1,
        steel: Math.floor(s.steel),
        aluminum: Math.floor(s.aluminum),
        rubber: Math.floor(s.rubber),
        morale: Math.round(s.morale),
        readiness: Math.round(s.readiness),
        shipsLaunched: s.shipsLaunched,
        bombersBuilt: s.bombersBuilt,
        trucksBuilt: s.trucksBuilt,
        convoysDelivered: s.convoysDelivered,
        nightShiftsActive: s.nightShiftsActive,
        pendingInspection: s.pendingInspection !== null,
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      hud.render(sim.state);
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    startGame() {
      sim.startNewCampaign();
      hud.render(sim.state);
    },
    selectBay(bayId: number) {
      sim.selectBay(bayId);
    },
    retoolBay(bayId: number, product: ProductType) {
      return sim.retoolBay(bayId, product);
    },
    triggerScrapDrive() {
      return sim.triggerScrapDrive();
    },
    trainWelders() {
      return sim.trainWelders();
    },
    enactFepc() {
      return sim.enactFepc();
    },
    toggleNightShifts() {
      sim.toggleNightShifts();
    },
    setRationLevel(level: RationLevel) {
      sim.setRationLevel(level);
    },
    resolveInspection(zoneId: number) {
      sim.resolveInspection(zoneId);
    },
  };
}

void bootstrap();
