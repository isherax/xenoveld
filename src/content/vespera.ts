export const stats = ['Force', 'Guard', 'Tempo', 'Growth'] as const
export type Stat = (typeof stats)[number]

const defineSpecies = <const T extends Record<string, {
  name: string
  lineage: string
  role: 'Bulwark' | 'Striker' | 'Support'
  tone: 'amber' | 'mint' | 'violet'
  art: 'horn' | 'wing' | 'bloom'
  trait: string
  description: string
  stats: Record<Stat, number>
}>>(species: T) => species

export const species = defineSpecies({
  emberhorn: {
    name: 'Emberhorn', lineage: 'Lithoceras ignis', role: 'Bulwark', tone: 'amber', art: 'horn',
    trait: 'Basalt hide', description: 'Absorbs pressure up front. Ready for the next fight.',
    stats: { Force: 7, Guard: 9, Tempo: 3, Growth: 4 },
  },
  riftwing: {
    name: 'Riftwing', lineage: 'Velaptera lucens', role: 'Striker', tone: 'mint', art: 'wing',
    trait: 'Phase strike', description: 'Moves first and pierces armor. Its ceiling is still unknown.',
    stats: { Force: 6, Guard: 3, Tempo: 9, Growth: 9 },
  },
  sporeveil: {
    name: 'Sporeveil', lineage: 'Mycelia vespera', role: 'Support', tone: 'violet', art: 'bloom',
    trait: 'Mending spores', description: 'Restores an ally each turn, keeping the pair in the fight.',
    stats: { Force: 4, Guard: 6, Tempo: 5, Growth: 7 },
  },
  cinderjaw: {
    name: 'Cinderjaw', lineage: 'Lithoceras minor', role: 'Bulwark', tone: 'amber', art: 'horn',
    trait: 'Basalt hide', description: 'Soaks up the first hits and stays standing.',
    stats: { Force: 5, Guard: 6, Tempo: 3, Growth: 5 },
  },
  needlewing: {
    name: 'Needlewing', lineage: 'Velaptera acuta', role: 'Striker', tone: 'mint', art: 'wing',
    trait: 'Phase strike', description: 'Quick enough to act before most wild creatures.',
    stats: { Force: 5, Guard: 4, Tempo: 7, Growth: 6 },
  },
  duskcap: {
    name: 'Duskcap', lineage: 'Mycelia obscura', role: 'Support', tone: 'violet', art: 'bloom',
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
