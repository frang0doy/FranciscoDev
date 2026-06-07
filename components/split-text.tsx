'use client'

import { motion } from 'motion/react'

interface SplitTextProps {
  text: string
  className?: string
  delay?: number
  duration?: number
  stagger?: number
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

/**
 * SplitText — anima cada palabra individualmente con clip-path curtain.
 * Ideal para títulos grandes estilo Stokt.
 *
 * Uso:
 *   <SplitText text="Un servicio completo." as="h2" className="text-5xl font-medium" />
 */
export function SplitText({
  text,
  className,
  delay = 0,
  duration = 0.75,
  stagger = 0.06,
  as: Tag = 'h2',
}: SplitTextProps) {
  const words = text.split(' ')

  return (
    <Tag className={className} aria-label={text}>
      <span
        aria-hidden
        style={{ display: 'flex', flexWrap: 'wrap', gap: '0 0.28em' }}
      >
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: '0.08em' }}
          >
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '110%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration,
                delay: delay + i * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  )
}