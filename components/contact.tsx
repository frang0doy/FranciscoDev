'use client'

import { Reveal } from './reveal'
import { ArrowUpRight } from 'lucide-react'

export function Contact() {
  return (
    <section
      id="contacto"
      className="border-t border-border px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl text-center">
        <Reveal>
          <p className="text-sm font-medium text-primary">Contacto</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-balance text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            ¿Tienes un proyecto en mente?{' '}
            <span className="font-serif italic text-primary">Hablemos.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Estoy disponible para colaborar en nuevos proyectos. Cuéntame qué
            necesitas y te respondo lo antes posible.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col flex-wrap items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto: franciscogodoy_@hotmail.com"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-base font-medium text-background transition-opacity hover:opacity-90"
            >
              Contacta conmigo
              <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="mailto: franciscogodoy_@hotmail.com"
              className="text-base text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
            >
               franciscogodoy_@hotmail.com
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} — Desarrollado por Francisco Godoy
        </p>
        <div className="flex items-center gap-6 text-sm">
          <a
            href="https://github.com/frang0doy"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="#"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href="#inicio"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Volver arriba
          </a>
        </div>
      </div>
    </footer>
  )
}
