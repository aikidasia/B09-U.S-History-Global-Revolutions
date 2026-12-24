import EventEmitter from 'eventemitter3';
import { MAP_NODES } from './data/events';
import type {
  AllocationKey,
  GameStateSnapshot,
  LandReformPolicy,
} from './types';

export interface UIEvents {
  start: () => void;
  restart: () => void;
  allocChange: (key: AllocationKey, delta: number) => void;
  policyChange: (policy: LandReformPolicy) => void;
  choiceSelect: (choiceId: string) => void;
  dispatch: () => void;
  toggleMute: () => void;
}

const POLICY_DESCRIPTIONS: Record<LandReformPolicy, string> = {
  delay: 'Delay Reform: +Legitimacy, but -22% grain yield and strong Soviet backlash.',
  gradual: 'Gradual Commission: 100% baseline grain yield with steady Dual Power balance.',
  accelerate: 'Accelerate Reform: +25% peasant grain & +Soviet support, but strains Gov’t coalition.',
};

export class UIController extends EventEmitter<UIEvents> {
  private titleOverlay = document.getElementById('title-overlay')!;
  private helpOverlay = document.getElementById('help-overlay')!;
  private endingOverlay = document.getElementById('ending-overlay')!;
  private hudTop = document.getElementById('hud-top')!;
  private hudBody = document.getElementById('hud-body')!;

  private hudTurn = document.getElementById('hud-turn')!;
  private hudDate = document.getElementById('hud-date')!;
  private pillFuel = document.getElementById('pill-fuel')!;
  private pillSiege = document.getElementById('pill-siege')!;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnHelpClose = document.getElementById('btn-help-close') as HTMLButtonElement;

  private crisisStack = document.getElementById('crisis-banner-stack')!;
  private statusText = document.getElementById('status-text')!;

  private railCapBadge = document.getElementById('rail-cap-badge')!;
  private grainYieldBadge = document.getElementById('grain-yield-badge')!;
  private policyDesc = document.getElementById('policy-desc')!;

  private telegramCode = document.getElementById('telegram-code')!;
  private telegramOrigin = document.getElementById('telegram-origin')!;
  private telegramUrgency = document.getElementById('telegram-urgency')!;
  private telegramTitle = document.getElementById('telegram-title')!;
  private telegramBody = document.getElementById('telegram-body')!;
  private telegramChoices = document.getElementById('telegram-choices')!;

  private btnDispatch = document.getElementById('btn-dispatch') as HTMLButtonElement;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private endingKicker = document.getElementById('ending-kicker')!;
  private endingTitle = document.getElementById('ending-title')!;
  private endingDesc = document.getElementById('ending-desc')!;
  private endingStats = document.getElementById('ending-stats')!;

  constructor() {
    super();
    this.bindEvents();
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => this.emit('start'));
    this.btnRestart.addEventListener('click', () => this.emit('restart'));
    this.btnDispatch.addEventListener('click', () => this.emit('dispatch'));
    this.btnMute.addEventListener('click', () => this.emit('toggleMute'));

    this.btnHelp.addEventListener('click', () => {
      this.helpOverlay.classList.remove('hidden');
    });
    this.btnHelpClose.addEventListener('click', () => {
      this.helpOverlay.classList.add('hidden');
    });

