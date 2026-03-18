"use client";

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { ShoppingCart } from 'lucide-react';

const FLAVOURS = [
  {
    id:          'golden-hour',
    name:        'Golden Hour',
    sub:         'Alphonso Mango Fizz',
    description: 'The taste of a perfect evening.',
    price:       '₹49',
    color:       '#F59E0B',
    colorGlow:   'rgba(245, 158, 11, 0.18)',
    colorBorder: 'rgba(245, 158, 11, 0.25)',
    emoji:       '🥭',
    number:      '01',
  },
  {
    id:          'midnight-berry',
    name:        'Midnight Berry',
    sub:         'Wild Forest Essence',
    description: 'Dark and complex. Lingers long.',
    price:       '₹49',
    color:       '#7C3AED',
    colorGlow:   'rgba(124, 58, 237, 0.18)',
    colorBorder: 'rgba(124, 58, 237, 0.25)',
    emoji:       '🫐',
    number:      '02',
  },
  {
    id:          'the-edge',
    name:        'The Edge',
    sub:         'Sharp Persian Lime',
    description: 'Bold, unapologetic, unforgettable.',
    price:       '₹49',
    color:       '#10B981',
    colorGlow:   'rgba(16, 185, 129, 0.18)',
    colorBorder: 'rgba(16, 185, 129, 0.25)',
    emoji:       '🍋',
    number:      '03',
  },
  {
    id:          'first-bloom',
    name:        'First Bloom',
    sub:         'Damask Rose Petals',
    description: 'Feminine, floral, impossibly refined.',
    price:       '₹49',
    color:       '#F43F5E',
    colorGlow:   'rgba(244, 63, 94, 0.18)',
    colorBorder: 'rgba(244, 63, 94, 0.25)',
    emoji:       '🌸',
    number:      '04',
  },
];

