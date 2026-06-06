'use client'

import { services } from '@/lib/portfolio-data'
import { Reveal } from './reveal'

export function Services() {
  return (
    <section id="servicios" className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div>
            <p className="text-sm font-medium text-primary">Qué hago</p>
            <h2 className="mt-3 max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-5xl">
              Un servicio completo, del prototipo al despliegue.
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.08}>
              <article className="group h-full bg-card p-8 transition-colors hover:bg-secondary">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-primary">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <h3 className="mt-6 text-xl font-medium tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
