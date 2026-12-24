import Phaser from 'phaser';
import { ExpeditionAudio } from './audio/ExpeditionAudio';
import {
  EXPEDITION_STAGES,
  INITIAL_BOTANICALS,
  INITIAL_WILDLIFE,
  SNOW_DEADLINE_DAY,
} from './data/expeditionData';
import { MapScene } from './scenes/MapScene';
import type { ExpeditionState, ForkBranch, TradeOffer } from './types';
import { JournalUI } from './ui/JournalUI';

class ChartingTheDivideApp {
  public state: ExpeditionState;
  private audio: ExpeditionAudio;
  private ui: JournalUI;
  private phaserGame!: Phaser.Game;
  private mapScene: MapScene | null = null;
  private paused = false;
  private bannerTimer: number | null = null;
  private minigameInterval: number | null = null;

  constructor() {
    this.audio = new ExpeditionAudio();
    this.state = this.createInitialState('title');

    const uiRoot = document.getElementById('ui-root');
    if (!uiRoot) {
      throw new Error('Missing #ui-root container');
    }

    this.ui = new JournalUI(uiRoot, {
      onStart: () => this.startExpedition(),
      onRestart: () => this.restartExpedition(),
      onToggleMute: () => this.toggleMute(),
      onOpenJournal: (tab) => this.openJournal(tab),
      onCloseJournal: () => this.closeJournal(),
      onChooseFork: (branch) => this.chooseFork(branch),
      onTrade: (offer) => this.executeTrade(offer),
      onShareCampfire: () => this.shareCampfire(),
      onPressFlora: (floraId) => this.pressFlora(floraId),
      onSketchWildlife: (wildlifeId) => this.sketchWildlife(wildlifeId),
      onStartMinigame: (type) => this.startMinigame(type),
      onCompleteCelestial: (bonus, lat) => this.completeCelestial(bonus, lat),
      onSkipInsectsWithSmoke: () => this.skipInsectsWithSmoke(),
      onAdvanceStage: () => this.advanceToNextStage(),
    });

    this.bindGlobalKeys();
    this.registerWindowHandle();
  }

  async boot(): Promise<void> {
    try {
      await document.fonts.ready;
    } catch {
      // Fallback if fonts API unavailable
    }

    void this.audio.preload();

    const scene = new MapScene();
    this.mapScene = scene;

    this.phaserGame = new Phaser.Game({
      type: Phaser.AUTO,
      parent: 'game-container',
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: '#e8d8b7',
      render: {
        antialias: true,
        mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      },
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.NO_CENTER,
      },
      scene: [],
    });

    this.phaserGame.scene.add('MapScene', scene, true, {
      callbacks: {
        onSelectStage: (stageIndex: number) => this.handleMapStageClick(stageIndex),
        onMinigameHit: (kind: 'crate' | 'insect' | 'rodent') => this.handleMinigameHit(kind),
        onReady: () => {
          this.syncAll();
        },
      },
    });

