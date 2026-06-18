'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const links = [
  { href: '#inicio',       label: 'Inicio' },
  { href: '#servicios',    label: 'Servicios' },
  { href: '#proyectos',    label: 'Proyectos' },
  { href: '#herramientas', label: 'Stack' },
  { href: '#sobre-mi',     label: 'Sobre mí' },
  { href: '#contacto',     label: 'Contacto' },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const handleMobileNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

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
      width: 'calc(100% - 32px)',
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
          padding: '0 20px',
          height: 56,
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
            flexShrink: 0,
          }}>
            FG
          </a>

          {/* Center links — solo desktop */}
          {!isMobile ? (
            <ul style={{
              display: 'flex', gap: 32, listStyle: 'none', margin: 0, padding: 0, justifyContent: 'center',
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
                      color: '#aaa',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#aaa')}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : <div />}

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'flex-end' }}>
            {/* CTA — solo desktop */}
            {!isMobile && (
              <a
                href="#contacto"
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
            )}

            {/* Hamburger — solo mobile */}
            {isMobile && (
              <button
                type="button"
                onClick={() => setOpen(v => !v)}
                aria-label="Menú"
                style={{
                  padding: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 5,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <span style={{ display: 'block', width: 22, height: 1.5, background: '#fff', borderRadius: 2, transition: 'all 0.3s', transform: open ? 'rotate(45deg) translate(4px, 5px)' : 'none' }} />
                <span style={{ display: 'block', width: 22, height: 1.5, background: '#fff', borderRadius: 2, opacity: open ? 0 : 1, transition: 'opacity 0.3s' }} />
                <span style={{ display: 'block', width: 22, height: 1.5, background: '#fff', borderRadius: 2, transition: 'all 0.3s', transform: open ? 'rotate(-45deg) translate(4px, -5px)' : 'none' }} />
              </button>
            )}
          </div>
        </nav>

        {/* Mobile menu desplegable */}
        <AnimatePresence>
          {open && isMobile && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
              style={{ overflow: 'hidden', borderTop: '1px solid #1e1e1e' }}
            >
              <ul style={{ listStyle: 'none', margin: 0, padding: '8px 20px 16px' }}>
                {links.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    style={{ borderBottom: '1px solid #1a1a1a' }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleMobileNav(e, link.href)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '16px 0',
                        fontFamily: 'var(--font-display, "Bebas Neue", sans-serif)',
                        fontSize: 28,
                        color: '#fff',
                        textDecoration: 'none',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {link.label}
                      <span style={{ fontSize: 16, color: '#f97316' }}>→</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              {/* CTA en mobile menu */}
              <div style={{ padding: '8px 20px 20px' }}>
                <a
                  href="#contacto"
                  onClick={(e) => handleMobileNav(e, '#contacto')}
                  style={{
                    display: 'block',
                    textAlign: 'center',
                    fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
                    fontSize: 12,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#080808',
                    background: '#fff',
                    padding: '14px',
                    borderRadius: 8,
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  Hablemos →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  )
}