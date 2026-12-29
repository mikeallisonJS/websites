import { CSPostHogProvider } from '@mikeallisonjs/shared-react-components'
import { GeistSans } from 'geist/font/sans'

import type { ReactNode } from 'react'

import './global.css'

export const metadata = {
  title: 'SLTDNB'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <CSPostHogProvider>
      <html lang="en" className={GeistSans.variable}>
        <body className="bg-neutral-800 text-white selection:bg-teal-300 selection:text-neutral-900">
          <main>{children}</main>
        </body>
      </html>
    </CSPostHogProvider>
  )
}
