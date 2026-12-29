import { z } from 'zod'
import { planet, recruits, roles, species, stats } from '../content/vespera'
import type { Rarity, SpeciesId, Stat } from '../content/vespera'

export const campaignVersion = 2

const creatureSchema = z.strictObject({
  id: z.string().min(1),
  species: z.custom<SpeciesId>((id) => typeof id === 'string' && Object.hasOwn(species, id)),
  xp: z.number().int().nonnegative(),
  variation: z.int().min(-1).max(1),
})

export const openingOrders = {
  balanced: { name: 'Balanced', description: 'Fight at normal strength.', damage: 0 },
  press: { name: 'Press', description: 'Deal and take 2 more damage per hit.', damage: 2 },
  brace: { name: 'Brace', description: 'Deal and take up to 2 less damage per hit.', damage: -2 },
} as const

type OpeningOrder = keyof typeof openingOrders
const orderSchema = z.enum(['balanced', 'press', 'brace'] as const satisfies readonly OpeningOrder[])
const health = z.int().nonnegative()
const replaySchema = z.strictObject({
  order: orderSchema,
  combatants: z.tuple([creatureSchema, creatureSchema, creatureSchema, creatureSchema]),
  healthByRound: z.array(z.tuple([health, health, health, health])),
})

const reportSchema = z.strictObject({
  won: z.boolean(),
  xp: z.number().int().nonnegative(),
  rounds: z.array(z.array(z.string()).min(1)).min(1).max(12),
  survivors: z.int().min(0).max(2),
  replay: replaySchema,
}).refine(({ rounds, replay }) => {
  const maximums = replay.combatants.map(maxHealth)
  return replay.healthByRound.length === rounds.length &&
    replay.healthByRound.every((frame) => frame.every((hp, index) => hp <= maximums[index]))
})

const campaignSchema = z.strictObject({
  version: z.literal(campaignVersion),
  seed: z.int().min(0).max(0xffffffff),
  cycle: z.int().min(1),
  encounter: z.union([z.literal(0), z.literal(1)]),
  attempt: z.int().min(0),
  roster: z.array(creatureSchema).min(2),
  lineup: z.tuple([z.string(), z.string()]),
  flow: z.discriminatedUnion('phase', [
    z.strictObject({ phase: z.literal('draft'), offer: z.tuple([creatureSchema, creatureSchema, creatureSchema]) }),
    z.strictObject({ phase: z.literal('lineup') }),
    z.strictObject({ phase: z.literal('report'), report: reportSchema }),
  ]),
}).refine(({ roster, lineup, flow }) => {
  const ids = new Set(roster.map(({ id }) => id))
  return ids.size === roster.length && lineup[0] !== lineup[1] &&
    lineup.every((id) => ids.has(id)) &&
    (flow.phase !== 'draft' || (new Set(flow.offer.map(({ id }) => id)).size === 3 &&
      flow.offer.every(({ id }) => !ids.has(id))))
})

export type Creature = z.infer<typeof creatureSchema>
export type Campaign = z.infer<typeof campaignSchema>
export type BattleReport = z.infer<typeof reportSchema>
type Lineup = Campaign['lineup']

export type Action =
  | { type: 'draft'; id: string }
  | { type: 'lineup'; lineup: Lineup }
  | { type: 'battle'; order?: OpeningOrder }
  | { type: 'continue' }

export function decodeCampaign(input: unknown): Campaign | null {
  const result = campaignSchema.safeParse(input)
  return result.success ? result.data : null
}

function random(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 0x100000000
  }
}

export function level(creature: Creature) {
  return 1 + Math.floor(creature.xp / 40)
}

export function attributes(creature: Creature): Record<Stat, number> {
  const base = species[creature.species].stats
  const experience = (level(creature) - 1) * (0.5 + base.Growth / 12)
  return Object.fromEntries(stats.map((stat) => [
    stat,
    stat === 'Growth' ? base[stat] : Math.max(1, base[stat] + (stat === 'Force' ? creature.variation : 0) + Math.floor(experience)),
  ])) as Record<Stat, number>
}

export function maxHealth(creature: Creature) {
  return 21 + attributes(creature).Guard * 2
}

