"use client";

import React, { useEffect, useRef } from 'react';

export function CursorFollower() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX  = 0, ringY  = 0;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top  = mouseY + 'px';
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      rafId = requestAnimationFrame(animateRing);
    };

    const onMouseEnterLink = () => {
      ring.style.width       = '52px';
      ring.style.height      = '52px';
      ring.style.borderColor = 'rgba(255,255,255,0.5)';
      dot.style.transform    = 'translate(-50%, -50%) scale(0)';
    };

    const onMouseLeaveLink = () => {
      ring.style.width       = '32px';
      ring.style.height      = '32px';
      ring.style.borderColor = 'rgba(255,255,255,0.2)';
      dot.style.transform    = 'translate(-50%, -50%) scale(1)';
    };

    const attachLinkListeners = () => {
      document.querySelectorAll('a, button, [data-cursor="expand"]')
        .forEach(el => {
          el.removeEventListener('mouseenter', onMouseEnterLink);
          el.removeEventListener('mouseleave', onMouseLeaveLink);
          el.addEventListener('mouseenter', onMouseEnterLink);
          el.addEventListener('mouseleave', onMouseLeaveLink);
        });
    };

    document.addEventListener('mousemove', onMouseMove);
    animateRing();
    attachLinkListeners();

    // Re-attach on DOM changes (for dynamic elements like Dialogs/Sheets)
    const observer = new MutationObserver(() => {
      attachLinkListeners();
    });
    
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <style>{`
        *, *::before, *::after {
          cursor: none !important;
        }
        @media (hover: none) {
          *, *::before, *::after {
            cursor: auto !important;
          }
          .custom-cursor {
            display: none !important;
          }
        }
      `}</style>

      {/* Dot — snaps instantly */}
      <div
        ref={dotRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[99999]"
        style={{
          width: '5px',
          height: '5px',
          borderRadius: '9999px',
          backgroundColor: 'rgba(255,255,255,0.9)',
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.15s ease',
        }}
      />

      {/* Ring — lags behind smoothly */}
      <div
        ref={ringRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[99998]"
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '9999px',
          border: '1px solid rgba(255,255,255,0.2)',
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.3s ease, height 0.3s ease, border-color 0.3s ease',
        }}
      />
    </>
  );
}
