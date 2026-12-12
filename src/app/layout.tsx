import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'TrustGuard - Know Who You\'re Dealing With Before You Pay',
    template: '%s | TrustGuard',
  },
  description: 'Investigate businesses, sellers, and websites before making important decisions. Access available verification information, reported concerns, and evidence-backed insights in one place.',
  keywords: ['business verification', 'website safety', 'fraud prevention', 'due diligence', 'trust platform', 'Kenya business registry'],
  authors: [{ name: 'TrustGuard Technologies Ltd.' }],
  creator: 'TrustGuard Technologies Ltd.',
  publisher: 'TrustGuard Technologies Ltd.',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: 'https://trustguard.example',
    siteName: 'TrustGuard',
    title: 'TrustGuard - Know Who You\'re Dealing With Before You Pay',
    description: 'Investigate businesses, sellers, and websites before making important decisions.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'TrustGuard - Business Verification Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TrustGuard - Know Who You\'re Dealing With Before You Pay',
    description: 'Investigate businesses, sellers, and websites before making important decisions.',
    images: ['/og-image.png'],
    creator: '@trustguard',
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: '#10172C',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col font-sans text-navy-900 bg-white">
        {children}
      </body>
    </html>
  );
}