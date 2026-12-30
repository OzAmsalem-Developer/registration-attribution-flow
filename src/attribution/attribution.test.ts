import { describe, expect, it } from 'vitest'
import {
  getValidParams,
  isStoredAttribution,
  resolveAttribution,
  type StoredAttribution,
} from './attribution'

const DAY = 24 * 60 * 60 * 1000
const CAPTURED_AT = Date.UTC(2026, 0, 1)
const JUST_BEFORE_30_DAYS = CAPTURED_AT + 30 * DAY - 1
const EXACTLY_30_DAYS = CAPTURED_AT + 30 * DAY
const JUST_AFTER_30_DAYS = CAPTURED_AT + 30 * DAY + 1

const firstCampaign: StoredAttribution = {
  params: { utm_source: 'google' },
  capturedAt: CAPTURED_AT,
}

function visit(overrides: Partial<Parameters<typeof resolveAttribution>[0]>) {
  return resolveAttribution({
    stored: null,
    search: '',
    isLoggedIn: false,
    now: CAPTURED_AT,
    ...overrides,
  })
}

describe('capturing a campaign', () => {
  it('saves the first campaign with the time of the visit', () => {
    expect(visit({ search: '?utm_source=google' })).toEqual(firstCampaign)
  })

  it('collects utm_*, ref, gclid and fbclid and ignores other params', () => {
    const search = '?utm_source=google&utm_custom=x&ref=dana&gclid=g1&fbclid=f1&promo=SAVE20&page=2'

    expect(visit({ search })?.params).toEqual({
      utm_source: 'google',
      utm_custom: 'x',
      ref: 'dana',
      gclid: 'g1',
      fbclid: 'f1',
    })
  })

  it('treats empty campaign params as no campaign', () => {
    expect(visit({ search: '?utm_source=&ref=' })).toBeNull()
  })

  it('saves nothing when the first visit has no campaign params', () => {
    expect(visit({ search: '?promo=SAVE20' })).toBeNull()
  })

  it('keeps the first campaign when a second one arrives within 30 days', () => {
    const now = CAPTURED_AT + 10 * DAY

    expect(visit({ stored: firstCampaign, search: '?utm_source=facebook', now })).toBe(firstCampaign)
  })

  it('keeps the first campaign just before 30 days', () => {
    const now = JUST_BEFORE_30_DAYS

    expect(visit({ stored: firstCampaign, search: '?utm_source=facebook', now })).toBe(firstCampaign)
  })

  it('keeps the first campaign at exactly 30 days', () => {
    const now = EXACTLY_30_DAYS

    expect(visit({ stored: firstCampaign, search: '?utm_source=facebook', now })).toBe(firstCampaign)
  })

  it('replaces the campaign and resets the clock just after 30 days', () => {
    const now = JUST_AFTER_30_DAYS

    expect(visit({ stored: firstCampaign, search: '?utm_source=facebook', now })).toEqual({
      params: { utm_source: 'facebook' },
      capturedAt: now,
    })
  })

  it('keeps the stored campaign when a later visit has no campaign params', () => {
    expect(visit({ stored: firstCampaign, now: CAPTURED_AT + DAY })).toBe(firstCampaign)
  })

  it('ignores campaign params while a user is logged in', () => {
    expect(visit({ search: '?utm_source=google', isLoggedIn: true })).toBeNull()
  })
})

describe('sending the campaign at sign-up', () => {
  it('sends the stored campaign at exactly 30 days', () => {
    expect(getValidParams(firstCampaign, EXACTLY_30_DAYS)).toEqual({ utm_source: 'google' })
  })

  it('sends nothing when the campaign expired before sign-up', () => {
    expect(getValidParams(firstCampaign, JUST_AFTER_30_DAYS)).toBeNull()
  })

  it('sends nothing when no campaign was stored', () => {
    expect(getValidParams(null, CAPTURED_AT)).toBeNull()
  })
})

describe('reading the stored record', () => {
  it('rejects a stored record with the wrong shape', () => {
    expect(isStoredAttribution(firstCampaign)).toBe(true)

    expect(isStoredAttribution(null)).toBe(false)
    expect(isStoredAttribution({ params: { utm_source: 'google' } })).toBe(false)
    expect(isStoredAttribution({ params: { utm_source: 1 }, capturedAt: CAPTURED_AT })).toBe(false)
    expect(isStoredAttribution({ params: {}, capturedAt: CAPTURED_AT })).toBe(false)
  })
})
