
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
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05)_0%,transparent_70%)] opacity-40"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl px-6">
        <ScrollReveal>
          <div className="mb-8 relative w-[280px] h-[450px] md:w-[350px] md:h-[550px] transition-transform duration-1000 hover:scale-105">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                priority
                className="object-contain drop-shadow-[0_35px_60px_rgba(255,255,255,0.1)]"
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal className="delay-300">
          <h1 className="text-5xl md:text-7xl font-headline font-light mb-6 tracking-tight leading-[1.1]">
            Luxury Refreshment. <br />
            <span className="opacity-50 italic">Honest Price.</span>
          </h1>
          <p className="text-white/40 text-sm md:text-base uppercase tracking-[0.4em] mb-10 max-w-xl mx-auto font-medium">
            Crafted for the discerning palate
          </p>
        </ScrollReveal>

        <ScrollReveal className="delay-500 flex flex-col sm:flex-row gap-6">
          <Button className="bg-white text-black hover:bg-white/90 rounded-none px-12 h-14 text-[10px] uppercase tracking-[0.3em] font-bold transition-all hover:tracking-[0.4em]">
            Shop Now
          </Button>
          <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black rounded-none px-12 h-14 text-[10px] uppercase tracking-[0.3em] transition-all">
            Our Heritage
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
