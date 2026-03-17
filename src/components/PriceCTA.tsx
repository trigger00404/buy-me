
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from './ScrollReveal';

export function PriceCTA() {
  return (
    <section id="buy" className="relative py-48 md:py-80 flex flex-col items-center text-center px-6 overflow-hidden">
      {/* Visual embellishment */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent to-white/20"></div>
      
      <ScrollReveal className="max-w-4xl relative z-10">
        <span className="text-white/40 uppercase tracking-[0.6em] text-[10px] mb-8 block font-bold">The Final Word</span>
        <h2 className="text-5xl md:text-8xl font-headline font-light mb-8 tracking-tighter leading-[1.1]">
          Elegance, <br />
          <span className="italic opacity-70">bottled.</span>
        </h2>
        <p className="text-white/50 text-base md:text-xl font-light mb-14 tracking-[0.1em] max-w-2xl mx-auto leading-relaxed">
          Premium sparkling water starting at just ₹45. <br />
          The luxury experience your lifestyle demands.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Button className="bg-white text-black hover:bg-white/90 rounded-none px-20 h-16 text-[10px] uppercase tracking-[0.4em] font-bold shadow-2xl transition-all hover:px-24">
            Shop The Collection
          </Button>
        </div>
      </ScrollReveal>

      {/* Background decoration */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] aspect-square bg-white/[0.02] rounded-full blur-[100px]"></div>
      <div className="absolute top-[10%] right-[-5%] w-[30%] aspect-square bg-white/[0.01] rounded-full blur-[80px]"></div>
    </section>
  );
}
