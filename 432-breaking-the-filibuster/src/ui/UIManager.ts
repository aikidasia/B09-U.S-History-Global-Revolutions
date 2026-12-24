import type { LegislativeSim } from '../game/simulation';
import type { GameAudio } from '../game/audio';
import type { GameSnapshot } from '../types';

export class UIManager {
  private sim: LegislativeSim;
  private audio: GameAudio;

  private hudLayer = document.getElementById('hud-layer')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;

  private valDay = document.getElementById('val-day')!;
  private barDay = document.getElementById('bar-day') as HTMLElement;
  private statDay = document.getElementById('stat-day')!;

  private valCloture = document.getElementById('val-cloture')!;
  private barCloture = document.getElementById('bar-cloture') as HTMLElement;
  private statCloture = document.getElementById('stat-cloture')!;

  private valEnforcement = document.getElementById('val-enforcement')!;
  private barEnforcement = document.getElementById('bar-enforcement') as HTMLElement;
  private statEnforcement = document.getElementById('stat-enforcement')!;

  private valAp = document.getElementById('val-ap')!;
  private apPill = document.getElementById('ap-pill')!;

  private milestoneBar = document.getElementById('milestone-bar')!;
  private valOpinion = document.getElementById('val-opinion')!;
  private opinionSvg = document.getElementById('opinion-svg')!;
  private opinionStatus = document.getElementById('opinion-status')!;
  private trendDayEnd = document.getElementById('trend-day-end')!;

  private crisisCard = document.getElementById('crisis-card')!;
  private crisisTag = document.getElementById('crisis-tag')!;
  private crisisBadge = document.getElementById('crisis-badge')!;
  private crisisHeadline = document.getElementById('crisis-headline')!;
  private crisisDesc = document.getElementById('crisis-desc')!;
  private crisisEffect = document.getElementById('crisis-effect')!;

  private logList = document.getElementById('log-list')!;

  private blocName = document.getElementById('bloc-name')!;
  private blocCounts = document.getElementById('bloc-counts')!;
  private blocNote = document.getElementById('bloc-note')!;

  private actWhip = document.getElementById('act-whip') as HTMLButtonElement;
  private subWhip = document.getElementById('sub-whip')!;
  private actBargain = document.getElementById('act-bargain') as HTMLButtonElement;
  private subBargain = document.getElementById('sub-bargain')!;
  private actPress = document.getElementById('act-press') as HTMLButtonElement;
  private subPress = document.getElementById('sub-press')!;
  private actReinforce = document.getElementById('act-reinforce') as HTMLButtonElement;

  private legYea = document.getElementById('leg-yea')!;
  private legUnd = document.getElementById('leg-und')!;
  private legFil = document.getElementById('leg-fil')!;

  private btnCloture = document.getElementById('btn-cloture') as HTMLButtonElement;
  private btnNextDay = document.getElementById('btn-next-day') as HTMLButtonElement;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnReplay = document.getElementById('btn-replay') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;

  private endEyebrow = document.getElementById('end-eyebrow')!;
  private endTitle = document.getElementById('end-title')!;
  private endSummary = document.getElementById('end-summary')!;
  private endVotes = document.getElementById('end-votes')!;
  private endDays = document.getElementById('end-days')!;
  private endTeeth = document.getElementById('end-teeth')!;
  private endOpinion = document.getElementById('end-opinion')!;
  private endHistory = document.getElementById('end-history')!;

