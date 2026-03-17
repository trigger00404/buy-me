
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
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl px-6">
        <ScrollReveal>
          <div className="mb-8 relative w-[300px] h-[450px] md:w-[350px] md:h-[500px]">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                priority
                className="object-contain drop-shadow-[0_25px_50px_rgba(255,255,255,0.05)]"
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal className="delay-300">
          <h1 className="text-4xl md:text-6xl font-headline font-light mb-4 tracking-tight leading-tight">
            Luxury Refreshment. <br />
            <span className="opacity-80">Honest Price.</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl font-light mb-10 max-w-xl mx-auto tracking-wide">
            4 bold flavours. Crafted for those with taste.
          </p>
        </ScrollReveal>

        <ScrollReveal className="delay-500 flex flex-col sm:flex-row gap-4">
          <Button className="bg-white text-black hover:bg-white/90 rounded-none px-10 h-14 text-xs uppercase tracking-[0.2em]">
            Explore Flavours
          </Button>
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/5 rounded-none px-10 h-14 text-xs uppercase tracking-[0.2em]">
            Our Story
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
