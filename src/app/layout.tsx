
import type { Metadata, Viewport } from 'next';
import './globals.css';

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
};

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Cormorant+SC:wght@300;400;500&family=DM+Sans:wght@200;300;400;500&display=swap"
          rel="stylesheet"
        />
        <style>{`
          *, *::before, *::after {
            cursor: none !important;
          }
          @media (hover: none) {
            *, *::before, *::after {
              cursor: auto !important;
            }
            #cursor-dot, #cursor-ring {
              display: none !important;
            }
          }
        `}</style>
      </head>

      <body className="font-body antialiased bg-[#0A0A0A] text-white overflow-x-hidden selection:bg-white/10 selection:text-white">
        <div
          id="cursor-dot"
          className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
        />
        <div
          id="cursor-ring"
          className="fixed top-0 left-0 w-8 h-8 border border-white/20 rounded-full pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 transition-[width,height,border-color,transform] duration-300 ease-out"
        />

        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            var dot = document.getElementById('cursor-dot');
            var ring = document.getElementById('cursor-ring');
            if (!dot || !ring) return;

            var mouseX = 0, mouseY = 0;
            var ringX = 0, ringY = 0;

            document.addEventListener('mousemove', function(e) {
              mouseX = e.clientX;
              mouseY = e.clientY;
              dot.style.left = mouseX + 'px';
              dot.style.top = mouseY + 'px';
            });

            function animateRing() {
              ringX += (mouseX - ringX) * 0.15;
              ringY += (mouseY - ringY) * 0.15;
              ring.style.left = ringX + 'px';
              ring.style.top = ringY + 'px';
              requestAnimationFrame(animateRing);
            }
            animateRing();

            function handleEnter() {
              ring.style.width = '56px';
              ring.style.height = '56px';
              ring.style.borderColor = 'rgba(255,255,255,0.4)';
              dot.style.transform = 'translate(-50%, -50%) scale(0)';
            }
            function handleLeave() {
              ring.style.width = '32px';
              ring.style.height = '32px';
              ring.style.borderColor = 'rgba(255,255,255,0.2)';
              dot.style.transform = 'translate(-50%, -50%) scale(1)';
            }

            // Using event delegation to capture dynamically created elements (like Sheet/Dialog buttons)
            document.addEventListener('mouseover', function(e) {
              var target = e.target;
              while (target && target !== document) {
                if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.getAttribute('role') === 'button') {
                  handleEnter();
                  return;
                }
                target = target.parentNode;
              }
            });

            document.addEventListener('mouseout', function(e) {
              var target = e.target;
              if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.getAttribute('role') === 'button') {
                handleLeave();
              }
            });
          })();
        `}} />

        {children}
      </body>
    </html>
  );
}
