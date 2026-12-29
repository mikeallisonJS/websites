import {
  IconBrandAlgolia,
  IconBrandAngular,
  IconBrandApple,
  IconBrandAws,
  IconBrandCSharp,
  IconBrandDocker,
  IconBrandGithub,
  IconBrandGoogle,
  IconBrandGraphql,
  IconBrandGumroad,
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandNpm,
  IconBrandPhp,
  IconBrandPython,
  IconBrandReact,
  IconBrandTerraform,
  IconBrandTypescript,
  IconBrandVercel,
  IconBrandWindows,
  IconBrandWordpress,
  IconCoffee,
  IconDatabase,
  IconDiamond,
  IconExternalLink,
  IconFlame
} from '@tabler/icons-react'
import Image from 'next/image'
import Link from 'next/link'

import { projects, type ProjectData } from '@/lib/agent/projects'
import { stackLabel } from '@/lib/stack-labels'

import type { ComponentType } from 'react'

const iconMap: Record<string, ComponentType<{ size?: number }>> = {
  BrandAlgolia: IconBrandAlgolia,
  BrandAngular: IconBrandAngular,
  BrandApple: IconBrandApple,
  BrandAws: IconBrandAws,
  BrandCsharp: IconBrandCSharp,
  BrandDocker: IconBrandDocker,
  BrandGithub: IconBrandGithub,
  BrandGoogle: IconBrandGoogle,
  BrandGraphql: IconBrandGraphql,
  BrandGumroad: IconBrandGumroad,
  BrandNextjs: IconBrandNextjs,
  BrandNodejs: IconBrandNodejs,
  BrandNpm: IconBrandNpm,
  BrandPhp: IconBrandPhp,
  BrandPython: IconBrandPython,
  BrandReact: IconBrandReact,
  BrandTerraform: IconBrandTerraform,
  BrandTypescript: IconBrandTypescript,
  BrandVercel: IconBrandVercel,
  BrandWindows: IconBrandWindows,
  BrandWordpress: IconBrandWordpress,
  Coffee: IconCoffee,
  Database: IconDatabase,
  Diamond: IconDiamond,
  Hono: IconFlame
}

function StackIcons({ stack }: { stack: string[] }) {
  return (
    <>
      {stack.map((name) => {
        const Icon = iconMap[name]
        if (!Icon) return null
        const label = stackLabel(name)
        return (
          <span key={name} role="img" aria-label={label} title={label}>
            <Icon size={18} />
          </span>
        )
      })}
    </>
  )
}

function ProjectLinks({ project }: { project: ProjectData }) {
  return (
    <>
      {project.websiteUrl && (
        <Link
          href={project.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit the ${project.title} site (opens in a new tab)`}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-[color:var(--spring-green)] px-4 py-2 font-mono text-xs font-medium text-white shadow-[0_0_20px_-4px_rgba(8,135,43,0.6)] transition-[filter] hover:brightness-110"
        >
          <IconExternalLink size={14} />
          visit
        </Link>
      )}
      {project.githubUrl && (
        <Link
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#3d4248] bg-black/50 px-4 py-2 font-mono text-xs font-medium text-[color:var(--polar-blue)] transition-colors hover:border-[color:var(--polar-blue)]/60"
        >
          <IconBrandGithub size={14} />
          source
        </Link>
      )}
    </>
  )
}

function ProjectCard({ project }: { project: ProjectData }) {
  const hasLinks = Boolean(project.websiteUrl ?? project.githubUrl)
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-[#3d4248] bg-[#1e2226] shadow-md transition-[border-color,box-shadow] duration-300 hover:border-[#3daee9]/40 hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e2226] via-[#1e2226]/10 to-transparent opacity-80" />

        {hasLinks && (
          <div className="pointer-events-none absolute inset-0 hidden items-center justify-center gap-3 bg-[color:var(--deep-space)]/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 [@media(hover:hover)]:flex">
            <ProjectLinks project={project} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-[color:var(--ghost-white)]">
            {project.title}
          </h3>
          <div className="flex shrink-0 items-center gap-1.5 text-[color:var(--ui-gray)]">
            <StackIcons stack={project.stack} />
          </div>
        </div>
        <p className="text-pretty text-sm leading-relaxed text-[color:var(--ui-gray)]">
          {project.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#3d4248] bg-white/[0.03] px-2.5 py-0.5 font-mono text-xs text-[color:var(--cosmic-violet)]"
            >
              {tag}
            </span>
          ))}
        </div>
        {hasLinks && (
          <div className="flex flex-wrap gap-2 pt-1 [@media(hover:hover)]:hidden">
            <ProjectLinks project={project} />
          </div>
        )}
      </div>
    </article>
  )
}

export function Portfolio() {
  return (
    <div className="container mx-auto max-w-7xl px-4 md:px-6">
      <h2 className="sr-only">Portfolio</h2>
      <header className="mb-6 flex flex-col items-start gap-3">
        <p className="max-w-2xl text-base text-[color:var(--ui-gray)] md:text-lg">
          A selection of professional and personal projects shipped over the
          years.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  )
}
