import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ParticleBackground } from '@/components/ParticleBackground';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'Buy Me | Luxury Refreshment. Honest Price.',
  description: 'Premium sparkling water for those with taste. Four bold flavours, crafted for the discerning palate.',
  keywords: ['sparkling water', 'luxury water', 'flavoured water', 'Buy Me', 'premium drinks', 'natural sparkling water'],
  authors: [{ name: 'Buy Me' }],
  creator: 'Buy Me',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    title: 'Buy Me | Luxury Refreshment. Honest Price.',
    description: 'Premium sparkling water. Four bold flavours. Crafted for those with taste.',
    siteName: 'Buy Me',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buy Me | Luxury Refreshment. Honest Price.',
    description: 'Premium sparkling water. Four bold flavours. Crafted for those with taste.',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,200;0,300;0,400;0,500;1,200;1,300;1,400&family=Cormorant+SC:wght@300;400;500&family=DM+Sans:opsz,wght@9..40,200;9..40,300;9..40,400;9..40,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased bg-[#0A0A0A] text-white overflow-x-hidden selection:bg-white/15 selection:text-white">
        <FirebaseClientProvider>
          {/* Floating particle background — fixed, behind everything */}
          <ParticleBackground />

          {/* Content layer */}
          <div className="relative z-10">
            {children}
          </div>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}