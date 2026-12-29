import { describe, expect, it } from 'vite-plus/test'

import { projects } from './agent/projects'
import { stackLabel } from './stack-labels'

describe('stackLabel', () => {
  it('names technologies the way they are written', () => {
    expect(stackLabel('BrandCsharp')).toBe('C#')
    expect(stackLabel('BrandNextjs')).toBe('Next.js')
    expect(stackLabel('Diamond')).toBe('Ruby')
    expect(stackLabel('Coffee')).toBe('CoffeeScript')
  })

  it('passes through keys that are already names', () => {
    expect(stackLabel('Perl')).toBe('Perl')
  })

  it('never shows an icon id for a project in the portfolio', () => {
    const shown = projects.flatMap((project) => project.stack.map(stackLabel))
    expect(shown.filter((label) => label.startsWith('Brand'))).toEqual([])
  })
})
