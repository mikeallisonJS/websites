import type { ReactNode } from 'react'

export function KdeWindow({
  id,
  title,
  children
}: {
  id?: string
  title: string
  children: ReactNode
}) {
  return (
    <div
      id={id}
      className="mx-auto flex w-full max-w-[80rem] flex-col overflow-hidden rounded-[6px] border border-[#3d4248] bg-[#232629] shadow-[0_8px_32px_rgba(0,0,0,0.55)] group-data-[mode=focused]/shell:min-h-0 group-data-[mode=focused]/shell:flex-1"
    >
      <div
        className="relative flex h-[30px] shrink-0 items-center px-2.5 font-mono text-xs"
        style={{
          background: 'linear-gradient(to bottom, #3b4045 0%, #31363b 100%)',
          borderBottom: '1px solid #2e3338'
        }}
      >
        <div className="flex gap-1.5">
          <span className="block h-3 w-3 cursor-default rounded-full bg-[#3d4248] transition-colors hover:bg-[#da4453]" />
          <span className="block h-3 w-3 cursor-default rounded-full bg-[#3d4248] transition-colors hover:bg-[#f67400]" />
          <span className="block h-3 w-3 cursor-default rounded-full bg-[#3d4248] transition-colors hover:bg-[#27ae60]" />
        </div>
        <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-[#a2acac]">
          {title}
        </span>
        <div className="w-12" />
      </div>

      <div className="flex flex-col overscroll-contain bg-[#232629] group-data-[mode=focused]/shell:min-h-0 group-data-[mode=focused]/shell:flex-1 group-data-[mode=focused]/shell:overflow-y-auto">
        <div className="my-auto">{children}</div>
      </div>
    </div>
  )
}
