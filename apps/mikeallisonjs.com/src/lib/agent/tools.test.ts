import { describe, expect, it, vi } from 'vite-plus/test'

import type { Tool } from 'ai'

vi.mock('./corpus', () => ({
  getJob: vi.fn(),
  listJobs: vi.fn(),
  readResume: vi.fn(),
  searchCorpus: vi.fn().mockRejectedValue(new Error('index unavailable'))
}))

import { tools } from './tools'

type SearchTool = Tool<{ query: string }, string>

describe('agent tools', () => {
  it('returns an error string instead of throwing when a lookup fails', async () => {
    const search = tools.search as SearchTool
    const result = await search.execute?.(
      { query: 'graphql' },
      { toolCallId: 'call-1', messages: [], context: undefined }
    )

    expect(JSON.parse(result as string)).toEqual({
      error: 'index unavailable'
    })
  })
})
