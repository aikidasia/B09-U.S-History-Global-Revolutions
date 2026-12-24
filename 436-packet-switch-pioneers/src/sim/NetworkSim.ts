import EventEmitter from 'eventemitter3';
import {
  COSTS,
  ERA_INFO,
  INITIAL_LINKS,
  NODE_CATALOG,
  START_YEAR,
  VICTORY_YEAR,
} from '../data/networkData';
import type {
  EraId,
  InspectTarget,
  LinkEntity,
  NodeEntity,
  PacketEntity,
  ProtocolType,
  ScreenMode,
  SimSnapshot,
  SparkEvent,
  TickerMessage,
  ToolMode,
} from '../types';

export interface SimEvents {
  sfx: (key: 'packet' | 'wire' | 'cut' | 'repair' | 'overload' | 'punchcard' | 'probe' | 'milestone' | 'victory' | 'collapse') => void;
  stateChanged: (snapshot: SimSnapshot) => void;
}

const MAX_PACKETS = 140;
const PUNCHCARD_COOLDOWN = 12;

export class NetworkSim {
  public readonly events = new EventEmitter<SimEvents>();

  public screen: ScreenMode = 'title';
  public year = START_YEAR;
  public era: EraId = 'arpanet';
  public score = 0;
  public uptime = 100;
  public zeroUptimeTimer = 0;
  public budget = 135;
  public congestion = 0.08;
  public packetsDelivered = 0;
  public packetsDropped = 0;
  public tcpIpProgress = 0;
  public tcpIpUnlocked = false;
  public tcpIpAdopted = false;
  public endlessMode = false;
  public tool: ToolMode = 'wire';
  public punchCardCooldown = 0;
  public paused = false;

  public nodes: NodeEntity[] = [];
  public links: LinkEntity[] = [];
  public packets: PacketEntity[] = [];
  public sparks: SparkEvent[] = [];

  public inspectSelection: { type: 'global' | 'node' | 'link'; id: string } = {
    type: 'global',
    id: 'global',
  };

  public ticker: TickerMessage = {
    tag: '[ARPANET 1969]',
    text: '4 IMP nodes online. Drag between nodes to add redundant mesh trunks!',
    level: 'info',
  };

  private nextPacketId = 1;
  private spawnAccum = 0;
  private hazardTimer = 5.5;
  private stormTimer = 26;
  private earlyCutTriggered = false;
  private earlyMeshTipShown = false;
  private elapsedSim = 0;
  private rngState = 19691029;

  constructor() {
    this.reset('title');
  }

  private rand(): number {
    // Deterministic LCG so window.game.sim() behaves predictably
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 4294967296;
  }

  public reset(targetScreen: ScreenMode = 'playing'): void {
    this.screen = targetScreen;
    this.year = START_YEAR;
    this.era = 'arpanet';
    this.score = 0;
    this.uptime = 100;
    this.zeroUptimeTimer = 0;
    this.budget = 135;
    this.congestion = 0.08;
    this.packetsDelivered = 0;
    this.packetsDropped = 0;
    this.tcpIpProgress = 0;
    this.tcpIpUnlocked = false;
    this.tcpIpAdopted = false;
    this.endlessMode = false;
    this.tool = 'wire';
    this.punchCardCooldown = 0;
    this.paused = false;

    this.nodes = [];
    this.links = [];
    this.packets = [];
    this.sparks = [];
    this.inspectSelection = { type: 'global', id: 'global' };

    this.nextPacketId = 1;
    this.spawnAccum = 0;
    this.hazardTimer = 6.5;
    this.stormTimer = 28;
    this.earlyCutTriggered = false;
    this.earlyMeshTipShown = false;
    this.elapsedSim = 0;
    this.rngState = 19691029;

    // Seed initial 1969 4 ARPANET nodes
    for (const cfg of NODE_CATALOG) {
      if (cfg.unlockYear <= START_YEAR) {
        this.addNodeFromConfig(cfg, true);
      }
    }

    // Seed initial single-path centralized chain
    for (const [a, b] of INITIAL_LINKS) {
      this.createLinkInternal(a, b, 1);
    }

    this.setTicker(
      '[ARPANET 1969]',
      '4 IMP nodes online on a single-path chain. Drag between nodes to wire a resilient mesh!',
      'info'
    );

    // Seed a few initial packets so even the title background is alive with glowing pulses
    for (let i = 0; i < 6; i++) {
      this.spawnPacket();
    }
    this.emitState();
  }

  public startGame(): void {
    if (this.screen === 'title') {
      this.reset('playing');
    } else if (this.screen === 'gameover' || this.screen === 'victory') {
      this.reset('playing');
    }
  }

  public enterEndlessMode(): void {
    this.endlessMode = true;
    this.screen = 'playing';
    this.paused = false;
    this.setTicker(
      '[ENDLESS BACKBONE]',
      'Global Internet online! Keep scaling fiber links as worldwide PC traffic surges.',
      'info'
    );
    this.emitState();
  }

  public setTool(tool: ToolMode): void {
    this.tool = tool;
    this.emitState();
  }

  public setTicker(tag: string, text: string, level: 'info' | 'warn' | 'alert'): void {
    this.ticker = { tag, text, level };
  }

