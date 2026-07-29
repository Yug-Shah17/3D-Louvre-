import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import RouteTransition from '@/components/route-transition'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  ),
  title: 'The Louvre — Immersive Exhibit',
  description:
    'Step inside The Louvre. A minimal, luxury virtual exhibit rendered in real-time 3D, centered on the iconic glass pyramid.',
  openGraph: {
    title: 'The Louvre — Immersive Exhibit',
    description:
      'A cinematic passage through sculpture, painting, light and time.',
    type: 'website',
    locale: 'en_GB',
    siteName: 'The Louvre — Immersive Exhibit',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Louvre — Immersive Exhibit',
    description:
      'A cinematic passage through sculpture, painting, light and time.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <RouteTransition>{children}</RouteTransition>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
