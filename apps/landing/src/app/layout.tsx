import { defaultLocale } from '@repo/shared/i18n'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata } from 'next'
import { Geist_Mono, Instrument_Serif, Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import AgentationClient from '@/components/AgentationClient'
import { GoogleAdsTag } from '@/components/GoogleAdsTag'
import { LangScript } from '@/components/shell/LangScript'
import { ThemeScript } from '@/components/shell/ThemeScript'
import { siteConfig } from './siteConfig'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
  fallback: [
    'system-ui',
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'Roboto',
    'Arial',
    'sans-serif'
  ]
})

// Geist_Mono is only used in code blocks and small UI labels (not above-the-fold
// critical), so skip preload to free up the initial network budget for Inter +
// Instrument_Serif (both used in the Hero H1).
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  preload: false,
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
})

// Every usage is `<Accent>` italic in headlines — drop the normal style file.
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
  weight: '400',
  style: 'italic',
  fallback: ['ui-serif', 'Georgia', 'serif']
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: '%s — Dockerman'
  },
  description: siteConfig.description,
  keywords: [
    'Docker GUI',
    'Docker Desktop alternative',
    'Docker management',
    'Kubernetes UI',
    'Kubernetes GUI',
    'Podman desktop',
    'container manager',
    'docker compose UI',
    'remote docker host',
    'docker over SSH',
    'WSL2 docker',
    'k3d GUI',
    'Helm GUI',
    'Trivy scan UI',
    'homelab docker manager',
    'Tauri',
    'Rust desktop app'
  ],
  authors: [
    {
      name: 'ZingerBee',
      url: 'https://github.com/ZingerLittleBee'
    }
  ],
  creator: 'ZingerBee',
  applicationName: siteConfig.name,
  category: 'developer tools',
  openGraph: {
    type: 'website',
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Dockerman — lightweight Docker Desktop alternative'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    site: '@zinger_bee',
    creator: '@zinger_bee',
    images: ['/opengraph-image.png']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  icons: {
    icon: '/favicon.ico'
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      className={`${geistMono.variable} ${instrumentSerif.variable}`}
      lang={defaultLocale}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <LangScript />
        {process.env.NODE_ENV === 'development' && (
          <Script
            crossOrigin="anonymous"
            src="//unpkg.com/react-grab/dist/index.global.js"
            strategy="beforeInteractive"
          />
        )}
      </head>
      <body
        className={`${inter.variable} min-h-screen scroll-auto bg-dm-bg antialiased selection:bg-[color-mix(in_srgb,var(--color-dm-accent-2)_22%,transparent)] selection:text-dm-ink`}
      >
        {children}
        {process.env.NODE_ENV === 'development' ? <AgentationClient /> : null}
        {process.env.NODE_ENV === 'production' ? <GoogleAdsTag /> : null}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