    // Guard WebGL context loss
    this.phaserGame.events.once('ready', () => {
      const canvas = this.phaserGame.canvas;
      if (canvas) {
        canvas.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
        });
      }
    });

    // Fixed tick for minigame timers (10 Hz UI smoothness)
    this.minigameInterval = window.setInterval(() => {
      if (!this.paused && this.state.screen === 'playing' && this.state.activeMinigame) {
        this.stepMinigame(0.1);
      }
    }, 100);

    this.ui.render(this.state, true);
  }

  private createInitialState(screen: ExpeditionState['screen']): ExpeditionState {
    const start = EXPEDITION_STAGES[0];
    return {
      screen,
      stageIndex: 0,
      day: 1,
      snowDeadlineDay: SNOW_DEADLINE_DAY,
      rations: 48,
      morale: 85,
      trust: 30,
      ironTools: 4,
      tradeBeads: 5,
      canoes: 3,
      horses: 0,
      hasLocalGuide: false,
      transport: 'canoe',
      journalAccuracy: 55,
      score: 100,
      lives: 3,
      player: { x: start.x, y: start.y },
      traveling: false,
      stageCompleted: true,
      journalOpen: false,
      journalTab: 'watershed',
      unreadJournalCount: 0,
      chartedStages: [start.id],
      botanicals: INITIAL_BOTANICALS.map((b) => ({ ...b })),
      wildlife: INITIAL_WILDLIFE.map((w) => ({ ...w })),
      celestialReadings: [],
      activeMinigame: null,
      statusBanner: '',
      failureReason: '',
      campfireSharedAtStage: {},
      tradesCompleted: {},
      forkResolvedAtStage: {},
      muted: this.audio.isMuted(),
    };
  }

  private bindGlobalKeys(): void {
    window.addEventListener('keydown', (e) => {
      if (this.state.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.startExpedition();
        return;
      }
      if (this.state.screen !== 'playing') return;
      if (e.key === 'j' || e.key === 'J') {
        if (this.state.journalOpen) this.closeJournal();
        else this.openJournal();
      } else if (e.key === 'Escape' && this.state.journalOpen) {
        this.closeJournal();
      }
    });
  }

  private registerWindowHandle(): void {
    window.game = {
      state: this.state,
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds / 0.1));
        for (let i = 0; i < steps; i++) {
          this.stepMinigame(seconds / steps);
        }
        this.syncAll();
      },
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      startExpedition: () => this.startExpedition(),
      restartExpedition: () => this.restartExpedition(),
      openJournal: (tab) => this.openJournal(tab),
      closeJournal: () => this.closeJournal(),
      advanceToNextStage: () => this.advanceToNextStage(),
    };
  }

  public startExpedition(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playPageTurn();
    this.state = this.createInitialState('playing');
    if (window.game) window.game.state = this.state;
    this.setBanner('Outfitted at St. Louis! Press a specimen or depart upriver.');
    this.syncAll();
  }

  public restartExpedition(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playPageTurn();
    this.state = this.createInitialState('playing');
    if (window.game) window.game.state = this.state;
    this.setBanner('A fresh leather journal awaits at St. Louis.');
    this.syncAll();
  }

  private toggleMute(): void {
    this.state.muted = this.audio.toggleMute();
    this.ui.render(this.state, true);
  }

  public openJournal(tab?: ExpeditionState['journalTab']): void {
    this.audio.playPageTurn();
    this.state.journalOpen = true;
    if (tab) this.state.journalTab = tab;
    this.state.unreadJournalCount = 0;
    this.ui.render(this.state, true);
  }

  public closeJournal(): void {
    this.audio.playPageTurn();
    this.state.journalOpen = false;
    this.ui.render(this.state, true);
  }

  private setBanner(text: string): void {
    this.state.statusBanner = text;
    if (this.bannerTimer !== null) {
      window.clearTimeout(this.bannerTimer);
    }
    this.bannerTimer = window.setTimeout(() => {
      this.state.statusBanner = '';
      this.ui.render(this.state);
    }, 4600);
  }

  private handleMapStageClick(stageIndex: number): void {
    if (this.state.screen !== 'playing' || this.state.activeMinigame || this.state.journalOpen) return;
    if (stageIndex === this.state.stageIndex + 1 && this.state.stageCompleted) {
      this.advanceToNextStage();
    }
  }

  public advanceToNextStage(): void {
    if (this.state.screen !== 'playing' || !this.state.stageCompleted || this.state.activeMinigame) return;
    const nextIdx = this.state.stageIndex + 1;
    const nextStage = EXPEDITION_STAGES[nextIdx];
    if (!nextStage) return;

    this.audio.playPaddleSplash();

    let daysCost = nextStage.travelDays;
    if (this.state.hasLocalGuide) {
      daysCost = Math.max(6, daysCost - 3);
    }
    if (nextStage.transport === 'horse') {
      if (this.state.horses >= 4) {
        daysCost = Math.max(7, daysCost - 4);
      } else {
        daysCost += 10;
        this.state.morale = Math.max(0, this.state.morale - 12);
        this.setBanner('Hauling packs over the mountain pass without winter horses exhausts the crew!');
      }
    }

    const rationsCost = Math.max(4, Math.round(daysCost * 0.42));
    this.state.day += daysCost;
    this.state.rations = Math.max(0, this.state.rations - rationsCost);
    this.state.stageIndex = nextIdx;
    this.state.transport = nextStage.transport;
    this.state.player = { x: nextStage.x, y: nextStage.y };
    this.state.chartedStages.push(nextStage.id);
    this.state.score += 60;
    this.state.unreadJournalCount += 1;

    // Check Bitterroot Snow Window at Stage 7 (Bitterroot Crest)
    if (nextStage.id === 'bitterroot_crest' && this.state.day > SNOW_DEADLINE_DAY) {
      this.triggerGameOver(
        'Early winter blizzards sealed the Bitterroot Mountains before our expedition crossed the Continental Divide.'
      );
      return;
    }

    // Check Rations / Morale failure
    if (this.checkFailureConditions()) return;

    // Check Pacific Victory
    if (nextStage.eventType === 'pacific') {
      this.state.stageCompleted = true;
      this.state.score +=
        this.state.journalAccuracy * 4 +
        this.state.trust * 2 +
        this.state.rations * 3 +
        this.state.morale * 2;
      this.state.screen = 'victory';
      this.audio.playVictoryFanfare();
      this.syncAll();
      return;
    }

    // Trigger stage-specific hazards or requirements
    if (nextStage.eventType === 'flood') {
      this.state.stageCompleted = false;
      this.startMinigame('flood');
      this.setBanner('Sudden Spring Flood! Tap the floating crates to secure our rations & canoes!');
    } else if (nextStage.eventType === 'insects') {
      this.state.stageCompleted = false;
      this.startMinigame('insects');
      this.setBanner('Swarms of biting river insects! Tap the swarms to disperse them or light sage smudge.');
    } else if (nextStage.forkBranches && nextStage.forkBranches.length > 0) {
      this.state.stageCompleted = false;
      this.setBanner(`Reached ${nextStage.name}. Inspect the hydrological clues to choose the mainstem.`);
    } else {
      this.state.stageCompleted = true;
      this.setBanner(`Arrived at ${nextStage.name} (${daysCost} days, -${rationsCost} rations).`);
    }

    this.syncAll();
  }

  private chooseFork(branch: ForkBranch): void {
    const stage = EXPEDITION_STAGES[this.state.stageIndex];
    if (!stage) return;

    if (branch.isMainstem) {
      this.audio.playDiscoveryChime();
      this.state.journalAccuracy = Math.min(100, this.state.journalAccuracy + 9);
      this.state.morale = Math.min(100, this.state.morale + 6);
      this.state.score += 90;
      this.state.forkResolvedAtStage[stage.id] = true;
      this.state.stageCompleted = true;
      this.setBanner(branch.outcomeText);
    } else {
      this.audio.playSetback();
      this.state.day += branch.wrongPenaltyDays;
      this.state.rations = Math.max(0, this.state.rations - branch.wrongPenaltyRations);
      this.state.morale = Math.max(0, this.state.morale - 8);
      this.state.journalAccuracy = Math.max(20, this.state.journalAccuracy - 4);
      this.state.forkResolvedAtStage[stage.id] = true;
      this.state.stageCompleted = true;
      this.setBanner(branch.outcomeText);
      if (this.checkFailureConditions()) return;
    }

    this.syncAll();
  }

  private executeTrade(offer: TradeOffer): void {
    if (this.state.tradesCompleted[offer.id]) return;
    if (offer.costType === 'iron') {
      if (this.state.ironTools < offer.costAmount) return;
      this.state.ironTools -= offer.costAmount;
    } else {
      if (this.state.tradeBeads < offer.costAmount) return;
      this.state.tradeBeads -= offer.costAmount;
    }

    this.state.tradesCompleted[offer.id] = true;
    this.state.trust = Math.min(100, this.state.trust + 10);
    this.state.score += 55;
    this.audio.playDiscoveryChime();

    if (offer.rewardType === 'horses') {
      this.state.horses += offer.rewardAmount;
      this.state.lives = Math.max(this.state.canoes, this.state.horses);
      this.state.transport = 'horse';
      this.setBanner(`Traded peacefully for ${offer.rewardAmount} sturdy winter horses!`);
    } else if (offer.rewardType === 'guide') {
      this.state.hasLocalGuide = true;
      this.state.journalAccuracy = Math.min(100, this.state.journalAccuracy + 6);
      this.setBanner('A skilled local guide joins our party, speeding travel and sharpening our maps!');
    } else if (offer.rewardType === 'rations') {
      this.state.rations += offer.rewardAmount;
      this.setBanner(`Added +${offer.rewardAmount} days of provisions to our packs.`);
    }

    this.syncAll();
  }

  private shareCampfire(): void {
    const stage = EXPEDITION_STAGES[this.state.stageIndex];
    if (!stage || this.state.campfireSharedAtStage[stage.id]) return;

    this.audio.playCampfire();
    this.state.campfireSharedAtStage[stage.id] = true;
    this.state.rations = Math.max(1, this.state.rations - 2);
    this.state.trust = Math.min(100, this.state.trust + 16);
    this.state.morale = Math.min(100, this.state.morale + 14);
    this.state.score += 50;
    this.setBanner(stage.campfireStory ?? 'Shared a warm ceremonial meal around the fire (+16 Trust, +14% Morale).');
    this.syncAll();
  }

  private pressFlora(floraId: string): void {
    const entry = this.state.botanicals.find((b) => b.id === floraId);
    if (!entry || entry.collected) return;

    this.audio.playQuillSketch();
    entry.collected = true;
    this.state.journalAccuracy = Math.min(100, this.state.journalAccuracy + 7);
    this.state.morale = Math.min(100, this.state.morale + 4);
    this.state.score += 65;
    this.state.unreadJournalCount += 1;
    this.setBanner(`Pressed ${entry.commonName} (${entry.latinName}) into the Field Journal!`);
    this.syncAll();
  }

  private sketchWildlife(wildlifeId: string): void {
    const entry = this.state.wildlife.find((w) => w.id === wildlifeId);
    if (!entry || entry.sketched) return;

    this.audio.playQuillSketch();
    entry.sketched = true;
    this.state.journalAccuracy = Math.min(100, this.state.journalAccuracy + 8);
    this.state.morale = Math.min(100, this.state.morale + 5);
    this.state.score += 75;
    this.state.unreadJournalCount += 1;
    this.setBanner(`Sketched ${entry.commonName} into your Wildlife Ledger!`);
    this.syncAll();
  }

  private startMinigame(type: 'flood' | 'insects' | 'sketch_rodent' | 'celestial'): void {
    if (type === 'flood') {
      this.state.activeMinigame = {
        type: 'flood',
        title: 'Sudden Spring Flood!',
        instruction: 'Tap the 5 drifting supply crates on the river before floodwaters sweep them away.',
        progress: 0,
        target: 5,
        timeRemaining: 14,
        maxTime: 14,
      };
    } else if (type === 'insects') {
      this.state.activeMinigame = {
        type: 'insects',
        title: 'Biting Insect Swarm!',
        instruction: 'Tap all 5 buzzing swarms on the map to disperse them, or burn sage smudge.',
        progress: 0,
        target: 5,
        timeRemaining: 14,
        maxTime: 14,
      };
    } else if (type === 'sketch_rodent') {
      this.state.activeMinigame = {
        type: 'sketch_rodent',
        title: 'Sketch the Burrowing Prairie Dog',
        instruction: 'Tap the elusive prairie dog 3 times along the muddy bank to complete your sketch!',
        progress: 0,
        target: 3,
        timeRemaining: 15,
        maxTime: 15,
      };
    } else if (type === 'celestial') {
      this.audio.playCompassClick();
      this.state.activeMinigame = {
        type: 'celestial',
        title: 'Celestial Sextant Reading',
        instruction: 'Align the brass vernier with the target latitude.',
        progress: 0,
        target: 1,
        timeRemaining: 99,
        maxTime: 99,
      };
    }
    this.syncAll();
  }

  private handleMinigameHit(kind: 'crate' | 'insect' | 'rodent'): void {
    const mg = this.state.activeMinigame;
    if (!mg) return;

    if (kind === 'crate' && mg.type === 'flood') {
      this.audio.playPaddleSplash();
      mg.progress += 1;
      if (mg.progress >= mg.target) {
        this.finishMinigame(true);
      } else {
        this.ui.render(this.state);
      }
    } else if (kind === 'insect' && mg.type === 'insects') {
      this.audio.playCompassClick();
      mg.progress += 1;
      if (mg.progress >= mg.target) {
        this.finishMinigame(true);
      } else {
        this.ui.render(this.state);
      }
    } else if (kind === 'rodent' && mg.type === 'sketch_rodent') {
      this.audio.playQuillSketch();
      mg.progress += 1;
      if (mg.progress >= mg.target) {
        this.finishMinigame(true);
      } else {
        this.ui.render(this.state);
      }
    }
  }

  private skipInsectsWithSmoke(): void {
    const mg = this.state.activeMinigame;
    if (!mg || mg.type !== 'insects') return;
    this.audio.playCampfire();
    this.state.day += 1;
    this.state.activeMinigame = null;
    this.state.stageCompleted = true;
    this.setBanner('Thick sage smudge fires drive off the gnats (+1 day, crew morale spared!).');
    this.syncAll();
  }

  private completeCelestial(accuracyBonus: number, readingLat: string): void {
    const stage = EXPEDITION_STAGES[this.state.stageIndex];
    this.audio.playDiscoveryChime();
    this.state.activeMinigame = null;
    this.state.journalAccuracy = Math.min(100, this.state.journalAccuracy + accuracyBonus);
    this.state.score += accuracyBonus * 6;
    this.state.unreadJournalCount += 1;
    this.state.celestialReadings.push({
      stageName: stage.name,
      starName: stage.celestialStarName ?? 'Polaris',
      latitude: readingLat,
      accuracyBonus,
    });
    this.setBanner(`Logged celestial fix ${readingLat} (+${accuracyBonus}% Map Accuracy).`);
    this.syncAll();
  }

  private stepMinigame(dt: number): void {
    const mg = this.state.activeMinigame;
    if (!mg || mg.type === 'celestial') return;
    mg.timeRemaining = Math.max(0, mg.timeRemaining - dt);
    if (mg.timeRemaining <= 0) {
      this.finishMinigame(false);
    } else {
      this.ui.render(this.state);
    }
  }

  private finishMinigame(success: boolean): void {
    const mg = this.state.activeMinigame;
    if (!mg) return;
    const missed = Math.max(0, mg.target - mg.progress);
    this.state.activeMinigame = null;

    if (mg.type === 'flood') {
      if (success) {
        this.audio.playDiscoveryChime();
        this.state.morale = Math.min(100, this.state.morale + 5);
        this.state.score += 80;
        this.setBanner('All supply crates and canoes secured against the spring flood!');
      } else {
        this.audio.playSetback();
        const lostRations = missed * 3;
        this.state.rations = Math.max(0, this.state.rations - lostRations);
        if (missed >= 3 && this.state.canoes > 1) {
          this.state.canoes -= 1;
          this.state.lives = Math.max(this.state.canoes, this.state.horses);
        }
        this.setBanner(`Floodwaters swept away ${missed} crates (-${lostRations} rations). Now inspect the Marias Fork!`);
      }
      // Fork still needs resolution on Marias stage
      this.state.stageCompleted = !!this.state.forkResolvedAtStage[EXPEDITION_STAGES[this.state.stageIndex].id];
    } else if (mg.type === 'insects') {
      if (success) {
        this.audio.playDiscoveryChime();
        this.state.score += 70;
        this.setBanner('Swarms dispersed! Crew morale holds steady at Great Falls.');
      } else {
        this.audio.playSetback();
        const moraleLoss = missed * 4;
        this.state.morale = Math.max(0, this.state.morale - moraleLoss);
        this.setBanner(`Biting insects exhausted the crew (-${moraleLoss}% morale).`);
      }
      this.state.stageCompleted = true;
    } else if (mg.type === 'sketch_rodent') {
      if (success) {
        this.sketchWildlife('prairie_dog');
      } else {
        this.audio.playSetback();
        this.setBanner('The prairie dog ducked deep into its burrow — try sketching again or continue upriver.');
      }
    }

    if (!this.checkFailureConditions()) {
      this.syncAll();
    }
  }

  private checkFailureConditions(): boolean {
    if (this.state.rations <= 0) {
      this.triggerGameOver('Our expedition exhausted its last rations far from the Pacific Coast.');
      return true;
    }
    if (this.state.morale <= 0) {
      this.triggerGameOver('Exhaustion and low spirits forced the expedition to turn back toward St. Louis.');
      return true;
    }
    return false;
  }

  private triggerGameOver(reason: string): void {
    this.audio.playSetback();
    this.state.screen = 'gameover';
    this.state.failureReason = reason;
    this.state.activeMinigame = null;
    this.syncAll();
  }

  private syncAll(): void {
    this.mapScene?.syncState(this.state);
    this.ui.render(this.state, true);
  }
}

const app = new ChartingTheDivideApp();
void app.boot();