  private addNodeFromConfig(cfg: (typeof NODE_CATALOG)[number], instant = false): NodeEntity {
    const protocol: ProtocolType = this.tcpIpAdopted ? 'TCPIP' : cfg.protocol;
    const node: NodeEntity = {
      id: cfg.id,
      label: cfg.label,
      city: cfg.city,
      nx: cfg.nx,
      ny: cfg.ny,
      kind: this.tcpIpAdopted && cfg.kind === 'imp' ? 'hub' : cfg.kind,
      protocol,
      load: 0,
      capacity: cfg.kind === 'hub' ? 14 : cfg.kind === 'pc' ? 8 : 10,
      overloaded: false,
      overloadTimer: 0,
      stormTimer: 0,
      pulsePhase: this.rand() * Math.PI * 2,
      spawnAnim: instant ? 1 : 0,
      deliveredHere: 0,
    };
    this.nodes.push(node);
    return node;
  }

  private createLinkInternal(aId: string, bId: string, tier: 1 | 2): LinkEntity | null {
    if (aId === bId) return null;
    const existing = this.findLinkBetween(aId, bId);
    if (existing) return existing;
    const link: LinkEntity = {
      id: `${aId}__${bId}`,
      fromId: aId,
      toId: bId,
      tier,
      capacity: tier === 2 ? 12 : 5,
      load: 0,
      activePackets: 0,
      cut: false,
      hiddenBreak: false,
      revealedBreak: false,
      priority: 'normal',
      sparkTimer: 0,
      probeHighlight: 0,
      patchBoostTimer: 0,
    };
    this.links.push(link);
    return link;
  }

  public findNode(id: string): NodeEntity | undefined {
    return this.nodes.find((n) => n.id === id);
  }

  public findLink(id: string): LinkEntity | undefined {
    return this.links.find((l) => l.id === id);
  }

  public findLinkBetween(aId: string, bId: string): LinkEntity | undefined {
    return this.links.find(
      (l) => (l.fromId === aId && l.toId === bId) || (l.fromId === bId && l.toId === aId)
    );
  }