const recruitIds = Object.keys(recruits) as (keyof typeof recruits)[]
const legendaryIds = recruitIds.filter((id) => recruits[id].rarity === 'Legendary')

function makeOffer(seed: number, cycle: number): [Creature, Creature, Creature] {
  // Mix the campaign and cycle so neighboring seeds don't produce correlated opening rolls.
  const key = seed ^ Math.imul(cycle, 0x9e3779b9)
  const mixed = Math.imul(key ^ (key >>> 16), 0x45d9f3b)
  const roll = random(Math.imul(mixed ^ (mixed >>> 16), 0x45d9f3b))
  const pick = (ids: typeof recruitIds) => ids[Math.floor(roll() * ids.length)]
  // Roll once per draft, then seat the Legendary in its usual role.
  const legendary = roll() < 0.01 ? pick(legendaryIds) : undefined
  const featuredSlot = Math.floor(roll() * roles.length)
  const makeCandidate = (index: number): Creature => {
    const role = roles[index]
    const featured = index === featuredSlot
    const chance = roll()
    // At least one Rare or better; other slots still get their own rarity roll.
    const rarity: Rarity = chance < (featured ? 0.20 : 0.04) ? 'Epic'
      : featured || chance < 0.28 ? 'Rare' : 'Common'
    const species = legendary && recruits[legendary].role === role
      ? legendary
      : pick(recruitIds.filter((id) => recruits[id].role === role && recruits[id].rarity === rarity))
    return {
      id: `${species}-${cycle}`, species, xp: 0,
      variation: cycle === 1 ? 0 : Math.floor(roll() * 3) - 1,
    }
  }
  return [makeCandidate(0), makeCandidate(1), makeCandidate(2)]
}

export function createCampaign(seed: number): Campaign {
  return {
    version: campaignVersion, seed: seed >>> 0, cycle: 1, encounter: 0, attempt: 0,
    roster: [
      { id: 'cinderjaw-starter', species: 'cinderjaw', xp: 0, variation: 0 },
      { id: 'needlewing-starter', species: 'needlewing', xp: 0, variation: 0 },
    ],
    lineup: ['cinderjaw-starter', 'needlewing-starter'],
    flow: { phase: 'draft', offer: makeOffer(seed, 1) },
  }
}

export function deploymentFor(campaign: Campaign): [Creature, Creature, Creature, Creature] {
  const getCrew = (id: string) => campaign.roster.find((creature) => creature.id === id)!
  const opponents = planet.encounters[campaign.encounter].opponents
  const getOpponent = (slot: 0 | 1): Creature => ({
    id: `opp-${slot}`, species: opponents[slot], xp: Math.min(7, campaign.cycle - 1) * 40, variation: 0,
  })
  return [getCrew(campaign.lineup[0]), getCrew(campaign.lineup[1]), getOpponent(0), getOpponent(1)]
}

function combatant(creature: Creature, side: 'Crew' | 'Wild', slot: number, teammates: Creature[]) {
  const profile = species[creature.species]
  const hp = maxHealth(creature)
  const duplicate = teammates.filter(({ species }) => species === creature.species).length > 1
  const label = `${side} ${profile.name}${duplicate ? ` (${slot === 0 ? 'front' : 'rear'})` : ''}`
  return { side, label, role: profile.role, power: attributes(creature), hp, maxHp: hp }
}

