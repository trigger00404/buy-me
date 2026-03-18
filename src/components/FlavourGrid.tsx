"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ShoppingCart } from 'lucide-react';

const FLAVOURS = [
  {
    id:          'the-edge',
    name:        'The Edge',
    sub:         'Sharp Persian Lime',
    price:       '₹49',
    color:       '#10B981',
    colorGlow:   'rgba(16, 185, 129, 0.18)',
    colorBorder: 'rgba(16, 185, 129, 0.25)',
    image:       '/images/citrus-flavour.png',
    number:      '03',
  },
  {
    id:          'midnight-berry',
    name:        'Midnight Berry',
    sub:         'Wild Forest Essence',
    price:       '₹49',
    color:       '#7C3AED',
    colorGlow:   'rgba(124, 58, 237, 0.18)',
    colorBorder: 'rgba(124, 58, 237, 0.25)',
    image:       '/images/berry-flavour.png',
    number:      '02',
  },
  {
    id:          'first-bloom',
    name:        'First Bloom',
    sub:         'Damask Rose Petals',
    price:       '₹49',
    color:       '#F43F5E',
    colorGlow:   'rgba(244, 63, 94, 0.18)',
    colorBorder: 'rgba(244, 63, 94, 0.25)',
    image:       '/images/mint-flavour.png',
    number:      '04',
  },
  {
    id:          'golden-hour',
    name:        'Golden Hour',
    sub:         'Alphonso Mango Fizz',
    price:       '₹49',
    color:       '#F59E0B',
    colorGlow:   'rgba(245, 158, 11, 0.18)',
    colorBorder: 'rgba(245, 158, 11, 0.25)',
    image:       '/images/tropical-flavour.png',
    number:      '01',
  },
];

