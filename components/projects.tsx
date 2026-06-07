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
          display: 'grid',
          gridTemplateColumns: '420px 1fr',
          overflow: 'clip',
        }}>

          {/* ── Left panel ── */}
          <div style={{
            borderRight: '1px solid #1a1a1a',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '48px 40px',
            height: '100vh',
            overflow: 'visible',
          }}>
            {/* Header */}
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

              {/* Project list */}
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
            </div>

            {/* Bottom: progress + CTAs */}
            <div>
              {/* Progress */}
              <div style={{ marginBottom: 20 }}>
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

          {/* ── Right panel: full mockup ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
              style={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '40px 48px',
                gap: 20,
                overflow: 'hidden',
              }}
            >
              {/* Mockup visual — fills available space */}
              <div style={{
                position: 'relative',
                flex: '1 1 0',
                minHeight: 0,
                background: '#0d0d0d',
                border: '1px solid #1a1a1a',
                borderRadius: 4,
                overflow: 'hidden',
              }}>
                {/* Grid bg */}
                <div aria-hidden style={{
                  position: 'absolute', inset: 0, opacity: 0.025,
                  backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }} />

                {/* Live tag */}
                <div style={{
                  position: 'absolute', top: 14, right: 16, zIndex: 2,
                  fontFamily: 'var(--font-body)', fontSize: 10,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: AMBER,
                }}>
                  Live ↗
                </div>

                {/* Desktop browser */}
                <div style={{
                  position: 'absolute',
                  top: '50%', transform: 'translateY(-50%)',
                  left: project.mobileImage ? '3%' : '50%',
                  ...(project.mobileImage ? {} : { transform: 'translate(-50%,-50%)' }),
                  width: project.mobileImage ? '72%' : '86%',
                  height: '82%',
                  background: '#111',
                  border: '1px solid #2a2a2a',
                  borderRadius: 6,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 24px 64px rgba(0,0,0,0.7)',
                }}>
                  <div style={{
                    height: 26, background: '#1a1a1a',
                    borderBottom: '1px solid #2a2a2a',
                    display: 'flex', alignItems: 'center', gap: 5,
                    padding: '0 10px', flexShrink: 0,
                  }}>
                    {[0,1,2].map(i => (
                      <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: '#2a2a2a' }} />
                    ))}
                  </div>
                  <img
                    src={project.image}
                    alt={`Desktop — ${project.title}`}
                    style={{ width: '100%', flex: 1, objectFit: 'cover', objectPosition: 'top' }}
                  />
                </div>

                {/* Mobile browser */}
                {project.mobileImage && (
                  <div style={{
                    position: 'absolute',
                    bottom: '6%', right: '2%',
                    width: '18%',
                    aspectRatio: '9/18',
                    background: '#111',
                    border: '2px solid #2a2a2a',
                    borderRadius: 14,
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 16px 40px rgba(0,0,0,0.8)',
                  }}>
                    <div style={{
                      height: 14, background: '#1a1a1a',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <span style={{ width: 22, height: 3, borderRadius: 2, background: '#2a2a2a' }} />
                    </div>
                    <img
                      src={project.mobileImage}
                      alt={`Mobile — ${project.title}`}
                      style={{ width: '100%', flex: 1, objectFit: 'cover', objectPosition: 'top' }}
                    />
                  </div>
                )}
              </div>

              {/* Project info below mockup */}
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
                    {/* Title + description */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h3 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 28,
                        color: '#fff',
                        margin: '0 0 6px',
                        lineHeight: 1,
                      }}>
                        {project.title}
                      </h3>
                      <p style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 13,
                        lineHeight: 1.6,
                        color: '#555',
                        margin: '0 0 12px',
                      }}>
                        {project.description}
                      </p>
                      {/* Tags */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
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
                      {/* CTA */}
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
              {/* Mockup */}
              <div style={{
                position: 'relative', width: '100%', aspectRatio: '16/10',
                background: '#0d0d0d', border: '1px solid #1a1a1a',
                borderRadius: 4, overflow: 'hidden', marginBottom: 20,
              }}>
                <div style={{
                  position: 'absolute', top: '50%', transform: 'translateY(-50%)',
                  left: p.mobileImage ? '3%' : '50%',
                  ...(p.mobileImage ? {} : { transform: 'translate(-50%,-50%)' }),
                  width: p.mobileImage ? '72%' : '86%', height: '82%',
                  background: '#111', border: '1px solid #2a2a2a',
                  borderRadius: 4, overflow: 'hidden',
                  display: 'flex', flexDirection: 'column',
                }}>
                  <div style={{ height: 22, background: '#1a1a1a', borderBottom: '1px solid #2a2a2a', display: 'flex', alignItems: 'center', gap: 4, padding: '0 8px', flexShrink: 0 }}>
                    {[0,1,2].map(i => <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#2a2a2a' }} />)}
                  </div>
                  <img src={p.image} alt={p.title} style={{ width: '100%', flex: 1, objectFit: 'cover', objectPosition: 'top' }} />
                </div>
                {p.mobileImage && (
                  <div style={{
                    position: 'absolute', bottom: '5%', right: '2%',
                    width: '18%', aspectRatio: '9/18',
                    background: '#111', border: '2px solid #2a2a2a',
                    borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column',
                  }}>
                    <div style={{ height: 12, background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ width: 18, height: 2, borderRadius: 2, background: '#2a2a2a' }} />
                    </div>
                    <img src={p.mobileImage} alt={`Mobile — ${p.title}`} style={{ width: '100%', flex: 1, objectFit: 'cover', objectPosition: 'top' }} />
                  </div>
                )}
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