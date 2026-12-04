import { describe, expect, it, vi } from 'vitest'

vi.mock('./corpus', () => ({
  getJob: vi.fn(),
  listJobs: vi.fn(),
  readResume: vi.fn(),
  searchCorpus: vi.fn().mockRejectedValue(new Error('index unavailable'))
}))

import { tools } from './tools'

describe('agent tools', () => {
  it('returns an error string instead of throwing when a lookup fails', async () => {
    const execute = tools.search?.execute
    const result = await execute?.(
      { query: 'graphql' },
      { toolCallId: 'call-1', messages: [] }
    )

    expect(JSON.parse(result as string)).toEqual({
      error: 'index unavailable'
    })
  })
})
