"use client";

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { ShoppingCart, ArrowRight } from 'lucide-react';

const FLAVOURS = [
  {
    id:          'golden-hour',
    name:        'Golden Hour',
    sub:         'Mango Fizz',
    description: 'Sun-drenched alphonso mango, kissed with a hint of saffron. The taste of a perfect evening.',
    note:        'Tropical · Warm · Euphoric',
    price:       '₹49',
    color:       '#F59E0B',
    colorGlow:   'rgba(245, 158, 11, 0.15)',
    colorBorder: 'rgba(245, 158, 11, 0.2)',
    bg:          'radial-gradient(ellipse 60% 70% at 60% 50%, rgba(245,158,11,0.07) 0%, transparent 100%)',
    emoji:       '🥭',
    number:      '01',
    volume:      '250ml',
    ingredients: ['Alphonso Mango Extract', 'Saffron Essence', 'Carbonated Water', 'Natural Flavours'],
  },
  {
    id:          'midnight-berry',
    name:        'Midnight Berry',
    sub:         'Wild Blueberry',
    description: 'Deep forest blueberries, dark and complex. A flavour that lingers long after the last sip.',
    note:        'Rich · Dark · Mysterious',
    price:       '₹49',
    color:       '#7C3AED',
    colorGlow:   'rgba(124, 58, 237, 0.15)',
    colorBorder: 'rgba(124, 58, 237, 0.2)',
    bg:          'radial-gradient(ellipse 60% 70% at 60% 50%, rgba(124,58,237,0.07) 0%, transparent 100%)',
    emoji:       '🫐',
    number:      '02',
    volume:      '250ml',
    ingredients: ['Wild Blueberry Extract', 'Blackcurrant Essence', 'Carbonated Water', 'Natural Flavours'],
  },
  {
    id:          'the-edge',
    name:        'The Edge',
    sub:         'Lime & Salt',
    description: 'Sharp Persian lime, finished with a whisper of sea salt. Bold, unapologetic, unforgettable.',
    note:        'Sharp · Saline · Bold',
    price:       '₹49',
    color:       '#10B981',
    colorGlow:   'rgba(16, 185, 129, 0.15)',
    colorBorder: 'rgba(16, 185, 129, 0.2)',
    bg:          'radial-gradient(ellipse 60% 70% at 60% 50%, rgba(16,185,129,0.07) 0%, transparent 100%)',
    emoji:       '🍋',
    number:      '03',
    volume:      '250ml',
    ingredients: ['Persian Lime Extract', 'Sea Salt', 'Carbonated Water', 'Natural Flavours'],
  },
  {
    id:          'first-bloom',
    name:        'First Bloom',
    sub:         'Rose & Lychee',
    description: 'Delicate Damask rose petals with silky lychee. Feminine, floral, and impossibly refined.',
    note:        'Floral · Silky · Romantic',
    price:       '₹49',
    color:       '#F43F5E',
    colorGlow:   'rgba(244, 63, 94, 0.15)',
    colorBorder: 'rgba(244, 63, 94, 0.2)',
    bg:          'radial-gradient(ellipse 60% 70% at 60% 50%, rgba(244,63,94,0.07) 0%, transparent 100%)',
    emoji:       '🌸',
    number:      '04',
    volume:      '250ml',
    ingredients: ['Damask Rose Water', 'Lychee Extract', 'Carbonated Water', 'Natural Flavours'],
  },
];

