import { loadUser } from '../auth/session'
import { readJson, writeJson } from '../storage'
import { isStoredAttribution, resolveAttribution, type StoredAttribution } from './attribution'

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
