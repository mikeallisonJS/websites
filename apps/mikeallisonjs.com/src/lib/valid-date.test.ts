import { describe, expect, it } from 'vite-plus/test'

import { validDateOr } from './valid-date'

describe('validDateOr', () => {
  it('parses a valid date as UTC midnight', () => {
    expect(validDateOr('2025-03-04', 'now')).toEqual(
      new Date('2025-03-04T00:00:00Z')
    )
  })

  it('falls back when missing or invalid', () => {
    expect(validDateOr(undefined, 'now')).toBe('now')
    expect(validDateOr('', 'now')).toBe('now')
    expect(validDateOr('nope', 'now')).toBe('now')
  })
})
