import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Mock } from 'vitest'
import { advance, campaignVersion } from '../game/campaign'
import { loadSave, startNewGame, writeSave } from './save'

const key = 'xenoveld:campaign'
let storage: { getItem: (key: string) => string | null; setItem: Mock<(key: string, value: string) => void> }

beforeEach(() => {
  const entries = new Map<string, string>()
  storage = {
    getItem: (key) => entries.get(key) ?? null,
    setItem: vi.fn((key, value) => { entries.set(key, value) }),
  }
  vi.stubGlobal('localStorage', storage)
})

afterEach(() => vi.unstubAllGlobals())

describe('local campaign save', () => {
  it('saves the opening offer on first visit, before recruitment', () => {
    const opening = loadSave()
    expect(opening).toMatchObject({ save: 'ready', campaign: { cycle: 1, flow: { phase: 'draft' } } })
    expect(loadSave()).toEqual(opening)
    expect(storage.setItem).toHaveBeenCalledTimes(1)
  })

  it('restores an ongoing game and replaces it only when a new one starts', () => {
    const { campaign } = loadSave()
    if (campaign.flow.phase !== 'draft') throw new Error('Expected an opening draft')
    const ongoing = advance(campaign, { type: 'draft', id: campaign.flow.offer[0].id })
    writeSave(ongoing)
    expect(loadSave()).toEqual({ campaign: ongoing, save: 'ready' })

    const fresh = startNewGame()
    expect(fresh).toMatchObject({ save: 'ready', campaign: {
      cycle: 1, encounter: 0, attempt: 0, flow: { phase: 'draft' },
    } })
    expect(fresh.campaign.roster).toEqual(campaign.roster)
    expect(loadSave()).toEqual(fresh)
  })

  it('leaves an unreadable save untouched until the player replaces it', () => {
    storage.setItem(key, '{unreadable')
    expect(loadSave()).toMatchObject({ save: 'invalid', campaign: { flow: { phase: 'draft' } } })
    expect(storage.getItem(key)).toBe('{unreadable')
    const fresh = startNewGame()
    expect(loadSave()).toEqual(fresh)
  })

  it('starts and saves a fresh draft when an older save version is found', () => {
    storage.setItem(key, JSON.stringify({ version: campaignVersion - 1, cycle: 7 }))
    const opening = loadSave()
    expect(opening).toMatchObject({
      save: 'ready',
      campaign: { version: campaignVersion, cycle: 1, flow: { phase: 'draft' } },
    })
    expect(opening.campaign.roster).toHaveLength(2)
    expect(loadSave()).toEqual(opening)
  })

  it('does not overwrite a newer save version', () => {
    const future = JSON.stringify({ version: campaignVersion + 1 })
    storage.setItem(key, future)
    expect(loadSave()).toMatchObject({ save: 'invalid', campaign: { flow: { phase: 'draft' } } })
    expect(storage.getItem(key)).toBe(future)
  })

  it('still offers a draft when the first save cannot be written', () => {
    storage.setItem.mockImplementation(() => { throw new Error('Storage disabled') })
    expect(loadSave()).toMatchObject({ save: 'unavailable', campaign: { flow: { phase: 'draft' } } })
  })
})
