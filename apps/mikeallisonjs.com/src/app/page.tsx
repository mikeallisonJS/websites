import { IconArrowRight, IconBrandGithub } from '@tabler/icons-react'
import Link from 'next/link'
import { Suspense } from 'react'

import { BrowserWindow } from '@/components/browser-window'
import { DesktopShell } from '@/components/desktop-shell'
import { Hero } from '@/components/hero'
import { KdeWindow } from '@/components/kde-window'
import { Portfolio } from '@/components/portfolio'
import { SiteFooter } from '@/components/site-footer'
import { JsonLd } from '@/components/structured-data'
import { personSchema, profilePageSchema, websiteSchema } from '@/lib/schema'
import { site } from '@/lib/site'

export default function Page() {
  return (
    <>
      <JsonLd data={[personSchema(), websiteSchema(), profilePageSchema()]} />

      <CrawlerSummary />

      <Suspense fallback={null}>
        <DesktopShell
          agent={<Hero />}
          portfolio={
            <BrowserWindow
              title="Portfolio"
              url="mikeallisonjs.com/#portfolio"
              contentClassName="overscroll-contain group-data-[mode=focused]/shell:min-h-0 group-data-[mode=focused]/shell:flex-1 group-data-[mode=focused]/shell:overflow-y-auto"
            >
              <div className="pb-10 pt-5 md:pb-14 md:pt-7">
                <Portfolio />
              </div>
            </BrowserWindow>
          }
          contact={
            <KdeWindow title="Contact">
              <div className="py-10 md:py-14">
                <ContactSection />
              </div>
            </KdeWindow>
          }
        />
      </Suspense>

      <SiteFooter />
    </>
  )
}

function CrawlerSummary() {
  return (
    <section className="sr-only">
      <h1>
        {site.author} — {site.jobTitle}
      </h1>
      <p>{site.description}</p>
    </section>
  )
}

function ContactSection() {
  return (
    <div className="container mx-auto max-w-4xl px-4 md:px-6">
      <div className="flex flex-col items-start gap-6">
        <h2 className="text-balance text-4xl font-semibold tracking-tight text-[#eff0f1] sm:text-5xl md:text-6xl">
          Have a project in mind?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-[#9aa4a5] md:text-lg">
          Shoot me an email — I respond to every serious inquiry.
        </p>

        <Link
          href="mailto:dj.mikeallison@gmail.com"
          className="group mt-4 flex w-full max-w-2xl items-center justify-between gap-3 rounded-[6px] border border-[#3d4248] bg-[#1b1e20] px-4 py-6 font-mono text-[clamp(0.8125rem,3.6vw,1.5rem)] transition-colors hover:border-[#3daee9]/50 hover:bg-[#1e2326] sm:gap-4 sm:px-7 sm:py-8"
        >
          <span className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="text-[color:var(--neon-green)]">$</span>
            <span className="hidden text-[#9aa4a5] sm:inline">mailto</span>
            <span className="truncate text-[#3daee9] underline-offset-4 group-hover:underline">
              dj.mikeallison@gmail.com
            </span>
          </span>
          <IconArrowRight
            size={20}
            className="shrink-0 text-[#3daee9] transition-transform group-hover:translate-x-1"
          />
        </Link>

        <div className="mt-2 flex items-center gap-3">
          <Link
            href="https://github.com/mikeallisonJS"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[#3d4248] bg-white/[0.03] px-4 py-2 font-mono text-xs text-[#3daee9] transition-colors hover:border-[#3daee9]/50 hover:bg-white/[0.06]"
          >
            <IconBrandGithub size={16} />
            github
          </Link>
        </div>
      </div>
    </div>
  )
}
