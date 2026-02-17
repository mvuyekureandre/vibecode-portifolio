import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/context/ThemeContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL('https://andre-portfolio.vercel.app'),
  title: {
    default: 'Andre | Electronics & Telecommunication Engineer | Tech Builder',
    template: '%s | Andre Portfolio',
  },
  description:
    'Andre - Electronics and Telecommunication Engineering student. Specializing in networking, CCTV installation, Python development, WordPress, and tech entrepreneurship. Building secure systems and scalable digital products in Africa.',
  keywords: [
    'Electronics Engineering Student',
    'CCTV Installer',
    'Telecommunication Engineer Portfolio',
    'Python Developer Student',
    'WordPress Developer',
    'Tech Entrepreneur Africa',
  ],
  authors: [{ name: 'Andre', url: 'https://github.com' }],
  creator: 'Andre',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://andre-portfolio.vercel.app',
    siteName: 'Andre Portfolio',
    title: 'Andre | Electronics & Telecommunication Engineer',
    description:
      'Building secure systems, smart solutions, and scalable digital products. Networking, CCTV, Python, WordPress.',
  },
  twitter: {
    card: 'summary',
    title: 'Andre | Electronics & Telecommunication Engineer',
    description: 'Building secure systems, smart solutions, and scalable digital products.',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {},
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Andre',
  jobTitle: 'Electronics & Telecommunication Engineer',
  description:
    'Electronics and Telecommunication Engineering student. Specializing in networking, CCTV installation, Python development, WordPress, and tech entrepreneurship.',
  url: 'https://andre-portfolio.vercel.app',
  knowsAbout: [
    'Electronics Engineering',
    'Telecommunication',
    'Networking',
    'CCTV Installation',
    'Python',
    'WordPress',
    'Web Development',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-navy-900 text-slate-200 min-h-screen`}>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