export function FlavourShowcase() {
  const [active,       setActive]       = useState(0);
  const [animating,    setAnimating]    = useState(false);
  const [cart,         setCart]         = useState<string[]>([]);
  const [toastMsg,     setToastMsg]     = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [detailOpen,   setDetailOpen]   = useState(false);
  const intervalRef = useRef<NodeJS.Timeout>(null);
  const canRef      = useRef<HTMLDivElement>(null);

  const current            = FLAVOURS[active];
  const cartCountForActive = cart.filter(id => id === current.id).length;

  // Auto-cycle
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      handleGoTo((prev: number) => (prev + 1) % FLAVOURS.length);
    }, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  // Mouse parallax
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!canRef.current) return;
      const x = (e.clientX / window.innerWidth  - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      canRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  };

  const handleGoTo = (indexOrUpdater: number | ((prev: number) => number)) => {
    if (animating) return;
    setAnimating(true);
    setDetailOpen(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimeout(() => {
      setActive(prev =>
        typeof indexOrUpdater === 'function' ? indexOrUpdater(prev) : indexOrUpdater
      );
      setAnimating(false);
    }, 350);
    intervalRef.current = setInterval(() => {
      handleGoTo((prev: number) => (prev + 1) % FLAVOURS.length);
    }, 5000);
  };

  const handleAddToCart = () => {
    setCart(prev => [...prev, current.id]);
    showToast(`${current.name} added to cart ✓`);
  };

  const handleDiscover = () => {
    setDetailOpen(prev => !prev);
  };

  return (
    <section
      id="flavours"
      className="relative w-full min-h-screen flex flex-col overflow-hidden bg-[#0A0A0A]"
    >
      <style>{`
        @keyframes canFloat {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-14px); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes progressFill {
          from { width: 0%; }
          to   { width: 100%; }
        }
        @keyframes detailReveal {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .can-float    { animation: canFloat 6s ease-in-out infinite; }
        .text-reveal  { animation: fadeSlideUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards; }
        .label-reveal { animation: fadeSlideDown 0.5s cubic-bezier(0.22,1,0.36,1) forwards; }
        .detail-reveal{ animation: detailReveal 0.4s cubic-bezier(0.22,1,0.36,1) forwards; }
      `}</style>

      {/* ── Background glow ── */}
      <div
        className="absolute inset-0 z-0 transition-all duration-1000 ease-out"
        style={{ background: current.bg }}
      />

      {/* ── Header ── */}
      <div className="relative z-10 flex items-center justify-between px-8 md:px-20 pt-32 pb-8">
        <p className="text-[8px] uppercase tracking-[0.7em] text-white/20 font-light">
          Our Collection
        </p>
        <div className="flex items-center gap-4">
          {/* Mini cart preview */}
          {cart.length > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1">
                {[...new Set(cart)].slice(0, 3).map((id, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full border border-[#0A0A0A] flex items-center justify-center text-xs bg-white/10"
                  >
                    {FLAVOURS.find(f => f.id === id)?.emoji}
                  </div>
                ))}
              </div>
              <p className="text-[8px] text-white/25 uppercase tracking-widest font-light">
                {cart.length} in cart
              </p>
            </div>
          )}
          <p className="text-[8px] uppercase tracking-[0.5em] text-white/15 font-light">
            {active + 1} / {FLAVOURS.length}
          </p>
        </div>
      </div>

      {/* ── Main content grid ── */}
      <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-2 items-center gap-0 px-8 md:px-20 pb-8">

        {/* LEFT — text content */}
        <div className="flex flex-col justify-center order-2 md:order-1 mt-10 md:mt-0">

          <div
            key={`num-${active}`}
            className="label-reveal text-[10px] uppercase tracking-[0.6em] font-light mb-6"
            style={{ color: current.color, opacity: 0.6 }}
          >
            No. {current.number}
          </div>

          <h2
            key={`name-${active}`}
            className="text-reveal font-headline font-extralight tracking-[-0.02em] leading-[0.95] mb-3"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', opacity: 0 }}
          >
            {current.name}
          </h2>

          <p
            key={`sub-${active}`}
            className="text-reveal font-headline italic font-light text-white/30 mb-8"
            style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)', opacity: 0, animationDelay: '80ms' }}
          >
            {current.sub}
          </p>

          <div
            className="h-px mb-8 transition-colors duration-1000"
            style={{ width: '60px', backgroundColor: current.color, opacity: 0.3 }}
          />

          <p
            key={`desc-${active}`}
            className="text-reveal text-white/40 font-light leading-[1.85] max-w-sm mb-6 text-sm md:text-base"
            style={{ opacity: 0, animationDelay: '140ms' }}
          >
            {current.description}
          </p>

          <p
            key={`price-${active}`}
            className="text-reveal font-headline font-light mb-6"
            style={{ fontSize: '2rem', color: current.color, opacity: 0, animationDelay: '170ms' }}
          >
            {current.price}
            <span className="text-white/20 text-sm font-light ml-2 tracking-widest">per can</span>
          </p>

          <div
            key={`note-${active}`}
            className="label-reveal inline-flex self-start border text-[9px] uppercase tracking-[0.45em] font-light px-5 py-2.5 mb-10"
            style={{ borderColor: current.colorBorder, color: current.color, opacity: 0, animationDelay: '200ms' }}
          >
            {current.note}
          </div>

          {/* CTA Buttons */}
          <div
            key={`cta-${active}`}
            className="text-reveal flex flex-col sm:flex-row gap-4"
            style={{ opacity: 0, animationDelay: '260ms' }}
          >
            <button
              onClick={handleAddToCart}
              className="group relative overflow-hidden flex items-center justify-center gap-2.5 px-10 py-4 text-[9px] uppercase tracking-[0.45em] font-light transition-all duration-300 hover:opacity-85 active:scale-[0.97]"
              style={{ backgroundColor: current.color, color: '#0A0A0A' }}
            >
              <ShoppingCart size={12} strokeWidth={1.5} />
              <span>Add to Cart</span>
              {cartCountForActive > 0 && (
                <span
                  className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full text-[7px] flex items-center justify-center font-bold"
                  style={{ backgroundColor: '#0A0A0A', color: current.color }}
                >
                  {cartCountForActive}
                </span>
              )}
            </button>

            <button
              onClick={handleDiscover}
              className="group flex items-center justify-center gap-2.5 px-10 py-4 text-[9px] uppercase tracking-[0.45em] font-light border transition-all duration-300 hover:bg-white/[0.04] active:scale-[0.97]"
              style={{
                borderColor: detailOpen ? current.color : current.colorBorder,
                color: detailOpen ? current.color : 'rgba(255,255,255,0.45)',
              }}
            >
              <span>{detailOpen ? 'Close Details' : 'Discover More'}</span>
              <ArrowRight
                size={12}
                strokeWidth={1.5}
                className="transition-transform duration-300"
                style={{ transform: detailOpen ? 'rotate(90deg)' : 'translateX(0px)' }}
              />
            </button>
          </div>

          {/* Ingredient detail panel */}
          {detailOpen && (
            <div
              className="detail-reveal mt-8 pt-8 border-t"
              style={{ borderColor: current.colorBorder }}
            >
              <p
                className="text-[8px] uppercase tracking-[0.6em] font-light mb-5"
                style={{ color: current.color, opacity: 0.55 }}
              >
                What's Inside
              </p>

              <div className="flex flex-col gap-3 mb-6">
                {current.ingredients.map((ing, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ backgroundColor: current.color, opacity: 0.45 }}
                    />
                    <p className="text-white/35 text-[11px] font-light tracking-wide">
                      {ing}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className="flex items-center justify-between p-4 border"
                style={{ borderColor: current.colorBorder }}
              >
                <div>
                  <p className="text-[8px] uppercase tracking-[0.4em] text-white/20 font-light mb-1">
                    Volume
                  </p>
                  <p
                    className="font-headline text-2xl font-light"
                    style={{ color: current.color, opacity: 0.75 }}
                  >
                    {current.volume}
                    <span className="text-white/20 text-xs ml-2 tracking-widest font-light">
                      slim can
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[8px] uppercase tracking-[0.4em] text-white/20 font-light mb-1">
                    Calories
                  </p>
                  <p
                    className="font-headline text-2xl font-light"
                    style={{ color: current.color, opacity: 0.75 }}
                  >
                    0
                    <span className="text-white/20 text-xs ml-1 tracking-widest font-light">
                      kcal
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — product visual */}
        <div className="flex items-center justify-center order-1 md:order-2 relative">
          <p
            key={`bg-${active}`}
            className="absolute font-headline font-extralight select-none pointer-events-none text-center leading-none"
            style={{
              fontSize:      'clamp(4rem, 16vw, 14rem)',
              color:         current.color,
              opacity:       0.04,
              letterSpacing: '-0.04em',
              whiteSpace:    'nowrap',
            }}
          >
            {current.name}
          </p>

          <div
            ref={canRef}
            style={{
              opacity:    animating ? 0 : 1,
              transform:  animating ? 'scale(0.93)' : 'scale(1)',
              transition: 'opacity 0.35s ease, transform 0.35s ease',
            }}
          >
            <div className="can-float relative w-[200px] h-[340px] md:w-[260px] md:h-[430px]">
              <div
                className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden"
                style={{
                  borderRadius: '36px',
                  background:   `linear-gradient(160deg, ${current.color}22 0%, ${current.color}0A 55%, transparent 100%)`,
                  border:       `1px solid ${current.colorBorder}`,
                }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-14 rounded-t-[36px]"
                  style={{ background: `linear-gradient(to bottom, ${current.color}18, transparent)` }}
                />

                <div className="flex flex-col items-center gap-4 px-6 relative z-10">
                  <span
                    style={{
                      fontSize: '4.5rem',
                      lineHeight: 1,
                      filter: 'drop-shadow(0 0 24px rgba(255,255,255,0.08))',
                    }}
                  >
                    {current.emoji}
                  </span>

                  <div
                    className="w-10 h-px"
                    style={{ backgroundColor: current.color, opacity: 0.25 }}
                  />

                  <div className="text-center">
                    <p
                      className="font-headline font-light leading-tight mb-1"
                      style={{ color: current.color, fontSize: '1rem', opacity: 0.85 }}
                    >
                      {current.name}
                    </p>
                    <p
                      className="text-[7px] uppercase tracking-[0.55em] font-light"
                      style={{ color: current.color, opacity: 0.35 }}
                    >
                      Buy Me · Sparkling
                    </p>
                  </div>
                </div>

                <div
                  className="absolute bottom-0 left-0 right-0 h-12 rounded-b-[36px]"
                  style={{ background: `linear-gradient(to top, ${current.color}12, transparent)` }}
                />
                <div
                  className="absolute top-[8%] left-0 w-[1px] h-[75%]"
                  style={{ background: `linear-gradient(to bottom, transparent, ${current.color}35, transparent)` }}
                />
                <div
                  className="absolute top-[8%] right-0 w-[1px] h-[75%]"
                  style={{ background: `linear-gradient(to bottom, transparent, ${current.color}18, transparent)` }}
                />
              </div>
              <div
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[75%] h-16 rounded-full blur-[45px] -z-10 transition-all duration-1000"
                style={{ backgroundColor: current.colorGlow }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Selector ── */}
      <div className="relative z-10 px-8 md:px-20 pb-16">
        <div className="h-px bg-white/[0.06] mb-8" />
        <div className="flex items-start justify-between gap-4">
          {FLAVOURS.map((f, i) => (
            <button
              key={f.id}
              onClick={() => handleGoTo(i)}
              className="group flex-1 flex flex-col gap-3 text-left"
            >
              <div className="h-px w-full bg-white/[0.06]">
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    width: i === active ? '100%' : '0%',
                    backgroundColor: f.color,
                  }}
                />
              </div>
              <p
                className="text-[8px] uppercase tracking-[0.4em] font-light transition-colors duration-300"
                style={{ color: i === active ? f.color : 'rgba(255,255,255,0.2)' }}
              >
                {f.number}
              </p>
              <p
                className={cn(
                  "font-headline font-light transition-all duration-300 leading-tight text-[0.85rem] md:text-[1.05rem]",
                  i === active ? "text-white/80" : "text-white/20 group-hover:text-white/40"
                )}
              >
                {f.name}
              </p>
            </button>
          ))}
        </div>
        <div className="mt-8 h-px bg-white/[0.05] overflow-hidden">
          <div
            key={`prog-${active}`}
            className="h-full"
            style={{
              backgroundColor: current.color,
              opacity: 0.35,
              animation: 'progressFill 5s linear forwards',
            }}
          />
        </div>
      </div>

      {/* ── Toast ── */}
      <div
        className={cn(
          "fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] px-8 py-4 border backdrop-blur-xl text-[10px] uppercase tracking-[0.4em] font-light whitespace-nowrap transition-all duration-400",
          toastVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        )}
        style={{
          backgroundColor: 'rgba(10,10,10,0.95)',
          borderColor: current.colorBorder,
          color: current.color,
        }}
      >
        {toastMsg}
      </div>
    </section>
  );
}
