'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'

const ctaVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
}
const ctaItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] } },
}

export function Contact() {
  const [isMobile, setIsMobile] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], [60, -60])

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section
      ref={ref}
      id="contacto"
      style={{
        background: '#080808',
        borderTop: '1px solid #1a1a1a',
        padding: isMobile ? '80px 24px' : '140px 40px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Giant BG text con parallax */}
      <motion.div
        aria-hidden
        style={{
          y: bgY,
          position: 'absolute',
          bottom: -20,
          left: '50%',
          x: '-50%',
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
      </motion.div>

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
            fontSize: 'clamp(56px, 12vw, 160px)',
            fontWeight: 400,
            color: '#fff',
            letterSpacing: '-0.02em',
            lineHeight: 0.88,
            margin: '0 0 32px',
          }}>
            ¿Tenés un<br />proyecto?
          </h2>

          <p style={{
            fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
            fontSize: isMobile ? 15 : 16,
            lineHeight: 1.6,
            color: '#888',
            maxWidth: 480,
            margin: '0 auto 40px',
          }}>
            Estoy disponible para colaborar en nuevos proyectos. Contame qué
            necesitás y te respondo a la brevedad.
          </p>

          {/* CTAs */}
          <motion.div
            variants={ctaVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              gap: 12,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* WhatsApp */}
            <motion.a variants={ctaItem}
              href="https://wa.me/5492314577877?text=Hola%20Francisco%2C%20vi%20tu%20portfolio%20y%20me%20gustar%C3%ADa%20hablar%20sobre%20un%20proyecto."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                width: isMobile ? '100%' : 'auto',
                fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
                fontSize: 12,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#080808',
                background: '#25d366',
                padding: '16px 32px',
                textDecoration: 'none',
                transition: 'opacity 0.2s',
                fontWeight: 600,
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              <MessageCircle size={16} />
              WhatsApp
            </motion.a>

            {/* Email */}
            <motion.a
              variants={ctaItem}
              href="mailto:franciscogodoy_@hotmail.com"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                width: isMobile ? '100%' : 'auto',
                fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
                fontSize: 12,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#080808',
                background: '#fff',
                padding: '16px 32px',
                textDecoration: 'none',
                transition: 'opacity 0.2s',
                fontWeight: 600,
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              <Mail size={16} />
              Enviar mail
            </motion.a>

            {/* Email visible */}
            <motion.a
              variants={ctaItem}
              href="mailto:franciscogodoy_@hotmail.com"
              style={{
                fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
                fontSize: isMobile ? 13 : 14,
                color: '#555',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: isMobile ? '100%' : 'auto',
                padding: '16px 24px',
                border: '1px solid #2a2a2a',
                transition: 'color 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#555' }}
              onMouseLeave={e => { e.currentTarget.style.color = '#555'; e.currentTarget.style.borderColor = '#2a2a2a' }}
            >
              franciscogodoy_@hotmail.com
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export function Footer() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  if (isMobile) {
    return (
      <footer style={{
        background: '#080808',
        borderTop: '1px solid #1a1a1a',
        padding: '24px 20px',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
          <span style={{
            fontFamily: 'var(--font-display, "Bebas Neue", sans-serif)',
            fontSize: 20,
            color: '#aaa',
            letterSpacing: '0.05em',
          }}>
            FG — {new Date().getFullYear()}
          </span>

          <div style={{ display: 'flex', gap: 24 }}>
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
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <p style={{
            fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
            fontSize: 11,
            color: '#444',
            margin: 0,
            letterSpacing: '0.05em',
          }}>
            Desarrollado por Francisco Godoy
          </p>
        </div>
      </footer>
    )
  }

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

        <p style={{
          fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
          fontSize: 12,
          color: '#666',
          margin: 0,
          letterSpacing: '0.05em',
        }}>
          Desarrollado por Francisco Godoy
        </p>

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