import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'

import './globals.css'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const _jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' })

// Browser UI color (e.g. mobile address bar) matches the page background in each theme
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#0e1115' },
  ],
}

export const metadata: Metadata = {
  title: {
    default: 'Ege Ünlü - Founder & Software Developer',
    template: '%s | Ege Ünlü',
  },
  description: 'Ege Ünlü (Ege Unlu) is a founder and software developer, an IZTECH Computer Engineering graduate who builds websites, dashboards, and mobile apps.',
  keywords: [
    'Ege Ünlü',
    'Ege Unlu',
    'Software Developer',
    'Founder',
    'Frontend Developer',
    'React Developer',
    'Next.js Developer',
    'TypeScript',
    'UI/UX Designer',
    'Computer Engineering',
    'IYTE',
    'İzmir Institute of Technology',
    'React Native',
    'Tailwind CSS',
    'JavaScript',
    'Portfolio'
  ],
  authors: [{ name: 'Ege Ünlü', url: 'https://github.com/EgeUnlu35' }],
  creator: 'Ege Ünlü',
  publisher: 'Ege Ünlü',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://egeunlu.dev'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://egeunlu.dev',
    siteName: 'Ege Ünlü',
    title: 'Ege Ünlü - Founder & Software Developer',
    description: 'Founder and software developer. I build websites, dashboards, and mobile apps with React, Next.js, and TypeScript.',
    // images come from app/opengraph-image.tsx
  },
  twitter: {
    card: 'summary_large_image',
    site: '@egeunluu',
    creator: '@egeunluu',
    title: 'Ege Ünlü - Founder & Software Developer',
    description: 'Founder and software developer. I build websites, dashboards, and mobile apps with React, Next.js, and TypeScript.',
    // images come from app/twitter-image.tsx
  },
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
  verification: {
    // Add your verification codes here when you get them
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_inter.variable} ${_jetbrainsMono.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
