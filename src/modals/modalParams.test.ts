import { describe, expect, it } from 'vitest'
import { getOpenModals, withModal, withoutModal } from './modalParams'

function openModalsFor(search: string) {
  return getOpenModals(new URLSearchParams(search))
}

describe('reading modals from the URL', () => {
  it('opens the matching modal for each supported param', () => {
    expect(openModalsFor('?welcome=1')).toEqual([{ type: 'welcome' }])
    expect(openModalsFor('?promo=SAVE20')).toEqual([{ type: 'promo', params: { code: 'SAVE20' } }])
    expect(openModalsFor('?invite=42')).toEqual([{ type: 'invite', params: { friendId: '42' } }])
    expect(openModalsFor('?signup=1')).toEqual([{ type: 'signup' }])
  })

  it('puts the last param in the URL on top', () => {
    expect(openModalsFor('?promo=SAVE20&invite=42').at(-1)?.type).toBe('invite')
    expect(openModalsFor('?invite=42&promo=SAVE20').at(-1)?.type).toBe('promo')
  })

  it('ignores params that are not modals', () => {
    expect(openModalsFor('?utm_source=google&page=2')).toEqual([])
  })

  it('ignores invalid values', () => {
    expect(openModalsFor('?welcome=0&signup=true&promo=&invite=')).toEqual([])
  })

  it('opens a modal once when its param appears twice', () => {
    expect(openModalsFor('?promo=FIRST&promo=SECOND')).toEqual([
      { type: 'promo', params: { code: 'FIRST' } },
    ])
  })
})

describe('opening a modal', () => {
  it('adds only its own param and keeps the others', () => {
    const next = withModal(new URLSearchParams('?utm_source=google&page=2'), { type: 'welcome' })

    expect(next.toString()).toBe('utm_source=google&page=2&welcome=1')
  })

  it('puts a newly opened modal on top', () => {
    const next = withModal(new URLSearchParams('?promo=SAVE20'), {
      type: 'invite',
      params: { friendId: '42' },
    })

    expect(getOpenModals(next).at(-1)).toEqual({ type: 'invite', params: { friendId: '42' } })
  })

  it('moves an already open modal to the top with its new value', () => {
    const next = withModal(new URLSearchParams('?promo=OLD&invite=42'), {
      type: 'promo',
      params: { code: 'NEW' },
    })

    expect(next.toString()).toBe('invite=42&promo=NEW')
  })
})

describe('closing a modal', () => {
  it('removes only its own param and keeps the others in order', () => {
    const next = withoutModal(
      new URLSearchParams('?promo=SAVE20&utm_source=google&invite=42&page=2'),
      'invite',
    )

    expect(next.toString()).toBe('promo=SAVE20&utm_source=google&page=2')
  })
})
