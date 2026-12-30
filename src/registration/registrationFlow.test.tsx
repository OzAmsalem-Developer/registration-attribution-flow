// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { setupServer } from 'msw/node'
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { App } from '../App'
import { AppProviders } from '../AppProviders'
import { captureAttribution, getPendingAttribution } from '../attribution/pendingAttribution'
import { loadUser } from '../auth/session'
import { handlers } from '../mocks/handlers'

const server = setupServer(...handlers)

beforeAll(() => server.listen())
afterEach(() => {
  cleanup()
  localStorage.clear()
})
afterAll(() => server.close())

// Same order as main.tsx: capture first, then render.
function openApp(url: string) {
  window.history.replaceState(null, '', url)
  captureAttribution()
  render(
    <AppProviders>
      <App />
    </AppProviders>,
  )
}

async function signUp(email: string, name = 'Dana') {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Name'), name)
  await user.type(screen.getByLabelText('Email'), email)
  await user.click(screen.getByRole('button', { name: 'Create account' }))
}

describe('signing up', () => {
  it('brings a guest from a promo link back to the promo modal after sign-up', async () => {
    openApp('/?promo=SAVE20&utm_source=google')
    expect(window.location.pathname).toBe('/register')

    await signUp('dana@example.com')

    expect(await screen.findByRole('dialog', { name: 'You have a promo' })).toBeTruthy()
    expect(screen.getByText('Your account was created')).toBeTruthy()
    expect(window.location.pathname + window.location.search).toBe('/?promo=SAVE20')
  })

  it('sends the captured campaign and clears it after a successful sign-up', async () => {
    openApp('/account?utm_source=google')
    expect(getPendingAttribution()).toEqual({ utm_source: 'google' })

    await signUp('dana@example.com')

    // The mock returns the attribution it received, so this proves it was sent.
    expect(await screen.findByText('utm_source: google')).toBeTruthy()
    expect(getPendingAttribution()).toBeNull()
  })

  it('keeps the campaign and the typed details when sign-up fails', async () => {
    openApp('/register?utm_source=google')

    await signUp('fail@test.com')

    expect(await screen.findByRole('alert')).toBeTruthy()
    expect(getPendingAttribution()).toEqual({ utm_source: 'google' })
    expect(screen.getByLabelText<HTMLInputElement>('Name').value).toBe('Dana')
    expect(screen.getByLabelText<HTMLInputElement>('Email').value).toBe('fail@test.com')
  })

  it('sends the name and email without spaces around them', async () => {
    openApp('/register')

    await signUp(' dana@example.com ', '  Dana  ')

    await screen.findByText('Your account was created')
    expect(loadUser()).toMatchObject({ name: 'Dana', email: 'dana@example.com' })
  })
})
