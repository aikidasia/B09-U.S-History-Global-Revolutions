import Phaser from 'phaser';
import { DeskScene } from './scenes/DeskScene';
import { BriefController } from './ui/BriefController';
import { computeProjectedUnanimity } from './data/cases';
import {
  DEFAULT_SAVE,
  bindCampaignAutoSave,
  clearActiveRun,
  loadCampaignSave,
  saveCampaignCheckpoint,
} from './storage';
import { sound } from './audio';
import type { CampaignSave, CaseId, GameHandle, ScreenState } from './types';

async function bootstrap(): Promise<void> {
  // Wait for offline Spectral font faces before Phaser renders canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 1200)),
      ]);
    } catch {
      // Proceed gracefully with Georgia fallback
    }
  }

  let screen: ScreenState = 'title';
  let save: CampaignSave = { ...DEFAULT_SAVE, wonPrecedents: [] };
  let outcome: 'none' | 'unanimous' | 'fractured' = 'none';
  let focusedCaseId: CaseId = 'gaines';
  let paused = false;

  const deskScene = new DeskScene();

  const updatePublicState = (): void => {
    if (!window.game) return;
    window.game.state = {
      screen,
      score: save.score,
      lives: Math.max(0, 9 - computeProjectedUnanimity(save.wonPrecedents)),
      player: {
        wonPrecedents: [...save.wonPrecedents],
        projectedUnanimity: computeProjectedUnanimity(save.wonPrecedents),
        activeCaseId: ui.getActiveCaseId(),
        focusedCaseId,
        outcome,
      },
    };
  };

  const ui = new BriefController({
    onStartNew: () => {
      save = {
        ...DEFAULT_SAVE,
        wonPrecedents: [],
        bestUnanimity: save.bestUnanimity,
        bestScore: save.bestScore,
      };
      outcome = 'none';
      void clearActiveRun({ bestUnanimity: save.bestUnanimity, bestScore: save.bestScore });
      screen = 'playing';
      ui.setScreen('playing');
      ui.updateHud();
      deskScene.refreshVisualStates();
      updatePublicState();
    },

    onContinue: () => {
      screen = 'playing';
      ui.setScreen('playing');
      ui.updateHud();
      deskScene.refreshVisualStates();
      updatePublicState();
    },

    onResetCampaign: () => {
      save = {
        ...DEFAULT_SAVE,
        wonPrecedents: [],
        bestUnanimity: save.bestUnanimity,
        bestScore: save.bestScore,
      };
      outcome = 'none';
      void clearActiveRun({ bestUnanimity: save.bestUnanimity, bestScore: save.bestScore });
      screen = 'playing';
      ui.setScreen('playing');
      ui.updateHud();
      deskScene.refreshVisualStates();
      updatePublicState();
    },

    onCaseWon: (caseId: CaseId, pointsEarned: number) => {
      if (!save.wonPrecedents.includes(caseId)) {
        save.wonPrecedents.push(caseId);
        save.score += pointsEarned;
        save.bestScore = Math.max(save.bestScore, save.score);
      }
      save.attempts += 1;
      ui.updateHud();
      deskScene.refreshVisualStates();
      deskScene.playCaseWonEffect(caseId);
      void saveCampaignCheckpoint(save);
      updatePublicState();
    },

    onBrownResolved: (unanimity: number, pointsEarned: number, won: boolean) => {
      save.attempts += 1;
      save.bestUnanimity = Math.max(save.bestUnanimity, unanimity);
      if (won) {
        if (!save.wonPrecedents.includes('brown')) {
          save.wonPrecedents.push('brown');
          save.score += pointsEarned;
        }
        save.bestScore = Math.max(save.bestScore, save.score);
        outcome = 'unanimous';
        screen = 'gameover';
        deskScene.playCaseWonEffect('brown');
      } else {
        outcome = 'fractured';
        screen = 'playing';
      }
      ui.updateHud();
      deskScene.refreshVisualStates();
      void saveCampaignCheckpoint(save);
      updatePublicState();
    },

    onBriefClosed: () => {
      if (outcome === 'unanimous') {
        screen = 'gameover';
      }
      updatePublicState();
    },

    onAttemptPenalty: (penalty: number) => {
      save.attempts += 1;
      save.score = Math.max(0, save.score - penalty);
      ui.updateHud();
      updatePublicState();
    },

    getWonPrecedents: () => save.wonPrecedents,
    getScore: () => save.score,
  });

  deskScene.setBridge({
    getWonPrecedents: () => save.wonPrecedents,
    isInteractiveAllowed: () => screen !== 'title' && !ui.isModalOpen(),
    onSelectCase: (caseId: CaseId) => {
      void sound.unlockAndStartBgm();
      focusedCaseId = caseId;
      ui.openCase(caseId);
      updatePublicState();
    },
    onFocusChanged: (caseId: CaseId) => {
      focusedCaseId = caseId;
      updatePublicState();
    },
    onSceneReady: () => {
      ui.updateHud();
      updatePublicState();
    },
  });

  // Hydrate saved campaign progress if any exists
  save = await loadCampaignSave();
  ui.setContinueVisible(save.wonPrecedents.length > 0 && !save.wonPrecedents.includes('brown'));
  ui.updateHud();

  bindCampaignAutoSave(() => save);

  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#190e0a',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      roundPixels: false,
    },
    scene: [deskScene],
  });

  // Graceful WebGL context loss handling
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  const handle: GameHandle = {
    state: {
      screen,
      score: save.score,
      lives: 5,
      player: {
        wonPrecedents: [...save.wonPrecedents],
        projectedUnanimity: computeProjectedUnanimity(save.wonPrecedents),
        activeCaseId: null,
        focusedCaseId,
        outcome: 'none',
      },
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        deskScene.stepSimulation(dt);
      }
      updatePublicState();
    },
    pause() {
      if (!paused) {
        paused = true;
        phaserGame.scene.pause('DeskScene');
      }
    },
    resume() {
      if (paused) {
        paused = false;
        phaserGame.scene.resume('DeskScene');
      }
    },
    openCase(caseId: CaseId) {
      if (screen === 'title') {
        screen = 'playing';
        ui.setScreen('playing');
      }
      ui.openCase(caseId);
      updatePublicState();
    },
    startCampaign() {
      screen = 'playing';
      ui.setScreen('playing');
      ui.updateHud();
      deskScene.refreshVisualStates();
      updatePublicState();
    },
  };

  window.game = handle;
  updatePublicState();
}

void bootstrap();
