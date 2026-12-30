import { describe, expect, it } from 'vitest'
import { validateRegistration } from './validateRegistration'

describe('validating the registration form', () => {
  it('accepts a name and a valid email', () => {
    expect(validateRegistration({ name: 'Dana', email: 'dana@example.com' })).toEqual({})
  })

  it('does not accept spaces as a name', () => {
    expect(validateRegistration({ name: '   ', email: 'dana@example.com' })).toEqual({
      name: 'Enter your name',
    })
  })

  it('rejects an invalid email', () => {
    for (const email of ['', 'dana', 'dana@example', 'dana smith@example.com']) {
      expect(validateRegistration({ name: 'Dana', email })).toEqual({
        email: 'Enter a valid email address',
      })
    }
  })
})
