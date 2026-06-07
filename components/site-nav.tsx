'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const links = [
  { href: '#inicio',       label: 'Inicio' },
  { href: '#servicios',    label: 'Servicios' },
  { href: '#proyectos',    label: 'Proyectos' },
  { href: '#herramientas', label: 'Stack' },
  { href: '#contacto',     label: 'Contacto' },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const currentY = window.scrollY
      setScrolled(currentY > lastY && currentY > 80)
      lastY = currentY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div style={{
      position: 'fixed',
      top: 16,
      left: '50%',
      transform: scrolled ? 'translateX(-50%) translateY(-120%)' : 'translateX(-50%)',
      width: 'calc(100% - 48px)',
      maxWidth: 1280,
      zIndex: 50,
      transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    }}>
      <header style={{
        background: 'rgba(12, 12, 12, 0.92)',
        backdropFilter: 'blur(16px)',
        borderRadius: 12,
        border: '1px solid #1e1e1e',
        boxShadow: '0 4px 32px rgba(0,0,0,0.4)',
        transition: 'box-shadow 0.3s ease',
      }}>
        <nav style={{
          padding: '0 24px',
          height: 60,
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
        }}>

          {/* Logo */}
          <a href="#inicio" style={{
            fontFamily: 'var(--font-display, "Bebas Neue", sans-serif)',
            fontSize: 22,
            letterSpacing: '0.06em',
            color: '#fff',
            textDecoration: 'none',
          }}>
            FG
          </a>

          {/* Center links */}
          <ul className="hidden md:flex" style={{
            display: 'flex', gap: 32, listStyle: 'none', margin: 0, padding: 0,
          }}>
            {links.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  style={{
                    fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
                    fontSize: 11,
                    letterSpacing: '0.16em',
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
              </li>
            ))}
          </ul>

          {/* Right: CTA + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'flex-end' }}>
            <a
              href="#contacto"
              className="hidden sm:inline-flex"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
                fontSize: 11,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#080808',
                background: '#fff',
                padding: '9px 18px',
                borderRadius: 6,
                textDecoration: 'none',
                fontWeight: 600,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Hablemos →
            </a>

            <button
              type="button"
              onClick={() => setOpen(v => !v)}
              className="md:hidden"
              aria-label="Menú"
              style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 5 }}
            >
              <span style={{ display: 'block', width: 20, height: 1, background: '#fff', transition: 'all 0.3s', transform: open ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
              <span style={{ display: 'block', width: 20, height: 1, background: '#fff', opacity: open ? 0 : 1, transition: 'opacity 0.3s' }} />
              <span style={{ display: 'block', width: 20, height: 1, background: '#fff', transition: 'all 0.3s', transform: open ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
              style={{ overflow: 'hidden', borderTop: '1px solid #1e1e1e' }}
            >
              <ul style={{ listStyle: 'none', margin: 0, padding: '12px 24px 20px' }}>
                {links.map(link => (
                  <li key={link.href} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      style={{
                        display: 'block', padding: '14px 0',
                        fontFamily: 'var(--font-display, "Bebas Neue", sans-serif)',
                        fontSize: 24, color: '#fff', textDecoration: 'none',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  )
}