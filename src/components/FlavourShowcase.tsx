"use client";

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const FLAVOURS = [
  {
    id:          'golden-hour',
    name:        'Golden Hour',
    sub:         'Mango Fizz',
    description: 'Sun-drenched alphonso mango, kissed with a hint of saffron. The taste of a perfect evening.',
    note:        'Tropical · Warm · Euphoric',
    color:       '#F59E0B',
    colorDark:   '#78350F',
    colorGlow:   'rgba(245, 158, 11, 0.12)',
    colorBorder: 'rgba(245, 158, 11, 0.15)',
    bg:          'radial-gradient(ellipse 60% 70% at 60% 50%, rgba(245,158,11,0.06) 0%, transparent 100%)',
    imageId:     'tropical-flavour',
    number:      '01',
  },
  {
    id:          'midnight-berry',
    name:        'Midnight Berry',
    sub:         'Wild Blueberry',
    description: 'Deep forest blueberries, dark and complex. A flavour that lingers long after the last sip.',
    note:        'Rich · Dark · Mysterious',
    color:       '#7C3AED',
    colorDark:   '#2E1065',
    colorGlow:   'rgba(124, 58, 237, 0.12)',
    colorBorder: 'rgba(124, 58, 237, 0.15)',
    bg:          'radial-gradient(ellipse 60% 70% at 60% 50%, rgba(124,58,237,0.06) 0%, transparent 100%)',
    imageId:     'berry-flavour',
    number:      '02',
  },
  {
    id:          'the-edge',
    name:        'The Edge',
    sub:         'Lime & Salt',
    description: 'Sharp Persian lime, finished with a whisper of sea salt. Bold, unapologetic, unforgettable.',
    note:        'Sharp · Saline · Bold',
    color:       '#10B981',
    colorDark:   '#064E3B',
    colorGlow:   'rgba(16, 185, 129, 0.12)',
    colorBorder: 'rgba(16, 185, 129, 0.15)',
    bg:          'radial-gradient(ellipse 60% 70% at 60% 50%, rgba(16,185,129,0.06) 0%, transparent 100%)',
    imageId:     'citrus-flavour',
    number:      '03',
  },
  {
    id:          'first-bloom',
    name:        'First Bloom',
    sub:         'Rose & Lychee',
    description: 'Delicate Damask rose petals with silky lychee. Feminine, floral, and impossibly refined.',
    note:        'Floral · Silky · Romantic',
    color:       '#F43F5E',
    colorDark:   '#881337',
    colorGlow:   'rgba(244, 63, 94, 0.12)',
    colorBorder: 'rgba(244, 63, 94, 0.15)',
    bg:          'radial-gradient(ellipse 60% 70% at 60% 50%, rgba(244,63,94,0.06) 0%, transparent 100%)',
    imageId:     'mint-flavour', // Mapping Rose to Mint image for now based on established PNGs
    number:      '04',
  },
];

