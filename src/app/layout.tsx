import type { Metadata } from 'next'
import { Instrument_Serif, Inter } from 'next/font/google'
import './globals.css'

const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Janaa DOP | Cinematographer & Director of Photography',
  description:
    '17+ years of cinematic excellence across feature films, commercials, and documentaries. Based in Chennai — available internationally.',
  keywords: [
    'cinematographer',
    'DOP',
    'director of photography',
    'Tamil cinema',
    'Telugu cinema',
    'Chennai',
    'film',
    'commercials',
  ],
  openGraph: {
    title: 'Janaa DOP | Cinematographer & Visual Storyteller',
    description: '17+ years of cinematic excellence — feature films, commercials, documentaries.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
