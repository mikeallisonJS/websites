import { createElement, Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vite-plus/test'

import { renderInline } from './markdown'

function html(text: string) {
  return renderToStaticMarkup(
    createElement(Fragment, null, ...renderInline(text, 'k'))
  )
}

describe('renderInline', () => {
  it('keeps plain text around tokens', () => {
    expect(html('a `b` c')).toBe(
      '<span>a </span><code class="rounded bg-[#1b1e20] px-[5px] py-0.5 font-mono text-[0.85em] text-[color:var(--neon-green)] [box-decoration-break:clone]">b</code><span> c</span>'
    )
  })

  it('renders strong and both emphasis styles', () => {
    expect(html('**x**')).toContain('<strong')
    expect(html('*x*')).toContain('<em class="italic">x</em>')
    expect(html('_x_')).toContain('<em class="italic">x</em>')
  })

  it('renders markdown links, external ones in a new tab', () => {
    expect(html('[Docs](/docs)')).toContain('href="/docs"')
    expect(html('the [homepage](/) knows')).toContain('href="/"')
    const external = html('[Site](https://example.com)')
    expect(external).toContain('target="_blank"')
    expect(external).toContain('>Site</a>')
  })

  it('leaves a markdown link with nothing after its scheme as text', () => {
    expect(html('[site](https://)')).not.toContain('<a')
    expect(html('[mail](mailto:)')).not.toContain('<a')
  })

  it('links bare urls and emails', () => {
    expect(html('see https://example.com now')).toContain(
      'href="https://example.com"'
    )
    expect(html('me@example.com')).toContain('href="mailto:me@example.com"')
  })
})
