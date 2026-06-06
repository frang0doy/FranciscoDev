'use client'

import { Reveal } from './reveal'
import { Check } from 'lucide-react'

const offers = [
  'Prototipado y diseño UI/UX profesional',
  'Desarrollo completo Frontend y Backend',
  'Configuración de dominio y hosting',
  'Optimización SEO y rendimiento',
  'Mantenimiento y soporte continuo',
]

export function About() {
  return (
    <section className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-32">
            <p className="text-sm font-medium text-primary">Sobre mí</p>
            <h2 className="mt-3 text-balance text-3xl font-medium tracking-tight sm:text-4xl">
              Un servicio integral de desarrollo web, de principio a fin.
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              Ofrezco un servicio completo e integral, abarcando todos los pasos
              desde el prototipado inicial hasta la configuración de dominio y
              hosting. Trabajo con tecnologías modernas como React, Vue.js,
              Angular, .NET/C# y SQL Server para crear soluciones escalables,
              funcionales y de alto rendimiento.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="flex flex-col">
            {offers.map((offer, i) => (
              <li
                key={offer}
                className="flex items-center gap-4 border-b border-border py-5 first:border-t"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="size-4" />
                </span>
                <span className="text-lg tracking-tight">{offer}</span>
                <span className="ml-auto font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
