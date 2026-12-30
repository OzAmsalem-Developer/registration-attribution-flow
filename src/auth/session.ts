import { isAttributionParams, type AttributionParams } from '../attribution/attribution'
import { readJson, removeItem, writeJson } from '../storage'

const SESSION_KEY = 'session-user'

export type User = {
  name: string
  email: string
  registeredAt: string
  attribution: AttributionParams | null
}

export function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string' &&
    'email' in value &&
    typeof value.email === 'string' &&
    'registeredAt' in value &&
    typeof value.registeredAt === 'string' &&
    'attribution' in value &&
    (value.attribution === null || isAttributionParams(value.attribution))
  )
}

export function loadUser(): User | null {
  const value = readJson(SESSION_KEY)
  return isUser(value) ? value : null
}

export function saveUser(user: User): void {
  writeJson(SESSION_KEY, user)
}

export function clearUser(): void {
  removeItem(SESSION_KEY)
}
