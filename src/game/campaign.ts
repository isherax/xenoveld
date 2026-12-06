import { z } from 'zod'
import { planet, species, stats } from '../content/vespera'
import type { SpeciesId, Stat } from '../content/vespera'

const creatureSchema = z.object({
  id: z.string().min(1),
  species: z.custom<SpeciesId>((id) => typeof id === 'string' && Object.hasOwn(species, id)),
  xp: z.number().int().nonnegative(),
  variation: z.int().min(-1).max(1),
})

const reportSchema = z.object({
  won: z.boolean(),
  xp: z.number().int().nonnegative(),
  rounds: z.array(z.array(z.string()).min(1)).min(1).max(12),
  survivors: z.int().min(0).max(2),
})

const campaignSchema = z.object({
  version: z.literal(1),
  seed: z.int().min(0).max(0xffffffff),
  cycle: z.int().min(1),
  encounter: z.union([z.literal(0), z.literal(1)]),
  attempt: z.int().min(0),
  roster: z.array(creatureSchema).min(2),
  lineup: z.tuple([z.string(), z.string()]),
  flow: z.discriminatedUnion('phase', [
    z.object({ phase: z.literal('draft'), offer: z.tuple([creatureSchema, creatureSchema, creatureSchema]) }),
    z.object({ phase: z.literal('lineup') }),
    z.object({ phase: z.literal('report'), report: reportSchema }),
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
type BattleReport = z.infer<typeof reportSchema>
type Lineup = Campaign['lineup']

type Action =
  | { type: 'draft'; id: string }
  | { type: 'lineup'; lineup: Lineup }
  | { type: 'battle' }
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

function makeOffer(seed: number, cycle: number): [Creature, Creature, Creature] {
  const roll = random(seed + Math.imul(cycle, 9137))
  const recruit = (species: SpeciesId): Creature => ({
    id: `${species}-${cycle}`, species, xp: 0, variation: cycle === 1 ? 0 : Math.floor(roll() * 3) - 1,
  })
  return [recruit('emberhorn'), recruit('riftwing'), recruit('sporeveil')]
}

export function createCampaign(seed: number): Campaign {
  return {
    version: 1, seed: seed >>> 0, cycle: 1, encounter: 0, attempt: 0,
    roster: [
      { id: 'cinderjaw-starter', species: 'cinderjaw', xp: 0, variation: 0 },
      { id: 'needlewing-starter', species: 'needlewing', xp: 0, variation: 0 },
    ],
    lineup: ['cinderjaw-starter', 'needlewing-starter'],
    flow: { phase: 'draft', offer: makeOffer(seed, 1) },
  }
}

function combatant(creature: Creature, team: 'crew' | 'wild') {
  const profile = species[creature.species]
  const power = attributes(creature)
  const hp = 21 + power.Guard * 2
  return { team, name: profile.name, role: profile.role, power, hp, maxHp: hp }
}

export function resolveBattle(campaign: Campaign): BattleReport {
  const roll = random(campaign.seed + Math.imul(campaign.cycle, 131071) + campaign.encounter * 1693 + Math.imul(campaign.attempt, 401))
  const crew = campaign.lineup.map((id) => combatant(campaign.roster.find((creature) => creature.id === id)!, 'crew'))
  const wild = planet.encounters[campaign.encounter].opponents.map((species, index) => combatant({
    id: `opp-${index}`, species, xp: Math.min(7, campaign.cycle - 1) * 40, variation: 0,
  }, 'wild'))
  const rounds: string[][] = []
  for (let round = 0; round < 12 && crew.some(({ hp }) => hp > 0) && wild.some(({ hp }) => hp > 0); round += 1) {
    const events: string[] = []
    const order = [...crew, ...wild].map((unit) => ({ unit, initiative: unit.power.Tempo + roll() * 2 }))
      .sort((a, b) => b.initiative - a.initiative)
    for (const { unit } of order) {
      if (unit.hp <= 0) continue
      const target = (unit.team === 'crew' ? wild : crew).find(({ hp }) => hp > 0)
      if (!target) break
      const piercing = unit.role === 'Striker'
      const armored = target.role === 'Bulwark'
      const mitigation = Math.floor(target.power.Guard / (piercing ? 5 : 2)) + (armored && !piercing ? 2 : 0)
      const damage = Math.max(2, 4 + unit.power.Force + Math.floor(roll() * 3) - mitigation)
      target.hp = Math.max(0, target.hp - damage)
      const notes = piercing ? ' — Phase strike pierces guard' : armored ? ' — Basalt hide absorbs damage' : ''
      const side = unit.team === 'crew' ? 'Crew' : 'Wild'
      events.push(`${side} ${unit.name} hits ${target.name} for ${damage}${notes}${target.hp === 0 ? ' · down' : ''}.`)
      if (unit.role === 'Support') {
        const ally = (unit.team === 'crew' ? crew : wild).find((mate) => mate !== unit && mate.hp > 0 && mate.hp < mate.maxHp)
        if (ally) {
          const healing = Math.min(ally.maxHp - ally.hp, 4 + Math.floor(unit.power.Guard / 4))
          ally.hp += healing
          events.push(`${side} ${unit.name} restores ${healing} to ${ally.name} with Mending spores.`)
        }
      }
    }
    rounds.push(events)
  }
  const survivors = crew.filter(({ hp }) => hp > 0).length
  const totalHp = (units: typeof crew) => units.reduce((sum, { hp }) => sum + hp, 0)
  const won = survivors > 0 && totalHp(crew) > totalHp(wild)
  return { won, xp: won ? 40 : 20, rounds, survivors }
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
      const report = resolveBattle(campaign)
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
