import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Bebas_Neue, DM_Sans } from 'next/font/google'
import './globals.css'

const bebasNeue = Bebas_Neue({
  variable: '--font-display',
  weight: '400',
  subsets: ['latin'],
})

const dmSans = DM_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Francisco Godoy — Desarrollador Full Stack',
  description:
    'Portafolio de Francisco Godoy, desarrollador Full Stack. Aplicaciones web escalables y funcionales con React, Vue, .NET y SQL Server.',
  openGraph: {
    title: 'Francisco Godoy — Desarrollador Full Stack',
    description:
      'Aplicaciones web escalables y funcionales con tecnologías modernas.',
    type: 'website',
    locale: 'es_ES',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${bebasNeue.variable} ${dmSans.variable} dark`}
    >
      <body
        style={{
          background: '#080808',
          color: '#ffffff',
          fontFamily: 'var(--font-body, sans-serif)',
          WebkitFontSmoothing: 'antialiased',
          margin: 0,
        }}
      >
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}