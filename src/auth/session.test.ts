import { describe, expect, it } from 'vitest'
import { isUser } from './session'

const user = { name: 'Dana', email: 'dana@example.com', registeredAt: '2026-01-01T00:00:00.000Z' }

describe('reading the stored user', () => {
  it('accepts a stored user with or without attribution', () => {
    expect(isUser({ ...user, attribution: { utm_source: 'google' } })).toBe(true)
    expect(isUser({ ...user, attribution: null })).toBe(true)
  })

  it('rejects a stored user with corrupt attribution', () => {
    expect(isUser({ ...user, attribution: { utm_source: 1 } })).toBe(false)
    expect(isUser({ ...user, attribution: 'google' })).toBe(false)
    expect(isUser(user)).toBe(false)
  })
})
