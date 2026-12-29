'use client'

import { PageContainer } from '@mikeallisonjs/shared-react-components'
import Link from 'next/link'

import Bio from '@/components/bio/bio'
import { GlassContainer } from '@/components/glassContainer'

const testimonials = [
  { quote: 'Clever with a touch of amazing', by: 'CM (Promoter)' },
  {
    quote: 'When passion and precision destroy the ideology of genres',
    by: 'TM (Attendee)'
  },
  { quote: 'Untz untz womp womp', by: 'HK (Industry Insider & Promoter)' },
  { quote: 'This is like the first time I took MDMA', by: '(Attendee)' }
]

export default function Epk() {
  return (
    <PageContainer className="gap-4">
      <h1 className="sr-only">Electronic Press Kit</h1>
      <Bio />
      <GlassContainer className="max-w-2xl">
        <h2 className="mb-3 text-2xl font-semibold tracking-tight">
          Testimonials
        </h2>
        <div className="flex flex-col gap-4">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.quote}>
              <blockquote className="text-lg text-balance">
                &quot;{testimonial.quote}&quot;
              </blockquote>
              <figcaption className="text-sm">- {testimonial.by}</figcaption>
            </figure>
          ))}
        </div>
      </GlassContainer>
      <GlassContainer className="max-w-2xl">
        <h2 className="mb-3 text-2xl font-semibold tracking-tight">Media</h2>
        <div>
          <Link href="/assets/captain-media.zip" className="prose-link">
            Media files (logo/pic) 1.76 MB
          </Link>
        </div>
        <div className="mt-2">
          <Link
            href="assets/captain-technical-rider.pdf"
            className="prose-link"
          >
            Technical / Performance Rider 358 KB
          </Link>
        </div>
      </GlassContainer>
      <GlassContainer className="max-w-2xl">
        <h2 className="mb-3 text-2xl font-semibold tracking-tight">
          Inquiries
        </h2>
        Email:&nbsp;
        <Link
          href="mailto:booking@captainofbass.com"
          className="prose-link break-all"
        >
          booking&#64;captainofbass.com
        </Link>
      </GlassContainer>
    </PageContainer>
  )
}