  constructor(sim: LegislativeSim, audio: GameAudio) {
    this.sim = sim;
    this.audio = audio;
    this.bindEvents();
    this.sim.on('update', (snap) => this.render(snap));
    this.render(this.sim.getSnapshot());
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('gavel', { volume: 0.7 });
      if (this.sim.screen === 'playing') {
        // Dismissing help guide mid-game
        this.titleOverlay.classList.add('hidden');
      } else {
        this.sim.startGame();
      }
    });

    this.btnReplay.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('gavel', { volume: 0.7 });
      this.sim.startGame();
    });

    this.btnHelp.addEventListener('click', () => {
      this.audio.play('click', { volume: 0.5 });
      this.btnStart.textContent = this.sim.screen === 'playing' ? 'RETURN TO FLOOR' : 'TAKE THE SENATE FLOOR';
      this.titleOverlay.classList.remove('hidden');
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? '✕ Muted' : '♪ Sound';
    });

    this.actWhip.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.whipBloc();
    });

    this.actBargain.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('bargain', { volume: 0.75 });
      this.sim.backroomBargain();
    });

    this.actPress.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.primeTimePress();
    });

    this.actReinforce.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.reinforceEnforcement();
    });

    this.btnNextDay.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.advanceSession();
    });

    this.btnCloture.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.callCloture();
    });
  }

  public render(snap: GameSnapshot): void {
    // Screen visibility
    if (snap.screen === 'title') {
      this.btnStart.textContent = 'TAKE THE SENATE FLOOR';
      this.titleOverlay.classList.remove('hidden');
      this.hudLayer.classList.add('hidden');
      this.endOverlay.classList.add('hidden');
      return;
    }

    this.titleOverlay.classList.add('hidden');
    this.hudLayer.classList.remove('hidden');

    if (snap.screen === 'gameover') {
      this.renderEndModal(snap);
      this.endOverlay.classList.remove('hidden');
    } else {
      this.endOverlay.classList.add('hidden');
    }

    // Mute button state
    this.btnMute.textContent = this.audio.isMuted() ? '✕ Muted' : '♪ Sound';

    // Top Command Bar
    this.valDay.textContent = `Day ${snap.day}`;
    this.barDay.style.width = `${Math.min(100, (snap.day / snap.maxDays) * 100)}%`;
    this.barDay.style.background = snap.day >= 48 ? '#e55959' : '#d4af37';
    this.statDay.classList.toggle('alert', snap.day >= 48);

    this.valCloture.textContent = `${snap.coalitionVotes}`;
    this.barCloture.style.width = `${snap.coalitionVotes}%`;
    const clotureReady = snap.coalitionVotes >= snap.clotureTarget && snap.enforcement >= snap.minEnforcement;
    this.statCloture.classList.toggle('ready', clotureReady);

    this.valEnforcement.textContent = `${snap.enforcement}%`;
    this.barEnforcement.style.width = `${snap.enforcement}%`;
    this.barEnforcement.style.background =
      snap.enforcement <= 66 ? '#e55959' : snap.enforcement <= 74 ? '#f2b84b' : '#38d399';
    this.statEnforcement.classList.toggle('alert', snap.enforcement <= 66);

    this.valAp.textContent = `${snap.actionPoints}`;
    this.apPill.textContent = `${snap.actionPoints} AP`;

    // Legend
    this.legYea.textContent = `${snap.coalitionVotes}`;
    this.legUnd.textContent = `${snap.undecidedVotes}`;
    this.legFil.textContent = `${snap.filibusterVotes}`;

    // Milestones
    this.milestoneBar.innerHTML = snap.milestones
      .map((m, idx) => {
        const cls = m.done ? 'done' : m.active ? 'active' : '';
        const sep = idx < snap.milestones.length - 1 ? '<span class="milestone-sep">▸</span>' : '';
        return `<div class="milestone-step ${cls}"><span class="milestone-dot"></span><span>${m.label}</span></div>${sep}`;
      })
      .join('');

    // Public Opinion Trendline
    this.valOpinion.textContent = `${snap.publicOpinion}%`;
    this.trendDayEnd.textContent = `Day ${snap.day}`;
    this.opinionStatus.textContent =
      snap.publicOpinion >= 70
        ? 'High Pressure (+Bonus)'
        : snap.publicOpinion >= 62
          ? 'Rising Momentum'
          : 'Moderate Pressure';
    this.renderOpinionChart(snap);

    // Active Floor Event / Crisis
    if (snap.activeEvent) {
      const ev = snap.activeEvent;
      this.crisisCard.classList.remove('hidden');
      const isGood = ev.type === 'positive' || ev.countered;
      this.crisisCard.classList.toggle('positive', isGood);
      this.crisisTag.textContent = ev.tag;
      this.crisisBadge.textContent = ev.countered ? 'COUNTERED' : ev.type === 'positive' ? 'MOMENTUM' : 'UNCOUNTERED';
      this.crisisHeadline.textContent = ev.headline;
      this.crisisDesc.textContent = ev.description;
      this.crisisEffect.textContent = ev.countered
        ? 'Neutralized via Prime-Time Press briefing.'
        : ev.effectSummary;
    } else {
      this.crisisCard.classList.add('hidden');
    }

    // Congressional Record Log
    this.logList.innerHTML = snap.logs
      .slice(0, 6)
      .map((l) => `<div class="log-entry ${l.tone}"><b>D${l.day}:</b> ${l.text}</div>`)
      .join('');

    // Selected Bloc Dossier
    const bloc = this.sim.blocs[snap.selectedBlocId];
    const counts = this.sim.getBlocCounts(snap.selectedBlocId);
    this.blocName.textContent = bloc.name;
    this.blocCounts.innerHTML = `
      <span class="pill-yea">${counts.coalition} Yea</span>
      <span class="pill-und">${counts.undecided} Undecided</span>
      <span class="pill-fil">${counts.filibuster} Filibuster</span>
    `;
    this.blocNote.textContent = bloc.description;

    // Action Buttons & Previews
    const whipYield = this.sim.getWhipYield(bloc.id);
    this.actWhip.disabled = snap.actionPoints < 1 || counts.undecided === 0;
    this.subWhip.textContent =
      counts.undecided === 0
        ? `No undecided seats left in ${bloc.shortName}`
        : `Persuade +${Math.min(whipYield, counts.undecided)} ${bloc.shortName} Yea (0% Enforcement cost)`;

    const bargainCost = this.sim.getBargainEnforcementCost(bloc.id);
    const bargainPool = counts.undecided + (bloc.id === 'western' || bloc.id === 'border' ? counts.filibuster : 0);
    const bargainYield = snap.publicOpinion >= 68 || snap.selmaOccurred ? 3 : 2;
    this.actBargain.disabled =
      snap.actionPoints < 2 || bloc.id === 'filibuster' || bloc.id === 'northern' || bargainPool === 0;
    const dangerWarn = snap.enforcement - bargainCost < snap.minEnforcement ? ' ⚠ GUTS BILL!' : '';
    this.subBargain.textContent =
      bloc.id === 'filibuster' || bloc.id === 'northern'
        ? bloc.bargainNote
        : `${bloc.bargainTitle}: +${Math.min(bargainYield, bargainPool)} Yea, -${bargainCost}% Enforcement${dangerWarn}`;

    const hasActiveThreat = !!(snap.activeEvent && snap.activeEvent.type !== 'positive' && !snap.activeEvent.countered);
    this.actPress.disabled = snap.actionPoints < 1;
    this.subPress.textContent = hasActiveThreat
      ? `Counters "${snap.activeEvent!.headline}" & rallies +10% Public Opinion!`
      : 'Televised Capitol briefing: +8% Public Opinion (boosts whip & bargain power)';

    this.actReinforce.disabled = snap.actionPoints < 2 || snap.enforcement >= 100;

    // Cloture CTA
    this.btnCloture.classList.toggle('hidden', !clotureReady);
    this.btnCloture.textContent = `★ CALL CLOTURE VOTE (${snap.coalitionVotes}/100)`;
  }

  private renderOpinionChart(snap: GameSnapshot): void {
    const pts = snap.opinionHistory;
    const W = 220;
    const H = 62;
    const padX = 6;
    const padY = 6;

    const coords = pts.map((p, i) => {
      const x = pts.length === 1 ? W * 0.5 : padX + (i / Math.max(1, pts.length - 1)) * (W - padX * 2);
      const norm = Math.max(0, Math.min(1, (p.value - 20) / 80));
      const y = H - padY - norm * (H - padY * 2);
      return { x, y };
    });

    const polyline = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const area =
      coords.length > 1
        ? `${coords[0].x.toFixed(1)},${H - padY} ${polyline} ${coords[coords.length - 1].x.toFixed(1)},${H - padY}`
        : '';

    const y65 = H - padY - ((65 - 20) / 80) * (H - padY * 2);
    const last = coords[coords.length - 1];

    this.opinionSvg.innerHTML = `
      <line x1="${padX}" y1="${y65.toFixed(1)}" x2="${W - padX}" y2="${y65.toFixed(1)}" stroke="rgba(212,175,55,0.35)" stroke-dasharray="3 3" stroke-width="1" />
      ${area ? `<polygon points="${area}" fill="rgba(56,211,153,0.16)" />` : ''}
      ${coords.length > 1 ? `<polyline points="${polyline}" fill="none" stroke="#38d399" stroke-width="2" stroke-linejoin="round" />` : ''}
      <circle cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="3.5" fill="#f2d06b" stroke="#09131f" stroke-width="1.2" />
    `;
  }

  private renderEndModal(snap: GameSnapshot): void {
    this.endVotes.textContent = `${snap.coalitionVotes}/100`;
    this.endDays.textContent = `Day ${snap.day}`;
    this.endTeeth.textContent = `${snap.enforcement}%`;
    this.endOpinion.textContent = `${snap.publicOpinion}%`;

    if (snap.victory) {
      this.endEyebrow.textContent = 'Rule XXII Cloture Invoked • Historic Victory';
      this.endTitle.textContent = 'Filibuster Broken!';
      this.endSummary.textContent = `On Day ${snap.day}, your bipartisan coalition achieved ${snap.coalitionVotes} Yea votes while preserving ${snap.enforcement}% Enforcement Strength—ending the Senate filibuster and passing landmark civil rights law.`;
      this.endHistory.textContent =
        'Historical Milestone: Breaking the 1964 Senate filibuster enacted the Civil Rights Act of 1964 (outlawing segregation in public accommodations and employment), followed by the Selma to Montgomery marches and the Voting Rights Act of 1965 establishing federal voting-rights preclearance to protect ballot access.';
    } else if (snap.lossReason === 'gutted') {
      this.endEyebrow.textContent = 'Enforcement Gutted • Strategic Defeat';
      this.endTitle.textContent = 'Bill Hollowed Out';
      this.endSummary.textContent = `Enforcement Strength fell to ${snap.enforcement}% (below the 60% constitutional floor). Too many weakening concessions stripped public-accommodations enforcement and federal voting-rights preclearance of their teeth.`;
      this.endHistory.textContent =
        'Strategy Tip: Balance Backroom Bargains with Prime-Time Press appearances (to counter weakening amendments and lower concession costs) and Judiciary Enforcement hearings.';
    } else {
      this.endEyebrow.textContent = 'Day 60 Expired • Filibuster Prevailed';
      this.endTitle.textContent = 'Cloture Fell Short';
      this.endSummary.textContent = `The 60-day Senate clock expired at ${snap.coalitionVotes}/67 votes. Without a two-thirds supermajority, the opposition filibuster successfully blocked a final floor vote.`;
      this.endHistory.textContent =
        'Strategy Tip: Rally Public Opinion above 65% early with Prime-Time Press so every Whip action persuades 2 moderates at once, then close the final gap with targeted Backroom Bargains.';
    }
  }
}
