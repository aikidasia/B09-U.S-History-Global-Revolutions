import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { CASES } from './data/cases';
import { NewsroomAudio } from './audio';
import { CorkboardScene } from './scenes/CorkboardScene';
import { HudController } from './ui/HudController';
import { CaseDefinition, EvidenceNode, GameScreen, GameStateSnapshot } from './types';

class TrustbustersGame {
  private audio = new NewsroomAudio();
  private scene = new CorkboardScene();
  private hud: HudController;
  private phaserGame?: Phaser.Game;

  private screen: GameScreen = 'title';
  private score = 0;
  private bestScore = 0;
  private lives = 3;
  private caseIndex = 0;
  private casesSolved = 0;
  private linkedIds = new Set<string>();
  private selectedNodeId: string | null = null;
  private priceAuditCertified = false;
  private libelTriggered = false;
  private pressClearedForCase = false;
  private activeObstacle: 'none' | 'libel' | 'press' = 'none';
  private paused = false;
  private tutorialShown = false;
  private publishingInProgress = false;

  private lastRafTime = 0;

  constructor() {
    this.hud = new HudController({
      onStartGame: () => this.startGame(),
      onDismissTutorial: () => {
        this.audio.playSfx('paper_rustle');
      },
      onSelectPriceOption: (optionId) => this.certifyPriceAudit(optionId),
      onPublishClick: () => this.publishExpose(),
      onLibelChoice: (choiceId) => this.handleLibelChoice(choiceId),
      onLibelTimeout: () => this.handleLibelTimeout(),
      onPressCleared: () => this.handlePressCleared(),
      onPressTimeout: () => this.handlePressTimeout(),
      onGearClick: () => this.audio.playSfx('gear_clank'),
      onNextCase: () => this.advanceCase(),
      onRetry: () => this.startGame(),
      onToggleMute: () => this.audio.toggleMute(),
    });

    this.scene.setCallbacks({
      onSelectNode: (node) => this.handleSelectNode(node),
      onAttemptLink: (fromId, toId) => this.connectNodes(fromId, toId),
      onReady: () => {
        this.scene.loadCase(this.currentCase, this.linkedIds, this.selectedNodeId);
      },
    });
  }

  get currentCase(): CaseDefinition {
    return CASES[this.caseIndex] ?? CASES[0];
  }

