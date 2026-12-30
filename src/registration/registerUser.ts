import type { AttributionParams } from '../attribution/attribution'
import { isUser, type User } from '../auth/session'

export type RegistrationDetails = { name: string; email: string }

export type RegistrationPayload = RegistrationDetails & { attribution: AttributionParams | null }

export async function registerUser(payload: RegistrationPayload): Promise<User> {
  const response = await fetch('/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error(`Registration failed with status ${response.status}`)
  }

  const user: unknown = await response.json()
  if (!isUser(user)) {
    throw new Error('Registration returned an unexpected response')
  }
  return user
}
