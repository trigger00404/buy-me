"use client";

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from './ScrollReveal';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-can');

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_0%,transparent_70%)] opacity-40"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl px-6">
        <ScrollReveal>
          <div className="mb-12 relative w-[280px] h-[450px] md:w-[320px] md:h-[500px] transition-transform duration-1000 hover:scale-105">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                priority
                className="object-contain drop-shadow-[0_35px_60px_rgba(255,255,255,0.08)]"
                data-ai-hint={heroImage.imageHint}
              />
            )}
            {/* Subtle glow under can */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[60%] h-20 bg-white/5 blur-[50px] -z-10"></div>
          </div>
        </ScrollReveal>

        <ScrollReveal className="delay-300">
          <h1 className="text-5xl md:text-8xl font-headline font-light mb-8 tracking-tighter leading-[1.05]">
            Luxury Refreshment. <br />
            <span className="opacity-50 italic">Honest Price.</span>
          </h1>
          <p className="text-white/30 text-[10px] md:text-xs uppercase tracking-[0.5em] mb-12 max-w-xl mx-auto font-bold">
            Crafted for the discerning palate
          </p>
        </ScrollReveal>

        <ScrollReveal className="delay-500 flex flex-col sm:flex-row gap-8">
          <Button className="bg-white text-black hover:bg-white/90 rounded-none px-16 h-16 text-[10px] uppercase tracking-[0.4em] font-bold transition-all hover:tracking-[0.5em]">
            Shop Now
          </Button>
          <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black rounded-none px-16 h-16 text-[10px] uppercase tracking-[0.4em] transition-all">
            Our Heritage
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}