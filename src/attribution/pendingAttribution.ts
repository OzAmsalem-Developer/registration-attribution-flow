import { loadUser } from '../auth/session'
import { readJson, removeItem, writeJson } from '../storage'
import {
  getValidParams,
  isStoredAttribution,
  resolveAttribution,
  type AttributionParams,
  type StoredAttribution,
} from './attribution'

const ATTRIBUTION_KEY = 'pending-attribution'

function loadAttribution(): StoredAttribution | null {
  const value = readJson(ATTRIBUTION_KEY)
  return isStoredAttribution(value) ? value : null
}

export function captureAttribution(): void {
  const stored = loadAttribution()
  const next = resolveAttribution({
    stored,
    search: window.location.search,
    isLoggedIn: loadUser() !== null,
    now: Date.now(),
  })
  // resolveAttribution returns the same object when nothing changed.
  if (next !== stored) {
    writeJson(ATTRIBUTION_KEY, next)
  }
}

export function getPendingAttribution(): AttributionParams | null {
  return getValidParams(loadAttribution(), Date.now())
}

export function clearPendingAttribution(): void {
  removeItem(ATTRIBUTION_KEY)
}
