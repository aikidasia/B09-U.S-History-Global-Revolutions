import type { EncounterEvent, Waypoint } from '../types';

export const TOTAL_MILES = 240;

export const WAYPOINTS: Waypoint[] = [
  {
    id: 'sabarmati',
    name: 'Sabarmati',
    mile: 0,
    region: 'Sabarmati Ashram',
    flavor: 'Seventy-eight volunteers step onto the ochre road at dawn.',
  },
  {
    id: 'aslali',
    name: 'Aslali',
    mile: 18,
    region: 'Aslali Village',
    flavor: 'Villagers sprinkle water to settle road dust and bring hand-woven cloth.',
  },
  {
    id: 'nadiad',
    name: 'Nadiad',
    mile: 52,
    region: 'Nadiad Crossroads',
    flavor: 'Crowds line the banyan shade; secret charkha circles hum in courtyards.',
  },
  {
    id: 'anand',
    name: 'Anand',
    mile: 86,
    region: 'Anand Plains',
    flavor: 'Farmers pledge grain donations and pledge to boycott imported mill cloth.',
  },
  {
    id: 'bharuch',
    name: 'Bharuch',
    mile: 138,
    region: 'Narmada Crossing',
    flavor: 'Crossing the wide Narmada River under watchful colonial patrols.',
  },
  {
    id: 'navsari',
    name: 'Navsari',
    mile: 196,
    region: 'Coastal Palms',
    flavor: 'Salt air drifts inland as foreign correspondents wire dispatches abroad.',
  },
  {
    id: 'dandi',
    name: 'Dandi Sea',
    mile: 240,
    region: 'Dandi Seashore',
    flavor: 'Natural sea salt glimmers along the Arabian Sea shore.',
  },
];