export function resolveBattle(campaign: Campaign, order: OpeningOrder = 'balanced'): BattleReport {
  const roll = random(campaign.seed + Math.imul(campaign.cycle, 131071) + campaign.encounter * 1693 + Math.imul(campaign.attempt, 401))
  const combatants = deploymentFor(campaign)
  const makeTeam = (members: Creature[], side: 'Crew' | 'Wild') =>
    members.map((member, slot) => combatant(member, side, slot, members))
  const crew = makeTeam(combatants.slice(0, 2), 'Crew')
  const wild = makeTeam(combatants.slice(2), 'Wild')
  const rounds: string[][] = []
  const healthByRound: BattleReport['replay']['healthByRound'] = []
  for (let round = 0; round < 12 && crew.some(({ hp }) => hp > 0) && wild.some(({ hp }) => hp > 0); round += 1) {
    const events: string[] = []
    const opening = round < 2 ? openingOrders[order].damage : 0
    const initiativeOrder = [...crew, ...wild].map((unit) => ({ unit, initiative: unit.power.Tempo + roll() * 2 }))
      .sort((a, b) => b.initiative - a.initiative)
    for (const { unit } of initiativeOrder) {
      if (unit.hp <= 0) continue
      const target = (unit.side === 'Crew' ? wild : crew).find(({ hp }) => hp > 0)
      if (!target) break
      const piercing = unit.role === 'Striker'
      const armored = target.role === 'Bulwark'
      const mitigation = Math.floor(target.power.Guard / (piercing ? 5 : 2)) + (armored && !piercing ? 2 : 0)
      const baseDamage = Math.max(2, 4 + unit.power.Force + Math.floor(roll() * 3) - mitigation)
      const damage = Math.min(target.hp, Math.max(1, baseDamage + opening))
      target.hp -= damage
      const notes = piercing ? ' — Phase strike pierces guard' : armored ? ' — Basalt hide absorbs damage' : ''
      const modifier = opening ? ` · ${openingOrders[order].name} ${opening > 0 ? '+' : '−'}${Math.abs(opening)}` : ''
      events.push(`${unit.label} hits ${target.label} for ${damage}${notes}${modifier}${target.hp === 0 ? ' · down' : ''}.`)
      if (unit.role === 'Support') {
        const ally = (unit.side === 'Crew' ? crew : wild).find((mate) => mate !== unit && mate.hp > 0 && mate.hp < mate.maxHp)
        if (ally) {
          const healing = Math.min(ally.maxHp - ally.hp, 4 + Math.floor(unit.power.Guard / 4))
          ally.hp += healing
          events.push(`${unit.label} restores ${healing} HP to ${ally.label} with Mending spores.`)
        }
      }
    }
    rounds.push(events)
    healthByRound.push([crew[0].hp, crew[1].hp, wild[0].hp, wild[1].hp])
  }
  const survivors = crew.filter(({ hp }) => hp > 0).length
  const totalHp = (units: typeof crew) => units.reduce((sum, { hp }) => sum + hp, 0)
  const won = survivors > 0 && totalHp(crew) > totalHp(wild)
  return { won, xp: won ? 40 : 20, rounds, survivors, replay: { order, combatants, healthByRound } }
}

export function advance(campaign: Campaign, action: Action): Campaign {
  const { flow } = campaign
  switch (action.type) {
    case 'draft': {
      if (flow.phase !== 'draft') return campaign
      const recruit = flow.offer.find(({ id }) => id === action.id)
      if (!recruit) return campaign
      const lineup: Lineup = species[recruit.species].role === 'Bulwark'
        ? [recruit.id, campaign.lineup[1]] : [campaign.lineup[0], recruit.id]
      return { ...campaign, lineup, roster: [...campaign.roster, recruit], flow: { phase: 'lineup' } }
    }
    case 'lineup': {
      if (flow.phase !== 'lineup' || new Set(action.lineup).size !== 2 ||
        !action.lineup.every((id) => campaign.roster.some((creature) => creature.id === id))) return campaign
      return { ...campaign, lineup: action.lineup }
    }
    case 'battle': {
      if (flow.phase !== 'lineup') return campaign
      const report = resolveBattle(campaign, action.order)
      const roster = campaign.roster.map((creature) => campaign.lineup.includes(creature.id)
        ? { ...creature, xp: creature.xp + report.xp } : creature)
      return { ...campaign, roster, flow: { phase: 'report', report } }
    }
    case 'continue': {
      if (flow.phase !== 'report') return campaign
      if (!flow.report.won) return { ...campaign, attempt: campaign.attempt + 1, flow: { phase: 'lineup' } }
      if (campaign.encounter === 0) return { ...campaign, encounter: 1, attempt: 0, flow: { phase: 'lineup' } }
      const cycle = campaign.cycle + 1
      return { ...campaign, cycle, encounter: 0, attempt: 0, flow: { phase: 'draft', offer: makeOffer(campaign.seed, cycle) } }
    }
  }
}
