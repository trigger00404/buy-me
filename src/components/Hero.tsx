"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ScrollReveal } from './ScrollReveal';
import { PlaceHolderImages } from '@/lib/placeholder-images';

// Bubble config
const BUBBLES = [
  { left: '8%',  size: 4,  duration: 9,  delay: 0,   opacity: 0.07 },
  { left: '18%', size: 6,  duration: 13, delay: 2,   opacity: 0.05 },
  { left: '27%', size: 3,  duration: 8,  delay: 4,   opacity: 0.09 },
  { left: '38%', size: 7,  duration: 11, delay: 1,   opacity: 0.06 },
  { left: '50%', size: 4,  duration: 14, delay: 3,   opacity: 0.08 },
  { left: '61%', size: 5,  duration: 10, delay: 5,   opacity: 0.05 },
  { left: '72%', size: 3,  duration: 7,  delay: 0.5, opacity: 0.10 },
  { left: '83%', size: 6,  duration: 12, delay: 2.5, opacity: 0.06 },
  { left: '91%', size: 4,  duration: 9,  delay: 1.5, opacity: 0.08 },
  { left: '55%', size: 3,  duration: 15, delay: 6,   opacity: 0.05 },
];

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-can');
  const canRef = useRef<HTMLDivElement>(null);

  // Mouse parallax on can
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!canRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      canRef.current.style.transform = `translate(${x}px, ${y}px) scale(1.01)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden pt-20">

      {/* ── Bubble keyframes injected via style tag ── */}
      <style>{`
        @keyframes bubbleRise {
          0%   { transform: translateY(0px) translateX(0px); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(-100vh) translateX(12px); opacity: 0; }
        }
        @keyframes slideDown {
          0%   { transform: translateY(-6px); opacity: 0; }
          50%  { opacity: 1; }
          100% { transform: translateY(6px); opacity: 0; }
        }
        .bubble {
          position: absolute;
          bottom: -20px;
          border-radius: 9999px;
          background: white;
          animation: bubbleRise linear infinite;
          pointer-events: none;
        }
        .scroll-dot {
          animation: slideDown 1.6s ease-in-out infinite;
        }
      `}</style>

      {/* ── Layered background atmosphere ── */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_50%_55%,rgba(255,255,255,0.035)_0%,transparent_100%)]" />
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0A0A0A] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-[#0A0A0A] to-transparent" />
      </div>

      {/* ── Ambient orbs ── */}
      <div className="absolute top-1/4 left-[15%] w-[500px] h-[500px] rounded-full bg-white/[0.012] blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-[15%] w-[350px] h-[350px] rounded-full bg-amber-400/[0.025] blur-[110px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-white/[0.008] blur-[80px] pointer-events-none" />

      {/* ── Floating bubbles ── */}
      {BUBBLES.map((b, i) => (
        <div
          key={i}
          className="bubble"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            opacity: b.opacity,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}

      {/* ── Main content ── */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl px-6 w-full">

        {/* Pre-headline label */}
        <ScrollReveal>
          <p className="text-white/20 text-[9px] uppercase tracking-[0.7em] mb-8 font-light">
            Est. 2024 &nbsp;·&nbsp; Pure Sparkling Water
          </p>
        </ScrollReveal>

        {/* ── HEADLINE first ── */}
        <ScrollReveal className="delay-100">
          <h1 className="text-6xl md:text-[8.5rem] lg:text-[10rem] font-headline font-extralight tracking-[-0.04em] leading-[0.95] mb-4 text-white">
            Luxury
            <br />
            <span className="opacity-35 italic text-5xl md:text-[6.5rem] lg:text-[7.5rem]">
              Refreshment.
            </span>
          </h1>
        </ScrollReveal>

        {/* Thin horizontal rule */}
        <ScrollReveal className="delay-200">
          <div className="flex items-center gap-4 my-7 w-full max-w-xs mx-auto">
            <div className="flex-1 h-px bg-white/10" />
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <div className="flex-1 h-px bg-white/10" />
          </div>
        </ScrollReveal>

        {/* ── CAN IMAGE ── */}
        <ScrollReveal className="delay-300">
          <div
            ref={canRef}
            className="relative w-[220px] h-[370px] md:w-[290px] md:h-[470px] my-6 transition-transform duration-700 ease-out"
          >
            {heroImage ? (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                priority
                className="object-contain drop-shadow-[0_50px_100px_rgba(255,255,255,0.05)]"
                data-ai-hint={heroImage.imageHint}
              />
            ) : (
              // Fallback placeholder can shape
              <div className="w-full h-full rounded-[40px] bg-gradient-to-b from-white/10 to-white/5 border border-white/10" />
            )}

            {/* Amber floor glow */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[70%] h-20 bg-amber-500/20 blur-[55px] rounded-full -z-10" />
            {/* White halo */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[38%] h-8 bg-white/10 blur-[22px] rounded-full -z-10" />
            {/* Left rim light */}
            <div className="absolute top-[12%] -left-2 w-[1px] h-[65%] bg-gradient-to-b from-transparent via-white/12 to-transparent" />
            {/* Right rim light */}
            <div className="absolute top-[12%] -right-2 w-[1px] h-[65%] bg-gradient-to-b from-transparent via-white/8 to-transparent" />
          </div>
        </ScrollReveal>

        {/* Subtext */}
        <ScrollReveal className="delay-400">
          <p className="text-white/25 text-[10px] md:text-[11px] uppercase tracking-[0.55em] mb-10 max-w-xs mx-auto font-light leading-relaxed">
            4 bold flavours &nbsp;·&nbsp; crafted for those with taste
          </p>
        </ScrollReveal>

        {/* ── CTA Buttons ── */}
        <ScrollReveal className="delay-500">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-center">

            {/* Primary — solid white */}
            <button className="bg-white text-black px-14 h-14 text-[10px] uppercase tracking-[0.45em] font-medium transition-all duration-400 hover:tracking-[0.62em] hover:bg-white/92 min-w-[200px]">
              Shop Now
            </button>

            {/* Secondary — ghost with slide fill */}
            <button className="relative group border border-white/15 text-white/55 px-14 h-14 text-[10px] uppercase tracking-[0.45em] font-light transition-all duration-500 hover:border-white/35 hover:text-white/85 overflow-hidden min-w-[200px]">
              <span className="relative z-10">Our Heritage</span>
              <div className="absolute inset-0 bg-white/[0.04] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            </button>

          </div>
        </ScrollReveal>

        {/* ── Scroll indicator ── */}
        <ScrollReveal className="delay-700">
          <div className="mt-14 flex flex-col items-center gap-2 opacity-20 hover:opacity-45 transition-opacity duration-500 cursor-default select-none">
            <p className="text-[8px] uppercase tracking-[0.65em] text-white font-light">Discover</p>
            <div className="relative h-8 flex flex-col items-center justify-start overflow-hidden">
              <div className="w-px h-5 bg-gradient-to-b from-white/60 to-transparent" />
              <div className="scroll-dot w-[3px] h-[3px] rounded-full bg-white mt-1" />
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
