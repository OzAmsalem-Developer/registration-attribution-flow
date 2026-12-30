export type AttributionParams = Record<string, string>

export type StoredAttribution = {
  params: AttributionParams
  capturedAt: number
}

type Visit = {
  stored: StoredAttribution | null
  search: string
  isLoggedIn: boolean
  now: number
}

const ATTRIBUTION_WINDOW_MS = 30 * 24 * 60 * 60 * 1000

export function isAttributionParam(name: string): boolean {
  return name.startsWith('utm_') || ['ref', 'gclid', 'fbclid'].includes(name)
}

function readParams(search: string): AttributionParams | null {
  const entries = [...new URLSearchParams(search)].filter(
    ([name, value]) => isAttributionParam(name) && value !== '',
  )
  return entries.length > 0 ? Object.fromEntries(entries) : null
}

function isExpired(stored: StoredAttribution, now: number): boolean {
  // Exactly 30 days still counts as within the window.
  return now - stored.capturedAt > ATTRIBUTION_WINDOW_MS
}

/** Returns the record that should be stored after this visit. */
export function resolveAttribution({
  stored,
  search,
  isLoggedIn,
  now,
}: Visit): StoredAttribution | null {
  // On a shared browser, this click could later be credited to someone else.
  if (isLoggedIn) return stored
  if (stored && !isExpired(stored, now)) return stored

  const params = readParams(search)
  return params ? { params, capturedAt: now } : stored
}

/** Returns the params to send at sign-up, or null if missing or expired. */
export function getValidParams(
  stored: StoredAttribution | null,
  now: number,
): AttributionParams | null {
  return stored && !isExpired(stored, now) ? stored.params : null
}

export function isAttributionParams(value: unknown): value is AttributionParams {
  if (typeof value !== 'object' || value === null) return false
  // An empty record would block real campaigns for 30 days.
  const values: unknown[] = Object.values(value)
  return values.length > 0 && values.every((param) => typeof param === 'string')
}

export function isStoredAttribution(value: unknown): value is StoredAttribution {
  return (
    typeof value === 'object' &&
    value !== null &&
    'capturedAt' in value &&
    typeof value.capturedAt === 'number' &&
    'params' in value &&
    isAttributionParams(value.params)
  )
}
