'use client'

import {
  IconBrandGithub,
  IconFolder,
  IconLayoutList,
  IconMail,
  IconMaximize,
  IconTerminal2
} from '@tabler/icons-react'
import { useEffect, useState } from 'react'

import type { Section } from './desktop-shell'

const tasks: {
  id: Section
  label: string
  Icon: React.ComponentType<{ size?: number; className?: string }>
}[] = [
  { id: 'agent', label: 'Agent', Icon: IconTerminal2 },
  { id: 'portfolio', label: 'Portfolio', Icon: IconFolder },
  { id: 'contact', label: 'Contact', Icon: IconMail }
]

function Clock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        })
      )
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="whitespace-nowrap font-mono text-xs tabular-nums text-[#7f8c8d] max-[379px]:hidden">
      {time}
    </span>
  )
}

export function KdePanel({
  mode,
  active,
  onModeChange,
  onNavigate
}: {
  mode: 'focused' | 'scroll'
  active: Section
  onModeChange: (m: 'focused' | 'scroll') => void
  onNavigate: (s: Section) => void
}) {
  return (
    <nav
      aria-label="Desktop"
      className="fixed left-0 right-0 top-0 z-50 flex h-[42px] shrink-0 items-center gap-0.5 border-b border-[#2d3136] bg-[#1b1e20] px-2"
    >
      <button
        type="button"
        onClick={() => onNavigate('agent')}
        className="flex h-9 items-center rounded px-1 text-sm font-semibold tracking-tight transition-colors hover:bg-white/[0.06] sm:text-base"
      >
        <span style={{ color: '#8dd6ff' }}>mikeallison</span>
        <span style={{ color: '#5fed83' }}>JS</span>
      </button>

      <div className="mx-1.5 h-5 w-px bg-[#3d4248]" />

      {tasks.map(({ id, label, Icon }) => {
        const isActive = mode === 'focused' && active === id
        return (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
            className={`flex h-9 min-w-9 items-center justify-center gap-1.5 rounded px-2.5 text-xs transition-colors sm:h-8 ${
              isActive
                ? 'bg-white/[0.12] text-[#eff0f1]'
                : 'text-[#bdc3c7] hover:bg-white/[0.06] hover:text-[#eff0f1]'
            }`}
          >
            <Icon size={15} className="shrink-0 text-[#3daee9]" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        )
      })}

      <div className="ml-auto flex items-center gap-1.5 pr-1">
        <button
          type="button"
          onClick={() =>
            onModeChange(mode === 'focused' ? 'scroll' : 'focused')
          }
          aria-label={
            mode === 'focused'
              ? 'Switch to scroll view'
              : 'Switch to focused view'
          }
          title={
            mode === 'focused'
              ? 'Switch to scroll view'
              : 'Switch to focused view'
          }
          className="flex h-8 w-8 items-center justify-center rounded text-[#9aa4a5] transition-colors hover:bg-white/[0.06] hover:text-[#eff0f1]"
        >
          {mode === 'focused' ? (
            <IconLayoutList size={15} />
          ) : (
            <IconMaximize size={15} />
          )}
        </button>

        <div className="h-5 w-px bg-[#3d4248]" />

        <a
          href="https://github.com/mikeallisonJS"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-8 w-8 items-center justify-center rounded text-[#9aa4a5] transition-colors hover:bg-white/[0.06] hover:text-[#eff0f1]"
          aria-label="GitHub"
        >
          <IconBrandGithub size={16} />
        </a>
        <Clock />
      </div>
    </nav>
  )
}
