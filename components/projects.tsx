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
    const idx = Math.min(projects.length - 1, Math.floor(v * projects.length))
    setActive(idx)
  })

  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const project = projects[active]

  return (
    <section id="proyectos" className="border-t border-border">
      {/* heading */}
      <div className="mx-auto max-w-6xl px-6 pt-24 lg:pt-32">
        <p className="text-sm font-medium text-primary">Trabajo seleccionado</p>
        <h2 className="mt-3 max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-5xl">
          Proyectos que combinan diseño e ingeniería.
        </h2>
      </div>

      {/* pinned scroll experience (desktop) */}
      <div
        ref={ref}
        className="relative hidden lg:block"
        style={{ height: `${projects.length * 100}vh` }}
      >
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-12 items-center gap-12 px-6">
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
                          i === active
                            ? 'text-primary'
                            : 'text-muted-foreground/50'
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
            <div className="col-span-7 flex max-h-[88vh] flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col"
                >
                  <ProjectVisual
                    image={project.image}
                    mobileImage={project.mobileImage}
                    title={project.title}
                  />
                  <div className="mt-5">
                    <span className="text-xs uppercase tracking-widest text-primary">
                      {project.category}
                    </span>
                    <h3 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                        >
                          Ver proyecto
                          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      )}
                      {project.codeUrl && project.codeUrl !== '#' && (
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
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
              <ProjectVisual image={p.image} mobileImage={p.mobileImage} title={p.title} compact />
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
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
                    >
                      Ver proyecto
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                  {p.codeUrl && p.codeUrl !== '#' && (
                    <a
                      href={p.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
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
  image,
  mobileImage,
  title,
  compact = false,
}: {
  image: string
  mobileImage?: string
  title: string
  compact?: boolean
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-border bg-secondary ${
        compact ? 'aspect-[16/11]' : 'aspect-[16/10] max-h-[48vh]'
      }`}
    >
      {/* fondo de cuadrícula sutil */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* marco de navegador (escritorio) — dimensionado por la altura del rectángulo */}
      <div
        className={`absolute top-1/2 flex -translate-y-1/2 flex-col overflow-hidden rounded-lg border border-border bg-card shadow-lg ${
          mobileImage
            ? 'left-[3%] h-[88%] aspect-[3/2]'
            : 'left-1/2 h-[92%] -translate-x-1/2 aspect-[16/11]'
        }`}
      >
        <div className="flex shrink-0 items-center gap-1.5 border-b border-border bg-secondary px-3 py-2">
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
        </div>
        <img
          src={image || '/placeholder.svg'}
          alt={`Vista de escritorio del proyecto ${title}`}
          className="min-h-0 w-full flex-1 object-cover object-top"
        />
      </div>

      {/* marco de móvil (solo si hay mobileImage) — también por altura */}
      {mobileImage && (
        <div className="absolute bottom-[6%] right-[2%] flex h-[82%] aspect-[1/2] flex-col overflow-hidden rounded-2xl border-2 border-border bg-card shadow-xl">
          <div className="flex shrink-0 justify-center py-1.5">
            <span className="h-1 w-10 rounded-full bg-border" />
          </div>
          <img
            src={mobileImage || '/placeholder.svg'}
            alt={`Vista móvil del proyecto ${title}`}
            className="min-h-0 w-full flex-1 object-cover object-top"
          />
        </div>
      )}
    </div>
  )
}