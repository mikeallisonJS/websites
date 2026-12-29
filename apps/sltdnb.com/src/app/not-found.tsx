import { PageContainer } from '@mikeallisonjs/shared-react-components'
import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: '404',
  robots: { index: false }
}

export default function NotFound() {
  return (
    <PageContainer className="min-h-[80svh] gap-6">
      <Link href="/" className="block w-full rounded-lg">
        <Image
          src="/images/sltdnb-v.svg"
          alt="SLT DNB, home"
          width={565}
          height={645}
          className="mx-auto h-auto max-h-[40svh] w-auto max-w-full"
          priority
        />
      </Link>
      <h1 className="text-3xl sm:text-4xl">404</h1>
      <p>This page could not be found.</p>
    </PageContainer>
  )
}
