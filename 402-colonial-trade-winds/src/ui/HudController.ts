import {
  COMMODITIES,
  COMMODITY_ORDER,
  PORTS,
  REGION_INFO,
  SEASONS,
  VESSEL_SPECS,
  WAREHOUSE_CAPACITIES,
  WAREHOUSE_COSTS,
} from '../data/worldData';
import { TradeSim } from '../sim/TradeSim';
import { CommodityId, ShippingMode } from '../types';

export class HudController {
  private sim: TradeSim;
  private onToggleMute: () => boolean;
  private isMuted: () => boolean;
  private onStartClicked: () => void;

  private hudRoot = document.getElementById('hud-root')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private ledgerModal = document.getElementById('ledger-modal')!;
  private gameoverModal = document.getElementById('gameover-modal')!;

  private seasonLabel = document.getElementById('season-label')!;
  private seasonFill = document.getElementById('season-fill')!;
  private hudGold = document.getElementById('hud-gold')!;
  private hudRep = document.getElementById('hud-rep')!;
  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnLedger = document.getElementById('btn-ledger') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private inspectorPanel = document.getElementById('inspector-panel')!;
  private contractsList = document.getElementById('contracts-list')!;
  private contractsDone = document.getElementById('contracts-done')!;
  private fleetBar = document.getElementById('fleet-bar')!;
  private alertBanner = document.getElementById('alert-banner')!;

  private alertTimer: number | null = null;
  private lastInspectorKey = '';

  constructor(
    sim: TradeSim,
    opts: {
      onStartClicked: () => void;
      onToggleMute: () => boolean;
      isMuted: () => boolean;
    }
  ) {
    this.sim = sim;
    this.onStartClicked = opts.onStartClicked;
    this.onToggleMute = opts.onToggleMute;
    this.isMuted = opts.isMuted;

    this.bindEvents();
  }

