import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Free Games Tracker — Claim Free Games from Epic & Steam',
  description:
    'Track 100% free and heavily discounted games from Epic Games Store and Steam. Updated every hour. Never miss a free game again.',
  keywords: ['free games', 'epic games free', 'steam free games', 'game deals', 'pc games free'],
  authors: [{ name: 'FreeGames Tracker' }],
  openGraph: {
    title: 'Free Games Tracker',
    description: 'Track free games from Epic Games & Steam. Updated every hour.',
    type: 'website',
    siteName: 'FreeGames Tracker',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'FreeGames Tracker',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Games Tracker',
    description: 'Track free games from Epic Games & Steam in real-time.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg-primary font-body text-text-primary antialiased min-h-screen">
        <div className="relative">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#111827',
              color: '#E8EDF5',
              border: '1px solid #243044',
              borderRadius: '12px',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#00FF88', secondary: '#111827' },
            },
            error: {
              iconTheme: { primary: '#FF3B5C', secondary: '#111827' },
            },
          }}
        />
      </body>
    </html>
  );
}
