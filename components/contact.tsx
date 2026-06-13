'use client'

import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

export function Contact() {
  return (
    <section
      id="contacto"
      style={{
        background: '#080808',
        borderTop: '1px solid #1a1a1a',
        padding: '140px 40px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Giant BG text */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: -20,
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-display, "Bebas Neue", sans-serif)',
          fontSize: 'clamp(80px, 18vw, 220px)',
          color: '#0f0f0f',
          whiteSpace: 'nowrap',
          letterSpacing: '-0.02em',
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        HABLEMOS
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] }}
          style={{ textAlign: 'center' }}
        >
          <p style={{
            fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
            fontSize: 11,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#666',
            marginBottom: 24,
          }}>
            ( Contacto )
          </p>

          <h2 style={{
            fontFamily: 'var(--font-display, "Bebas Neue", sans-serif)',
            fontSize: 'clamp(64px, 12vw, 160px)',
            fontWeight: 400,
            color: '#fff',
            letterSpacing: '-0.02em',
            lineHeight: 0.88,
            margin: '0 0 48px',
          }}>
            ¿Tenés un<br />proyecto?
          </h2>

          <p style={{
            fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
            fontSize: 16,
            lineHeight: 1.6,
            color: '#888',
            maxWidth: 480,
            margin: '0 auto 48px',
          }}>
            Estoy disponible para colaborar en nuevos proyectos. Contame qué
            necesitás y te respondo a la brevedad.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="mailto:franciscogodoy_@hotmail.com"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
                fontSize: 12,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#080808',
                background: '#fff',
                padding: '16px 32px',
                textDecoration: 'none',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Contacta conmigo
              <ArrowUpRight size={16} />
            </a>
            <a
              href="mailto:franciscogodoy_@hotmail.com"
              style={{
                fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
                fontSize: 14,
                color: '#888',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                padding: '16px 24px',
                border: '1px solid #2a2a2a',
                transition: 'color 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#555' }}
              onMouseLeave={e => { e.currentTarget.style.color = '#888'; e.currentTarget.style.borderColor = '#2a2a2a' }}
            >
              franciscogodoy_@hotmail.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer style={{
      background: '#080808',
      borderTop: '1px solid #1a1a1a',
      padding: '0 40px',
      height: 64,
      display: 'flex',
      alignItems: 'center',
    }}>
      <div style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}>
        {/* Logo — anclado a la izquierda */}
        <span style={{
          fontFamily: 'var(--font-display, "Bebas Neue", sans-serif)',
          fontSize: 20,
          color: '#aaa',
          letterSpacing: '0.05em',
          position: 'absolute',
          left: 0,
        }}>
          FG — {new Date().getFullYear()}
        </span>

        {/* Centro */}
        <p style={{
          fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
          fontSize: 12,
          color: '#666',
          margin: 0,
          letterSpacing: '0.05em',
        }}>
          Desarrollado por Francisco Godoy
        </p>

        {/* Links — anclados a la derecha */}
        <div style={{ display: 'flex', gap: 32, position: 'absolute', right: 0 }}>
          {[
            { label: 'GitHub',   href: 'https://github.com/frang0doy' },
            { label: 'LinkedIn', href: '#' },
            { label: '↑ Inicio', href: '#inicio' },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              style={{
                fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
                fontSize: 11,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#777',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = '#777')}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}