export function FlavourGrid() {
  const [hoveredId,    setHoveredId]    = useState<string | null>(null);
  const [cart,         setCart]         = useState<string[]>([]);
  const [toastMsg,     setToastMsg]     = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  };

  const handleAddToCart = (f: typeof FLAVOURS[0], e: React.MouseEvent) => {
    e.stopPropagation();
    setCart(prev => [...prev, f.id]);
    showToast(`${f.name} added to cart ✓`);
  };

  return (
    <section
      id="all-flavours"
      className="relative w-full bg-[#0A0A0A] px-6 md:px-16 py-24"
    >
      <style>{`
        @keyframes canLift {
          from { transform: translateY(0px) scale(1); }
          to   { transform: translateY(-14px) scale(1.05); }
        }
        @keyframes gridFadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .grid-card {
          animation: gridFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards;
          opacity: 0;
        }
        .can-lift {
          animation: canLift 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards;
        }
        .can-rest {
          animation: canLift 0.4s cubic-bezier(0.34,1.56,0.64,1) reverse forwards;
        }
      `}</style>

      {/* ── Section header ── */}
      <div className="flex items-end justify-between mb-16">
        <div>
          <p className="text-[8px] uppercase tracking-[0.7em] text-white/20 font-light mb-3">
            All Varieties
          </p>
          <h2
            className="font-headline font-extralight text-white/80 leading-none"
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
          >
            The Collection
          </h2>
        </div>
        <p
          className="font-headline italic text-white/20 font-light hidden md:block"
          style={{ fontSize: '1.2rem' }}
        >
          4 flavours · 250ml · ₹49 each
        </p>
      </div>

      {/* ── 2x2 Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
        {FLAVOURS.map((f, i) => {
          const isHovered = hoveredId === f.id;
          const cartCount = cart.filter(id => id === f.id).length;

          return (
            <div
              key={f.id}
              className="grid-card group relative overflow-hidden"
              style={{
                animationDelay: `${i * 80}ms`,
                aspectRatio:    '3/4',
                border:         `1px solid ${isHovered ? f.colorBorder : 'rgba(255,255,255,0.06)'}`,
                background:     isHovered
                  ? `linear-gradient(160deg, ${f.color}10 0%, ${f.color}05 60%, #0D0D0D 100%)`
                  : '#0D0D0D',
                transition:     'border-color 0.5s ease, background 0.6s ease',
                cursor:         'pointer',
              }}
              onMouseEnter={() => setHoveredId(f.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Ghost flavour name behind image */}
              <p
                className="absolute inset-0 flex items-center justify-center font-headline font-extralight select-none pointer-events-none leading-none text-center z-0"
                style={{
                  fontSize:      'clamp(3.5rem, 10vw, 8rem)',
                  color:         f.color,
                  opacity:       isHovered ? 0.06 : 0.025,
                  letterSpacing: '-0.04em',
                  transition:    'opacity 0.5s ease',
                }}
              >
                {f.name}
              </p>

              {/* Top corner number */}
              <div className="absolute top-5 left-6 z-20">
                <p
                  className="text-[9px] uppercase tracking-[0.5em] font-light transition-colors duration-500"
                  style={{ color: isHovered ? f.color : 'rgba(255,255,255,0.15)' }}
                >
                  {f.number}
                </p>
              </div>

              {/* ── Product image ── */}
              <div className="absolute inset-0 flex items-center justify-center z-10 px-10 pt-10 pb-28">
                <div
                  className={cn(
                    "relative w-full h-full",
                    isHovered ? "can-lift" : "can-rest"
                  )}
                >
                  <Image
                    src={f.image}
                    alt={f.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{
                      // ✨ Coloured glow on the actual image
                      filter: isHovered
                        ? `drop-shadow(0 0 30px ${f.colorGlow}) drop-shadow(0 20px 50px ${f.colorGlow})`
                        : 'drop-shadow(0 10px 30px rgba(0,0,0,0.6))',
                      transition: 'filter 0.6s ease',
                    }}
                  />
                </div>

                {/* Floor glow — sits under the image */}
                <div
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[55%] h-8 rounded-full blur-[28px] pointer-events-none transition-all duration-700"
                  style={{
                    backgroundColor: f.color,
                    opacity:         isHovered ? 0.35 : 0.08,
                  }}
                />
              </div>

              {/* Bottom gradient fade for text legibility */}
              <div
                className="absolute bottom-0 left-0 right-0 h-40 z-15 pointer-events-none"
                style={{
                  background: 'linear-gradient(to top, #0D0D0D 40%, transparent 100%)',
                }}
              />

              {/* ── Bottom details ── */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                <div className="flex flex-col gap-1 mb-4">
                  <h3
                    className="font-headline font-light leading-tight transition-colors duration-300"
                    style={{
                      fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
                      color:    isHovered ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.7)',
                    }}
                  >
                    {f.name}
                  </h3>
                  <p className="text-[9px] uppercase tracking-[0.45em] font-light text-white/25">
                    {f.sub}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <p
                    className="font-headline font-light transition-colors duration-400"
                    style={{
                      fontSize: '1.4rem',
                      color:    isHovered ? f.color : 'rgba(255,255,255,0.3)',
                    }}
                  >
                    {f.price}
                  </p>

                  <button
                    onClick={(e) => handleAddToCart(f, e)}
                    className="relative flex items-center gap-2.5 px-6 py-3 text-[8px] uppercase tracking-[0.4em] font-light transition-all duration-300 active:scale-95"
                    style={{
                      backgroundColor: isHovered ? f.color   : 'transparent',
                      color:           isHovered ? '#0A0A0A' : 'rgba(255,255,255,0.3)',
                      border:          `1px solid ${isHovered ? f.color : 'rgba(255,255,255,0.1)'}`,
                    }}
                  >
                    <ShoppingCart size={11} strokeWidth={1.5} />
                    <span>Add</span>
                    {cartCount > 0 && (
                      <span
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-[7px] flex items-center justify-center font-bold"
                        style={{ backgroundColor: f.color, color: '#0A0A0A' }}
                      >
                        {cartCount}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Bottom CTA ── */}
      <div className="mt-20 flex flex-col items-center gap-5">
        <div className="flex items-center gap-4">
          <div className="h-px w-12 bg-white/10" />
          <p className="text-white/20 text-[8px] uppercase tracking-[0.6em] font-light">
            Curated for the discerning palate
          </p>
          <div className="h-px w-12 bg-white/10" />
        </div>
        <button className="group relative overflow-hidden border border-white/10 text-white/40 hover:text-white px-14 py-4 text-[9px] uppercase tracking-[0.5em] font-light transition-all duration-500">
          <span className="relative z-10">Order All 4</span>
          <div className="absolute inset-0 bg-white/[0.04] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
        </button>
      </div>

      {/* ── Toast ── */}
      <div
        className={cn(
          "fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] px-8 py-4 border backdrop-blur-xl text-[10px] uppercase tracking-[0.4em] font-light whitespace-nowrap transition-all duration-400",
          toastVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        )}
        style={{
          backgroundColor: 'rgba(10,10,10,0.95)',
          borderColor:     'rgba(255,255,255,0.1)',
          color:           'rgba(255,255,255,0.6)',
        }}
      >
        {toastMsg}
      </div>
    </section>
  );
}
