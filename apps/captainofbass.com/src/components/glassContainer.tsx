import { cn } from '@mikeallisonjs/ui/lib/utils'

import type { ReactNode } from 'react'

type GlassContainerProps = {
  children: ReactNode
  className?: string
}

export function GlassContainer({ children, className }: GlassContainerProps) {
  return (
    <div
      className={cn(
        'bg-background/50 mx-auto w-full rounded-lg p-5 backdrop-blur-md md:p-8',
        className
      )}
    >
      {children}
    </div>
  )
}
