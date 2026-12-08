import { describe, expect, it } from 'vite-plus/test'

import { serializeJsonLd } from './structured-data'

describe('serializeJsonLd', () => {
  it('escapes script-closing sequences', () => {
    const out = serializeJsonLd({ a: '</script><script>' })
    expect(out).not.toContain('<')
    expect(JSON.parse(out)).toEqual({ a: '</script><script>' })
  })

  it('escapes U+2028 and U+2029', () => {
    const out = serializeJsonLd({
      a: `x${String.fromCharCode(0x2028)}y${String.fromCharCode(0x2029)}z`
    })
    expect(out).toContain('\\u2028')
    expect(out).toContain('\\u2029')
    expect(out).not.toContain(String.fromCharCode(0x2028))
    expect(out).not.toContain(String.fromCharCode(0x2029))
  })
})
