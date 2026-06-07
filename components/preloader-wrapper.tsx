'use client'

import { useState, useEffect } from 'react'
import Preloader from '@/components/preloader'

export function PreloaderWrapper() {
  const [done, setDone] = useState(false)

  // Bloquea el scroll mientras el preloader está activo
  useEffect(() => {
    if (!done) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [done])

  return (
    <>
      <Preloader onComplete={() => setDone(true)} />

      {/* Overlay que oculta el sitio hasta que el preloader termina */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          background: '#0a0a0a',
          zIndex: 9998,
          pointerEvents: 'none',
          opacity: done ? 0 : 1,
          transition: 'opacity 0.6s ease 0.1s',
        }}
      />
    </>
  )
}