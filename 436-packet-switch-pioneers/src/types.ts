export type ScreenMode = 'title' | 'playing' | 'victory' | 'gameover';

export type ToolMode = 'wire' | 'oscilloscope' | 'punchcard' | 'probe';

export type ProtocolType = 'NCP' | 'CYCLADES' | 'ALOHA' | 'TCPIP';

export type NodeKind = 'imp' | 'hub' | 'pc';

export type EraId = 'arpanet' | 'protocols' | 'moores_law' | 'global';

export type LinkPriority = 'normal' | 'high' | 'avoid';

export interface NodeConfig {
  id: string;
  label: string;
  city: string;
  nx: number; // Normalized X on continental map (0..1)
  ny: number; // Normalized Y on continental map (0..1)
  kind: NodeKind;
  protocol: ProtocolType;
  unlockYear: number;
}

export interface NodeEntity {
  id: string;
  label: string;
  city: string;
  nx: number;
  ny: number;
  kind: NodeKind;
  protocol: ProtocolType;
  load: number; // 0..1
  capacity: number;
  overloaded: boolean;
  overloadTimer: number;
  stormTimer: number;
  pulsePhase: number;
  spawnAnim: number; // 0..1 pop-in
  deliveredHere: number;
}

export interface LinkEntity {
  id: string;
  fromId: string;
  toId: string;
  tier: 1 | 2; // 1 = standard 56kbps trunk, 2 = High-Capacity T1/Fiber
  capacity: number;
  load: number; // 0..1 smoothed utilization
  activePackets: number;
  cut: boolean;
  hiddenBreak: boolean;
  revealedBreak: boolean;
  priority: LinkPriority;
  sparkTimer: number;
  probeHighlight: number;
  patchBoostTimer: number;
}

export interface PacketEntity {
  id: number;
  sourceId: string;
  targetId: string;
  currentNodeId: string;
  nextNodeId: string;
  linkId: string;
  progress: number; // 0..1 along current link
  speed: number;
  protocol: ProtocolType;
  stalled: boolean;
  stallTime: number;
  grayFade: number; // 0..1 fading to gray as data stalls
  mismatchBounce: boolean;
}

export interface SparkEvent {
  x: number; // normalized map coords
  y: number;
  kind: 'cut' | 'overload' | 'probe' | 'patch' | 'tcpip' | 'repair';
  age: number;
  maxAge: number;
}

export interface InspectTarget {
  type: 'global' | 'node' | 'link';
  id: string;
  label: string;
  load: number;
  voltage: number;
  status: 'NOMINAL' | 'CONGESTED' | 'SEVERED' | 'SILENT BREAK' | 'OVERLOAD' | 'MISMATCH';
}

export interface TickerMessage {
  tag: string;
  text: string;
  level: 'info' | 'warn' | 'alert';
}

export interface SimSnapshot {
  screen: ScreenMode;
  year: number;
  era: EraId;
  eraName: string;
  eraSub: string;
  score: number;
  uptime: number; // 0..100
  zeroUptimeTimer: number;
  budget: number;
  mooreTransistors: number;
  congestion: number; // 0..1 global congestion
  packetsDelivered: number;
  packetsDropped: number;
  tcpIpProgress: number; // 0..100
  tcpIpUnlocked: boolean;
  tcpIpAdopted: boolean;
  endlessMode: boolean;
  tool: ToolMode;
  punchCardCooldown: number;
  punchCardMaxCooldown: number;
  paused: boolean;
  nodeCount: number;
  linkCount: number;
  activePacketCount: number;
  ticker: TickerMessage;
  inspect: InspectTarget;
  lives: number;
  player: { tool: ToolMode; budget: number; score: number };
}

export interface GameHandle {
  state: SimSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
  selectTool(tool: ToolMode): void;
  adoptTcpIp(): boolean;
  triggerPunchCard(nx?: number, ny?: number): boolean;
  connectNodes(fromId: string, toId: string): boolean;
  repairTarget(kind: 'node' | 'link', id: string): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
