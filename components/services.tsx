'use client'

import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { services } from '@/lib/portfolio-data'

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] },
  },
}

export function Services() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section
      id="servicios"
      style={{
        background: '#080808',
        borderTop: '1px solid #1a1a1a',
        padding: isMobile ? '72px 20px' : '96px 40px',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
          style={{ marginBottom: isMobile ? 36 : 56 }}
        >
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            fontWeight: 500,
            color: '#f97316',
            marginBottom: 12,
            letterSpacing: '0.01em',
          }}>
            Qué hago
          </p>
          <h2 style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(28px, 5vw, 52px)',
            fontWeight: 500,
            color: '#ffffff',
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            maxWidth: 600,
            margin: 0,
          }}>
            Un servicio completo, del prototipo al despliegue.
          </h2>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gap: 1,
            background: '#1a1a1a',
            border: '1px solid #1a1a1a',
            borderRadius: 16,
            overflow: 'hidden',
          }}
        >
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              variants={cardVariants}
              style={{
                background: '#0f0f0f',
                padding: isMobile ? '24px 20px' : '32px',
                transition: 'background 0.25s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#141414')}
              onMouseLeave={e => (e.currentTarget.style.background = '#0f0f0f')}
            >
              {/* Index + line */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 12,
                  fontWeight: 500,
                  color: '#f97316',
                  letterSpacing: '0.05em',
                  fontVariantNumeric: 'tabular-nums',
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{ flex: 1, height: 1, background: '#1e1e1e' }} />
              </div>

              <h3 style={{
                fontFamily: 'var(--font-body)',
                fontSize: isMobile ? 17 : 18,
                fontWeight: 500,
                color: '#ffffff',
                letterSpacing: '-0.02em',
                margin: '0 0 10px',
              }}>
                {service.title}
              </h3>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: 14,
                lineHeight: 1.65,
                color: '#888',
                margin: 0,
              }}>
                {service.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}