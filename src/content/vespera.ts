export const stats = ['Force', 'Guard', 'Tempo', 'Growth'] as const
export type Stat = (typeof stats)[number]

export const roles = ['Bulwark', 'Striker', 'Support'] as const
export type Role = (typeof roles)[number]
export type Rarity = 'Common' | 'Rare' | 'Epic' | 'Legendary'

const defineSpecies = <const T extends Record<string, {
  name: string
  lineage: string
  role: Role
  rarity: Rarity
  tone: 'amber' | 'mint' | 'violet'
  trait: string
  description: string
  stats: Record<Stat, number>
}>>(species: T) => species

export const recruits = defineSpecies({
  cairnback: {
    name: 'Cairnback', lineage: 'Cryptocaris strata', role: 'Bulwark', rarity: 'Common', tone: 'amber',
    trait: 'Basalt hide', description: 'A young shieldback. Its shell thickens quickly with experience.',
    stats: { Force: 5, Guard: 8, Tempo: 4, Growth: 8 },
  },
  glinttail: {
    name: 'Glinttail', lineage: 'Lucicauda velox', role: 'Striker', rarity: 'Common', tone: 'mint',
    trait: 'Phase strike', description: 'A ground hunter with a heavy sting and better cover than most strikers.',
    stats: { Force: 7, Guard: 4, Tempo: 7, Growth: 5 },
  },
  silkmender: {
    name: 'Silkmender', lineage: 'Sericomyces medica', role: 'Support', rarity: 'Common', tone: 'violet',
    trait: 'Mending spores', description: 'Quick enough to patch a teammate before slower enemies act.',
    stats: { Force: 5, Guard: 5, Tempo: 7, Growth: 5 },
  },
  emberhorn: {
    name: 'Emberhorn', lineage: 'Lithoceras ignis', role: 'Bulwark', rarity: 'Rare', tone: 'amber',
    trait: 'Basalt hide', description: 'Absorbs pressure up front. Ready for the next fight.',
    stats: { Force: 7, Guard: 9, Tempo: 3, Growth: 4 },
  },
  riftwing: {
    name: 'Riftwing', lineage: 'Velaptera lucens', role: 'Striker', rarity: 'Rare', tone: 'mint',
    trait: 'Phase strike', description: 'Moves first and pierces armor. Its ceiling is still unknown.',
    stats: { Force: 6, Guard: 3, Tempo: 9, Growth: 9 },
  },
  sporeveil: {
    name: 'Sporeveil', lineage: 'Mycelia vespera', role: 'Support', rarity: 'Rare', tone: 'violet',
    trait: 'Mending spores', description: 'Restores an ally each turn, keeping the pair in the fight.',
    stats: { Force: 4, Guard: 6, Tempo: 5, Growth: 7 },
  },
  monolith: {
    name: 'Monolith', lineage: 'Columnaris ferrata', role: 'Bulwark', rarity: 'Epic', tone: 'amber',
    trait: 'Basalt hide', description: 'The toughest shell on Vespera, but slow to move and strike.',
    stats: { Force: 6, Guard: 10, Tempo: 2, Growth: 6 },
  },
  glasslance: {
    name: 'Glasslance', lineage: 'Vitreala lancea', role: 'Striker', rarity: 'Epic', tone: 'mint',
    trait: 'Phase strike', description: 'Fast, hard-hitting, and fragile. Best kept behind a sturdy front line.',
    stats: { Force: 8, Guard: 2, Tempo: 10, Growth: 4 },
  },
  crownloom: {
    name: 'Crownloom', lineage: 'Coronamyces regalis', role: 'Support', rarity: 'Epic', tone: 'violet',
    trait: 'Mending spores', description: 'Tough enough to survive on the front line and a potent healer, but a poor attacker.',
    stats: { Force: 4, Guard: 8, Tempo: 4, Growth: 9 },
  },
  sunvault: {
    name: 'Sunvault', lineage: 'Auriceras solaris', role: 'Bulwark', rarity: 'Legendary', tone: 'amber',
    trait: 'Basalt hide', description: 'A plated runner that moves as quickly as Glinttail. Monolith still has the tougher shell.',
    stats: { Force: 6, Guard: 9, Tempo: 7, Growth: 5 },
  },
})

export const species = defineSpecies({
  ...recruits,
  cinderjaw: {
    name: 'Cinderjaw', lineage: 'Lithoceras minor', role: 'Bulwark', rarity: 'Common', tone: 'amber',
    trait: 'Basalt hide', description: 'Soaks up the first hits and stays standing.',
    stats: { Force: 5, Guard: 6, Tempo: 3, Growth: 5 },
  },
  needlewing: {
    name: 'Needlewing', lineage: 'Velaptera acuta', role: 'Striker', rarity: 'Common', tone: 'mint',
    trait: 'Phase strike', description: 'Quick enough to act before most wild creatures.',
    stats: { Force: 5, Guard: 4, Tempo: 7, Growth: 6 },
  },
  duskcap: {
    name: 'Duskcap', lineage: 'Mycelia obscura', role: 'Support', rarity: 'Common', tone: 'violet',
    trait: 'Mending spores', description: 'Patches up allies as long as it stays upright.',
    stats: { Force: 4, Guard: 4, Tempo: 4, Growth: 5 },
  },
})

export type SpeciesId = keyof typeof species

export const planet = {
  name: 'Vespera',
  biome: 'Fungal frontier',
  encounters: [
    { name: 'The Ashline', description: 'A plated front line shields a fast flanker. Bring something that can punch through armor.', opponents: ['cinderjaw', 'needlewing'], rank: 'SCOUT PATROL' },
    { name: 'The Spore Crown', description: 'A spore tender sustains a heavy sentinel. A fast lineup can break their rhythm.', opponents: ['duskcap', 'emberhorn'], rank: 'GAUNTLET KEEPER' },
  ],
} as const
