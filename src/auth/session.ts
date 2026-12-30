const SESSION_KEY = 'session-user'

export type User = {
  name: string
  email: string
  registeredAt: string
}

function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string' &&
    'email' in value &&
    typeof value.email === 'string' &&
    'registeredAt' in value &&
    typeof value.registeredAt === 'string'
  )
}

// localStorage can be blocked, full, or hold corrupt data. None of these may
// crash the app: the user is then treated as a guest or kept in memory only.

export function loadUser(): User | null {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null')
    return isUser(value) ? value : null
  } catch {
    return null
  }
}

export function saveUser(user: User): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  } catch {
    // The session still works until the page is reloaded.
  }
}

export function clearUser(): void {
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    // Nothing was stored, so there is nothing to clear.
  }
}
