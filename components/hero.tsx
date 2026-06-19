'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94])

  return (
    <section
      ref={ref}
      id="inicio"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: '#080808',
        padding: '0 24px',
        paddingTop: 100,
      }}
    >
      {/* Subtle grid */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0, opacity: 0.03,
        backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        pointerEvents: 'none',
      }} />

      <motion.div style={{ y, opacity, scale, maxWidth: 1280, margin: '0 auto', width: '100%' }}>

        {/* Available badge */}
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            border: '1px solid #1e1e1e', background: '#0f0f0f',
            padding: '6px 16px', borderRadius: 999, marginBottom: 24,
          }}
        >
          <span style={{ position: 'relative', display: 'flex', width: 8, height: 8 }}>
            <span style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: '#4ade80', opacity: 0.6,
              animation: 'heroPing 1.5s ease-in-out infinite',
            }} />
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', position: 'relative' }} />
          </span>
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: 11,
            color: '#666', letterSpacing: '0.03em',
          }}>
            Disponible para nuevos proyectos
          </span>
        </motion.span>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(36px, 10vw, 88px)',
            fontWeight: 500,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: '#ffffff',
            maxWidth: 900,
            margin: '0 0 24px',
          }}
        >
          Francisco Godoy,{' '}
          <em style={{
            fontStyle: 'italic',
            fontWeight: 400,
            color: '#f97316',
            fontFamily: 'Georgia, serif',
          }}>
            desarrollador
          </em>{' '}
          full stack.
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(15px, 4vw, 18px)',
            lineHeight: 1.6,
            color: '#888',
            maxWidth: 520,
            margin: '0 0 32px',
          }}
        >
          Landing pages, e-commerce y sistemas a medida — entregados rápido,
          construidos para durar. Me adapto a cada cliente y a cada presupuesto.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 60 }}
        >
          <a
            href="#contacto"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 500,
              color: '#080808', background: '#f97316',
              padding: '14px 28px', borderRadius: 999,
              textDecoration: 'none', transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Contacta conmigo
            <ArrowUpRight size={16} />
          </a>
          <a
            href="/FranciscoGodoyFullstack.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center',
              fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 500,
              color: '#888', border: '1px solid #2a2a2a',
              padding: '14px 28px', borderRadius: 999,
              textDecoration: 'none', transition: 'color 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#555' }}
            onMouseLeave={e => { e.currentTarget.style.color = '#888'; e.currentTarget.style.borderColor = '#2a2a2a' }}
          >
            Descargar CV
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: 'var(--font-body)', fontSize: 10,
            letterSpacing: '0.2em', textTransform: 'uppercase', color: '#333',
          }}
        >
          <ArrowDown size={14} style={{ animation: 'heroBounce 1.5s ease-in-out infinite' }} />
          Desplázate para explorar
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes heroPing {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes heroBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }

        /* ── Mobile overrides ── */
        @media (max-width: 768px) {
          #inicio {
            padding-left: 20px !important;
            padding-right: 20px !important;
            padding-top: 88px !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </section>
  )
}