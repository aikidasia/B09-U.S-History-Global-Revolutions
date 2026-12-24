import { CampaignEngine, RATIFY_THRESHOLD } from '../state/campaignEngine';
import { SoundManager } from '../audio/soundManager';
import { CampaignSnapshot } from '../types';
import { REGION_NAMES, STATE_BY_ID } from '../data/usStates';

export class HudController {
  private engine: CampaignEngine;
  private sound: SoundManager;
  private onResetCamera: () => void;

  // DOM elements
  private topHud = document.getElementById('top-hud')!;
  private bottomHud = document.getElementById('bottom-hud')!;
  private eventBannerWrap = document.getElementById('event-banner-wrap')!;
  private eventBanner = document.getElementById('event-banner')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private endModal = document.getElementById('end-modal')!;
  private stateDossier = document.getElementById('state-dossier')!;

  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnReplay = document.getElementById('btn-replay') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnResetView = document.getElementById('btn-reset-view') as HTMLButtonElement;
  private btnCloseDossier = document.getElementById('btn-close-dossier') as HTMLButtonElement;
  private btnFundraise = document.getElementById('btn-fundraise') as HTMLButtonElement;
  private btnNationalPush = document.getElementById('btn-national-push') as HTMLButtonElement;
  private btnAdvanceTurn = document.getElementById('btn-advance-turn') as HTMLButtonElement;

  private btnActSpeaker = document.getElementById('btn-act-speaker') as HTMLButtonElement;
  private btnActFlyer = document.getElementById('btn-act-flyer') as HTMLButtonElement;
  private btnActCoalition = document.getElementById('btn-act-coalition') as HTMLButtonElement;

  constructor(
    engine: CampaignEngine,
    sound: SoundManager,
    onResetCamera: () => void
  ) {
    this.engine = engine;
    this.sound = sound;
    this.onResetCamera = onResetCamera;

    this.bindEvents();
    this.engine.on('stateChanged', (snap: CampaignSnapshot) => this.render(snap));
    this.engine.on('sfx', (key: string) => this.handleSfx(key));
  }

