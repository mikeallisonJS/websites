import { ContentPage } from '@/components/content-page'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404',
  robots: { index: false }
}

export default function NotFound() {
  return (
    <ContentPage title="404" lead="This page could not be found.">
      {null}
    </ContentPage>
  )
}