export function FlavourGrid() {
  const [hoveredId, setHoveredId]   = useState<string | null>(null);
  const [cart,      setCart]        = useState<string[]>([]);
  const [toastMsg,  setToastMsg]    = useState('');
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
        @keyframes canBob {
          0%, 100% { transform: translateY(0px) scale(1); }
          50%       { transform: translateY(-8px) scale(1.02); }
        }
        @keyframes gridFadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .card-can { animation: canBob 5s ease-in-out infinite; }
        .grid-card { animation: gridFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards; }
      `}</style>

      {/* ── Section header ── */}
      <div className="flex items-end justify-between mb-16">
        <div>
          <p className="text-[8px] uppercase tracking-[0.7em] text-white/20 font-light mb-3">
            All Varieties
          </p>
          <h2 className="font-headline font-extralight text-white/80 leading-none"
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
          >
            The Collection
          </h2>
        </div>
        <p className="font-headline italic text-white/20 font-light hidden md:block"
          style={{ fontSize: '1.2rem' }}
        >
          4 flavours · 250ml · ₹49 each
        </p>
      </div>

      {/* ── 2x2 Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
        {FLAVOURS.map((f, i) => {
          const isHovered      = hoveredId === f.id;
          const cartCount      = cart.filter(id => id === f.id).length;

          return (
            <div
              key={f.id}
              className="grid-card group relative overflow-hidden cursor-pointer"
              style={{
                animationDelay:  `${i * 80}ms`,
                opacity:         0,
                aspectRatio:     '3/4',
                border:          `1px solid ${isHovered ? f.colorBorder : 'rgba(255,255,255,0.06)'}`,
                transition:      'border-color 0.5s ease',
                background:      isHovered
                  ? `linear-gradient(160deg, ${f.color}12 0%, ${f.color}06 50%, transparent 100%)`
                  : '#111111',
              }}
              onMouseEnter={() => setHoveredId(f.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Background flavour name — ghost text */}
              <p
                className="absolute inset-0 flex items-center justify-center font-headline font-extralight select-none pointer-events-none leading-none text-center"
                style={{
                  fontSize:      'clamp(4rem, 12vw, 9rem)',
                  color:         f.color,
                  opacity:       isHovered ? 0.06 : 0.025,
                  letterSpacing: '-0.04em',
                  transition:    'opacity 0.5s ease',
                }}
              >
                {f.name}
              </p>

              {/* Top corner number */}
              <div className="absolute top-5 left-6 z-10">
                <p
                  className="text-[9px] uppercase tracking-[0.5em] font-light transition-colors duration-500"
                  style={{ color: isHovered ? f.color : 'rgba(255,255,255,0.15)' }}
                >
                  {f.number}
                </p>
              </div>

              {/* Can visual — centered */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className={cn("relative transition-all duration-700", isHovered ? "card-can" : "")}
                  style={{
                    width:  '110px',
                    height: '185px',
                  }}
                >
                  {/* Can body */}
                  <div
                    className="w-full h-full relative overflow-hidden flex flex-col items-center justify-center gap-3"
                    style={{
                      borderRadius: '28px',
                      background:   `linear-gradient(160deg, ${f.color}25 0%, ${f.color}0C 55%, transparent 100%)`,
                      border:       `1px solid ${isHovered ? f.colorBorder : 'rgba(255,255,255,0.07)'}`,
                      transition:   'border-color 0.5s ease, background 0.5s ease',
                      boxShadow:    isHovered ? `0 20px 60px ${f.colorGlow}` : 'none',
                    }}
                  >
                    {/* Top cap */}
                    <div
                      className="absolute top-0 left-0 right-0 h-8 rounded-t-[28px]"
                      style={{ background: `linear-gradient(to bottom, ${f.color}20, transparent)` }}
                    />

                    {/* Emoji */}
                    <span style={{ fontSize: '2.2rem', lineHeight: 1, filter: `drop-shadow(0 0 12px ${f.colorGlow})` }}>
                      {f.emoji}
                    </span>

                    {/* Thin divider */}
                    <div className="w-6 h-px" style={{ backgroundColor: f.color, opacity: 0.2 }} />

                    {/* Name on can */}
                    <p
                      className="font-headline font-light text-center leading-tight px-2"
                      style={{ color: f.color, fontSize: '0.6rem', opacity: 0.7, letterSpacing: '0.1em' }}
                    >
                      {f.name}
                    </p>

                    {/* Bottom cap */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-6 rounded-b-[28px]"
                      style={{ background: `linear-gradient(to top, ${f.color}15, transparent)` }}
                    />

                    {/* Left rim light */}
                    <div
                      className="absolute top-[10%] left-0 w-[1px] h-[70%]"
                      style={{ background: `linear-gradient(to bottom, transparent, ${f.color}40, transparent)` }}
                    />
                    {/* Shine streak */}
                    <div
                      className="absolute top-[15%] left-[22%] w-[1.5px] h-[30%] rounded-full"
                      style={{ background: `linear-gradient(to bottom, ${f.color}55, transparent)` }}
                    />
                  </div>

                  {/* Floor glow */}
                  <div
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[80%] h-10 rounded-full blur-[30px] -z-10 transition-opacity duration-500"
                    style={{
                      backgroundColor: f.colorGlow,
                      opacity:         isHovered ? 1 : 0.3,
                    }}
                  />
                </div>
              </div>

              {/* Bottom info — always visible */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                {/* Gradient fade above text */}
                <div
                  className="absolute inset-x-0 -top-12 h-12"
                  style={{ background: 'linear-gradient(to bottom, transparent, rgba(10,10,10,0.8))' }}
                />

                <div className="relative">
                  <h3
                    className="font-headline font-light text-white/80 leading-tight mb-1 transition-colors duration-300"
                    style={{
                      fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
                      color:    isHovered ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.75)',
                    }}
                  >
                    {f.name}
                  </h3>
                  <p className="text-[9px] uppercase tracking-[0.45em] font-light text-white/30 mb-4">
                    {f.sub}
                  </p>

                  {/* Price + Add to Cart row */}
                  <div className="flex items-center justify-between">
                    <p
                      className="font-headline font-light transition-colors duration-300"
                      style={{
                        fontSize: '1.3rem',
                        color:    isHovered ? f.color : 'rgba(255,255,255,0.35)',
                      }}
                    >
                      {f.price}
                    </p>

                    <button
                      onClick={(e) => handleAddToCart(f, e)}
                      className="relative flex items-center gap-2 px-5 py-2.5 text-[8px] uppercase tracking-[0.4em] font-light transition-all duration-300 active:scale-95"
                      style={{
                        backgroundColor: isHovered ? f.color          : 'transparent',
                        color:           isHovered ? '#0A0A0A'        : 'rgba(255,255,255,0.3)',
                        border:          `1px solid ${isHovered ? f.color : 'rgba(255,255,255,0.1)'}`,
                      }}
                    >
                      <ShoppingCart size={10} strokeWidth={1.5} />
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
            </div>
          );
        })}
      </div>

      {/* ── Bottom CTA ── */}
      <div className="flex flex-col items-center mt-16 gap-4">
        <p className="text-white/20 text-[9px] uppercase tracking-[0.6em] font-light">
          Mix and match your favourites
        </p>
        <button className="border border-white/15 text-white/40 hover:text-white hover:border-white/35 px-14 py-4 text-[9px] uppercase tracking-[0.5em] font-light transition-all duration-400">
          Order All 4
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
