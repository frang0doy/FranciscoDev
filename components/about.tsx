'use client'

import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'

const offers = [
  'Prototipado y diseño UI/UX profesional',
  'Desarrollo completo Frontend y Backend',
  'Configuración de dominio y hosting',
  'Optimización SEO y rendimiento',
  'Mantenimiento y soporte continuo',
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
            fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
            fontSize: 11,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#f97316',
            marginBottom: 16,
          }}>
            ( Sobre mí )
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display, "Bebas Neue", sans-serif)',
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

        {/* Una columna en mobile, dos en desktop */}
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
              fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
              fontSize: isMobile ? 15 : 17,
              lineHeight: 1.7,
              color: '#888',
              margin: 0,
            }}>
              Ofrezco un servicio completo e integral, abarcando todos los pasos
              desde el prototipado inicial hasta la configuración de dominio y
              hosting. Trabajo con tecnologías modernas como React, Vue.js,
              Angular, .NET/C# y SQL Server para crear soluciones escalables,
              funcionales y de alto rendimiento.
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
                  alignItems: 'center',
                  gap: 16,
                  padding: isMobile ? '16px 0' : '20px 0',
                  borderBottom: '1px solid #1a1a1a',
                  ...(i === 0 ? { borderTop: '1px solid #1a1a1a' } : {}),
                }}
              >
                <span style={{
                  fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
                  fontSize: 10,
                  color: '#444',
                  letterSpacing: '0.1em',
                  minWidth: 24,
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{
                  fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
                  fontSize: isMobile ? 14 : 15,
                  color: '#ccc',
                  flex: 1,
                }}>
                  {offer}
                </span>
                <Check size={14} style={{ color: '#f97316', flexShrink: 0 }} />
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}