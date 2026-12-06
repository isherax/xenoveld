import { createCampaign, decodeCampaign } from '../game/campaign'
import type { Campaign } from '../game/campaign'

const key = 'xenoveld:campaign'

export function newCampaign() {
  return createCampaign(crypto.getRandomValues(new Uint32Array(1))[0])
}

export type SaveState = 'ready' | 'invalid' | 'unavailable'

export function loadSave(): { campaign: Campaign; save: SaveState } {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return { campaign: newCampaign(), save: 'ready' }
    try {
      const campaign = decodeCampaign(JSON.parse(raw))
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
