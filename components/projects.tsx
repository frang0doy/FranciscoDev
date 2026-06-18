'use client'

import { projects } from '@/lib/portfolio-data'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react'
import { useRef, useState } from 'react'
import { ArrowUpRight, Code2 } from 'lucide-react'

const AMBER = '#f97316'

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

  const project = projects[active]

  return (
    <section
      id="proyectos"
      style={{ background: '#080808', borderTop: '1px solid #1a1a1a' }}
    >
      {/* ── Desktop: pinned scroll ── */}
      <div
        ref={ref}
        className="hidden lg:block"
        style={{ height: `${projects.length * 100}vh`, position: 'relative' }}
      >
        <div style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'clip',
          display: 'flex',
          justifyContent: 'center',
        }}>
        <div style={{
          width: '100%',
          maxWidth: 1280,
          display: 'grid',
          gridTemplateColumns: '380px 1fr',
          height: '100vh',
          margin: '0 auto',
        }}>

          {/* ── Left panel ── */}
          <div style={{
            borderRight: '1px solid #1a1a1a',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            padding: '48px 32px',
            height: '100vh',
            overflow: 'visible',
          }}>
            <div>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: AMBER,
                marginBottom: 12,
              }}>
                ( Trabajo seleccionado )
              </p>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 64,
                fontWeight: 400,
                color: '#fff',
                lineHeight: 0.92,
                margin: '0 0 40px',
              }}>
                Proyectos.
              </h2>

              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {projects.map((p, i) => (
                  <li key={p.id} style={{
                    borderTop: '1px solid #1a1a1a',
                    padding: '14px 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    ...(i === projects.length - 1 ? { borderBottom: '1px solid #1a1a1a' } : {}),
                  }}>
                    <span style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 10,
                      color: i === active ? AMBER : '#2a2a2a',
                      letterSpacing: '0.1em',
                      minWidth: 22,
                      transition: 'color 0.3s',
                    }}>
                      {p.index}
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 20,
                      color: i === active ? '#fff' : '#2e2e2e',
                      lineHeight: 1,
                      flex: 1,
                      transition: 'color 0.3s',
                      letterSpacing: '0.02em',
                    }}>
                      {p.title}
                    </span>
                    {i === active && (
                      <motion.span
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: 9,
                          letterSpacing: '0.15em',
                          textTransform: 'uppercase',
                          color: AMBER,
                          border: `1px solid ${AMBER}`,
                          padding: '2px 8px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {p.category}
                      </motion.span>
                    )}
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: 24 }}>
                <div style={{ height: 1, background: '#1a1a1a', marginBottom: 8 }}>
                  <div style={{
                    height: '100%',
                    background: AMBER,
                    width: `${((active + 1) / projects.length) * 100}%`,
                    transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
                  }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, color: '#333', letterSpacing: '0.1em' }}>
                    {String(active + 1).padStart(2, '0')}
                  </span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, color: '#333', letterSpacing: '0.1em' }}>
                    {String(projects.length).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right panel: mockup image ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              style={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '32px',
                gap: 16,
                overflow: 'hidden',
              }}
            >
              {/* Mockup image */}
              <div style={{
                flex: '0 0 auto',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}>
                <img
                  src={project.image}
                  alt={`Mockup — ${project.title}`}
                  style={{
                    width: '100%',
                    maxHeight: '60vh',
                    objectFit: 'contain',
                    objectPosition: 'top',
                  }}
                />
              </div>

              {/* Project info */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id + '-info'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ flexShrink: 0 }}
                >
                  <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h3 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 26,
                        color: '#fff',
                        margin: '0 0 4px',
                        lineHeight: 1,
                      }}>
                        {project.title}
                      </h3>
                      <p style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 12,
                        lineHeight: 1.6,
                        color: '#555',
                        margin: '0 0 8px',
                      }}>
                        {project.description}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                        {project.tags.map(tag => (
                          <span key={tag} style={{
                            fontFamily: 'var(--font-body)', fontSize: 10,
                            letterSpacing: '0.1em', textTransform: 'uppercase',
                            color: '#444', border: '1px solid #1e1e1e', padding: '4px 10px',
                          }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex', alignItems: 'center', gap: 6,
                              fontFamily: 'var(--font-body)', fontSize: 10,
                              letterSpacing: '0.15em', textTransform: 'uppercase',
                              color: '#080808', background: AMBER, padding: '11px 20px',
                              transition: 'opacity 0.2s',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                          >
                            Ver proyecto <ArrowUpRight size={12} />
                          </a>
                        )}
                        {project.codeUrl && project.codeUrl !== '#' && (
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex', alignItems: 'center', gap: 6,
                              fontFamily: 'var(--font-body)', fontSize: 10,
                              letterSpacing: '0.15em', textTransform: 'uppercase',
                              color: '#555', border: '1px solid #2a2a2a', padding: '11px 20px',
                              transition: 'color 0.2s, border-color 0.2s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#555' }}
                            onMouseLeave={e => { e.currentTarget.style.color = '#555'; e.currentTarget.style.borderColor = '#2a2a2a' }}
                          >
                            <Code2 size={12} /> Código
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>
        </div>
      </div>

      {/* ── Mobile: stacked cards ── */}
      <div className="lg:hidden" style={{ padding: '80px 24px' }}>
        <div style={{ marginBottom: 48 }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: AMBER, marginBottom: 12 }}>
            ( Trabajo seleccionado )
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 52, color: '#fff', lineHeight: 0.92, margin: 0 }}>
            Proyectos.
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
          {projects.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
            >
              <div style={{ width: '100%', marginBottom: 20 }}>
                <img
                  src={p.image}
                  alt={`Mockup — ${p.title}`}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: AMBER }}>{p.category}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: '#fff', margin: '6px 0 8px' }}>{p.title}</h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#555', lineHeight: 1.6, marginBottom: 14 }}>{p.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{ fontFamily: 'var(--font-body)', fontSize: 10, color: '#444', border: '1px solid #1e1e1e', padding: '3px 10px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{tag}</span>
                ))}
              </div>
              {p.liveUrl && (
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: '#080808', background: AMBER, padding: '11px 20px',
                }}>
                  Ver proyecto <ArrowUpRight size={12} />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}