  public markSceneReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Begin Campaign';
    this.render(this.engine.getSnapshot());
  }

  private handleSfx(key: string): void {
    switch (key) {
      case 'ribbon':
        this.sound.playRibbonPin();
        break;
      case 'gavel':
        this.sound.playGavel();
        break;
      case 'train':
        this.sound.playTrainWhistle();
        break;
      case 'rally':
        this.sound.playRally();
        break;
      case 'flyer':
        this.sound.playFlyer();
        break;
      case 'victory':
        this.sound.playVictory();
        break;
      default:
        this.sound.playClick();
    }
  }

  private bindEvents(): void {
    const startAction = () => {
      if (this.btnStart.disabled) return;
      this.engine.startCampaign();
      void this.sound.initAndUnlock().then(() => {
        this.sound.playClick();
      });
    };

    this.btnStart.addEventListener('click', () => {
      startAction();
    });

    // Allow tapping anywhere on title backdrop to start once ready
    this.titleOverlay.addEventListener('click', (ev) => {
      if (ev.target === this.titleOverlay && !this.btnStart.disabled) {
        startAction();
      }
    });

    this.btnReplay.addEventListener('click', () => {
      this.sound.playClick();
      this.engine.resetCampaign('playing');
      this.engine.selectState('IL');
      this.onResetCamera();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.sound.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    this.btnResetView.addEventListener('click', () => {
      this.sound.playClick();
      this.onResetCamera();
    });

    this.btnCloseDossier.addEventListener('click', () => {
      this.sound.playClick();
      this.engine.selectState(null);
    });

    this.btnActSpeaker.addEventListener('click', () => {
      if (this.engine.selectedStateId) {
        this.engine.sendSpeaker(this.engine.selectedStateId);
      }
    });

    this.btnActFlyer.addEventListener('click', () => {
      if (this.engine.selectedStateId) {
        this.engine.printFlyers(this.engine.selectedStateId);
      }
    });

    this.btnActCoalition.addEventListener('click', () => {
      if (this.engine.selectedStateId) {
        this.engine.deployCoalition(this.engine.selectedStateId);
      }
    });

    this.btnFundraise.addEventListener('click', () => {
      this.engine.hostParlorFundraiser();
    });

    this.btnNationalPush.addEventListener('click', () => {
      this.engine.runNationalPush();
    });

    this.btnAdvanceTurn.addEventListener('click', () => {
      this.sound.playClick();
      this.engine.advanceTurn();
    });
  }

  private render(snap: CampaignSnapshot): void {
    const isPlaying = snap.screen === 'playing';
    const isTitle = snap.screen === 'title';
    const isOver = snap.screen === 'gameover';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.topHud.classList.toggle('hidden', isTitle);
    this.bottomHud.classList.toggle('hidden', !isPlaying);
    this.eventBannerWrap.classList.toggle('hidden', !isPlaying);
    this.endModal.classList.toggle('hidden', !isOver);

    // Top HUD values
    const elDate = document.getElementById('hud-date')!;
    const elTurn = document.getElementById('hud-turn')!;
    elDate.textContent = snap.dateLabel;
    elTurn.textContent = `Turn ${snap.turn}/${snap.maxTurns} • ${
      snap.phase === 'federal' ? 'Phase I: Congress' : 'Phase II: Ratification'
    }`;

    const elFedVal = document.getElementById('hud-federal-val')!;
    const elFedBar = document.getElementById('hud-federal-bar')!;
    elFedVal.textContent = snap.phase === 'ratification' ? 'PASSED ✓' : `${snap.federalPressure}%`;
    elFedBar.style.width = `${snap.federalPressure}%`;

    const elRatVal = document.getElementById('hud-ratified-val')!;
    const elRatBar = document.getElementById('hud-ratified-bar')!;
    elRatVal.textContent = `${snap.ratifiedCount} / ${snap.targetRatifications}`;
    elRatBar.style.width = `${Math.min(100, (snap.ratifiedCount / snap.targetRatifications) * 100)}%`;

    document.getElementById('hud-funds')!.textContent = `$${snap.funds}`;
    document.getElementById('hud-speakers')!.textContent = `${snap.speakers}`;
    document.getElementById('hud-flyers')!.textContent = `${snap.flyers}`;
    document.getElementById('hud-coalitions')!.textContent = `${snap.coalitions}`;

    // Event banner
    this.eventBanner.textContent = snap.lastHeadline;
    this.eventBanner.classList.remove('warn', 'celebrate');
    if (snap.lastHeadlineTone === 'warn') this.eventBanner.classList.add('warn');
    if (snap.lastHeadlineTone === 'celebrate') this.eventBanner.classList.add('celebrate');

    // Bottom bar actions
    document.getElementById('fundraise-gain')!.textContent = `+$${this.engine.getFundraiserGain()}`;
    this.btnFundraise.disabled = snap.fundraisedThisTurn;

    const lblNat = document.getElementById('lbl-national-push')!;
    const costNat = document.getElementById('cost-national-push')!;
    if (snap.phase === 'federal') {
      lblNat.textContent = 'Lobby Congress (+20%)';
      costNat.textContent = '$20 • 1 Coa';
      this.btnNationalPush.disabled = snap.funds < 20 || snap.coalitions < 1;
    } else {
      lblNat.textContent = 'Press Blitz (3 States)';
      costNat.textContent = '$25 • 1 Fly';
      this.btnNationalPush.disabled = snap.funds < 25 || snap.flyers < 1;
    }

    const nextDate =
      snap.turn < snap.maxTurns
        ? `Next: ${this.engine.getDateLabel(snap.turn + 1)} →`
        : 'Final Tally →';
    this.btnAdvanceTurn.textContent = nextDate;

    // State Dossier
    if (isPlaying && snap.selectedStateId && this.engine.states[snap.selectedStateId]) {
      this.stateDossier.classList.remove('hidden');
      this.renderDossier(snap.selectedStateId, snap);
    } else {
      this.stateDossier.classList.add('hidden');
    }

    // End Modal
    if (isOver) {
      const emblem = document.getElementById('end-emblem') as HTMLImageElement;
      const title = document.getElementById('end-title')!;
      const sub = document.getElementById('end-subtitle')!;
      const msg = document.getElementById('end-message')!;

      if (snap.won) {
        emblem.src = 'assets/sprites/suffrage_ribbon.png';
        title.textContent = '19th Amendment Ratified!';
        sub.textContent = `${snap.decisiveStateName ?? '36th State'} — The Perfect 36!`;
        msg.textContent = `Historic victory in ${snap.dateLabel}! With ${snap.decisiveStateName ?? 'the 36th state'} pinning the decisive purple, white, and gold ribbon, women’s suffrage is enshrined in the U.S. Constitution.`;
      } else {
        emblem.src = 'assets/sprites/opposition_icon.png';
        title.textContent = 'Ratification Stalled';
        sub.textContent = 'August 1920 Deadline Reached';
        msg.textContent = `Your campaign rallied ${snap.ratifiedCount} of 36 required states by August 1920. Regroup your speakers, fundraisers, and lobbying coalitions to carry the 19th Amendment across the finish line!`;
      }

      document.getElementById('end-stat-ratified')!.textContent = `${snap.ratifiedCount} / 36`;
      document.getElementById('end-stat-date')!.textContent = snap.dateLabel;
      document.getElementById('end-stat-score')!.textContent = `${snap.score}`;
    }
  }

  private renderDossier(stateId: string, snap: CampaignSnapshot): void {
    const st = this.engine.states[stateId];
    const def = STATE_BY_ID[stateId];
    if (!st || !def) return;

    document.getElementById('dossier-name')!.textContent = st.name;
    document.getElementById('dossier-region')!.textContent = `${REGION_NAMES[st.region]} • ${def.historicalNote}`;

    const statusChip = document.getElementById('dossier-status')!;
    statusChip.className = 'status-chip';
    if (st.status === 'ratified') {
      statusChip.classList.add('ratified');
      statusChip.textContent = '★ Ratified (Ribbon Pinned)';
    } else if (st.oppositionActive) {
      statusChip.classList.add('contested');
      statusChip.textContent = 'Contested by Opposition';
    } else if (st.status === 'grassroots') {
      statusChip.classList.add('grassroots');
      statusChip.textContent = 'Grassroots Suffrage Won';
    } else {
      statusChip.classList.add('uncommitted');
      statusChip.textContent = 'Uncommitted Legislature';
    }

    const supportVal = document.getElementById('dossier-support-val')!;
    const supportBar = document.getElementById('dossier-support-bar')!;
    supportVal.textContent =
      st.status === 'ratified' ? 'RATIFIED' : `${st.support}% / ${RATIFY_THRESHOLD}%`;
    supportBar.style.width = `${st.support}%`;
    supportBar.classList.toggle('ready', st.support >= RATIFY_THRESHOLD || st.status === 'ratified');

    const oppNote = document.getElementById('dossier-opp-note')!;
    const railNote = document.getElementById('dossier-rail-note')!;
    oppNote.classList.toggle('hidden', !st.oppositionActive);
    railNote.classList.toggle('hidden', snap.delayedRegion !== st.region);

    const spkCost = this.engine.getSpeakerCost(stateId);
    const flyCost = this.engine.getFlyerCost();
    const coaCost = this.engine.getCoalitionCost(stateId);

    document.getElementById('cost-speaker')!.textContent = `$${spkCost} • 1 Spk`;
    document.getElementById('cost-flyer')!.textContent = `$${flyCost} • 1 Fly`;
    document.getElementById('cost-coalition')!.textContent = `$${coaCost} • 1 Coa`;

    const lblCoa = document.getElementById('lbl-act-coalition')!;
    if (st.oppositionActive) {
      lblCoa.innerHTML = 'Counter &amp; Lobby <small style="font-weight:400">(+26%)</small>';
    } else if (snap.phase === 'ratification' && st.support >= RATIFY_THRESHOLD - 26) {
      lblCoa.innerHTML = 'Coalition Vote <small style="font-weight:400">(Ratify!)</small>';
    } else {
      lblCoa.innerHTML = 'Lobby Coalition <small style="font-weight:400">(+26%)</small>';
    }

    const locked = st.status === 'ratified';
    this.btnActSpeaker.disabled = locked || snap.funds < spkCost || snap.speakers < 1;
    this.btnActFlyer.disabled = locked || snap.funds < flyCost || snap.flyers < 1;
    this.btnActCoalition.disabled = locked || snap.funds < coaCost || snap.coalitions < 1;
  }
}
