import { describe, expect, it } from 'vitest'
import { advance, attributes, createCampaign, decodeCampaign, level, resolveBattle } from './campaign'
import type { Campaign } from './campaign'

const restored = (campaign: Campaign) => decodeCampaign(JSON.parse(JSON.stringify(campaign)))

function draft(id = 'emberhorn-1', seed = 420) {
  return advance(createCampaign(seed), { type: 'draft', id })
}

describe('expedition campaign', () => {
  it('preserves the offered individuals and grants only the selected recruit', () => {
    const opening = createCampaign(420)
    expect(restored(opening)).toEqual(opening)
    expect(opening.flow.phase === 'draft' && opening.flow.offer).toHaveLength(3)
    expect(advance(opening, { type: 'draft', id: 'unknown' })).toBe(opening)
    const campaign = advance(opening, { type: 'draft', id: 'riftwing-1' })
    expect(campaign.roster.map(({ id }) => id)).toEqual(['cinderjaw-starter', 'needlewing-starter', 'riftwing-1'])
    expect(advance(campaign, { type: 'draft', id: 'emberhorn-1' })).toBe(campaign)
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
    expect(freshOffer.flow).toMatchObject({ phase: 'draft', offer: [{ id: 'emberhorn-2' }, { id: 'riftwing-2' }, { id: 'sporeveil-2' }] })
    expect(restored(freshOffer)).toEqual(freshOffer)
  })

  it('differentiates immediate power and longer term growth', () => {
    const creat = (id: string, xp: number) => ({ ...draft(id).roster[2], xp })
    expect(attributes(creat('emberhorn-1', 0)).Force).toBeGreaterThan(attributes(creat('riftwing-1', 0)).Force)
    expect(attributes(creat('riftwing-1', 240)).Force).toBeGreaterThan(attributes(creat('emberhorn-1', 240)).Force)
  })

  it('rejects unknown versions, species, and invalid lineup references', () => {
    const campaign = createCampaign(420)
    expect(decodeCampaign({ ...campaign, version: 2 })).toBeNull()
    expect(decodeCampaign({ ...campaign, lineup: ['missing', campaign.lineup[1]] })).toBeNull()
    expect(decodeCampaign({
      ...campaign, roster: [{ ...campaign.roster[0], species: 'prototype' }, campaign.roster[1]],
    })).toBeNull()
  })
})
