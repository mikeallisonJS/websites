import { DesktopNav } from './desktop-nav'
import { MobileNav } from './mobile-nav'

export default function Header() {
  return (
    <header className="bg-background/60 sticky top-0 z-50 w-full backdrop-blur-lg">
      <div className="relative mx-auto flex h-16 w-[90vw] items-center md:h-20">
        <DesktopNav />
        <MobileNav />
      </div>
    </header>
  )
}