    // Rail allocation +/- steppers
    document.querySelectorAll<HTMLButtonElement>('.step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.alloc as AllocationKey;
        const dir = Number(btn.dataset.dir);
        if (key && (dir === 1 || dir === -1)) {
          this.emit('allocChange', key, dir);
        }
      });
    });

    // Land reform 3-way lever
    document.querySelectorAll<HTMLButtonElement>('.policy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const policy = btn.dataset.policy as LandReformPolicy;
        if (policy) {
          this.emit('policyChange', policy);
        }
      });
    });

    // Mobile Orders / Telegram tab switcher
    const commandPanel = document.getElementById('command-panel');
    document.querySelectorAll<HTMLButtonElement>('.mobile-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tabBtn;
        if (!tab || !commandPanel) return;
        commandPanel.setAttribute('data-tab', tab);
        document.querySelectorAll<HTMLButtonElement>('.mobile-tab-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
      });
    });
  }

  public setMutedIcon(muted: boolean): void {
    this.btnMute.textContent = muted ? '🔇' : '🔊';
  }

  public render(state: GameStateSnapshot): void {
    // Screen visibility
    this.titleOverlay.classList.toggle('hidden', state.screen !== 'title');
    this.hudTop.classList.toggle('hidden', state.screen === 'title');
    this.hudBody.classList.toggle('hidden', state.screen === 'title');
    this.endingOverlay.classList.toggle('hidden', state.screen !== 'gameover');

    // Date & Turn
    this.hudTurn.textContent = `TURN ${state.turn} / ${state.maxTurns}`;
    this.hudDate.textContent = state.dateLabel;

    // 4 Constructivist Gauges
    this.updateGauge('legitimacy', state.gauges.legitimacy, state.lastDeltas.legitimacy, '#F5F0E6');
    this.updateGauge('soviet', state.gauges.sovietSupport, state.lastDeltas.sovietSupport, '#C81D25');
    this.updateGauge('front', state.gauges.frontMorale, state.lastDeltas.frontMorale, '#8FA6B5');
    this.updateGauge('bread', state.gauges.breadSupply, state.lastDeltas.breadSupply, '#C98A2C');

    // Crisis Pills in Top HUD
    this.pillFuel.classList.toggle('hidden', state.fuelStrikeTurns <= 0);
    if (state.fuelStrikeTurns > 0) {
      this.pillFuel.textContent = `FUEL STRIKE ${state.fuelStrikeTurns}T`;
    }
    this.pillSiege.classList.toggle('hidden', state.siegePressure < 55);

    // Map-side Crisis Chips
    const chips: string[] = [];
    if (state.fuelStrikeTurns > 0) {
      chips.push(
        `<div class="map-alert-chip frost"><strong>FUEL STRIKE (${state.fuelStrikeTurns}T)</strong>Coal shortage freezes half the rail network!</div>`
      );
    }
    if (state.militiaAlert) {
      chips.push(
        `<div class="map-alert-chip"><strong>MILITIA ALERT</strong>Unrest high — militias may seize grain cars at Rail Yards.</div>`
      );
    }
    if (state.offensiveStrain) {
      chips.push(
        `<div class="map-alert-chip"><strong>WWI OFFENSIVE</strong>Heavy front demand draining Provisional Gov’t legitimacy.</div>`
      );
    }
    this.crisisStack.innerHTML = chips.join('');

    // Bottom Status / Inspector Bar
    if (state.lastReport && state.turn > 1) {
      this.statusText.textContent = state.lastReport.summary;
    } else if (state.turn === 1 && !state.lastReport) {
      this.statusText.textContent =
        'Allocate rail cars, set Land Reform, answer the Telegram, then click DISPATCH TRAINS.';
    }

    // Rail Allocation section
    const used =
      state.allocation.urbanGrain +
      state.allocation.frontSupply +
      state.allocation.railMaintenance;
    this.railCapBadge.textContent = `CARS: ${used} / ${state.maxRailCapacity}`;
    this.railCapBadge.classList.toggle('warn', state.fuelStrikeTurns > 0);

    this.renderStepper('urbanGrain', state.allocation.urbanGrain, state.maxRailCapacity, used, 'grain');
    this.renderStepper('frontSupply', state.allocation.frontSupply, state.maxRailCapacity, used, 'front');
    this.renderStepper('railMaintenance', state.allocation.railMaintenance, state.maxRailCapacity, used, 'rail');

    // Land Reform Timeline
    this.grainYieldBadge.textContent = `YIELD: ${state.grainYieldPct}%`;
    document.querySelectorAll<HTMLButtonElement>('.policy-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.policy === state.landReform);
    });
    this.policyDesc.textContent = POLICY_DESCRIPTIONS[state.landReform];

    // Telegram Wire
    const ev = state.currentTelegram;
    this.telegramCode.textContent = ev.code;
    this.telegramOrigin.textContent = ev.origin;
    this.telegramUrgency.textContent = ev.urgency;
    this.telegramTitle.textContent = ev.title;
    this.telegramBody.textContent = ev.body;

    this.telegramChoices.innerHTML = '';
    for (const choice of ev.choices) {
      const btn = document.createElement('button');
      btn.className = 'choice-btn' + (choice.id === state.selectedChoiceId ? ' selected' : '');
      btn.innerHTML = `<span class="choice-head">${choice.label}</span><span class="choice-effect">${choice.effectSummary}</span>`;
      btn.addEventListener('click', () => this.emit('choiceSelect', choice.id));
      this.telegramChoices.appendChild(btn);
    }

    // Dispatch button label
    this.btnDispatch.textContent =
      state.turn >= state.maxTurns ? 'FINAL DISPATCH ▶' : 'DISPATCH TRAINS ▶';
    this.btnDispatch.disabled = state.screen !== 'playing';

    // Ending Modal
    if (state.screen === 'gameover' && state.ending) {
      this.endingKicker.textContent = state.ending.kicker;
      this.endingTitle.textContent = state.ending.title;
      this.endingDesc.textContent = state.ending.description;
      this.endingStats.innerHTML = `
        <div class="ending-stat"><div class="es-label">Legitimacy</div><div class="es-val">${state.gauges.legitimacy}</div></div>
        <div class="ending-stat"><div class="es-label">Soviet</div><div class="es-val">${state.gauges.sovietSupport}</div></div>
        <div class="ending-stat"><div class="es-label">Front</div><div class="es-val">${state.gauges.frontMorale}</div></div>
        <div class="ending-stat"><div class="es-label">Bread</div><div class="es-val">${state.gauges.breadSupply}</div></div>
      `;
    }
  }

  public showNodeInspector(nodeId: string): void {
    const node = MAP_NODES.find((n) => n.id === nodeId);
    if (node) {
      this.statusText.textContent = `${node.name} — ${node.description}`;
    }
  }

  private updateGauge(id: string, value: number, delta: number, fillColor: string): void {
    const card = document.getElementById(`g-card-${id}`)!;
    const valEl = document.getElementById(`g-val-${id}`)!;
    const deltaEl = document.getElementById(`g-delta-${id}`)!;
    const fillEl = document.getElementById(`g-fill-${id}`)!;

    valEl.textContent = String(value);
    fillEl.style.width = `${Math.max(0, Math.min(100, value))}%`;
    fillEl.style.backgroundColor = value <= 25 ? '#C81D25' : fillColor;
    card.classList.toggle('critical', value <= 25);

    if (delta === 0) {
      deltaEl.textContent = '';
      deltaEl.className = 'gauge-delta';
    } else if (delta > 0) {
      deltaEl.textContent = `+${delta}`;
      deltaEl.className = 'gauge-delta pos';
    } else {
      deltaEl.textContent = `${delta}`;
      deltaEl.className = 'gauge-delta neg';
    }
  }

  private renderStepper(
    key: AllocationKey,
    value: number,
    maxCap: number,
    totalUsed: number,
    pipClass: string
  ): void {
    const numEl = document.getElementById(`num-${key}`)!;
    const pipsEl = document.getElementById(`pips-${key}`)!;
    numEl.textContent = String(value);

    const slots = Math.max(8, maxCap);
    let html = '';
    for (let i = 0; i < slots; i++) {
      html += `<div class="pip${i < value ? ` filled ${pipClass}` : ''}"></div>`;
    }
    pipsEl.innerHTML = html;

    const decBtn = document.querySelector<HTMLButtonElement>(
      `.step-btn[data-alloc="${key}"][data-dir="-1"]`
    );
    const incBtn = document.querySelector<HTMLButtonElement>(
      `.step-btn[data-alloc="${key}"][data-dir="1"]`
    );
    if (decBtn) decBtn.disabled = value <= 0;
    if (incBtn) incBtn.disabled = totalUsed >= maxCap;
  }
}
