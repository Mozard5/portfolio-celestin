import type { Metadata, Viewport } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ui/ThemeProvider'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { siteConfig } from '@/lib/data'

export const metadata: Metadata = {
  metadataBase: new URL('https://celestinsoumaoro.vercel.app'),
  title: {
    default: `${siteConfig.name} — ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `Portfolio de ${siteConfig.name}, étudiant en informatique passionné par les réseaux informatiques, l'administration système et les technologies IT. Basé à ${siteConfig.location}.`,
  keywords: ['réseaux informatiques', 'administration système', 'IT', 'Guinée', 'Conakry', 'Celestin Soumaoro', 'informatique', 'Linux', 'Cisco'],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://celestinsoumaoro.vercel.app',
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: siteConfig.bio.slice(0, 160),
    siteName: `Portfolio de ${siteConfig.name}`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: siteConfig.bio.slice(0, 160),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0f1e' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Preconnect for Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
