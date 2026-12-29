import Link from 'next/link'

import type { ReactNode } from 'react'

const LINK = 'text-[color:var(--polar-blue)] underline-offset-2 hover:underline'

const EMAIL = '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}'

const INLINE_TOKENS = {
  code: '`(?<code>[^`]+)`',
  strong: '\\*\\*(?<strong>[^*]+)\\*\\*',
  emphasisStar: '\\*(?!\\*)(?<emphasisStar>[^*]+)\\*(?!\\*)',
  emphasisUnderscore: '_(?<emphasisUnderscore>[^_]+)_',
  markdownLink:
    '\\[(?<label>[^\\]]+)\\]\\((?<href>(?:https?:\\/\\/|mailto:)[^)\\s]+|\\/[^)\\s]*)\\)',
  url: '(?<url>https?:\\/\\/[^\\s)>\\]]+)',
  email: `(?<email>${EMAIL})`
}

const INLINE_PATTERN = new RegExp(Object.values(INLINE_TOKENS).join('|'), 'g')

export function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let cursor = 0

  const pushText = (end: number) => {
    if (end > cursor)
      nodes.push(
        <span key={`${keyPrefix}:${nodes.length}`}>
          {text.slice(cursor, end)}
        </span>
      )
  }

  for (const match of text.matchAll(INLINE_PATTERN)) {
    pushText(match.index)
    cursor = match.index + match[0].length
    nodes.push(
      renderToken(match[0], match.groups ?? {}, `${keyPrefix}:${nodes.length}`)
    )
  }
  pushText(text.length)

  return nodes
}

function renderToken(
  raw: string,
  groups: Record<string, string | undefined>,
  key: string
): ReactNode {
  if (groups.code !== undefined)
    return (
      <code
        key={key}
        className="rounded bg-[#1b1e20] px-[5px] py-0.5 font-mono text-[0.85em] text-[color:var(--neon-green)] [box-decoration-break:clone]"
      >
        {groups.code}
      </code>
    )

  if (groups.strong !== undefined)
    return (
      <strong
        key={key}
        className="font-semibold text-[color:var(--faded-silver)]"
      >
        {groups.strong}
      </strong>
    )

  const emphasis = groups.emphasisStar ?? groups.emphasisUnderscore
  if (emphasis !== undefined)
    return (
      <em key={key} className="italic">
        {emphasis}
      </em>
    )

  if (groups.href !== undefined) {
    const external = /^https?:\/\//.test(groups.href)
    return (
      <Link
        key={key}
        href={groups.href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={LINK}
      >
        {groups.label}
      </Link>
    )
  }

  if (groups.url !== undefined)
    return (
      <Link
        key={key}
        href={raw}
        target="_blank"
        rel="noopener noreferrer"
        className={LINK}
      >
        {raw}
      </Link>
    )

  return (
    <a key={key} href={`mailto:${raw}`} className={LINK}>
      {raw}
    </a>
  )
}

const HEADING_CLASSES: Record<number, string> = {
  1: 'mt-10 mb-4 text-balance text-3xl font-bold tracking-tight text-[color:var(--ghost-white)] first:mt-0',
  2: 'mt-10 mb-3 text-balance text-2xl font-semibold tracking-tight text-[color:var(--ghost-white)] first:mt-0',
  3: 'mt-8 mb-2 text-lg font-semibold text-[color:var(--faded-silver)] first:mt-0',
  4: 'mt-6 mb-1 text-base font-semibold text-[color:var(--faded-silver)] first:mt-0',
  5: 'mt-4 mb-1 text-sm font-semibold uppercase tracking-wider text-[color:var(--ui-gray)] first:mt-0',
  6: 'mt-4 mb-1 text-sm font-semibold uppercase tracking-wider text-[color:var(--ui-gray)] first:mt-0'
}

/**
 * @param content       Raw markdown (frontmatter already stripped).
 * @param headingOffset Demote headings by N levels so a `#` in the body sits
 *                       under the page's own <h1>. Defaults to 1.
 */
export function Markdown({
  content,
  headingOffset = 1
}: {
  content: string
  headingOffset?: number
}): ReactNode {
  const lines = content.split('\n')
  const out: ReactNode[] = []
  let i = 0
  let key = 0

  while (i < lines.length) {
    const line = lines[i] ?? ''

    if (line.trim() === '') {
      i++
      continue
    }

    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) {
      out.push(
        <hr key={key++} className="my-8 border-[color:var(--subtle-gray)]" />
      )
      i++
      continue
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/)
    if (heading) {
      const level = Math.min(6, heading[1]!.length + headingOffset)
      const Tag = `h${level}` as 'h2'
      out.push(
        <Tag key={key++} className={HEADING_CLASSES[level]}>
          {renderInline(heading[2] ?? '', `h${key}`)}
        </Tag>
      )
      i++
      continue
    }

    if (/^\s*>\s?/.test(line)) {
      const quote: string[] = []
      while (i < lines.length && /^\s*>\s?/.test(lines[i] ?? '')) {
        quote.push((lines[i] ?? '').replace(/^\s*>\s?/, ''))
        i++
      }
      out.push(
        <blockquote
          key={key++}
          className="my-6 max-w-[38rem] border-l-2 border-[color:var(--polar-blue)] pl-4 italic text-[color:var(--ui-gray)]"
        >
          {renderInline(quote.join(' '), `q${key}`)}
        </blockquote>
      )
      continue
    }

    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length) {
        const l = lines[i] ?? ''
        const bullet = l.match(/^\s*[-*+]\s+(.*)$/)
        if (bullet) {
          items.push(bullet[1] ?? '')
          i++
          continue
        }
        if (
          l.trim() !== '' &&
          items.length > 0 &&
          !/^(#{1,6})\s+/.test(l) &&
          !/^\s*>\s?/.test(l) &&
          !/^\s*([-*_])\1{2,}\s*$/.test(l)
        ) {
          items[items.length - 1] = `${items[items.length - 1]} ${l.trim()}`
          i++
          continue
        }
        break
      }
      out.push(
        <ul
          key={key++}
          className="my-4 max-w-[38rem] space-y-2 text-[color:var(--ui-gray)]"
        >
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-2.5">
              <span className="mt-[calc((1lh-0.25rem)/2)] h-1 w-1 shrink-0 rounded-full bg-[color:var(--polar-blue)]" />
              <span>{renderInline(item, `li${key}:${idx}`)}</span>
            </li>
          ))}
        </ul>
      )
      continue
    }

    const para: string[] = []
    while (i < lines.length) {
      const l = lines[i] ?? ''
      if (
        l.trim() === '' ||
        /^(#{1,6})\s+/.test(l) ||
        /^\s*[-*+]\s+/.test(l) ||
        /^\s*>\s?/.test(l) ||
        /^\s*([-*_])\1{2,}\s*$/.test(l)
      )
        break
      para.push(l.trim())
      i++
    }
    out.push(
      <p
        key={key++}
        className="my-4 max-w-[38rem] text-pretty text-[color:var(--ui-gray)]"
      >
        {renderInline(para.join(' '), `p${key}`)}
      </p>
    )
  }

  return (
    <div className="text-[15px] leading-relaxed md:text-[17px] md:leading-[1.7]">
      {out}
    </div>
  )
}
