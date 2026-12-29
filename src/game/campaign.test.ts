import { describe, expect, it } from 'vitest'
import { recruits, roles, species } from '../content/vespera'
import { advance, attributes, createCampaign, decodeCampaign, deploymentFor, level, maxHealth, openingOrders, resolveBattle } from './campaign'
import type { Campaign } from './campaign'

const restored = (campaign: Campaign) => decodeCampaign(JSON.parse(JSON.stringify(campaign)))

function legacyOpening() {
  const campaign = createCampaign(420)
  return {
    ...campaign,
    roster: campaign.roster.map(({ id, species, xp, variation }) => ({ id, species, xp, variation })),
    flow: { phase: 'draft', offer: [
      { id: 'emberhorn-1', species: 'emberhorn', xp: 0, variation: 0 },
      { id: 'riftwing-1', species: 'riftwing', xp: 0, variation: 0 },
      { id: 'sporeveil-1', species: 'sporeveil', xp: 0, variation: 0 },
    ] },
  }
}

function draft(id = 'emberhorn-1') {
  return advance(decodeCampaign(legacyOpening())!, { type: 'draft', id })
}

describe('expedition campaign', () => {
  it('creates a deterministic opening with one recruit per role and at least one Rare or Epic', () => {
    const seen = new Set<string>()
    const foilRarities = new Set<string>()
    const counts = { Common: 0, Rare: 0, Epic: 0, foil: 0 }
    for (let seed = 0; seed < 1000; seed += 1) {
      const campaign = createCampaign(seed)
      expect(campaign).toEqual(createCampaign(seed))
      if (campaign.flow.phase !== 'draft') throw new Error('Expected an opening draft')
      const { offer } = campaign.flow
      expect(offer.map((creature) => species[creature.species].role)).toEqual(roles)
      expect(offer.some((creature) => species[creature.species].rarity !== 'Common')).toBe(true)
      for (const creature of offer) {
        expect(creature).toMatchObject({ xp: 0, variation: 0 })
        seen.add(creature.species)
        const rarity = species[creature.species].rarity
        counts[rarity] += 1
        if (creature.foil) {
          counts.foil += 1
          foilRarities.add(rarity)
        }
      }
    }
    expect(seen).toEqual(new Set(Object.keys(recruits)))
    expect(foilRarities).toEqual(new Set(['Common', 'Rare', 'Epic']))
    expect(counts.Common).toBeGreaterThan(counts.Rare)
    expect(counts.Rare).toBeGreaterThan(counts.Epic)
    expect(counts.foil / 3000).toBeCloseTo(0.08, 1)
  })

  it('preserves the offered individuals and grants only the selected recruit', () => {
    const opening = createCampaign(420)
    if (opening.flow.phase !== 'draft') throw new Error('Expected an opening draft')
    const recruit = opening.flow.offer[1]
    expect(restored(opening)).toEqual(opening)
    expect(advance(opening, { type: 'draft', id: 'unknown' })).toBe(opening)
    const campaign = advance(opening, { type: 'draft', id: recruit.id })
    expect(campaign.roster).toEqual([...opening.roster, recruit])
    expect(campaign.lineup[1]).toBe(recruit.id)
    expect(advance(campaign, { type: 'draft', id: opening.flow.offer[0].id })).toBe(campaign)
  })

  it('keeps the original pending offer and treats old specimens as standard finish', () => {
    const legacy = legacyOpening()
    const campaign = decodeCampaign(legacy)!
    expect(campaign.roster).toEqual(legacy.roster.map((creature) => ({ ...creature, foil: false })))
    expect(campaign.flow).toEqual({
      phase: 'draft', offer: legacy.flow.offer.map((creature) => ({ ...creature, foil: false })),
    })
  })

  it('preserves a foil through recruitment and replay without changing combat', () => {
    const opening = createCampaign(420)
    if (opening.flow.phase !== 'draft') throw new Error('Expected an opening draft')
    const [plain, striker, support] = opening.flow.offer
    const foil = { ...plain, foil: true }
    const standardRun = advance(opening, { type: 'draft', id: plain.id })
    const foilRun = advance({
      ...opening, flow: { phase: 'draft', offer: [foil, striker, support] },
    }, { type: 'draft', id: foil.id })
    expect(restored(foilRun)?.roster.at(-1)).toEqual(foil)
    expect(attributes(foil)).toEqual(attributes(plain))
    expect(maxHealth(foil)).toBe(maxHealth(plain))
    const battle = (campaign: Campaign) => restored(advance(campaign, { type: 'battle' }))!
    const standardFlow = battle(standardRun).flow
    const foilFlow = battle(foilRun).flow
    if (standardFlow.phase !== 'report' || foilFlow.phase !== 'report') throw new Error('Expected a battle report')
    expect(foilFlow.report).toEqual({
      ...standardFlow.report, replay: {
        ...standardFlow.report.replay,
        combatants: [foil, ...standardFlow.report.replay!.combatants.slice(1)],
      },
    })
  })

  it('makes the battle repeatable and uses lineup order and abilities', () => {
    const campaign = draft()
    const first = resolveBattle(campaign)
    expect(resolveBattle(campaign)).toEqual(first)
    expect(first.rounds.flat().join(' ')).toContain('Phase strike pierces guard')
    const swapped = advance(campaign, { type: 'lineup', lineup: [campaign.lineup[1], campaign.lineup[0]] })
    expect(resolveBattle(swapped)).not.toEqual(first)
    expect(advance(campaign, { type: 'lineup', lineup: [campaign.lineup[0], campaign.lineup[0]] })).toBe(campaign)
  })

  it('scouts the same creatures and levels that appear in the replay', () => {
    const campaign: Campaign = { ...draft(), encounter: 1, cycle: 3 }
    const deployment = deploymentFor(campaign)
    expect(deployment.map(({ species }) => species)).toEqual(['emberhorn', 'needlewing', 'duskcap', 'emberhorn'])
    expect(deployment.slice(2).map(level)).toEqual([3, 3])
    const report = resolveBattle(campaign)
    const replay = report.replay!
    expect(replay.combatants).toEqual(deployment)
    expect(replay.healthByRound).toHaveLength(report.rounds.length)
    expect(replay.healthByRound[0].some((hp, index) => hp < maxHealth(deployment[index]))).toBe(true)
    expect(replay.healthByRound.at(-1)!.slice(0, 2).filter((hp) => hp > 0)).toHaveLength(report.survivors)
  })

  it('changes opening damage with the chosen order and stops the modifier after round two', () => {
    const campaign = draft()
    const pressed = resolveBattle(campaign, 'press')
    const braced = resolveBattle(campaign, 'brace')
    expect(pressed.rounds[0].join(' ')).toContain('Press +2')
    expect(braced.rounds[0].join(' ')).toContain('Brace −2')
    expect(pressed.rounds.slice(2).flat().join(' ')).not.toContain('Press +2')
    expect(pressed.replay!.healthByRound[0]).not.toEqual(braced.replay!.healthByRound[0])
    const result = advance(campaign, { type: 'battle', order: 'press' })
    expect(restored(result)?.flow).toMatchObject({ phase: 'report', report: { replay: { order: 'press' } } })
  })

  it('keeps original text reports usable without inventing retrospective health', () => {
    const campaign = draft()
    const newReport = resolveBattle(campaign)
    const legacy = { ...campaign, flow: { phase: 'report', report: { ...newReport, replay: undefined } } }
    const loaded = decodeCampaign(JSON.parse(JSON.stringify(legacy)))!
    expect(loaded.flow).toMatchObject({ phase: 'report', report: { rounds: newReport.rounds } })
    expect(advance(loaded, { type: 'continue' }).flow.phase).toBe('lineup')
    const invalid = { ...legacy, flow: { phase: 'report', report: { ...newReport, replay: { ...newReport.replay, healthByRound: [[999, 0, 0, 0]] } } } }
    expect(decodeCampaign(invalid)).toBeNull()
  })

  it('loads a legacy illustrated report with the same combatants and health snapshots', () => {
    const result = advance(draft(), { type: 'battle' })
    const legacy = JSON.parse(JSON.stringify(result, (key, value) => key === 'foil' ? undefined : value))
    expect(decodeCampaign(legacy)).toEqual(result)
  })

  it('saves XP with the outcome and cannot grant it twice after reload', () => {
    const campaign = draft()
    const result = advance(campaign, { type: 'battle' })
    const saved = restored(result)!
    expect(saved).toEqual(result)
    expect(saved.roster.map(({ xp }) => xp)).toEqual([0, 40, 40])
    expect(level(saved.roster[1])).toBe(2)
    expect(advance(saved, { type: 'battle' })).toBe(saved)
  })

  it('allows the player to retry a loss without advancing the encounter', () => {
    const campaign = draft()
    const weakCrew: Campaign = { ...campaign, cycle: 8, lineup: ['needlewing-starter', 'cinderjaw-starter'] }
    const result = advance(weakCrew, { type: 'battle' })
    expect(result.flow).toMatchObject({ phase: 'report', report: { won: false, xp: 20 } })
    expect(advance(result, { type: 'continue' })).toMatchObject({
      encounter: 0, attempt: 1, flow: { phase: 'lineup' },
    })
  })

  it('completes both encounters and opens a new draft with the existing crew', () => {
    const campaign = draft()
    const first = advance(campaign, { type: 'battle' })
    expect(first.flow).toMatchObject({ phase: 'report', report: { won: true } })
    const next = advance(first, { type: 'continue' })
    expect(next.encounter).toBe(1)
    const second = advance(next, { type: 'battle' })
    expect(second.flow).toMatchObject({ phase: 'report', report: { won: true } })
    const freshOffer = advance(second, { type: 'continue' })
    expect(freshOffer).toMatchObject({ cycle: 2, encounter: 0, roster: second.roster })
    if (freshOffer.flow.phase !== 'draft') throw new Error('Expected a new draft')
    expect(freshOffer.flow.offer.map((creature) => species[creature.species].role)).toEqual(roles)
    expect(freshOffer.flow.offer.map(({ id, species }) => id === `${species}-2`)).toEqual([true, true, true])
    expect(advance(second, { type: 'continue' })).toEqual(freshOffer)
    expect(restored(freshOffer)).toEqual(freshOffer)
  })

  it('differentiates immediate power and longer term growth', () => {
    const creat = (id: string, xp: number) => ({ ...draft(id).roster[2], xp })
    expect(attributes(creat('emberhorn-1', 0)).Force).toBeGreaterThan(attributes(creat('riftwing-1', 0)).Force)
    expect(attributes(creat('riftwing-1', 240)).Force).toBeGreaterThan(attributes(creat('emberhorn-1', 240)).Force)
  })

  it('provides a viable opening gauntlet for each recruit with lineup and order choices', () => {
    const played = new Set<string>()
    const orders = Object.keys(openingOrders) as (keyof typeof openingOrders)[]
    for (let seed = 0; seed < 100 && played.size < Object.keys(recruits).length; seed += 1) {
      const campaign = createCampaign(seed)
      if (campaign.flow.phase !== 'draft') throw new Error('Expected an opening draft')
      for (const recruit of campaign.flow.offer) {
        if (played.has(recruit.species)) continue
        let run = advance(campaign, { type: 'draft', id: recruit.id })
        for (let battle = 0; battle < 4 && run.flow.phase === 'lineup'; battle += 1) {
          expect(run.attempt, recruit.species).toBeLessThan(2)
          const choices = campaign.lineup.flatMap((id): Campaign['lineup'][] => [[id, recruit.id], [recruit.id, id]])
          const outcomes = choices.flatMap((lineup) => orders.map((order) =>
            advance(advance(run, { type: 'lineup', lineup }), { type: 'battle', order })))
          const result = outcomes.find(({ flow }) => flow.phase === 'report' && flow.report.won) ?? advance(run, { type: 'battle' })
          run = advance(result, { type: 'continue' })
        }
        expect(run, recruit.species).toMatchObject({ cycle: 2, flow: { phase: 'draft' } })
        played.add(recruit.species)
      }
    }
    expect(played).toEqual(new Set(Object.keys(recruits)))
  })

  it('rejects unknown versions, species, and invalid lineup references', () => {
    const campaign = createCampaign(420)
    expect(decodeCampaign({ ...campaign, version: 2 })).toBeNull()
    expect(decodeCampaign({ ...campaign, lineup: ['missing', campaign.lineup[1]] })).toBeNull()
    expect(decodeCampaign({
      ...campaign, roster: [{ ...campaign.roster[0], species: 'prototype' }, campaign.roster[1]],
    })).toBeNull()
    expect(decodeCampaign({
      ...campaign, roster: [{ ...campaign.roster[0], foil: 'foil' }, campaign.roster[1]],
    })).toBeNull()
  })
})
