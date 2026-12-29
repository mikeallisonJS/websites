import { IconArrowLeft } from '@tabler/icons-react'
import Link from 'next/link'

import { SiteFooter } from '@/components/site-footer'
import { nav } from '@/lib/site'

import type { ReactNode } from 'react'

/**
 * Shared chrome for the statically-rendered content pages. Provides a real
 * document structure — header nav, a single <h1>, a <main> landmark, and the
 * footer — so each page reads as a clean, self-contained document to crawlers
 * while staying on-brand with the homepage's terminal aesthetic.
 */
export function ContentPage({
  title,
  lead,
  eyebrow,
  breadcrumb,
  current,
  children
}: {
  title: string
  lead?: ReactNode
  eyebrow?: string
  breadcrumb?: { href: string; label: string }
  current?: (typeof nav)[number]['href']
  children: ReactNode
}) {
  return (
    <div className="print-page flex min-h-dvh flex-col bg-[color:var(--deep-space)]">
      <header className="print-hidden sticky top-0 z-50 w-full border-b border-[color:var(--subtle-gray)] bg-[color:var(--deep-space)]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl flex-col px-6 pt-2 sm:h-14 sm:flex-row sm:items-center sm:pt-0">
          <Link
            href="/"
            className="-ml-1 mr-auto rounded px-1 py-1 text-lg font-semibold tracking-tight transition-opacity hover:opacity-80"
          >
            <span className="text-[color:var(--polar-blue)]">mikeallison</span>
            <span className="text-[color:var(--neon-green)]">JS</span>
          </Link>
          <nav
            aria-label="Primary"
            className="-mx-1 flex items-center justify-between text-sm min-[360px]:-mx-2 sm:-mr-3 sm:ml-0 sm:justify-start sm:gap-1"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.href === current ? 'page' : undefined}
                className="rounded-md px-1 py-2.5 font-mono text-xs min-[360px]:px-2 text-[color:var(--ui-gray)] transition-colors hover:bg-white/[0.04] hover:text-[color:var(--polar-blue)] aria-[current=page]:text-[color:var(--ghost-white)] sm:px-3 sm:py-1.5 sm:aria-[current=page]:bg-white/[0.06]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10 md:py-16">
        {breadcrumb && (
          <Link
            href={breadcrumb.href}
            className="print-hidden -my-2 mb-4 inline-flex items-center gap-1.5 py-2 font-mono text-xs text-[color:var(--ui-gray)] transition-colors hover:text-[color:var(--polar-blue)]"
          >
            <IconArrowLeft size={14} />
            {breadcrumb.label}
          </Link>
        )}

        <header className="mb-10">
          {eyebrow && (
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[color:var(--polar-blue)]">
              {eyebrow}
            </p>
          )}
          <h1 className="text-balance text-4xl font-bold tracking-tight text-[color:var(--ghost-white)] md:text-5xl">
            {title}
          </h1>
          {lead && (
            <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-[color:var(--ui-gray)]">
              {lead}
            </p>
          )}
        </header>

        {children}
      </main>

      <SiteFooter />
    </div>
  )
}
