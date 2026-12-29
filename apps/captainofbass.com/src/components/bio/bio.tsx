'use client'

import { usePathname } from 'next/navigation'

import { GlassContainer } from '../glassContainer'

export default function Bio() {
  const path = usePathname()
  return (
    <GlassContainer className="max-w-3xl">
      {path === '/epk' && (
        <h2 className="mb-3 text-2xl font-semibold tracking-tight">Bio</h2>
      )}
      <p className="text-left text-pretty">
        Since the late 90s Mike Allison has been a staple in the Electronic
        Music scene as a DJ, producer, promoter and supporter. After 20+ years
        in the Southeast, he is now bringing his signature sounds to the West
        Coast under the name Captain. As a founder and resident of both SLTDNB
        and Ultraviolet, he has brought a new following and celebration of Drum
        and Bass to South Lake Tahoe.
      </p>
    </GlassContainer>
  )
}
