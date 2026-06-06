import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Geist, Instrument_Serif } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Francisco Godoy — Desarrollador Full Stack',
  description:
    'Portafolio de Francisco Godoy, desarrollador Full Stack. Aplicaciones web escalables y funcionales con React, Vue, .NET y SQL Server.',
  generator: 'v0.app',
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
      className={`${geistSans.variable} ${instrumentSerif.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
