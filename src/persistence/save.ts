import { campaignVersion, createCampaign, decodeCampaign } from '../game/campaign'
import type { Campaign } from '../game/campaign'

const key = 'xenoveld:campaign'

function newCampaign() {
  return createCampaign(crypto.getRandomValues(new Uint32Array(1))[0])
}

export type SaveState = 'ready' | 'invalid' | 'unavailable'
export type Session = { campaign: Campaign; save: SaveState }

export function startNewGame(): Session {
  const campaign = newCampaign()
  return { campaign, save: writeSave(campaign) }
}

export function loadSave(): Session {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return startNewGame()
    try {
      const input: unknown = JSON.parse(raw)
      if (typeof input === 'object' && input !== null && 'version' in input &&
          typeof input.version === 'number' && Number.isInteger(input.version) &&
          input.version >= 1 && input.version < campaignVersion) return startNewGame()
      const campaign = decodeCampaign(input)
      if (campaign) return { campaign, save: 'ready' }
    } catch {
      // An unreadable snapshot is left untouched until the player replaces it.
    }
    return { campaign: newCampaign(), save: 'invalid' }
  } catch {
    return { campaign: newCampaign(), save: 'unavailable' }
  }
}

export function writeSave(campaign: Campaign): SaveState {
  try {
    localStorage.setItem(key, JSON.stringify(campaign))
    return 'ready'
  } catch {
    return 'unavailable'
  }
}
