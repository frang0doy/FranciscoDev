'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'

type RevealVariant = 'default' | 'clip' | 'card' | 'fade'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  variant?: RevealVariant
  duration?: number
}

const variants = {
  // Fade + rise suave — para párrafos, labels, botones
  default: {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  },
  // Clip-path curtain — para títulos grandes, estilo Stokt
  clip: {
    hidden: { clipPath: 'inset(0 0 100% 0)', opacity: 0, y: 16 },
    visible: { clipPath: 'inset(0 0 0% 0)', opacity: 1, y: 0 },
  },
  // Scale + fade — para cards, imágenes
  card: {
    hidden: { opacity: 0, y: 40, scale: 0.97 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  // Solo fade — para elementos sutiles
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
}


const easings = {
  default: [0.22, 1, 0.36, 1] as [number, number, number, number],
  clip:    [0.16, 1, 0.3, 1]  as [number, number, number, number],
  card:    [0.22, 1, 0.36, 1] as [number, number, number, number],
  fade:    [0.22, 1, 0.36, 1] as [number, number, number, number],
}

export function Reveal({
  children,
  delay = 0,
  className,
  variant = 'default',
  duration = 0.75,
}: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration,
        delay,
        ease: easings[variant],
      }}
      variants={variants[variant]}
      className={className}
    >
      {children}
    </motion.div>
  )
}