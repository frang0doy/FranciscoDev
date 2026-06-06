'use client'

import { projects } from '@/lib/portfolio-data'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react'
import { useRef, useState } from 'react'
import { ArrowUpRight, Code2 } from 'lucide-react'

export function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(
      projects.length - 1,
      Math.floor(v * projects.length),
    )
    setActive(idx)
  })

  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const project = projects[active]

  return (
    <section id="proyectos" className="border-t border-border">
      {/* mobile heading */}
      <div className="mx-auto max-w-6xl px-6 pt-24 lg:pt-32">
        <p className="text-sm font-medium text-primary">Trabajo seleccionado</p>
        <h2 className="mt-3 max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-5xl">
          Proyectos que combinan diseño e ingeniería.
        </h2>
      </div>

      {/* pinned scroll experience (desktop) */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `${projects.length * 90}vh` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-12 gap-12 px-6">
            {/* left: index list */}
            <div className="col-span-5 flex flex-col justify-center">
              <ul className="flex flex-col gap-1">
                {projects.map((p, i) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      className="group flex w-full items-baseline gap-4 py-2 text-left"
                    >
                      <span
                        className={`font-mono text-xs transition-colors ${
                          i === active ? 'text-primary' : 'text-muted-foreground/50'
                        }`}
                      >
                        {p.index}
                      </span>
                      <span
                        className={`text-2xl font-medium tracking-tight transition-all duration-300 ${
                          i === active
                            ? 'translate-x-0 text-foreground'
                            : 'text-muted-foreground/40'
                        }`}
                      >
                        {p.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-10 h-px w-full bg-border">
                <motion.div
                  style={{ width: progressWidth }}
                  className="h-px bg-primary"
                />
              </div>
            </div>

            {/* right: active detail */}
            <div className="col-span-7 flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full"
                >
                  <ProjectVisual index={active} title={project.title} />
                  <div className="mt-8">
                    <span className="text-xs uppercase tracking-widest text-primary">
                      {project.category}
                    </span>
                    <h3 className="mt-3 text-3xl font-medium tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 flex gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                        >
                          Ver proyecto
                          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      )}
                      {project.codeUrl && (
                        <a
                          href={project.codeUrl}
                          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
                        >
                          <Code2 className="size-4" />
                          Código
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* mobile stacked cards */}
      <div className="mx-auto max-w-6xl px-6 py-16 lg:hidden">
        <div className="flex flex-col gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              <ProjectVisual index={i} title={p.title} compact />
              <div className="p-6">
                <span className="text-xs uppercase tracking-widest text-primary">
                  {p.category}
                </span>
                <h3 className="mt-2 text-xl font-medium tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-3">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
                    >
                      Ver proyecto
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                  {p.codeUrl && (
                    <a
                      href={p.codeUrl}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium"
                    >
                      <Code2 className="size-4" />
                      Código
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectVisual({
  index,
  title,
  compact = false,
}: {
  index: number
  title: string
  compact?: boolean
}) {
  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary ${
        compact ? 'aspect-[16/10]' : 'aspect-[16/10]'
      }`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* faux browser window */}
      <div className="relative w-[78%] overflow-hidden rounded-lg border border-border bg-card shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
        </div>
        <div className="space-y-2 p-4">
          <div className="h-2 w-1/3 rounded-full bg-primary/70" />
          <div className="h-2 w-2/3 rounded-full bg-border" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="h-10 rounded bg-secondary" />
            <div className="h-10 rounded bg-secondary" />
            <div className="h-10 rounded bg-secondary" />
          </div>
          <div className="h-2 w-1/2 rounded-full bg-border" />
        </div>
      </div>
      <span className="absolute bottom-3 right-4 font-mono text-xs text-muted-foreground">
        {String(index + 1).padStart(2, '0')} — {title}
      </span>
    </div>
  )
}