export const ENCOUNTERS: EncounterEvent[] = [
  {
    id: 'aslali_weavers',
    triggerMile: 26,
    kind: 'village',
    title: 'Secret Courtyard Looms of Kheda',
    description:
      'Local weavers invite your organizers into quiet mud-plaster homes after dusk. British cloth inspectors patrol the main bazaar, but families are eager to spin khadi in secret.',
    choices: [
      {
        id: 'establish_circle',
        label: 'Establish Two Secret Spinning Circles',
        hint: '+2 Spinning Circles, +8% Khadi, -2 Rations',
        effects: { circles: 2, khadi: 8, rations: -2, coalition: 14 },
        outcomeText: 'Wooden wheels click quietly behind shuttered windows as khadi production surges.',
      },
      {
        id: 'gather_grain',
        label: 'Accept Village Grain & Rest Overnight',
        hint: '+6 Rations, +8 Morale, +8 Coalition',
        effects: { rations: 6, morale: 8, coalition: 8 },
        outcomeText: 'Warm millet flatbreads and fresh well water restore the marching column.',
      },
    ],
  },
  {
    id: 'nadiad_blockade',
    triggerMile: 64,
    kind: 'blockade',
    title: 'Police Blockade at Nadiad Road',
    description:
      'A line of colonial police constables has erected timber barricades across the road, ordering the column to disperse. Tension rises among younger volunteers at the front.',
    choices: [
      {
        id: 'sit_in_arrests',
        label: 'Enforce Strict Nonviolence & Accept Arrests',
        hint: '+20% Global Press, +6 Discipline, +35 Coalition, -8 Morale',
        effects: { press: 20, discipline: 6, coalition: 35, morale: -8 },
        outcomeText:
          'Marchers sit peacefully with folded hands as arrests are made. International reporters telegraph the calm resolve worldwide.',
      },
      {
        id: 'hymns_negotiate',
        label: 'Hold Prayer Assembly & Wait Out Cordon',
        hint: '+10% Press, +4 Morale, -3 Rations',
        effects: { press: 10, morale: 4, rations: -3, coalition: 15 },
        outcomeText: 'Hours of calm spinning and chorus songs persuade local officers to reopen the road.',
      },
      {
        id: 'push_cordon',
        label: 'Push Through the Barricade',
        hint: '+8 Miles fast, but -24 Discipline & -14% Global Press',
        effects: { miles: 8, discipline: -24, press: -14, morale: -6 },
        outcomeText: 'Scuffling breaks out at the barricade. Foreign press criticizes the loss of discipline.',
        isDisciplineBreach: true,
      },
    ],
  },
  {
    id: 'monsoon_squall',
    triggerMile: 108,
    kind: 'monsoon',
    title: 'Sudden Unseasonal Monsoon Downpour',
    description:
      'Heavy dark clouds roll in from the Gulf of Khambhat. Driving rain turns the ochre road to ankle-deep mud and threatens to soak the column’s dry grain sacks.',
    choices: [
      {
        id: 'scout_shelter',
        label: 'Move Into Scouted Village Barns',
        hint: 'Requires Scout Ahead · +10 Morale, +6% Khadi, Clears Rain',
        requiresScout: true,
        effects: { morale: 10, khadi: 6, clearWeather: true, consumeScout: true },
        outcomeText: 'Your advance scout arranged dry roofs in time—volunteers spin cotton while the storm passes.',
      },
      {
        id: 'shelter_spin',
        label: 'Halt & Shelter in Courtyards',
        hint: '-3 Rations, +5 Morale, +5% Khadi, Clears Rain',
        effects: { rations: -3, morale: 5, khadi: 5, clearWeather: true },
        outcomeText: 'Families open their verandas. Supplies dip, but spirits remain dry and steady.',
      },
      {
        id: 'march_rain',
        label: 'Press Through the Muddy Downpour',
        hint: '+6 Miles, -14 Morale, -3 Rations',
        effects: { miles: 6, morale: -14, rations: -3 },
        outcomeText: 'Soaked sandals and chilled shoulders test everyone’s endurance on the muddy track.',
      },
    ],
  },
  {
    id: 'bharuch_blockade',
    triggerMile: 154,
    kind: 'blockade',
    title: 'Bharuch Bridge Salt-Tax Cordon',
    description:
      'Colonial police seal the southern approach past Bharuch with double barricades. Foreign correspondents with notebooks watch closely from the embankment.',
    choices: [
      {
        id: 'satyagraha_wave',
        label: 'Advance Calmly in Peaceful Waves',
        hint: '+24% Global Press, +8 Discipline, +55 Coalition, -10 Morale, -2 Rations',
        effects: { press: 24, discipline: 8, coalition: 55, morale: -10, rations: -2 },
        outcomeText:
          'Not a single hand is raised in anger. Headlines across London, New York, and Bombay hail the movement’s moral power.',
      },
      {
        id: 'village_detour',
        label: 'Spin Khadi by the River & Rally Villages',
        hint: '+1 Spinning Circle, +12% Khadi, +10% Press, -3 Rations',
        effects: { circles: 1, khadi: 12, press: 10, rations: -3, coalition: 24 },
        outcomeText: 'While halted, riverside weavers join the boycott and swell the column’s ranks.',
      },
      {
        id: 'force_bridge',
        label: 'Shove Past the Barricade Line',
        hint: '+10 Miles, but -26 Discipline & -18% Global Press',
        effects: { miles: 10, discipline: -26, press: -18, morale: -8 },
        outcomeText: 'Angry shouting shatters the calm silence. Discipline and world sympathy suffer sharply.',
        isDisciplineBreach: true,
      },
    ],
  },
  {
    id: 'navsari_blockade',
    triggerMile: 208,
    kind: 'blockade',
    title: 'Final Coastal Cordon Near Navsari',
    description:
      'With the scent of sea salt only thirty miles away, colonial officers make one last attempt to halt the column and seize your khadi banners before Dandi.',
    choices: [
      {
        id: 'hold_peaceful_line',
        label: 'Hold Unbroken Nonviolent Discipline',
        hint: '+22% Global Press, +8 Discipline, +70 Coalition, -8 Morale',
        effects: { press: 22, discipline: 8, coalition: 70, morale: -8 },
        outcomeText:
          'Thousands of coastal villagers lock arms peacefully behind your column. The authorities step aside before the watching world.',
      },
      {
        id: 'share_cloth_press',
        label: 'Present Hand-Spun Khadi to Correspondents',
        hint: '+12% Khadi, +14% Press, +4 Morale, -2 Rations',
        effects: { khadi: 12, press: 14, morale: 4, rations: -2, coalition: 30 },
        outcomeText: 'Journalists photograph the hand-spun khadi banners as the road to Dandi clears.',
      },
      {
        id: 'rush_coast',
        label: 'Break Ranks & Rush the Road',
        hint: '+12 Miles, but -25 Discipline & -16% Press',
        effects: { miles: 12, discipline: -25, press: -16, morale: -8 },
        outcomeText: 'Chaos erupts along the palm road, tarnishing the final approach to the sea.',
        isDisciplineBreach: true,
      },
    ],
  },
];
