import { describe, expect, it } from 'vitest'
import { getRedirect } from './redirects'

function guestOpens(pathname: string, search = '') {
  return getRedirect({ pathname, search, state: null }, false)
}

function signsUpOnRegister({ search = '', state = null }: { search?: string; state?: unknown }) {
  return getRedirect({ pathname: '/register', search, state }, true)
}

describe('redirecting guests', () => {
  it('sends a guest who opens /account to register and remembers the page', () => {
    expect(guestOpens('/account')).toEqual({
      to: { pathname: '/register', search: '' },
      state: { from: { pathname: '/account', search: '' } },
    })
  })

  it('sends a guest with a modal param to register and remembers the full URL', () => {
    expect(guestOpens('/', '?promo=SAVE20&page=2')).toEqual({
      to: { pathname: '/register', search: '' },
      state: { from: { pathname: '/', search: '?promo=SAVE20&page=2' } },
    })
  })

  it('lets a guest stay on a page without a modal', () => {
    expect(guestOpens('/', '?utm_source=google')).toBeNull()
  })

  it('lets a guest stay when the modal value is invalid', () => {
    expect(guestOpens('/', '?welcome=0')).toBeNull()
  })

  it('keeps a guest on /register even with a modal param', () => {
    expect(guestOpens('/register', '?promo=SAVE20')).toBeNull()
  })

  it('protects /account/ with a trailing slash too', () => {
    expect(guestOpens('/account/')?.to.pathname).toBe('/register')
  })
})

describe('returning after sign-up', () => {
  it('brings a guest from a promo link back to the same promo', () => {
    const state = guestOpens('/', '?promo=SAVE20')?.state

    expect(signsUpOnRegister({ state })).toEqual({ to: { pathname: '/', search: 'promo=SAVE20' } })
  })

  it('goes to /account when there is no original location', () => {
    expect(signsUpOnRegister({})).toEqual({ to: { pathname: '/account', search: '' } })
  })

  it('goes to /account when the stored location is corrupt', () => {
    const state = { from: { pathname: 1 } }

    expect(signsUpOnRegister({ state })).toEqual({ to: { pathname: '/account', search: '' } })
  })

  it('keeps modal params from the /register URL', () => {
    expect(signsUpOnRegister({ search: '?promo=SAVE20' })).toEqual({
      to: { pathname: '/account', search: 'promo=SAVE20' },
    })
  })

  it('removes signup from the return location', () => {
    const state = { from: { pathname: '/', search: '?signup=1' } }

    expect(signsUpOnRegister({ state })?.to).toEqual({ pathname: '/', search: '' })
    expect(signsUpOnRegister({ search: '?signup=1' })?.to).toEqual({
      pathname: '/account',
      search: '',
    })
  })

  it('removes campaign params from the return location and keeps the others', () => {
    const state = {
      from: { pathname: '/', search: '?utm_source=google&promo=SAVE20&gclid=g1&page=2' },
    }

    expect(signsUpOnRegister({ state })?.to.search).toBe('promo=SAVE20&page=2')
  })

  it('lets a logged-in user stay on other pages', () => {
    expect(getRedirect({ pathname: '/', search: '?promo=SAVE20', state: null }, true)).toBeNull()
    expect(getRedirect({ pathname: '/account', search: '', state: null }, true)).toBeNull()
  })
})
