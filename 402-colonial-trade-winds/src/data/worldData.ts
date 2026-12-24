import { CommodityDef, CommodityId, PortDef, RegionId, SeasonId } from '../types';

export const CHART_WIDTH = 2048;
export const CHART_HEIGHT = 1024;

export const SEASONS: Array<{
  id: SeasonId;
  label: string;
  subtitle: string;
  durationSec: number;
}> = [
  { id: 'spring', label: 'Spring', subtitle: 'Planting Season', durationSec: 22 },
  { id: 'summer', label: 'Summer', subtitle: 'Fair Trade Winds', durationSec: 22 },
  { id: 'autumn', label: 'Autumn', subtitle: 'Harvest Rush (+50% Crops)', durationSec: 22 },
  { id: 'winter', label: 'Winter', subtitle: 'Northern Freeze (-40% North)', durationSec: 20 },
];

export const REGION_INFO: Record<
  RegionId,
  { name: string; badgeClass: string; colorHex: string; soilNote: string }
> = {
  new_england: {
    name: 'New England',
    badgeClass: 'region-ne',
    colorHex: '#2c4a58',
    soilNote: 'Rocky glacial soil, cold winters, dense pine forests & deep harbors.',
  },
  middle: {
    name: 'Middle Colonies',
    badgeClass: 'region-mid',
    colorHex: '#8f6b24',
    soilNote: 'Fertile river valleys ("Breadbasket"), iron ore hills & moderate climate.',
  },
  southern: {
    name: 'Southern Colonies',
    badgeClass: 'region-south',
    colorHex: '#3e6438',
    soilNote: 'Warm tidewater lowlands, rich alluvial soil & long growing season.',
  },
};

export const COMMODITIES: Record<CommodityId, CommodityDef> = {
  timber: {
    id: 'timber',
    name: 'Timber',
    spriteKey: 'comm_timber',
    imgPath: 'assets/sprites/comm_timber.png',
    baseValue: 6,
    enumerated: false,
    warmCrop: false,
    viableRegions: ['new_england'],
    colorHex: '#7d522d',
  },
  fish: {
    id: 'fish',
    name: 'Cod & Fish',
    spriteKey: 'comm_fish',
    imgPath: 'assets/sprites/comm_fish.png',
    baseValue: 6,
    enumerated: false,
    warmCrop: false,
    viableRegions: ['new_england'],
    colorHex: '#36647a',
  },
  wheat: {
    id: 'wheat',
    name: 'Wheat',
    spriteKey: 'comm_wheat',
    imgPath: 'assets/sprites/comm_wheat.png',
    baseValue: 7,
    enumerated: false,
    warmCrop: false,
    viableRegions: ['middle'],
    colorHex: '#b38222',
  },
  iron: {
    id: 'iron',
    name: 'Pig Iron',
    spriteKey: 'comm_iron',
    imgPath: 'assets/sprites/comm_iron.png',
    baseValue: 8,
    enumerated: false,
    warmCrop: false,
    viableRegions: ['middle'],
    colorHex: '#4f5459',
  },
  tobacco: {
    id: 'tobacco',
    name: 'Tobacco',
    spriteKey: 'comm_tobacco',
    imgPath: 'assets/sprites/comm_tobacco.png',
    baseValue: 10,
    enumerated: true,
    warmCrop: true,
    viableRegions: ['southern'],
    colorHex: '#784421',
  },
  rice: {
    id: 'rice',
    name: 'Rice',
    spriteKey: 'comm_rice',
    imgPath: 'assets/sprites/comm_rice.png',
    baseValue: 9,
    enumerated: true,
    warmCrop: true,
    viableRegions: ['southern'],
    colorHex: '#8d8c52',
  },
  indigo: {
    id: 'indigo',
    name: 'Indigo',
    spriteKey: 'comm_indigo',
    imgPath: 'assets/sprites/comm_indigo.png',
    baseValue: 11,
    enumerated: true,
    warmCrop: true,
    viableRegions: ['southern'],
    colorHex: '#2c3d7a',
  },
};

export const COMMODITY_ORDER: CommodityId[] = [
  'timber',
  'fish',
  'wheat',
  'iron',
  'tobacco',
  'rice',
  'indigo',
];

