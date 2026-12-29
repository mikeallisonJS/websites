'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import type { ReactNode } from 'react'

export function NavLink({
  href,
  children
}: {
  href: string
  children: ReactNode
}) {
  const current = usePathname() === href
  return (
    <Link
      href={href}
      aria-current={current ? 'page' : undefined}
      className="nav-link py-2 tracking-wide"
    >
      {children}
    </Link>
  )
}
