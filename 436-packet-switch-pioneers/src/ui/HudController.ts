import type { SimSnapshot, ToolMode } from '../types';

export interface HudCallbacks {
  onStart: () => void;
  onRestart: () => void;
  onEndless: () => void;
  onSelectTool: (tool: ToolMode) => void;
  onAdoptTcpIp: () => void;
  onTogglePause: () => void;
  onToggleMute: () => boolean;
}

const TOOL_HINTS: Record<ToolMode, string> = {
  wire: 'Drag node-to-node to lay trunks (30 BW). Click broken lines/nodes to repair, or healthy trunks to upgrade to T1 (45 BW).',
  oscilloscope: 'Click any node or trunk line to lock the CRT Oscilloscope and inspect live voltage & waveform.',
  punchcard: 'Click anywhere on the network to deploy an instant Quick-Patch: repairs faults, clears tubes & boosts routing!',
  probe: 'Click or sweep suspected trunk lines with the Copper Probe to expose silent/hidden line breaks.',
};

export class HudController {
  private readonly hudTop = document.getElementById('hud-top')!;
  private readonly hudMid = document.getElementById('hud-mid')!;
  private readonly hudBottom = document.getElementById('hud-bottom')!;

  private readonly overlayTitle = document.getElementById('overlay-title')!;
  private readonly overlayVictory = document.getElementById('overlay-victory')!;
  private readonly overlayCollapse = document.getElementById('overlay-collapse')!;

  private readonly elYear = document.getElementById('hud-year')!;
  private readonly elUptime = document.getElementById('hud-uptime')!;
  private readonly elUptimeBar = document.getElementById('hud-uptime-bar')!;
  private readonly elNodes = document.getElementById('hud-nodes')!;
  private readonly elBudget = document.getElementById('hud-budget')!;
  private readonly elMoore = document.getElementById('hud-moore')!;
  private readonly elEraName = document.getElementById('hud-era-name')!;
  private readonly elEraSub = document.getElementById('hud-era-sub')!;

  private readonly btnTcpIp = document.getElementById('btn-tcpip') as HTMLButtonElement;
  private readonly btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private readonly btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private readonly elTicker = document.getElementById('hud-ticker')!;
  private readonly elTickerText = document.getElementById('hud-ticker-text')!;
  private readonly elHint = document.getElementById('hud-hint')!;

  private readonly elScopeTarget = document.getElementById('scope-target')!;
  private readonly elScopeLoad = document.getElementById('scope-load')!;
  private readonly elScopeVolt = document.getElementById('scope-volt')!;
  private readonly elScopeStatus = document.getElementById('scope-status')!;
  private readonly scopeCanvas = document.getElementById('scope-canvas') as HTMLCanvasElement;
  private readonly scopeCtx = this.scopeCanvas.getContext('2d');

  private readonly elPunchSub = document.getElementById('punchcard-sub')!;
  private readonly elPunchCd = document.getElementById('punchcard-cd')!;
  private readonly toolButtons: NodeListOf<HTMLButtonElement>;

  private readonly elWinPackets = document.getElementById('win-packets')!;
  private readonly elWinNodes = document.getElementById('win-nodes')!;
  private readonly elWinUptime = document.getElementById('win-uptime')!;
  private readonly elLoseYear = document.getElementById('lose-year')!;
  private readonly elLosePackets = document.getElementById('lose-packets')!;
  private readonly elLoseScore = document.getElementById('lose-score')!;

  private wavePhase = 0;