  public setReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Start Voyage';
  }

  private bindEvents(): void {
    const triggerStart = () => {
      if (this.btnStart.disabled || this.sim.screen !== 'title') return;
      this.titleOverlay.classList.add('hud-hidden');
      this.hudRoot.classList.remove('hud-hidden');
      this.onStartClicked();
    };

    this.btnStart.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerStart();
    });
    this.titleOverlay.addEventListener('click', () => triggerStart());
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        triggerStart();
      }
    });

    this.btnSpeed.addEventListener('click', () => this.sim.toggleSpeed());
    this.btnPause.addEventListener('click', () => this.sim.setPaused(!this.sim.paused));

    const closeLedger = () => this.ledgerModal.classList.add('hud-hidden');
    this.btnLedger.addEventListener('click', () => {
      this.ledgerModal.classList.remove('hud-hidden');
      this.sim.emit('sfx', 'parchment');
    });
    document.getElementById('btn-close-ledger')?.addEventListener('click', closeLedger);
    document.getElementById('btn-close-ledger-2')?.addEventListener('click', closeLedger);

    this.btnMute.addEventListener('click', () => {
      const muted = this.onToggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    document.getElementById('btn-restart')?.addEventListener('click', () => {
      this.gameoverModal.classList.add('hud-hidden');
      this.hudRoot.classList.remove('hud-hidden');
      this.sim.startGame();
    });

    this.sim.on('stateChanged', () => this.render());
    this.sim.on('alert', ({ type, text }) => this.showAlert(type, text));
    this.sim.on('gameOver', (won, reason) => this.showGameOver(won, reason));
  }

  public showAlert(type: 'error' | 'info' | 'success', text: string): void {
    this.alertBanner.className = `visible ${type}`;
    this.alertBanner.textContent = text;
    if (this.alertTimer !== null) window.clearTimeout(this.alertTimer);
    this.alertTimer = window.setTimeout(() => {
      this.alertBanner.classList.remove('visible');
    }, type === 'error' ? 5600 : 4000);
  }

  private showGameOver(won: boolean, reason: string): void {
    document.getElementById('gameover-eyebrow')!.textContent = won
      ? 'Royal Commendation'
      : 'Charter Revoked';
    document.getElementById('gameover-title')!.textContent = won
      ? 'Grand Colonial Factor'
      : 'Charter Lost';
    document.getElementById('gameover-desc')!.textContent = reason;
    document.getElementById('gameover-stats')!.textContent =
      `Treasury: £${this.sim.gold} · Contracts: ${this.sim.contractsCompleted}/${this.sim.contractsTarget} · Year ${this.sim.year}`;
    this.gameoverModal.classList.remove('hud-hidden');
  }

  public updateProgressTick(): void {
    const cur = SEASONS[this.sim.seasonIndex];
    const pct = Math.min(100, Math.round((this.sim.seasonElapsed / cur.durationSec) * 100));
    this.seasonFill.style.width = `${pct}%`;
  }

  public render(): void {
    if (this.sim.screen === 'playing') {
      this.titleOverlay.classList.add('hud-hidden');
      this.hudRoot.classList.remove('hud-hidden');
    }

    const cur = SEASONS[this.sim.seasonIndex];
    this.seasonLabel.textContent = `${cur.label} · Yr ${this.sim.year}`;
    this.updateProgressTick();
    this.hudGold.textContent = `£${this.sim.gold}`;
    this.hudRep.textContent = `${this.sim.reputation} / ${this.sim.maxReputation}`;
    this.btnSpeed.textContent = `${this.sim.speedMultiplier}×`;
    this.btnSpeed.classList.toggle('active', this.sim.speedMultiplier === 2);
    this.btnPause.textContent = this.sim.paused ? 'Resume' : 'Pause';
    this.btnPause.classList.toggle('active', this.sim.paused);
    this.btnMute.textContent = this.isMuted() ? 'Sound: Off' : 'Sound: On';

    this.renderContracts();
    this.renderFleetBar();
    this.renderInspector();
  }

  private renderContracts(): void {
    this.contractsDone.textContent = `${this.sim.contractsCompleted} / ${this.sim.contractsTarget}`;
    this.contractsList.innerHTML = '';

    for (const c of this.sim.contracts) {
      const destName = this.sim.ports.get(c.destPortId)?.def.name ?? c.destPortId;
      const deadlineLabel = `${SEASONS[c.deadlineSeasonIndex].label} Yr ${c.deadlineYear}`;
      const card = document.createElement('div');
      card.className = 'contract-card';

      let itemsHtml = '';
      for (const item of c.items) {
        const comm = COMMODITIES[item.commodity];
        const pct = Math.min(100, Math.round((item.delivered / item.required) * 100));
        itemsHtml += `
          <div class="contract-item">
            <div class="contract-item-left">
              <img src="${comm.imgPath}" alt="${comm.name}">
              <span>${comm.name} → <strong>${destName}</strong></span>
            </div>
            <strong>${item.delivered}/${item.required}</strong>
          </div>
          <div class="contract-prog-track"><div class="contract-prog-fill" style="width:${pct}%"></div></div>
        `;
      }

      card.innerHTML = `
        <div class="contract-top">
          <span>${c.title}</span>
          <span style="color:#a67417;">+£${c.rewardGold}</span>
        </div>
        <div class="contract-deadline">Due: End of ${deadlineLabel}</div>
        ${itemsHtml}
      `;
      this.contractsList.appendChild(card);
    }
  }

  private renderFleetBar(): void {
    this.fleetBar.innerHTML = '';
    for (const v of this.sim.vessels) {
      const spec = VESSEL_SPECS[v.vesselClass];
      const oName = this.sim.ports.get(v.originPortId)?.def.name ?? '';
      const dName = this.sim.ports.get(v.destPortId)?.def.name ?? '';
      const btn = document.createElement('button');
      btn.className = `ship-pill${this.sim.selectedVesselId === v.id ? ' selected' : ''}${v.mode === 'smuggle' ? ' smuggling' : ''}`;
      btn.innerHTML = `
        <img src="${spec.imgPath}" alt="${v.name}">
        <span><strong>${v.name}</strong> · ${oName} → ${dName}${v.mode === 'smuggle' ? ' (Smuggle)' : ''}</span>
      `;
      btn.addEventListener('click', () => this.sim.selectVessel(v.id));
      this.fleetBar.appendChild(btn);
    }

    if (this.sim.vessels.length < 5) {
      const buyBtn = document.createElement('button');
      buyBtn.className = 'ink-btn crimson';
      buyBtn.textContent = `+ Buy Sloop (£${VESSEL_SPECS.sloop.buyCost})`;
      buyBtn.disabled = this.sim.gold < VESSEL_SPECS.sloop.buyCost;
      buyBtn.addEventListener('click', () => this.sim.buySloop());
      this.fleetBar.appendChild(buyBtn);
    }
  }

  private renderInspector(): void {
    if (this.sim.selectedPortId) {
      const port = this.sim.ports.get(this.sim.selectedPortId);
      if (!port) {
        this.inspectorPanel.classList.remove('open');
        return;
      }
      this.inspectorPanel.classList.add('open');
      const reg = REGION_INFO[port.def.region];
      const cap = WAREHOUSE_CAPACITIES[port.warehouseLevel];
      const totalStored = COMMODITY_ORDER.reduce((a, c) => a + port.stockpile[c], 0);
      const maxSlots = port.warehouseLevel >= 2 ? 3 : 2;

      const stockChips = COMMODITY_ORDER.filter((c) => port.stockpile[c] > 0)
        .map((c) => {
          const comm = COMMODITIES[c];
          return `<span class="stock-chip"><img src="${comm.imgPath}" alt="${comm.name}">${comm.name}: ${port.stockpile[c]}</span>`;
        })
        .join('') || '<span style="font-size:12px;color:#5a4a3a;">Warehouse empty — producing…</span>';

      const nextCost = port.warehouseLevel < 3 ? WAREHOUSE_COSTS[port.warehouseLevel + 1] : 0;
      const upgradeHtml =
        port.warehouseLevel < 3
          ? `<button class="ink-btn" id="btn-upg-wh" ${this.sim.gold < nextCost ? 'disabled' : ''}>Expand Warehouse Lvl ${port.warehouseLevel + 1} (£${nextCost})</button>`
          : `<span style="font-size:12px;font-weight:700;color:#2f5737;">Warehouse Maxed (Cap ${cap})</span>`;

      this.inspectorPanel.innerHTML = `
        <div class="panel-header">
          <div>
            <h3 class="panel-title">${port.def.name}</h3>
            <span class="region-badge ${reg.badgeClass}">${reg.name}</span>
            ${port.def.isCustomsHub ? '<span class="customs-badge">Crown Customs</span>' : ''}
          </div>
          <button class="close-btn" id="btn-close-insp">×</button>
        </div>
        <div class="geo-box"><strong>Geography:</strong> ${port.def.geography}</div>
        <div class="section-label">Warehouse (${totalStored} / ${cap})</div>
        <div class="stockpile-grid">${stockChips}</div>
        ${upgradeHtml}
        <div class="section-label">Assign Industries (${port.industries.length}/${maxSlots} · £25 each)</div>
        <div class="industry-grid" id="ind-grid"></div>
      `;

      document.getElementById('btn-close-insp')?.addEventListener('click', () => this.sim.selectPort(null));
      document.getElementById('btn-upg-wh')?.addEventListener('click', () => this.sim.upgradeWarehouse(port.def.id));

      const grid = document.getElementById('ind-grid')!;
      for (const cid of COMMODITY_ORDER) {
        const comm = COMMODITIES[cid];
        const active = port.industries.includes(cid);
        const btn = document.createElement('button');
        btn.className = `comm-btn${active ? ' assigned' : ''}`;
        btn.innerHTML = `
          <img src="${comm.imgPath}" alt="${comm.name}">
          <div>
            ${comm.name}
            <span class="comm-sub">${active ? 'Active (Click to remove)' : comm.enumerated ? 'Enumerated' : 'Colonial Good'}</span>
          </div>
        `;
        btn.addEventListener('click', () => this.sim.assignIndustry(port.def.id, cid));
        grid.appendChild(btn);
      }
      this.lastInspectorKey = `port_${port.def.id}`;
      return;
    }

    if (this.sim.selectedVesselId) {
      const v = this.sim.vessels.find((s) => s.id === this.sim.selectedVesselId);
      if (!v) {
        this.inspectorPanel.classList.remove('open');
        return;
      }
      this.inspectorPanel.classList.add('open');
      const spec = VESSEL_SPECS[v.vesselClass];
      const key = `ship_${v.id}_${v.originPortId}_${v.destPortId}_${v.commodity}_${v.mode}_${v.vesselClass}_${this.sim.gold >= VESSEL_SPECS.brigantine.upgradeCost}`;
      // Avoid tearing down <select> while user interacts if nothing structural changed
      if (this.lastInspectorKey === key) {
        const st = document.getElementById('ship-status-live');
        if (st) st.textContent = v.statusText;
        return;
      }
      this.lastInspectorKey = key;

      const portOptions = (selectedId: string) =>
        PORTS.map(
          (p) => `<option value="${p.id}"${p.id === selectedId ? ' selected' : ''}>${p.name} (${REGION_INFO[p.region].name})</option>`
        ).join('');

      const commOptions =
        `<option value="auto"${v.commodity === 'auto' ? ' selected' : ''}>Auto-Select Needed Cargo</option>` +
        COMMODITY_ORDER.map(
          (c) =>
            `<option value="${c}"${v.commodity === c ? ' selected' : ''}>${COMMODITIES[c].name}${COMMODITIES[c].enumerated ? ' (Enumerated)' : ''}</option>`
        ).join('');

      const upgHtml =
        v.vesselClass === 'sloop'
          ? `<button class="ink-btn crimson" id="btn-upg-ship" ${this.sim.gold < VESSEL_SPECS.brigantine.upgradeCost ? 'disabled' : ''}>Refit to Brigantine (£${VESSEL_SPECS.brigantine.upgradeCost} · 12 Cargo)</button>`
          : `<span style="font-size:12px;font-weight:700;color:#8f6b24;">Brigantine Class (Max Capacity: 12)</span>`;

      this.inspectorPanel.innerHTML = `
        <div class="panel-header">
          <div>
            <h3 class="panel-title">${v.name}</h3>
            <span class="region-badge region-ne">${spec.label} · Cap ${spec.capacity}</span>
          </div>
          <button class="close-btn" id="btn-close-insp">×</button>
        </div>
        <div class="geo-box" id="ship-status-live">${v.statusText}</div>
        <div class="route-row">
          <label class="section-label" for="sel-origin">Origin Port (Load)</label>
          <select class="route-select" id="sel-origin">${portOptions(v.originPortId)}</select>
        </div>
        <div class="route-row">
          <label class="section-label" for="sel-dest">Destination Port (Deliver)</label>
          <select class="route-select" id="sel-dest">${portOptions(v.destPortId)}</select>
        </div>
        <div class="route-row">
          <label class="section-label" for="sel-comm">Cargo Manifest</label>
          <select class="route-select" id="sel-comm">${commOptions}</select>
        </div>
        <div class="section-label">Navigation Act Clearance</div>
        <div class="mode-toggle">
          <button class="ink-btn${v.mode === 'legal' ? ' active' : ''}" id="btn-mode-legal">Legal Customs</button>
          <button class="ink-btn${v.mode === 'smuggle' ? ' crimson' : ''}" id="btn-mode-smuggle">Smuggle</button>
        </div>
        <div style="font-size:11.5px;color:#5a4a3a;line-height:1.3;">
          ${
            v.mode === 'legal'
              ? 'Clears Crown Customs safely. Enumerated crops pay 15% duty.'
              : 'Faster & tax-free (+15% black market), but Royal Patrols seize Enumerated crops!'
          }
        </div>
        ${upgHtml}
      `;

      document.getElementById('btn-close-insp')?.addEventListener('click', () => this.sim.selectVessel(null));
      document.getElementById('btn-upg-ship')?.addEventListener('click', () => this.sim.upgradeVesselToBrigantine(v.id));

      const applyRoute = (modeOverride?: ShippingMode) => {
        const o = (document.getElementById('sel-origin') as HTMLSelectElement).value;
        const d = (document.getElementById('sel-dest') as HTMLSelectElement).value;
        const c = (document.getElementById('sel-comm') as HTMLSelectElement).value as CommodityId | 'auto';
        const m = modeOverride ?? v.mode;
        if (o === d) {
          this.showAlert('error', 'Origin and Destination must be different ports.');
          return;
        }
        this.sim.updateVesselRoute(v.id, o, d, c, m);
      };

      document.getElementById('sel-origin')?.addEventListener('change', () => applyRoute());
      document.getElementById('sel-dest')?.addEventListener('change', () => applyRoute());
      document.getElementById('sel-comm')?.addEventListener('change', () => applyRoute());
      document.getElementById('btn-mode-legal')?.addEventListener('click', () => applyRoute('legal'));
      document.getElementById('btn-mode-smuggle')?.addEventListener('click', () => applyRoute('smuggle'));
      return;
    }

    this.inspectorPanel.classList.remove('open');
    this.lastInspectorKey = '';
  }
}
