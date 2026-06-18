'use client'

import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'

const offers = [
  'Páginas dinámicas y rápidas, optimizadas para cualquier dispositivo',
  'Adaptación total a las necesidades de cada cliente',
  'Desarrollo completo: desde el diseño hasta el deploy',
  'Integración de pagos, bases de datos y sistemas externos',
  'Soporte y mantenimiento continuo post-lanzamiento',
]

const stats = [
  { value: '3+', label: 'Años de experiencia' },
  { value: '15+', label: 'Proyectos entregados' },
  { value: '100%', label: 'Compromiso con el cliente' },
]

export function About() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section
      id="sobre-mi"
      style={{
        background: '#080808',
        borderTop: '1px solid #1a1a1a',
        padding: isMobile ? '72px 20px' : '120px 40px',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] }}
          style={{ marginBottom: isMobile ? 40 : 80 }}
        >
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 11,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#f97316',
            marginBottom: 16,
          }}>
            ( Sobre mí )
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(44px, 8vw, 100px)',
            fontWeight: 400,
            color: '#fff',
            letterSpacing: '-0.01em',
            lineHeight: 0.92,
            margin: 0,
            maxWidth: 800,
          }}>
            Desarrollo integral,<br />de inicio a fin.
          </h2>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? 'repeat(3, 1fr)' : 'repeat(3, auto)',
            gap: isMobile ? 0 : 64,
            justifyContent: isMobile ? 'stretch' : 'start',
            marginBottom: isMobile ? 48 : 72,
            borderTop: '1px solid #1a1a1a',
            borderBottom: '1px solid #1a1a1a',
            padding: isMobile ? '28px 0' : '36px 0',
          }}
        >
          {stats.map((s) => (
            <div key={s.label} style={{ textAlign: isMobile ? 'center' : 'left' }}>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: isMobile ? 36 : 52,
                color: '#f97316',
                margin: '0 0 4px',
                lineHeight: 1,
              }}>
                {s.value}
              </p>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: isMobile ? 10 : 12,
                color: '#555',
                margin: 0,
                letterSpacing: '0.05em',
              }}>
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Texto + lista */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: isMobile ? 40 : 80,
          alignItems: 'start',
        }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: isMobile ? 15 : 17,
              lineHeight: 1.75,
              color: '#888',
              margin: '0 0 24px',
            }}>
              Soy Francisco, desarrollador full stack de Buenos Aires con más de
              3 años de experiencia construyendo soluciones web reales para
              clientes reales. Tengo 25 años y trabajo de manera independiente,
              lo que me permite estar en contacto directo con cada cliente y
              entender exactamente lo que necesita.
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: isMobile ? 15 : 17,
              lineHeight: 1.75,
              color: '#888',
              margin: 0,
            }}>
              Me especializo en páginas dinámicas y rápidas — desde una landing
              page hasta un e-commerce completo con pasarela de pagos y panel de
              administración. Mi mayor diferencial es la{' '}
              <span style={{ color: '#ccc', fontStyle: 'italic' }}>adaptación</span>
              : cada proyecto tiene necesidades distintas y me amoldo a ellas.
              No ofrezco templates, ofrezco soluciones a medida.
            </p>
          </motion.div>

          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {offers.map((offer, i) => (
              <motion.li
                key={offer}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: isMobile ? 0 : i * 0.07 }}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 16,
                  padding: isMobile ? '16px 0' : '18px 0',
                  borderBottom: '1px solid #1a1a1a',
                  ...(i === 0 ? { borderTop: '1px solid #1a1a1a' } : {}),
                }}
              >
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 10,
                  color: '#444',
                  letterSpacing: '0.1em',
                  minWidth: 24,
                  paddingTop: 2,
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: isMobile ? 14 : 15,
                  color: '#ccc',
                  flex: 1,
                  lineHeight: 1.5,
                }}>
                  {offer}
                </span>
                <Check size={14} style={{ color: '#f97316', flexShrink: 0, marginTop: 2 }} />
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