  constructor(private readonly callbacks: HudCallbacks) {
    this.toolButtons = document.querySelectorAll<HTMLButtonElement>('.tool-btn');

    document.getElementById('btn-start')?.addEventListener('click', () => this.callbacks.onStart());
    document.getElementById('btn-retry')?.addEventListener('click', () => this.callbacks.onRestart());
    document.getElementById('btn-win-replay')?.addEventListener('click', () => this.callbacks.onRestart());
    document.getElementById('btn-endless')?.addEventListener('click', () => this.callbacks.onEndless());

    this.btnTcpIp.addEventListener('click', () => this.callbacks.onAdoptTcpIp());
    this.btnPause.addEventListener('click', () => this.callbacks.onTogglePause());
    this.btnMute.addEventListener('click', () => {
      const muted = this.callbacks.onToggleMute();
      this.btnMute.textContent = muted ? '✕' : '♪';
      this.btnMute.style.opacity = muted ? '0.6' : '1';
    });

    this.toolButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.tool as ToolMode | undefined;
        if (t) this.callbacks.onSelectTool(t);
      });
    });

    window.addEventListener('keydown', (ev) => {
      if (ev.key === '1') this.callbacks.onSelectTool('wire');
      else if (ev.key === '2') this.callbacks.onSelectTool('oscilloscope');
      else if (ev.key === '3') this.callbacks.onSelectTool('punchcard');
      else if (ev.key === '4') this.callbacks.onSelectTool('probe');
      else if (ev.key === ' ' || ev.key === 'p' || ev.key === 'P') {
        if (!this.overlayTitle.classList.contains('hud-hidden')) {
          this.callbacks.onStart();
        } else {
          this.callbacks.onTogglePause();
        }
      }
    });
  }

  public update(state: SimSnapshot, dt: number): void {
    const isPlaying = state.screen === 'playing';

    this.hudTop.classList.toggle('hud-hidden', !isPlaying);
    this.hudMid.classList.toggle('hud-hidden', !isPlaying);
    this.hudBottom.classList.toggle('hud-hidden', !isPlaying);

    this.overlayTitle.classList.toggle('hud-hidden', state.screen !== 'title');
    this.overlayVictory.classList.toggle('hud-hidden', state.screen !== 'victory');
    this.overlayCollapse.classList.toggle('hud-hidden', state.screen !== 'gameover');

    if (state.screen === 'victory') {
      this.elWinPackets.textContent = state.packetsDelivered.toLocaleString();
      this.elWinNodes.textContent = String(state.nodeCount);
      this.elWinUptime.textContent = `${state.uptime}%`;
      return;
    }

    if (state.screen === 'gameover') {
      this.elLoseYear.textContent = String(state.year);
      this.elLosePackets.textContent = state.packetsDelivered.toLocaleString();
      this.elLoseScore.textContent = state.score.toLocaleString();
      return;
    }

    if (!isPlaying) return;

    this.elYear.textContent = String(state.year);
    this.elUptime.textContent = `${state.uptime}%`;
    this.elUptimeBar.style.width = `${state.uptime}%`;
    this.elUptimeBar.style.backgroundColor =
      state.uptime >= 65 ? '#38e896' : state.uptime >= 30 ? '#ffb020' : '#ff5630';
    this.elUptime.style.color =
      state.uptime >= 65 ? '#22e6ff' : state.uptime >= 30 ? '#ffb020' : '#ff5630';

    this.elNodes.textContent = String(state.nodeCount);
    this.elBudget.textContent = `${state.budget}`;
    this.elMoore.textContent = formatTransistors(state.mooreTransistors);
    this.elEraName.textContent = state.eraName;
    this.elEraSub.textContent = state.eraSub;

    // TCP/IP Milestone Button
    if (state.tcpIpAdopted) {
      this.btnTcpIp.textContent = 'TCP/IP UNIFIED';
      this.btnTcpIp.disabled = true;
      this.btnTcpIp.style.borderColor = '#38e896';
      this.btnTcpIp.style.color = '#38e896';
    } else if (state.tcpIpUnlocked) {
      this.btnTcpIp.textContent = 'ADOPT TCP/IP!';
      this.btnTcpIp.disabled = false;
      this.btnTcpIp.style.borderColor = '';
      this.btnTcpIp.style.color = '';
    } else {
      this.btnTcpIp.textContent = `TCP/IP: ${state.tcpIpProgress}%`;
      this.btnTcpIp.disabled = true;
      this.btnTcpIp.style.borderColor = '';
      this.btnTcpIp.style.color = '';
    }

    this.btnPause.textContent = state.paused ? '▶' : 'II';

    // Ticker
    this.elTicker.className = `ticker-box ${state.ticker.level === 'info' ? '' : state.ticker.level}`;
    const tagEl = this.elTicker.querySelector('.ticker-tag');
    if (tagEl) tagEl.textContent = state.ticker.tag;
    this.elTickerText.textContent = state.ticker.text;

    // Tool dock state
    this.toolButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tool === state.tool);
    });
    this.elHint.textContent = TOOL_HINTS[state.tool];

    if (state.punchCardCooldown > 0) {
      const pct = (state.punchCardCooldown / state.punchCardMaxCooldown) * 100;
      this.elPunchSub.textContent = `${Math.ceil(state.punchCardCooldown)}s CD`;
      this.elPunchCd.style.width = `${pct}%`;
    } else {
      this.elPunchSub.textContent = 'READY';
      this.elPunchCd.style.width = '0%';
    }

    // Oscilloscope readout & waveform
    const ins = state.inspect;
    this.elScopeTarget.textContent = ins.label;
    this.elScopeLoad.textContent = `${Math.round(ins.load * 100)}%`;
    this.elScopeVolt.textContent = `${ins.voltage.toFixed(1)}V`;
    this.elScopeStatus.textContent = ins.status;
    this.elScopeStatus.style.color =
      ins.status === 'NOMINAL'
        ? '#38e896'
        : ins.status === 'CONGESTED' || ins.status === 'SILENT BREAK'
        ? '#ffb020'
        : '#ff5630';

    this.renderOscilloscope(ins.load, ins.status, dt);
  }

  private renderOscilloscope(load: number, status: string, dt: number): void {
    const ctx = this.scopeCtx;
    if (!ctx) return;

    const w = this.scopeCanvas.width;
    const h = this.scopeCanvas.height;
    this.wavePhase += dt * (4.5 + load * 7.5);

    ctx.fillStyle = '#041116';
    ctx.fillRect(0, 0, w, h);

    // Subtle CRT graticule grid
    ctx.strokeStyle = 'rgba(34, 230, 255, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 22; x < w; x += 22) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 17; y < h; y += 17) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    // Waveform trace
    const isFlat = status === 'SEVERED';
    const isAttenuated = status === 'SILENT BREAK';
    const isNoisy = status === 'CONGESTED' || status === 'OVERLOAD';

    ctx.strokeStyle =
      status === 'SEVERED' || status === 'OVERLOAD'
        ? '#ff5630'
        : status === 'CONGESTED' || status === 'SILENT BREAK'
        ? '#ffb020'
        : '#22e6ff';
    ctx.lineWidth = 2;
    ctx.shadowColor = ctx.strokeStyle;
    ctx.shadowBlur = 6;
    ctx.beginPath();

    const midY = h / 2;
    const amp = isFlat ? 1.5 : isAttenuated ? 5 : 14 + load * 12;
    for (let x = 0; x < w; x += 2) {
      const t = (x / w) * Math.PI * 5 + this.wavePhase;
      let y = Math.sin(t) * amp;
      if (isNoisy) {
        y += Math.sin(t * 4.3) * (6 * load) + (Math.sin(x * 1.9 + this.wavePhase * 3) * 4);
      } else if (isAttenuated) {
        y *= 0.4 + 0.3 * Math.sin(x * 0.12);
      }
      const py = Math.max(4, Math.min(h - 4, midY + y));
      if (x === 0) ctx.moveTo(x, py);
      else ctx.lineTo(x, py);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
}

function formatTransistors(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}