  public connectNodes(fromId: string, toId: string): boolean {
    if (this.screen !== 'playing' || fromId === toId) return false;
    const a = this.findNode(fromId);
    const b = this.findNode(toId);
    if (!a || !b) return false;

    const existing = this.findLinkBetween(fromId, toId);
    if (existing) {
      // Repair if broken, or upgrade to Tier 2 High-Capacity T1
      if (existing.cut || existing.revealedBreak) {
        return this.repairLink(existing.id);
      }
      if (existing.tier === 1) {
        if (this.budget < COSTS.upgradeLink) {
          this.setTicker('[BUDGET LOW]', `Need ${COSTS.upgradeLink} BW budget to upgrade trunk to High-Cap T1.`, 'warn');
          this.emitState();
          return false;
        }
        this.budget -= COSTS.upgradeLink;
        existing.tier = 2;
        existing.capacity = 12;
        this.score += 60;
        this.addSpark((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, 'repair', 0.65);
        this.setTicker('[TRUNK UPGRADED]', `${a.label} ↔ ${b.label} upgraded to High-Capacity T1 Fiber!`, 'info');
        this.events.emit('sfx', 'wire');
        this.emitState();
        return true;
      }
      return false;
    }

    if (this.budget < COSTS.newLink) {
      this.setTicker('[BUDGET LOW]', `Need ${COSTS.newLink} BW budget to lay a new trunk line.`, 'warn');
      this.emitState();
      return false;
    }

    this.budget -= COSTS.newLink;
    this.createLinkInternal(fromId, toId, 1);
    this.score += 45;
    this.addSpark((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, 'repair', 0.55);
    this.events.emit('sfx', 'wire');

    if (!this.earlyMeshTipShown && this.links.length >= 4) {
      this.earlyMeshTipShown = true;
      this.setTicker(
        '[MESH REDUNDANCY]',
        'Redundant loop established! Packets now dynamically reroute around severed trunks.',
        'info'
      );
    } else {
      this.setTicker('[TRUNK ONLINE]', `Wired trunk ${a.label} ↔ ${b.label}.`, 'info');
    }
    this.emitState();
    return true;
  }

  public repairLink(linkId: string): boolean {
    const link = this.findLink(linkId);
    if (!link) return false;
    if (!link.cut && !link.revealedBreak) return false;
    if (this.budget < COSTS.repairLink) {
      this.setTicker('[BUDGET LOW]', `Need ${COSTS.repairLink} BW budget to splice trunk line.`, 'warn');
      this.emitState();
      return false;
    }

    this.budget -= COSTS.repairLink;
    link.cut = false;
    link.hiddenBreak = false;
    link.revealedBreak = false;
    link.sparkTimer = 0;
    this.score += 35;
    this.uptime = Math.min(100, this.uptime + 4);

    const a = this.findNode(link.fromId);
    const b = this.findNode(link.toId);
    if (a && b) {
      this.addSpark((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, 'repair', 0.6);
      this.setTicker('[LINE SPLICED]', `Repaired trunk ${a.label} ↔ ${b.label}. Traffic resuming.`, 'info');
    }
    this.events.emit('sfx', 'repair');
    this.emitState();
    return true;
  }

  public repairNode(nodeId: string): boolean {
    const node = this.findNode(nodeId);
    if (!node || !node.overloaded) return false;
    if (this.budget < COSTS.repairNode) {
      this.setTicker('[BUDGET LOW]', `Need ${COSTS.repairNode} BW budget to replace blown vacuum tubes.`, 'warn');
      this.emitState();
      return false;
    }

    this.budget -= COSTS.repairNode;
    node.overloaded = false;
    node.overloadTimer = 0;
    node.load = Math.min(node.load, 0.25);
    this.score += 50;
    this.uptime = Math.min(100, this.uptime + 5);
    this.addSpark(node.nx, node.ny, 'repair', 0.7);
    this.setTicker('[NODE RESTORED]', `Replaced blown tubes at ${node.label}. Node back online!`, 'info');
    this.events.emit('sfx', 'repair');
    this.emitState();
    return true;
  }

  public handleLinkClick(linkId: string): boolean {
    const link = this.findLink(linkId);
    if (!link) return false;

    if (this.tool === 'oscilloscope') {
      this.inspectSelection = { type: 'link', id: link.id };
      this.events.emit('sfx', 'probe');
      this.emitState();
      return true;
    }

    if (this.tool === 'probe') {
      return this.useCopperProbeAtLink(link);
    }

    if (this.tool === 'punchcard') {
      const a = this.findNode(link.fromId);
      const b = this.findNode(link.toId);
      if (a && b) return this.triggerPunchCard((a.nx + b.nx) / 2, (a.ny + b.ny) / 2);
      return false;
    }

    // Wire/Repair tool: repair broken, else upgrade T1 or cycle priority
    if (link.cut || link.revealedBreak) {
      return this.repairLink(link.id);
    }

    // If healthy Tier 1 and player has upgrade budget, upgrade; otherwise toggle routing priority
    if (link.tier === 1 && this.budget >= COSTS.upgradeLink) {
      return this.connectNodes(link.fromId, link.toId);
    }

    link.priority = link.priority === 'normal' ? 'high' : link.priority === 'high' ? 'avoid' : 'normal';
    const a = this.findNode(link.fromId);
    const b = this.findNode(link.toId);
    this.setTicker(
      '[ROUTING TABLE]',
      `${a?.label ?? '?'} ↔ ${b?.label ?? '?'} priority set to ${link.priority.toUpperCase()}.`,
      'info'
    );
    this.events.emit('sfx', 'packet');
    this.emitState();
    return true;
  }

  public handleNodeClick(nodeId: string): boolean {
    const node = this.findNode(nodeId);
    if (!node) return false;

    if (this.tool === 'oscilloscope') {
      this.inspectSelection = { type: 'node', id: node.id };
      this.events.emit('sfx', 'probe');
      this.emitState();
      return true;
    }

    if (this.tool === 'punchcard') {
      return this.triggerPunchCard(node.nx, node.ny);
    }

    if (this.tool === 'probe') {
      return this.useCopperProbe(node.nx, node.ny);
    }

    if (node.overloaded) {
      return this.repairNode(node.id);
    }

    // Inspect node gently when tapped
    this.inspectSelection = { type: 'node', id: node.id };
    this.emitState();
    return true;
  }

  public useCopperProbeAtLink(link: LinkEntity): boolean {
    const a = this.findNode(link.fromId);
    const b = this.findNode(link.toId);
    const mx = a && b ? (a.nx + b.nx) / 2 : 0.5;
    const my = a && b ? (a.ny + b.ny) / 2 : 0.5;
    return this.useCopperProbe(mx, my);
  }

  public useCopperProbe(nx: number, ny: number): boolean {
    if (this.screen !== 'playing') return false;
    this.addSpark(nx, ny, 'probe', 0.75);
    this.events.emit('sfx', 'probe');

    let foundCount = 0;
    for (const link of this.links) {
      const a = this.findNode(link.fromId);
      const b = this.findNode(link.toId);
      if (!a || !b) continue;
      const dist = pointToSegmentDist(nx, ny, a.nx, a.ny, b.nx, b.ny);
      if (dist <= 0.14) {
        link.probeHighlight = 1.6;
        if (link.hiddenBreak && !link.revealedBreak) {
          link.revealedBreak = true;
          foundCount++;
          this.budget += 12;
          this.score += 55;
          this.addSpark((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, 'cut', 0.7);
        }
      }
    }

    if (foundCount > 0) {
      this.setTicker(
        '[PROBE HIT]',
        `Continuity test revealed ${foundCount} silent line break${foundCount > 1 ? 's' : ''}! Click with Wire/Fix to splice.`,
        'warn'
      );
    } else {
      this.setTicker('[COPPER PROBE]', 'Line continuity nominal in scanned sector.', 'info');
    }
    this.emitState();
    return foundCount > 0;
  }

  public triggerPunchCard(nx = 0.5, ny = 0.45): boolean {
    if (this.screen !== 'playing') return false;
    if (this.punchCardCooldown > 0) {
      this.setTicker(
        '[PUNCH CARD]',
        `Deck recharging (${Math.ceil(this.punchCardCooldown)}s remaining).`,
        'warn'
      );
      this.emitState();
      return false;
    }

    this.punchCardCooldown = PUNCHCARD_COOLDOWN;
    this.addSpark(nx, ny, 'patch', 1.0);
    this.events.emit('sfx', 'punchcard');

    let patched = 0;
    // Quick-patch repairs broken/hidden links, clears blown tubes, and boosts nearby trunks
    for (const link of this.links) {
      const a = this.findNode(link.fromId);
      const b = this.findNode(link.toId);
      if (!a || !b) continue;
      const d = pointToSegmentDist(nx, ny, a.nx, a.ny, b.nx, b.ny);
      if (d <= 0.28) {
        if (link.cut || link.hiddenBreak || link.revealedBreak) {
          link.cut = false;
          link.hiddenBreak = false;
          link.revealedBreak = false;
          patched++;
        }
        link.patchBoostTimer = 6.0;
        link.load = Math.max(0, link.load * 0.35);
      }
    }

    for (const node of this.nodes) {
      const d = Math.hypot(node.nx - nx, node.ny - ny);
      if (d <= 0.28) {
        if (node.overloaded) {
          node.overloaded = false;
          node.overloadTimer = 0;
          patched++;
        }
        node.load = Math.max(0, node.load * 0.35);
      }
    }

    // Flush stalled packets back into motion
    for (const pkt of this.packets) {
      if (pkt.stalled) {
        pkt.stalled = false;
        pkt.stallTime = 0;
        pkt.grayFade = 0;
      }
    }

    this.score += 40 + patched * 25;
    this.uptime = Math.min(100, this.uptime + 6);
    this.setTicker(
      '[PUNCH CARD PATCH]',
      patched > 0
        ? `Quick-patch deployed! Cleared ${patched} fault${patched > 1 ? 's' : ''} and boosted local routing.`
        : 'Quick-patch routing table loaded! Local trunk throughput boosted for 6s.',
      'info'
    );
    this.emitState();
    return true;
  }

  public adoptTcpIp(): boolean {
    if (this.screen !== 'playing' || !this.tcpIpUnlocked || this.tcpIpAdopted) return false;
    this.tcpIpAdopted = true;
    this.tcpIpProgress = 100;
    this.score += 500;
    this.budget += 95;
    this.uptime = Math.min(100, this.uptime + 18);

    for (const node of this.nodes) {
      node.protocol = 'TCPIP';
      if (node.kind === 'imp') {
        node.kind = 'hub';
        node.capacity = 14;
      }
    }
    for (const pkt of this.packets) {
      pkt.protocol = 'TCPIP';
      pkt.mismatchBounce = false;
    }

    this.addSpark(0.5, 0.45, 'tcpip', 1.4);
    this.events.emit('sfx', 'milestone');
    this.setTicker(
      '[TCP/IP STANDARD ADOPTED]',
      'Open TCP/IP protocols unified all regional sub-networks into one continental Internet!',
      'info'
    );
    this.emitState();
    return true;
  }

  public step(dtRaw: number): void {
    const dt = Math.min(Math.max(dtRaw, 0), 0.1);
    if (this.paused) return;

    this.elapsedSim += dt;

    // Animate sparks & node pop-ins even on title screen
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      this.sparks[i].age += dt;
      if (this.sparks[i].age >= this.sparks[i].maxAge) {
        this.sparks.splice(i, 1);
      }
    }
    for (const n of this.nodes) {
      n.pulsePhase += dt * (n.overloaded ? 7.5 : 2.2);
      if (n.spawnAnim < 1) {
        n.spawnAnim = Math.min(1, n.spawnAnim + dt * 2.5);
      }
    }

    if (this.screen === 'title') {
      // Gentle live packet demo on the title screen
      this.spawnAccum += dt * 1.6;
      if (this.spawnAccum >= 1) {
        this.spawnAccum -= 1;
        this.spawnPacket();
      }
      this.updatePackets(dt, true);
      return;
    }

    if (this.screen !== 'playing') return;

    // 1. Advance timeline (~1 year every 7.5 seconds -> 1969 to 1995 in ~3.2 minutes of rich play)
    const prevYearFloor = Math.floor(this.year);
    const yearRate = this.era === 'moores_law' ? 0.145 : 0.135;
    this.year += dt * yearRate;
    const currYearFloor = Math.floor(this.year);

    if (this.punchCardCooldown > 0) {
      this.punchCardCooldown = Math.max(0, this.punchCardCooldown - dt);
    }

    // Passive budget trickle so player is never hard-locked
    this.budget += dt * (this.era === 'moores_law' ? 4.4 : 2.8);

    // 2. Check era transitions & historical node spawns
    this.updateErasAndSpawns(prevYearFloor, currYearFloor);

    // 3. Spawn traffic proportional to node count & Moore's Law scaling
    const mooreTrafficFactor = this.year >= 1983 ? 1 + (this.year - 1983) * 0.13 : 1;
    const baseSpawnRate = (1.15 + this.nodes.length * 0.24) * mooreTrafficFactor;
    this.spawnAccum += dt * baseSpawnRate;
    while (this.spawnAccum >= 1) {
      this.spawnAccum -= 1;
      if (this.packets.length < MAX_PACKETS) {
        this.spawnPacket();
      }
    }

    // 4. Hazards: early 1969 lesson cut, then periodic cable cuts, silent breaks, node overloads, data storms
    this.updateHazards(dt);

    // 5. Update packets, link loads, congestion, and uptime
    this.updatePackets(dt, false);
    this.updateNetworkHealth(dt);

    // 6. Victory / Collapse conditions
    if (!this.endlessMode && this.year >= VICTORY_YEAR && this.tcpIpAdopted && this.uptime >= 50) {
      this.screen = 'victory';
      this.score += Math.round(this.uptime * 15);
      this.events.emit('sfx', 'victory');
      this.emitState();
      return;
    }

    if (this.uptime <= 0.5) {
      this.zeroUptimeTimer += dt;
      if (this.zeroUptimeTimer >= 4.0) {
        this.screen = 'gameover';
        this.events.emit('sfx', 'collapse');
        this.emitState();
        return;
      }
    } else {
      this.zeroUptimeTimer = Math.max(0, this.zeroUptimeTimer - dt * 1.5);
    }
  }

  private updateErasAndSpawns(prevYear: number, currYear: number): void {
    // Era progression
    if (this.year >= VICTORY_YEAR && this.tcpIpAdopted) {
      this.era = 'global';
    } else if (this.year >= 1983 || this.tcpIpAdopted) {
      if (this.era !== 'moores_law' && this.era !== 'global') {
        this.era = 'moores_law';
        this.setTicker(
          "[ERA III: MOORE'S LAW]",
          'Microprocessor density is doubling! Personal computers are surging across the continent.',
          'info'
        );
        this.events.emit('sfx', 'milestone');
      }
    } else if (this.year >= 1974 && this.era === 'arpanet') {
      this.era = 'protocols';
      this.setTicker(
        '[ERA II: PROTOCOL WARS]',
        'Incompatible CYCLADES & ALOHA networks online! Deliver packets to unlock TCP/IP.',
        'warn'
      );
      this.events.emit('sfx', 'milestone');
    }

    // Unlock TCP/IP milestone progress
    if (!this.tcpIpAdopted) {
      if (this.year >= 1974 || this.packetsDelivered >= 35) {
        const deliveryPct = Math.min(100, (this.packetsDelivered / 85) * 100);
        const yearPct = Math.max(0, Math.min(100, ((this.year - 1973) / 6) * 100));
        this.tcpIpProgress = Math.max(this.tcpIpProgress, Math.min(100, deliveryPct * 0.65 + yearPct * 0.35));
        if (this.tcpIpProgress >= 100 && !this.tcpIpUnlocked) {
          this.tcpIpUnlocked = true;
          this.setTicker(
            '[TCP/IP READY]',
            'Open TCP/IP Standard ready! Click ADOPT TCP/IP on the top bar to unify all networks.',
            'warn'
          );
          this.events.emit('sfx', 'milestone');
        }
      }
    }

    // Spawn new historical nodes when their unlockYear arrives
    if (currYear > prevYear) {
      for (const cfg of NODE_CATALOG) {
        if (cfg.unlockYear <= currYear && !this.findNode(cfg.id)) {
          const newNode = this.addNodeFromConfig(cfg, false);
          // Auto-connect to nearest existing node so it immediately participates in traffic
          const nearest = this.findNearestNode(newNode.id);
          if (nearest) {
            this.createLinkInternal(newNode.id, nearest.id, 1);
          }
          this.addSpark(newNode.nx, newNode.ny, 'repair', 0.7);
          const protoNote =
            !this.tcpIpAdopted && newNode.protocol !== 'NCP'
              ? ` (${newNode.protocol} protocol)`
              : newNode.kind === 'pc'
              ? ' (PC Boom Node)'
              : '';
          this.setTicker(
            `[${currYear} NODE ONLINE]`,
            `${newNode.label} (${newNode.city}) joined the grid${protoNote}.`,
            'info'
          );
        }
      }
    }
  }

  private findNearestNode(excludeId: string): NodeEntity | null {
    const src = this.findNode(excludeId);
    if (!src) return null;
    let best: NodeEntity | null = null;
    let bestDist = Infinity;
    for (const n of this.nodes) {
      if (n.id === excludeId) continue;
      const d = Math.hypot(n.nx - src.nx, n.ny - src.ny);
      if (d < bestDist) {
        bestDist = d;
        best = n;
      }
    }
    return best;
  }

  private updateHazards(dt: number): void {
    // Early 1969 single-path demonstration cut
    if (!this.earlyCutTriggered && this.elapsedSim >= 6.0) {
      this.earlyCutTriggered = true;
      const target = this.findLinkBetween('ucsb', 'ucla') ?? this.links[1];
      if (target && !target.cut) {
        this.severLink(target, true);
      }
      return;
    }

    this.hazardTimer -= dt;
    if (this.hazardTimer <= 0) {
      const interval = Math.max(7.5, 16.5 - (this.year - START_YEAR) * 0.32);
      this.hazardTimer = interval * (0.85 + this.rand() * 0.35);

      const roll = this.rand();
      if (roll < 0.44) {
        // Cable cut
        const healthyLinks = this.links.filter((l) => !l.cut && !l.hiddenBreak && l.patchBoostTimer <= 0);
        if (healthyLinks.length > 1) {
          const pick = healthyLinks[Math.floor(this.rand() * healthyLinks.length)];
          this.severLink(pick, false);
        }
      } else if (roll < 0.74 && this.year >= 1972) {
        // Silent / hidden line break (Copper Probe shines here!)
        const healthyLinks = this.links.filter((l) => !l.cut && !l.hiddenBreak && l.patchBoostTimer <= 0);
        if (healthyLinks.length > 1) {
          const pick = healthyLinks[Math.floor(this.rand() * healthyLinks.length)];
          pick.hiddenBreak = true;
          pick.revealedBreak = false;
          this.setTicker(
            '[SIGNAL DROP]',
            'Silent attenuation detected! Packets are stalling—sweep lines with the COPPER PROBE.',
            'warn'
          );
        }
      } else {
        // Node overload / blown-tube failure
        const candidates = this.nodes.filter((n) => !n.overloaded);
        if (candidates.length > 2) {
          candidates.sort((a, b) => b.load - a.load);
          const pick = candidates[Math.floor(this.rand() * Math.min(3, candidates.length))];
          pick.overloaded = true;
          pick.overloadTimer = 0;
          this.addSpark(pick.nx, pick.ny, 'overload', 0.9);
          this.events.emit('sfx', 'overload');
          this.setTicker(
            '[BLOWN TUBE]',
            `Hardware overload at ${pick.label}! Click node with WIRE/FIX or deploy PUNCH CARD.`,
            'alert'
          );
        }
      }
    }

    // Academic Data Storms
    this.stormTimer -= dt;
    if (this.stormTimer <= 0 && this.nodes.length >= 5) {
      this.stormTimer = Math.max(18, 32 - (this.year - START_YEAR) * 0.4);
      const stormNode = this.nodes[Math.floor(this.rand() * this.nodes.length)];
      stormNode.stormTimer = 7.0;
      this.setTicker(
        '[DATA STORM]',
        `Academic file-sharing surge from ${stormNode.label}! Upgrade trunks or use PUNCH CARD.`,
        'warn'
      );
      for (let i = 0; i < 8; i++) {
        if (this.packets.length < MAX_PACKETS) {
          this.spawnPacket(stormNode.id);
        }
      }
    }

    for (const n of this.nodes) {
      if (n.stormTimer > 0) {
        n.stormTimer = Math.max(0, n.stormTimer - dt);
        if (this.rand() < dt * 2.4 && this.packets.length < MAX_PACKETS) {
          this.spawnPacket(n.id);
        }
      }
      if (n.overloaded) {
        n.overloadTimer += dt;
      }
    }

    for (const l of this.links) {
      if (l.sparkTimer > 0) l.sparkTimer = Math.max(0, l.sparkTimer - dt);
      if (l.probeHighlight > 0) l.probeHighlight = Math.max(0, l.probeHighlight - dt);
      if (l.patchBoostTimer > 0) l.patchBoostTimer = Math.max(0, l.patchBoostTimer - dt);
    }
  }

  private severLink(link: LinkEntity, isFirstLesson: boolean): void {
    link.cut = true;
    link.sparkTimer = 1.4;
    const a = this.findNode(link.fromId);
    const b = this.findNode(link.toId);
    if (a && b) {
      this.addSpark((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, 'cut', 0.95);
      this.setTicker(
        isFirstLesson ? '[CABLE CUT • LESSON]' : '[CABLE CUT]',
        isFirstLesson
          ? `${a.label} ↔ ${b.label} severed! Click to splice, OR drag a backup mesh line to reroute.`
          : `Trunk ${a.label} ↔ ${b.label} severed! Packets rerouting via alternate mesh paths.`,
        'alert'
      );
    }
    this.events.emit('sfx', 'cut');
  }

  private spawnPacket(forcedSourceId?: string): void {
    if (this.nodes.length < 2) return;
    const src = forcedSourceId
      ? this.findNode(forcedSourceId) ?? this.nodes[0]
      : this.nodes[Math.floor(this.rand() * this.nodes.length)];

    let dst = this.nodes[Math.floor(this.rand() * this.nodes.length)];
    let tries = 0;
    while (dst.id === src.id && tries < 6) {
      dst = this.nodes[Math.floor(this.rand() * this.nodes.length)];
      tries++;
    }
    if (dst.id === src.id) return;

    const firstHop = this.findNextHop(src.id, dst.id, src.protocol);
    if (!firstHop) return;

    this.packets.push({
      id: this.nextPacketId++,
      sourceId: src.id,
      targetId: dst.id,
      currentNodeId: src.id,
      nextNodeId: firstHop.nextNodeId,
      linkId: firstHop.link.id,
      progress: 0,
      speed: firstHop.link.tier === 2 ? 0.82 : 0.54,
      protocol: this.tcpIpAdopted ? 'TCPIP' : src.protocol,
      stalled: false,
      stallTime: 0,
      grayFade: 0,
      mismatchBounce: false,
    });
  }

  // Dynamic Dijkstra packet-switching router
  private findNextHop(
    fromId: string,
    toId: string,
    protocol: ProtocolType
  ): { nextNodeId: string; link: LinkEntity } | null {
    if (fromId === toId) return null;

    const dist = new Map<string, number>();
    const prev = new Map<string, { nodeId: string; link: LinkEntity }>();
    const unvisited = new Set<string>();

    for (const n of this.nodes) {
      dist.set(n.id, Infinity);
      unvisited.add(n.id);
    }
    dist.set(fromId, 0);

    while (unvisited.size > 0) {
      let u: string | null = null;
      let best = Infinity;
      for (const id of unvisited) {
        const d = dist.get(id) ?? Infinity;
        if (d < best) {
          best = d;
          u = id;
        }
      }
      if (!u || best === Infinity) break;
      if (u === toId) break;
      unvisited.delete(u);

      for (const link of this.links) {
        if (link.cut || link.revealedBreak) continue;
        const v = link.fromId === u ? link.toId : link.toId === u ? link.fromId : null;
        if (!v || !unvisited.has(v)) continue;

        const targetNode = this.findNode(v);
        if (!targetNode) continue;

        let weight = link.tier === 2 ? 0.65 : 1.0;
        weight += link.load * 2.2;
        if (link.priority === 'high') weight *= 0.55;
        if (link.priority === 'avoid') weight *= 3.0;
        if (link.patchBoostTimer > 0) weight *= 0.6;
        if (targetNode.overloaded) weight += 4.5;
        if (!this.tcpIpAdopted && targetNode.protocol !== protocol && v !== toId) {
          weight += 3.0;
        }

        const alt = best + weight;
        if (alt < (dist.get(v) ?? Infinity)) {
          dist.set(v, alt);
          prev.set(v, { nodeId: u, link });
        }
      }
    }

    if (!prev.has(toId)) return null;
    let cur = toId;
    let step = prev.get(cur);
    while (step && step.nodeId !== fromId) {
      cur = step.nodeId;
      step = prev.get(cur);
    }
    if (!step) return null;
    return { nextNodeId: cur, link: step.link };
  }

  private updatePackets(dt: number, demoOnly: boolean): void {
    // Count active packets per link
    for (const l of this.links) l.activePackets = 0;
    for (const p of this.packets) {
      const l = this.findLink(p.linkId);
      if (l) l.activePackets++;
    }

    for (let i = this.packets.length - 1; i >= 0; i--) {
      const pkt = this.packets[i];
      const link = this.findLink(pkt.linkId);
      const nextNode = this.findNode(pkt.nextNodeId);

      if (!link || !nextNode) {
        this.packets.splice(i, 1);
        continue;
      }

      const effectiveCap = link.capacity * (link.patchBoostTimer > 0 ? 1.8 : 1.0);
      const linkOverloaded = link.activePackets > effectiveCap;
      const blocked = link.cut || link.hiddenBreak || link.revealedBreak || nextNode.overloaded;

      if (blocked || linkOverloaded) {
        // If link is cut or revealed broken, try instant dynamic packet-switching reroute from currentNodeId
        if ((link.cut || link.revealedBreak) && pkt.progress < 0.65) {
          const altHop = this.findNextHop(pkt.currentNodeId, pkt.targetId, pkt.protocol);
          if (altHop && altHop.link.id !== link.id) {
            pkt.nextNodeId = altHop.nextNodeId;
            pkt.linkId = altHop.link.id;
            pkt.progress = 0;
            pkt.stalled = false;
            pkt.stallTime = 0;
            pkt.grayFade = 0;
            continue;
          }
        }

        pkt.stalled = true;
        pkt.stallTime += dt;
        // Slow pulse fading to gray as data stalls out
        pkt.grayFade = Math.min(1, pkt.stallTime / 2.6);
        const crawlSpeed = link.cut ? 0 : link.hiddenBreak ? 0.06 : 0.14;
        pkt.progress = Math.min(0.85, pkt.progress + crawlSpeed * dt);

        if (pkt.stallTime >= 5.2) {
          this.packets.splice(i, 1);
          if (!demoOnly) this.packetsDropped++;
        }
        continue;
      }

      // Healthy packet transit
      pkt.stalled = false;
      pkt.stallTime = Math.max(0, pkt.stallTime - dt * 2);
      pkt.grayFade = Math.max(0, pkt.grayFade - dt * 2.5);

      const boost = link.patchBoostTimer > 0 ? 1.45 : 1.0;
      const tierSpeed = link.tier === 2 ? 0.85 : 0.56;
      const congestionSlow = 1 - Math.min(0.45, link.load * 0.45);
      pkt.speed = tierSpeed * boost * congestionSlow;
      pkt.progress += pkt.speed * dt;

      if (pkt.progress >= 1) {
        // Check protocol compatibility at border node before TCP/IP adoption
        if (!demoOnly && !this.tcpIpAdopted && nextNode.protocol !== pkt.protocol) {
          pkt.mismatchBounce = true;
          pkt.stalled = true;
          pkt.stallTime += dt * 4 + 1.8;
          pkt.grayFade = Math.min(1, pkt.grayFade + 0.55);
          pkt.progress = 0.72;
          if (pkt.stallTime >= 4.2) {
            this.packets.splice(i, 1);
            this.packetsDropped++;
          }
          continue;
        }

        // Arrived at destination!
        if (pkt.nextNodeId === pkt.targetId) {
          this.packets.splice(i, 1);
          if (!demoOnly) {
            this.packetsDelivered++;
            nextNode.deliveredHere++;
            this.score += this.tcpIpAdopted ? 15 : 10;
            this.budget = Math.min(999, this.budget + (this.era === 'moores_law' ? 2.6 : 2.1));
            if (this.packetsDelivered % 6 === 0) {
              this.events.emit('sfx', 'packet');
            }
          }
          continue;
        }

        // Route to next hop
        pkt.currentNodeId = pkt.nextNodeId;
        const hop = this.findNextHop(pkt.currentNodeId, pkt.targetId, pkt.protocol);
        if (!hop) {
          pkt.stalled = true;
          pkt.stallTime += 1.6;
          pkt.grayFade = Math.min(1, pkt.grayFade + 0.5);
          if (pkt.stallTime >= 4.5) {
            this.packets.splice(i, 1);
            if (!demoOnly) this.packetsDropped++;
          }
        } else {
          pkt.nextNodeId = hop.nextNodeId;
          pkt.linkId = hop.link.id;
          pkt.progress = 0;
        }
      }
    }
  }

  private updateNetworkHealth(dt: number): void {
    let totalLinkLoad = 0;
    let brokenLinks = 0;

    for (const l of this.links) {
      const cap = l.capacity * (l.patchBoostTimer > 0 ? 1.8 : 1.0);
      const rawLoad = l.cut || l.hiddenBreak ? 1.0 : Math.min(1.2, l.activePackets / Math.max(1, cap));
      l.load += (rawLoad - l.load) * Math.min(1, dt * 4);
      totalLinkLoad += Math.min(1, l.load);
      if (l.cut || l.hiddenBreak) brokenLinks++;
    }

    let overloadedNodes = 0;
    for (const n of this.nodes) {
      const connected = this.links.filter((l) => l.fromId === n.id || l.toId === n.id);
      const sumLoad = connected.reduce((acc, l) => acc + l.load, 0);
      const targetLoad = n.overloaded ? 1.0 : Math.min(1, sumLoad / Math.max(1, connected.length));
      n.load += (targetLoad - n.load) * Math.min(1, dt * 3.5);
      if (n.overloaded) overloadedNodes++;
    }

    const avgLoad = this.links.length > 0 ? totalLinkLoad / this.links.length : 0;
    const stalledCount = this.packets.filter((p) => p.stalled).length;
    const stalledRatio = this.packets.length > 0 ? stalledCount / this.packets.length : 0;

    const targetCongestion = Math.min(1, avgLoad * 0.55 + stalledRatio * 0.65 + overloadedNodes * 0.12);
    this.congestion += (targetCongestion - this.congestion) * Math.min(1, dt * 3);

    // Uptime drains when lines are broken, nodes overloaded, or traffic heavily stalled; recovers when healthy
    const penalty =
      brokenLinks * 0.72 +
      overloadedNodes * 1.25 +
      Math.max(0, stalledRatio - 0.22) * 5.2;
    const recovery = brokenLinks === 0 && overloadedNodes === 0 && stalledRatio < 0.22 ? 2.8 : 0.9;

    this.uptime = Math.max(0, Math.min(100, this.uptime + (recovery - penalty) * dt));
  }

  private addSpark(x: number, y: number, kind: SparkEvent['kind'], maxAge: number): void {
    this.sparks.push({ x, y, kind, age: 0, maxAge });
  }

  public getMooreTransistors(): number {
    // Authentic Moore's Law doubling every ~2 years starting from 2,300 (Intel 4004 era)
    const yearsElapsed = Math.max(0, this.year - START_YEAR);
    return Math.round(2300 * Math.pow(2, yearsElapsed / 2.25));
  }

  public getInspectTelemetry(): InspectTarget {
    if (this.inspectSelection.type === 'node') {
      const n = this.findNode(this.inspectSelection.id);
      if (n) {
        const status = n.overloaded
          ? 'OVERLOAD'
          : n.load > 0.75
          ? 'CONGESTED'
          : 'NOMINAL';
        return {
          type: 'node',
          id: n.id,
          label: `${n.label} [${n.protocol}]`,
          load: n.load,
          voltage: n.overloaded ? 0.8 : Math.max(2.6, 5.0 - n.load * 1.4),
          status,
        };
      }
    } else if (this.inspectSelection.type === 'link') {
      const l = this.findLink(this.inspectSelection.id);
      if (l) {
        const a = this.findNode(l.fromId);
        const b = this.findNode(l.toId);
        const label = `${a?.label ?? '?'}↔${b?.label ?? '?'}`;
        const status = l.cut
          ? 'SEVERED'
          : l.hiddenBreak
          ? 'SILENT BREAK'
          : l.load > 0.78
          ? 'CONGESTED'
          : 'NOMINAL';
        return {
          type: 'link',
          id: l.id,
          label,
          load: l.load,
          voltage: l.cut ? 0.0 : l.hiddenBreak ? 0.9 : Math.max(2.4, 5.0 - l.load * 1.5),
          status,
        };
      }
    }

    const globalStatus =
      this.congestion > 0.68 ? 'CONGESTED' : this.links.some((l) => l.cut) ? 'SEVERED' : 'NOMINAL';
    return {
      type: 'global',
      id: 'global',
      label: 'GLOBAL BUS',
      load: this.congestion,
      voltage: Math.max(1.8, 5.0 - this.congestion * 2.1),
      status: globalStatus,
    };
  }

  public getSnapshot(): SimSnapshot {
    const eraMeta = ERA_INFO[this.era];
    return {
      screen: this.screen,
      year: Math.floor(this.year),
      era: this.era,
      eraName: eraMeta.name,
      eraSub: eraMeta.sub,
      score: Math.floor(this.score),
      uptime: Math.round(this.uptime),
      zeroUptimeTimer: this.zeroUptimeTimer,
      budget: Math.floor(this.budget),
      mooreTransistors: this.getMooreTransistors(),
      congestion: this.congestion,
      packetsDelivered: this.packetsDelivered,
      packetsDropped: this.packetsDropped,
      tcpIpProgress: Math.round(this.tcpIpProgress),
      tcpIpUnlocked: this.tcpIpUnlocked,
      tcpIpAdopted: this.tcpIpAdopted,
      endlessMode: this.endlessMode,
      tool: this.tool,
      punchCardCooldown: this.punchCardCooldown,
      punchCardMaxCooldown: PUNCHCARD_COOLDOWN,
      paused: this.paused,
      nodeCount: this.nodes.length,
      linkCount: this.links.length,
      activePacketCount: this.packets.length,
      ticker: this.ticker,
      inspect: this.getInspectTelemetry(),
      lives: Math.max(0, Math.ceil(this.uptime / 34)),
      player: {
        tool: this.tool,
        budget: Math.floor(this.budget),
        score: Math.floor(this.score),
      },
    };
  }

  public emitState(): void {
    this.events.emit('stateChanged', this.getSnapshot());
  }
}

export function pointToSegmentDist(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}
