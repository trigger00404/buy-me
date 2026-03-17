"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from './ScrollReveal';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-can');
  const canRef = useRef<HTMLDivElement>(null);

  // Subtle mouse parallax on the can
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

      {/* ── Layered background atmosphere ── */}
      <div className="absolute inset-0 z-0">
        {/* Deep radial center glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_60%,rgba(255,255,255,0.04)_0%,transparent_100%)]" />
        {/* Top vignette */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0A0A0A] to-transparent" />
        {/* Bottom vignette */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0A0A0A] to-transparent" />
        {/* Noise grain texture overlay - placeholder reference */}
        <div className="absolute inset-0 opacity-[0.025] bg-repeat pointer-events-none" style={{ backgroundImage: "url('https://picsum.photos/seed/noise/200/200')" }} />
      </div>

      {/* ── Floating ambient orbs ── */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-white/[0.015] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full bg-white/[0.02] blur-[100px] pointer-events-none" />

      {/* ── Main content ── */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl px-6">

        {/* Pre-headline label */}
        <ScrollReveal>
          <p className="text-white/25 text-[9px] uppercase tracking-[0.6em] mb-10 font-light">
            Est. 2024 &nbsp;·&nbsp; Pure Sparkling Water
          </p>
        </ScrollReveal>

        {/* Can image with parallax + glow */}
        <ScrollReveal>
          <div
            ref={canRef}
            className="relative w-[240px] h-[400px] md:w-[300px] md:h-[480px] mb-10 transition-transform duration-700 ease-out"
          >
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                priority
                className="object-contain drop-shadow-[0_40px_80px_rgba(255,255,255,0.06)]"
                data-ai-hint={heroImage.imageHint}
              />
            )}
            {/* Floor glow under can */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[55%] h-16 bg-white/10 blur-[40px] rounded-full -z-10" />
            {/* Side rim light left */}
            <div className="absolute top-[15%] -left-3 w-[2px] h-[60%] bg-gradient-to-b from-transparent via-white/10 to-transparent rounded-full" />
            {/* Side rim light right */}
            <div className="absolute top-[15%] -right-3 w-[2px] h-[60%] bg-gradient-to-b from-transparent via-white/8 to-transparent rounded-full" />
          </div>
        </ScrollReveal>

        {/* Headline */}
        <ScrollReveal className="delay-200">
          <h1 className="text-5xl md:text-[7rem] font-headline font-light tracking-[-0.03em] leading-[1] mb-5">
            Luxury Refreshment.
            <br />
            <span className="opacity-40 italic text-4xl md:text-[5.5rem]">
              Honest Price.
            </span>
          </h1>
        </ScrollReveal>

        {/* Thin divider line */}
        <ScrollReveal className="delay-300">
          <div className="w-px h-10 bg-white/15 mx-auto my-6" />
        </ScrollReveal>

        {/* Subtext */}
        <ScrollReveal className="delay-350">
          <p className="text-white/30 text-[10px] md:text-[11px] uppercase tracking-[0.55em] mb-10 max-w-sm mx-auto font-light">
            4 bold flavours &nbsp;·&nbsp; crafted for those with taste
          </p>
        </ScrollReveal>

        {/* CTA Buttons */}
        <ScrollReveal className="delay-500">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center">
            <Button
              className="bg-white text-black hover:bg-white/90 rounded-none px-14 h-14 text-[10px] uppercase tracking-[0.45em] font-medium transition-all duration-300 hover:tracking-[0.6em] hover:px-16"
            >
              Shop Now
            </Button>
            <Button
              variant="outline"
              className="border-white/15 text-white/70 hover:bg-white hover:text-black rounded-none px-14 h-14 text-[10px] uppercase tracking-[0.45em] font-light transition-all duration-300 hover:text-black hover:border-white"
            >
              Our Heritage
            </Button>
          </div>
        </ScrollReveal>

        {/* Scroll indicator */}
        <ScrollReveal className="delay-700">
          <div className="mt-16 flex flex-col items-center gap-2 opacity-20 hover:opacity-40 transition-opacity">
            <p className="text-[8px] uppercase tracking-[0.5em] text-white font-light">Scroll</p>
            <div className="w-px h-10 bg-white/50 animate-pulse" />
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}