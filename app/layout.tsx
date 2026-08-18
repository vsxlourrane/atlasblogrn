import React from "react"
import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ['400', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://blogatlasrn.vercel.app'),
  title: {
    default: 'ATLAS RN – Inteligência Imobiliária',
    template: '%s | ATLAS RN',
  },
  description: 'Análises de mercado, tendências urbanas e inteligência imobiliária do Rio Grande do Norte.',
  keywords: ['inteligencia imobiliaria', 'natal rn', 'imoveis de luxo', 'capim macio', 'lagoa nova', 'ponta negra', 'parnamirim', 'cajupiranga', 'pirangi'],
  authors: [{ name: 'Equipe Atlas' }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'ATLAS RN – Inteligência Imobiliária',
    description: 'Análises de mercado e inteligência imobiliária do Rio Grande do Norte.',
    siteName: 'ATLAS RN',
    locale: 'pt_BR',
    type: 'website',
    url: 'https://blogatlasrn.vercel.app',
    images: [{ url: '/images/og-blog.jpg', width: 1200, height: 630, alt: 'ATLAS RN' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ATLAS RN – Inteligência Imobiliária',
    description: 'Análises de mercado, tendências urbanas e inteligência imobiliária do Rio Grande do Norte.',
    images: ['/images/og-blog.jpg'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased bg-areia text-expresso">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