  async boot(): Promise<void> {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    try {
      const saved = await loadState<{ bestScore: number }>('trustbusters_desk_v1', { bestScore: 0 });
      this.bestScore = saved?.bestScore ?? 0;
    } catch {
      this.bestScore = 0;
    }

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      parent: 'game-container',
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: '#170f0a',
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.NO_CENTER,
      },
      render: {
        antialias: true,
        mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      },
      scene: [this.scene],
    };

    this.phaserGame = new Phaser.Game(config);

    // Handle WebGL context loss safely
    this.phaserGame.events.once('ready', () => {
      const canvas = this.phaserGame?.canvas;
      if (canvas) {
        canvas.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
        });
      }
    });

    this.hud.showTitle();
    this.registerWindowHandle();

    // Drive HUD obstacle timers cleanly on rAF
    const tick = (now: number) => {
      if (this.lastRafTime === 0) this.lastRafTime = now;
      const dt = Math.min((now - this.lastRafTime) / 1000, 0.05);
      this.lastRafTime = now;
      if (!this.paused) {
        this.hud.stepTimers(dt);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  startGame(): void {
    void this.audio.unlockAndStart();
    this.audio.playSfx('paper_rustle');
    this.screen = 'playing';
    this.score = 0;
    this.lives = 3;
    this.caseIndex = 0;
    this.casesSolved = 0;
    this.publishingInProgress = false;
    this.loadCurrentCase();
    this.hud.showGameplay(!this.tutorialShown);
    this.tutorialShown = true;
    this.syncWindowState();
  }

  private loadCurrentCase(): void {
    this.linkedIds.clear();
    this.priceAuditCertified = false;
    this.libelTriggered = false;
    this.pressClearedForCase = false;
    this.activeObstacle = 'none';
    this.publishingInProgress = false;

    const c = this.currentCase;
    const parent = c.nodes.find((n) => n.kind === 'parent') ?? c.nodes[0];
    this.selectedNodeId = parent.id;

    this.scene.loadCase(c, this.linkedIds, this.selectedNodeId);
    this.hud.renderCase(c, this.getSnapshot());
    this.hud.showNodeDossier(parent, false);
    this.syncWindowState();
  }

  private handleSelectNode(node: EvidenceNode): void {
    void this.audio.unlockAndStart();
    this.selectedNodeId = node.id;
    this.audio.playSfx('paper_rustle', { volume: 0.55 });
    this.hud.showNodeDossier(node, this.linkedIds.has(node.id));
    this.scene.syncState(this.linkedIds, this.selectedNodeId, false);
    this.syncWindowState();
  }

  connectNodes(fromId: string, toId: string): boolean {
    if (this.screen !== 'playing' || this.activeObstacle !== 'none' || this.publishingInProgress) {
      return false;
    }

    const c = this.currentCase;
    const nodeA = c.nodes.find((n) => n.id === fromId);
    const nodeB = c.nodes.find((n) => n.id === toId);
    if (!nodeA || !nodeB) return false;

    // Must connect a non-parent card to the parent trust
    let parentNode: EvidenceNode | undefined;
    let subNode: EvidenceNode | undefined;
    if (nodeA.kind === 'parent' && nodeB.kind !== 'parent') {
      parentNode = nodeA;
      subNode = nodeB;
    } else if (nodeB.kind === 'parent' && nodeA.kind !== 'parent') {
      parentNode = nodeB;
      subNode = nodeA;
    } else {
      this.audio.playSfx('error_buzz', { volume: 0.45 });
      this.hud.showTicker('Connect subsidiary cards directly to the Parent Trust!', 'info');
      return false;
    }

    if (!parentNode || !subNode) return false;

    if (this.linkedIds.has(subNode.id)) {
      this.hud.showTicker(`${subNode.shortLabel} is already pinned to the trust.`, 'info');
      return false;
    }

    // Decoy check!
    if (subNode.kind === 'decoy') {
      this.audio.playSfx('error_buzz');
      this.scene.playInvalidLinkShake(subNode.id);
      this.loseCredibility(`False link! ${subNode.name} is independent—read its ledger!`);
      return false;
    }

    // Valid link!
    this.linkedIds.add(subNode.id);
    this.score += 150;
    this.audio.playSfx('pin_click');
    this.audio.playSfx('brass_tick', { volume: 0.6 });

    this.scene.syncState(this.linkedIds, subNode.id, true);
    this.hud.showNodeDossier(subNode, true);
    this.hud.updateState(c, this.getSnapshot());
    this.hud.showTicker(
      `${subNode.linkBadge} linked! Market share +${subNode.shareContribution}%`,
      'success',
    );

    // Trigger Corporate Libel Lawsuit after 2nd valid yarn link
    if (this.linkedIds.size === 2 && !this.libelTriggered) {
      this.libelTriggered = true;
      this.activeObstacle = 'libel';
      this.audio.playSfx('libel_gavel');
      this.hud.openLibelModal(c);
    }

    this.syncWindowState();
    return true;
  }

  certifyPriceAudit(optionId?: string): boolean {
    if (this.screen !== 'playing' || this.priceAuditCertified) return false;
    const c = this.currentCase;
    const chosen = optionId
      ? c.priceAudit.options.find((o) => o.id === optionId)
      : c.priceAudit.options.find((o) => o.correct);

    if (!chosen) return false;

    if (chosen.correct) {
      this.priceAuditCertified = true;
      this.score += 200;
      this.audio.playSfx('stamp_thud', { volume: 0.6 });
      this.hud.showTicker(chosen.feedback, 'success');
      this.hud.updateState(c, this.getSnapshot());
      this.syncWindowState();
      return true;
    } else {
      this.audio.playSfx('error_buzz');
      this.loseCredibility(chosen.feedback);
      return false;
    }
  }

  publishExpose(): boolean {
    if (this.screen !== 'playing' || this.publishingInProgress) return false;
    const snap = this.getSnapshot();
    if (!snap.canPublish) {
      this.audio.playSfx('error_buzz', { volume: 0.5 });
      this.hud.showTicker('Link all 3 subsidiaries and certify the Price Audit first!', 'info');
      return false;
    }

    // Trigger Sabotaged Printing Press before final press run!
    if (!this.pressClearedForCase) {
      this.activeObstacle = 'press';
      this.audio.playSfx('press_clatter');
      this.hud.openPressSabotageModal(this.currentCase.pressSabotageTimeSec);
      this.syncWindowState();
      return true;
    }

    this.executeStampAndPublish();
    return true;
  }

  private executeStampAndPublish(): void {
    this.publishingInProgress = true;
    this.score += 350;
    this.casesSolved += 1;
    this.audio.playSfx('stamp_thud');

    if (this.score > this.bestScore) {
      this.bestScore = this.score;
      void saveState('trustbusters_desk_v1', { bestScore: this.bestScore }).catch(() => {});
    }

    const c = this.currentCase;
    const isFinal = this.caseIndex >= CASES.length - 1;
    this.hud.updateState(c, this.getSnapshot());

    this.scene.playExposeStamp(c.unlockedAct, () => {
      this.audio.playSfx('victory_fanfare');
      if (isFinal) {
        this.screen = 'victory';
      }
      this.hud.showNewspaperVictory(c, isFinal, this.score);
      this.syncWindowState();
    });
  }

  private handleLibelChoice(choiceId: string): void {
    this.activeObstacle = 'none';
    const choice = this.currentCase.libel.choices.find((ch) => ch.id === choiceId);
    if (choice?.correct) {
      this.score += 200;
      this.audio.playSfx('stamp_thud', { volume: 0.55 });
      this.hud.showTicker('Libel suit dismissed with hard ledger proof! (+200)', 'success');
      this.hud.updateState(this.currentCase, this.getSnapshot());
    } else {
      this.audio.playSfx('error_buzz');
      this.loseCredibility('Weak libel defense! Corporate counsel damaged your credibility.');
    }
    this.syncWindowState();
  }

  private handleLibelTimeout(): void {
    this.activeObstacle = 'none';
    this.audio.playSfx('libel_gavel');
    this.loseCredibility('Libel deadline expired! Court issued a retraction penalty.');
    this.syncWindowState();
  }

  private handlePressCleared(): void {
    this.activeObstacle = 'none';
    this.pressClearedForCase = true;
    this.score += 150;
    this.audio.playSfx('press_clatter');
    this.hud.showTicker('Press rollers cleared! Rolling the Exposé edition!', 'success');
    this.executeStampAndPublish();
  }

  private handlePressTimeout(): void {
    this.activeObstacle = 'none';
    this.audio.playSfx('error_buzz');
    this.loseCredibility('Press sabotage delayed the edition! Credibility lost—try publishing again.');
    this.syncWindowState();
  }

  private advanceCase(): void {
    this.audio.playSfx('paper_rustle');
    if (this.caseIndex < CASES.length - 1) {
      this.caseIndex += 1;
      this.screen = 'playing';
      this.loadCurrentCase();
    } else {
      this.startGame();
    }
  }

  private loseCredibility(reason: string): void {
    this.lives = Math.max(0, this.lives - 1);
    this.hud.showTicker(reason, 'error');
    this.hud.updateState(this.currentCase, this.getSnapshot());
    if (this.lives <= 0) {
      this.screen = 'gameover';
      this.activeObstacle = 'none';
      this.hud.showGameOver(this.score);
    }
    this.syncWindowState();
  }

  private getSnapshot(): GameStateSnapshot {
    const c = this.currentCase;
    const requiredNodes = c.nodes.filter((n) => n.kind !== 'parent' && n.kind !== 'decoy');
    let share = c.baseSharePct;
    for (const id of this.linkedIds) {
      const node = c.nodes.find((n) => n.id === id);
      if (node) share += node.shareContribution;
    }
    const canPublish =
      this.linkedIds.size >= requiredNodes.length &&
      this.priceAuditCertified &&
      share >= c.monopolyThresholdPct &&
      this.activeObstacle === 'none' &&
      !this.publishingInProgress;

    return {
      screen: this.screen,
      score: this.score,
      lives: this.lives,
      caseIndex: this.caseIndex,
      caseTitle: c.shortTitle,
      marketSharePct: share,
      linkedIds: Array.from(this.linkedIds),
      requiredLinkCount: requiredNodes.length,
      priceAuditCertified: this.priceAuditCertified,
      canPublish,
      activeObstacle: this.activeObstacle,
      player: {
        selectedNodeId: this.selectedNodeId,
        casesSolved: this.casesSolved,
      },
    };
  }

  private syncWindowState(): void {
    if (window.game) {
      window.game.state = this.getSnapshot();
    }
  }

  private registerWindowHandle(): void {
    window.game = {
      state: this.getSnapshot(),
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          this.scene.stepSimulation(dt);
          this.hud.stepTimers(dt);
        }
        this.syncWindowState();
      },
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      startGame: () => this.startGame(),
      connectNodes: (fromId: string, toId: string) => this.connectNodes(fromId, toId),
      certifyPriceAudit: (optionId?: string) => this.certifyPriceAudit(optionId),
      publishExpose: () => this.publishExpose(),
      resolveObstacleForTest: () => {
        if (this.activeObstacle === 'libel') {
          const ok = this.currentCase.libel.choices.find((c) => c.correct);
          this.hud.closeActiveObstacle();
          if (ok) this.handleLibelChoice(ok.id);
        } else if (this.activeObstacle === 'press') {
          this.hud.closeActiveObstacle();
          this.handlePressCleared();
        }
      },
    };
  }
}

const app = new TrustbustersGame();
void app.boot();
