'use client'

import { motion } from 'motion/react'
import { tools } from '@/lib/portfolio-data'

export function Tools() {
  const doubled = [...tools, ...tools]

  return (
    <section
      id="herramientas"
      style={{
        background: '#080808',
        borderTop: '1px solid #1a1a1a',
        padding: '120px 0',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px 64px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] }}
        >
          <p style={{
            fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
            fontSize: 11,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#f97316',
            marginBottom: 16,
          }}>
            ( Herramientas )
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display, "Bebas Neue", sans-serif)',
            fontSize: 'clamp(52px, 8vw, 100px)',
            fontWeight: 400,
            color: '#fff',
            letterSpacing: '-0.01em',
            lineHeight: 0.92,
            margin: 0,
          }}>
            El Stack.
          </h2>
        </motion.div>
      </div>

      {/* Marquee — izquierda a derecha */}
      <div style={{
        borderTop: '1px solid #1a1a1a',
        borderBottom: '1px solid #1a1a1a',
        padding: '20px 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 120, background: 'linear-gradient(to right, #080808, transparent)', zIndex: 2, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 120, background: 'linear-gradient(to left, #080808, transparent)', zIndex: 2, pointerEvents: 'none' }} />
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
          style={{ display: 'flex', width: 'max-content' }}
        >
          {doubled.map((tool, i) => (
            <span key={`a-${tool}-${i}`} style={{
              fontFamily: 'var(--font-display, "Bebas Neue", sans-serif)',
              fontSize: 32, color: i % 7 === 0 ? '#f97316' : '#2a2a2a',
              padding: '0 32px', letterSpacing: '0.03em',
              whiteSpace: 'nowrap', borderRight: '1px solid #1a1a1a', lineHeight: 1.5,
            }}>
              {tool}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Marquee — derecha a izquierda */}
      <div style={{
        borderBottom: '1px solid #1a1a1a',
        padding: '20px 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 120, background: 'linear-gradient(to right, #080808, transparent)', zIndex: 2, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 120, background: 'linear-gradient(to left, #080808, transparent)', zIndex: 2, pointerEvents: 'none' }} />
        <motion.div
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 25, ease: 'linear', repeat: Infinity }}
          style={{ display: 'flex', width: 'max-content' }}
        >
          {doubled.map((tool, i) => (
            <span key={`b-${tool}-${i}`} style={{
              fontFamily: 'var(--font-display, "Bebas Neue", sans-serif)',
              fontSize: 32, color: i % 5 === 2 ? '#f97316' : '#1e1e1e',
              padding: '0 32px', letterSpacing: '0.03em',
              whiteSpace: 'nowrap', borderRight: '1px solid #1a1a1a', lineHeight: 1.5,
            }}>
              {tool}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}