export const PORTS: PortDef[] = [
  {
    id: 'portsmouth',
    name: 'Portsmouth',
    region: 'new_england',
    isCustomsHub: false,
    nx: 0.655,
    ny: 0.088,
    dockOffsetX: 38,
    dockOffsetY: 18,
    geography: 'Rocky granite coast, cold winters, dense white-pine forests & sheltered shipyards.',
    viableCommodities: ['timber', 'fish'],
    startingIndustries: ['timber'],
  },
  {
    id: 'boston',
    name: 'Boston',
    region: 'new_england',
    isCustomsHub: true,
    nx: 0.585,
    ny: 0.145,
    dockOffsetX: 40,
    dockOffsetY: 22,
    geography: 'Deep natural harbor, rocky hills & rich Atlantic cod banks. Official Crown Customs port.',
    viableCommodities: ['timber', 'fish'],
    startingIndustries: ['fish'],
  },
  {
    id: 'new_york',
    name: 'New York',
    region: 'middle',
    isCustomsHub: true,
    nx: 0.492,
    ny: 0.215,
    dockOffsetX: 40,
    dockOffsetY: 18,
    geography: 'Navigable Hudson River valley, fertile farms & iron forges. Official Crown Customs port.',
    viableCommodities: ['wheat', 'iron'],
    startingIndustries: ['wheat'],
  },
  {
    id: 'philadelphia',
    name: 'Philadelphia',
    region: 'middle',
    isCustomsHub: false,
    nx: 0.422,
    ny: 0.365,
    dockOffsetX: 44,
    dockOffsetY: 14,
    geography: 'Fertile Delaware Valley loam ("Colonial Breadbasket"), grain mills & ironworks.',
    viableCommodities: ['wheat', 'iron'],
    startingIndustries: ['wheat'],
  },
  {
    id: 'williamsburg',
    name: 'Williamsburg',
    region: 'southern',
    isCustomsHub: false,
    nx: 0.375,
    ny: 0.515,
    dockOffsetX: 52,
    dockOffsetY: 14,
    geography: 'Warm Chesapeake tidewater, long frost-free growing season & rich river-bottom soil.',
    viableCommodities: ['tobacco', 'rice', 'indigo'],
    startingIndustries: ['tobacco'],
  },
  {
    id: 'charleston',
    name: 'Charleston',
    region: 'southern',
    isCustomsHub: true,
    nx: 0.392,
    ny: 0.715,
    dockOffsetX: 50,
    dockOffsetY: 14,
    geography: 'Subtropical coastal lowlands, tidal marshes & deep harbor. Official Crown Customs port.',
    viableCommodities: ['tobacco', 'rice', 'indigo'],
    startingIndustries: ['indigo'],
  },
];

export const VESSEL_SPECS = {
  sloop: {
    label: 'Merchant Sloop',
    capacity: 6,
    speedPxPerSec: 120,
    buyCost: 110,
    spriteKey: 'sloop_merchant',
    imgPath: 'assets/sprites/sloop_merchant.png',
  },
  brigantine: {
    label: 'Merchant Brigantine',
    capacity: 12,
    speedPxPerSec: 155,
    upgradeCost: 145,
    spriteKey: 'sloop_brigantine',
    imgPath: 'assets/sprites/sloop_brigantine.png',
  },
};

export const WAREHOUSE_CAPACITIES = [0, 14, 24, 38];
export const WAREHOUSE_COSTS = [0, 0, 75, 130];

export function explainGeographyMismatch(port: PortDef, commodity: CommodityDef): string {
  if (port.region === 'new_england' && commodity.warmCrop) {
    return `CROP FAILED! ${commodity.name} withers immediately in ${port.name}'s rocky New England soil and short, cold growing season. Try Timber or Cod & Fish instead.`;
  }
  if (port.region === 'middle' && commodity.warmCrop) {
    return `CROP FAILED! ${commodity.name} needs the warm, frost-free Southern tidewater climate—Middle Colony winters are too cold. Try Wheat or Pig Iron instead.`;
  }
  if (port.region === 'southern' && (commodity.id === 'timber' || commodity.id === 'fish')) {
    return `${port.name} lacks New England's dense white-pine timber yards and northern cod banks. Focus Southern ports on Tobacco, Rice, or Indigo.`;
  }
  if (port.region === 'new_england' && (commodity.id === 'wheat' || commodity.id === 'iron')) {
    return `Rocky New England hills cannot support large-scale ${commodity.name}. Assign Timber or Cod & Fish here, and grow ${commodity.name} in the Middle Colonies.`;
  }
  return `${commodity.name} does not match ${port.name}'s regional geography (${REGION_INFO[port.region].name}).`;
}
