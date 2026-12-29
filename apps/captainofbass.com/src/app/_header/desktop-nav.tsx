import Image from 'next/image'
import Link from 'next/link'

import { NavLink } from './nav-link'

export function DesktopNav() {
  return (
    <div className="hidden w-full md:flex">
      <Link
        href="/"
        className="mr-auto flex items-center transition-opacity hover:opacity-75"
      >
        <Image
          className="logo"
          src="/images/cpt-border.png"
          alt="Captain, home"
          height={64}
          width={218}
          priority
        />
      </Link>
      <nav className="flex items-center justify-end gap-4 text-sm lg:gap-6">
        <NavLink href="/">HOME</NavLink>
        <NavLink href="/music">MUSIC</NavLink>
        <NavLink href="/links">LINKS</NavLink>
        <Link
          href="https://captainssounds.com"
          target="_blank"
          className="nav-link py-2 tracking-wide"
        >
          STORE
        </Link>
      </nav>
    </div>
  )
}