export function FlavourShowcase() {
  const [active, setActive]     = useState(0);
  const [animating, setAnimating] = useState(false);
  const canRef                  = useRef<HTMLDivElement>(null);
  const intervalRef             = useRef<NodeJS.Timeout>(null);

  const current = FLAVOURS[active];

  const goTo = (indexOrUpdater: number | ((prev: number) => number)) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(typeof indexOrUpdater === 'function'
        ? indexOrUpdater(active)
        : indexOrUpdater
      );
      setAnimating(false);
    }, 350);
    
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      goTo((prev) => (prev + 1) % FLAVOURS.length);
    }, 5000);
  };

  // Auto-cycle flavours
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      goTo((prev) => (prev + 1) % FLAVOURS.length);
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [active, animating]);

  // Mouse parallax on can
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

  return (
    <section
      id="flavours"
      className="relative w-full min-h-screen flex flex-col overflow-hidden"
    >
      <style>{`
        @keyframes canFloat {
          0%, 100% { transform: translateY(0px);   }
          50%       { transform: translateY(-12px); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0);     }
        }
        .can-float   { animation: canFloat 6s ease-in-out infinite; }
        .text-reveal { animation: fadeSlideUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards; }
        .label-reveal{ animation: fadeSlideDown 0.5s cubic-bezier(0.22,1,0.36,1) forwards; }
      `}</style>

      {/* ── Full-screen background glow transition ── */}
      <div
        className="absolute inset-0 z-0 transition-all duration-1000 ease-out"
        style={{ background: current.bg }}
      />

      {/* ── Top label ── */}
      <div className="relative z-10 flex items-center justify-between px-8 md:px-20 pt-32 pb-8">
        <p className="text-[8px] uppercase tracking-[0.7em] text-white/20 font-light">
          Our Collection
        </p>
        <p className="text-[8px] uppercase tracking-[0.5em] text-white/15 font-light">
          {active + 1} / {FLAVOURS.length}
        </p>
      </div>

      {/* ── Main content — split layout ── */}
      <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-2 items-center gap-0 px-8 md:px-20 pb-16">

        {/* LEFT — text content */}
        <div className="flex flex-col justify-center order-2 md:order-1 mt-10 md:mt-0">

          {/* Flavour number */}
          <div
            key={`num-${active}`}
            className="label-reveal text-[10px] uppercase tracking-[0.6em] font-light mb-6"
            style={{ color: current.color, opacity: 0.6 }}
          >
            No. {current.number}
          </div>

          {/* Personality name */}
          <h2
            key={`name-${active}`}
            className="text-reveal font-headline font-extralight tracking-[-0.02em] leading-[0.95] mb-3"
            style={{
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              opacity: 0,
            }}
          >
            {current.name}
          </h2>

          {/* Sub name */}
          <p
            key={`sub-${active}`}
            className="text-reveal font-headline italic font-light text-white/30 mb-8"
            style={{
              fontSize: 'clamp(1.2rem, 3vw, 2rem)',
              opacity: 0,
              animationDelay: '80ms',
            }}
          >
            {current.sub}
          </p>

          {/* Thin divider */}
          <div
            className="h-px mb-8 transition-all duration-1000"
            style={{
              width: '60px',
              backgroundColor: current.color,
              opacity: 0.3,
            }}
          />

          {/* Description */}
          <p
            key={`desc-${active}`}
            className="text-reveal text-white/40 font-light leading-[1.85] max-w-sm mb-8 text-sm md:text-base"
            style={{ opacity: 0, animationDelay: '140ms' }}
          >
            {current.description}
          </p>

          {/* Tasting note pill */}
          <div
            key={`note-${active}`}
            className="label-reveal inline-flex self-start border text-[9px] uppercase tracking-[0.45em] font-light px-5 py-2.5 mb-10"
            style={{
              borderColor: current.colorBorder,
              color:       current.color,
              opacity:     0,
              animationDelay: '200ms',
            }}
          >
            {current.note}
          </div>

          {/* CTA buttons */}
          <div
            key={`cta-${active}`}
            className="text-reveal flex flex-col sm:flex-row gap-4"
            style={{ opacity: 0, animationDelay: '260ms' }}
          >
            <button
              className="px-10 h-12 text-[9px] uppercase tracking-[0.45em] font-light transition-all duration-300 hover:opacity-80"
              style={{ backgroundColor: current.color, color: '#0A0A0A' }}
            >
              Add to Cart
            </button>
            <button
              className="px-10 h-12 text-[9px] uppercase tracking-[0.45em] font-light border transition-all duration-300 hover:bg-white/5 text-white/50 hover:text-white"
              style={{ borderColor: current.colorBorder }}
            >
              Discover More
            </button>
          </div>
        </div>

        {/* RIGHT — can image */}
        <div className="flex items-center justify-center order-1 md:order-2 relative">

          {/* Giant background flavour name */}
          <p
            key={`bg-name-${active}`}
            className="absolute font-headline font-extralight uppercase select-none pointer-events-none text-center leading-none"
            style={{
              fontSize:    'clamp(5rem, 18vw, 16rem)',
              color:       current.color,
              opacity:     0.04,
              letterSpacing: '-0.04em',
              whiteSpace:  'nowrap',
            }}
          >
            {current.name}
          </p>

          {/* Can container */}
          <div
            ref={canRef}
            className={cn(
              "relative transition-opacity duration-350",
              animating ? "opacity-0 scale-95" : "opacity-100 scale-100"
            )}
            style={{ transition: 'opacity 0.35s ease, transform 0.35s ease' }}
          >
            <div className="can-float relative w-[200px] h-[340px] md:w-[260px] md:h-[430px]">

              {/* Can image or placeholder */}
              <div
                className="w-full h-full rounded-[32px] flex items-center justify-center relative overflow-hidden"
                style={{
                  background: `linear-gradient(160deg, ${current.color}18 0%, ${current.color}08 50%, transparent 100%)`,
                  border: `1px solid ${current.colorBorder}`,
                }}
              >
                {/* Try to load actual image if available */}
                {PlaceHolderImages.find(img => img.id === current.imageId) ? (
                   <Image
                      src={PlaceHolderImages.find(img => img.id === current.imageId)!.imageUrl}
                      alt={current.name}
                      fill
                      className="object-contain p-8 drop-shadow-2xl"
                      data-ai-hint={PlaceHolderImages.find(img => img.id === current.imageId)!.imageHint}
                   />
                ) : (
                  /* Fallback placeholder can shape */
                  <div className="flex flex-col items-center gap-3 px-6">
                    <p
                      className="font-headline font-extralight text-center leading-tight"
                      style={{ color: current.color, fontSize: '1.4rem', opacity: 0.7 }}
                    >
                      {current.name}
                    </p>
                    <div
                      className="w-px h-8"
                      style={{ backgroundColor: current.color, opacity: 0.2 }}
                    />
                    <p
                      className="text-[8px] uppercase tracking-[0.5em] font-light text-center"
                      style={{ color: current.color, opacity: 0.4 }}
                    >
                      Sparkling Water
                    </p>
                  </div>
                )}

                {/* Rim light left */}
                <div
                  className="absolute top-[10%] left-0 w-[1px] h-[70%]"
                  style={{
                    background: `linear-gradient(to bottom, transparent, ${current.color}25, transparent)`,
                  }}
                />
                {/* Rim light right */}
                <div
                  className="absolute top-[10%] right-0 w-[1px] h-[70%]"
                  style={{
                    background: `linear-gradient(to bottom, transparent, ${current.color}15, transparent)`,
                  }}
                />
              </div>

              {/* Floor glow */}
              <div
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[70%] h-16 rounded-full blur-[40px] -z-10 transition-colors duration-1000"
                style={{ backgroundColor: current.colorGlow }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom flavour selector ── */}
      <div className="relative z-10 px-8 md:px-20 pb-16">

        {/* Thin top line */}
        <div className="h-px bg-white/[0.06] mb-8" />

        <div className="flex items-center justify-between gap-4">
          {FLAVOURS.map((f, i) => (
            <button
              key={f.id}
              onClick={() => goTo(i)}
              className="group flex-1 flex flex-col gap-3 text-left transition-all duration-300"
            >
              {/* Active indicator bar */}
              <div className="h-px w-full transition-all duration-500 ease-out">
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    width:           i === active ? '100%' : '0%',
                    backgroundColor: f.color,
                  }}
                />
              </div>

              {/* Flavour info */}
              <div className="flex flex-col gap-1">
                <p
                  className="text-[8px] uppercase tracking-[0.4em] font-light transition-colors duration-300"
                  style={{ color: i === active ? f.color : 'rgba(255,255,255,0.2)' }}
                >
                  {f.number}
                </p>
                <p
                  className={cn(
                    "font-headline font-light transition-all duration-300 leading-tight",
                    "text-[0.85rem] md:text-[1.1rem]",
                    i === active ? "text-white/80" : "text-white/20 group-hover:text-white/40"
                  )}
                >
                  {f.name}
                </p>
                <p
                  className="text-[8px] font-light transition-colors duration-300 hidden md:block"
                  style={{ color: i === active ? 'rgba(255,255,255,0.3)' : 'transparent' }}
                >
                  {f.sub}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Auto-progress bar */}
        <div className="mt-8 h-px bg-white/[0.05] overflow-hidden">
          <div
            key={`progress-${active}`}
            className="h-full transition-none"
            style={{
              backgroundColor: current.color,
              opacity: 0.4,
              animation: 'progressFill 5s linear forwards',
            }}
          />
        </div>

        <style>{`
          @keyframes progressFill {
            from { width: 0%; }
            to   { width: 100%; }
          }
        `}</style>
      </div>
    </section>
  );
}