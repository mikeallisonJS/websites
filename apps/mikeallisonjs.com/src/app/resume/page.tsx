import { notFound } from 'next/navigation'

import { ContentPage } from '@/components/content-page'
import { JsonLd } from '@/components/structured-data'
import { getResume } from '@/lib/content'
import { Markdown } from '@/lib/markdown'
import { breadcrumbSchema, personSchema } from '@/lib/schema'
import { site } from '@/lib/site'

import type { Metadata } from 'next'

function withoutLeadingHeading(body: string) {
  return body.replace(/^#\s+.*\n+/, '')
}

export const metadata: Metadata = {
  title: 'Resume',
  description: `The full resume / CV of ${site.author}, ${site.jobTitle} — skills, career history, certifications, and education.`,
  alternates: { canonical: '/resume' }
}

export default async function ResumePage() {
  const resume = await getResume()
  if (!resume) notFound()

  return (
    <>
      <JsonLd data={personSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Resume', path: '/resume' }
        ])}
      />
      <ContentPage
        current="/resume"
        eyebrow={resume.name}
        title="Resume"
        lead={resume.focus ?? resume.title}
      >
        <Markdown
          content={withoutLeadingHeading(resume.body)}
          headingOffset={0}
        />
      </ContentPage>
    </>
  )
}
