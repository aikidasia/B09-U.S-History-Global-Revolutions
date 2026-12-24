import type { EraId, NodeConfig } from '../types';

export const START_YEAR = 1969;
export const VICTORY_YEAR = 1995;

// Geographic normalized coordinates calibrated directly to assets/backgrounds/continental_map.png
export const NODE_CATALOG: NodeConfig[] = [
  // 1969 Original 4 ARPANET IMP Nodes
  { id: 'sri', label: 'SRI', city: 'Menlo Park, CA', nx: 0.168, ny: 0.395, kind: 'imp', protocol: 'NCP', unlockYear: 1969 },
  { id: 'ucsb', label: 'UCSB', city: 'Santa Barbara, CA', nx: 0.188, ny: 0.505, kind: 'imp', protocol: 'NCP', unlockYear: 1969 },
  { id: 'ucla', label: 'UCLA', city: 'Los Angeles, CA', nx: 0.242, ny: 0.580, kind: 'imp', protocol: 'NCP', unlockYear: 1969 },
  { id: 'utah', label: 'UTAH', city: 'Salt Lake City, UT', nx: 0.325, ny: 0.395, kind: 'imp', protocol: 'NCP', unlockYear: 1969 },

  // 1971–1973 Early Expansion (NCP)
  { id: 'cu', label: 'BOULDER', city: 'Boulder, CO', nx: 0.415, ny: 0.445, kind: 'imp', protocol: 'NCP', unlockYear: 1971 },
  { id: 'uiuc', label: 'UIUC', city: 'Urbana, IL', nx: 0.615, ny: 0.405, kind: 'imp', protocol: 'NCP', unlockYear: 1972 },

  // 1974–1981 Incompatible Sub-Networks (CYCLADES East Coast & ALOHA South/Midwest)
  { id: 'mit', label: 'MIT/BBN', city: 'Cambridge, MA', nx: 0.835, ny: 0.265, kind: 'imp', protocol: 'CYCLADES', unlockYear: 1974 },
  { id: 'cmu', label: 'CMU', city: 'Pittsburgh, PA', nx: 0.735, ny: 0.365, kind: 'imp', protocol: 'CYCLADES', unlockYear: 1975 },
  { id: 'utex', label: 'UTEX', city: 'Austin, TX', nx: 0.495, ny: 0.675, kind: 'imp', protocol: 'ALOHA', unlockYear: 1976 },
  { id: 'gt', label: 'GTECH', city: 'Atlanta, GA', nx: 0.705, ny: 0.575, kind: 'imp', protocol: 'ALOHA', unlockYear: 1978 },
  { id: 'nyu', label: 'NYU', city: 'New York, NY', nx: 0.805, ny: 0.325, kind: 'hub', protocol: 'CYCLADES', unlockYear: 1980 },

  // 1983–1995 Moore's Law & Personal Microcomputer Boom
  { id: 'uw', label: 'UW-SEA', city: 'Seattle, WA', nx: 0.215, ny: 0.195, kind: 'pc', protocol: 'TCPIP', unlockYear: 1983 },
  { id: 'parc', label: 'PARC', city: 'Palo Alto, CA', nx: 0.145, ny: 0.315, kind: 'pc', protocol: 'TCPIP', unlockYear: 1984 },
  { id: 'umn', label: 'UMN', city: 'Minneapolis, MN', nx: 0.545, ny: 0.255, kind: 'pc', protocol: 'TCPIP', unlockYear: 1986 },
  { id: 'kc', label: 'KC-NET', city: 'Kansas City, MO', nx: 0.535, ny: 0.465, kind: 'pc', protocol: 'TCPIP', unlockYear: 1988 },
  { id: 'phx', label: 'PHX-PC', city: 'Phoenix, AZ', nx: 0.305, ny: 0.595, kind: 'pc', protocol: 'TCPIP', unlockYear: 1989 },
  { id: 'unc', label: 'UNC', city: 'Raleigh, NC', nx: 0.768, ny: 0.495, kind: 'pc', protocol: 'TCPIP', unlockYear: 1991 },
  { id: 'nola', label: 'NOLA', city: 'New Orleans, LA', nx: 0.615, ny: 0.685, kind: 'pc', protocol: 'TCPIP', unlockYear: 1992 },
  { id: 'miami', label: 'MIAMI', city: 'Miami, FL', nx: 0.785, ny: 0.745, kind: 'pc', protocol: 'TCPIP', unlockYear: 1994 },
];

// Initial 1969 single-path centralized chain (intentionally fragile until player adds mesh redundancy!)
export const INITIAL_LINKS: Array<[string, string]> = [
  ['sri', 'ucsb'],
  ['ucsb', 'ucla'],
  ['ucla', 'utah'],
];

export const ERA_INFO: Record<EraId, { name: string; sub: string; startYear: number }> = {
  arpanet: {
    name: 'ERA I: ARPANET 1969',
    sub: 'Wire redundant mesh links',
    startYear: 1969,
  },
  protocols: {
    name: 'ERA II: PROTOCOL WARS',
    sub: 'Research & adopt TCP/IP',
    startYear: 1974,
  },
  moores_law: {
    name: "ERA III: MOORE'S LAW",
    sub: 'Scale T1 trunks for PC boom',
    startYear: 1983,
  },
  global: {
    name: 'ERA IV: GLOBAL INTERNET',
    sub: 'Maintain worldwide backbone',
    startYear: 1995,
  },
};

export const COSTS = {
  newLink: 30,
  upgradeLink: 45,
  repairLink: 10,
  repairNode: 15,
};

export const PROTOCOL_COLORS: Record<string, number> = {
  NCP: 0x22e6ff,
  CYCLADES: 0xff9f2e,
  ALOHA: 0xe666ff,
  TCPIP: 0x38f2b8,
};
