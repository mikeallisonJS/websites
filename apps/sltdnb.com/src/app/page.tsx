import {
  PageContainer,
  PastEvents
} from '@mikeallisonjs/shared-react-components'
import Image from 'next/image'

const images = [
  'sltdnb-25-7.png',
  'sltdnb-25-5.png',
  'sltdnb-24-6.png',
  'sltdnb-24-1.png',
  'sltdnb-23-12.png',
  'sltdnb-23-9.png',
  'sltdnb-23-7.png',
  'sltdnb-23-5.png',
  'uv-23-2.png',
  'uv-23-1.png',
  'uv-22-12.png',
  'uv-22-9.png',
  'uv-22-8.png',
  'uv-22-7.png',
  'uv-22-5.png',
  'uv-22-4.png',
  'uv-22-3.png',
  'eventhorizon.jpeg',
  'uv-22-2.png',
  'uv-22-1.png',
  'uv-21-12.png',
  'welcomehome.png'
]

export default function Index() {
  return (
    <PageContainer>
      <Image
        src="/images/sltdnb-v.svg"
        alt="SLT DNB"
        id="logo"
        width={565}
        height={645}
        className="mx-auto h-auto max-h-[52svh] w-auto max-w-full"
        priority
      />
      <h1 className="mt-3 mb-10 text-center text-3xl text-balance sm:text-4xl md:mb-14">
        South Lake Tahoe Drum & Bass
      </h1>
      <PastEvents images={images} />
    </PageContainer>
  )
}
