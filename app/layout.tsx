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
  title: 'Ege Ünlü - Founder & Software Developer',
  description: 'Founder and software developer with a Computer Engineering degree from İzmir Institute of Technology. I specialize in UI/UX Design and build scalable websites, dashboards, and mobile apps using React, Next.js, and TypeScript.',
  keywords: [
    'Ege Ünlü',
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
  metadataBase: new URL('https://egeunlu.dev'), // Update this with your actual domain
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://egeunlu.dev', // Update this with your actual domain
    siteName: 'Ege Ünlü Portfolio',
    title: 'Ege Ünlü - Founder & Software Developer',
    description: 'Founder and software developer, Computer Engineering graduate of İzmir Institute of Technology. Building scalable web and mobile apps with React, Next.js, and TypeScript.',
    images: [
      {
        url: 'https://avatars.githubusercontent.com/u/123566485?v=4',
        width: 460,
        height: 460,
        alt: 'Ege Ünlü - Founder & Software Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@egeunluu',
    creator: '@egeunluu',
    title: 'Ege Ünlü - Founder & Software Developer',
    description: 'Founder and software developer, Computer Engineering graduate of İzmir Institute of Technology. Building scalable web and mobile apps with React, Next.js, and TypeScript.',
    images: ['https://avatars.githubusercontent.com/u/123566485?v=4'],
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
