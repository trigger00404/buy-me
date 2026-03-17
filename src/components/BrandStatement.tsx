
import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export function BrandStatement() {
  return (
    <section id="about" className="py-32 md:py-64 px-6 md:px-12 flex flex-col items-center text-center">
      <ScrollReveal className="max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-headline font-light leading-snug mb-12">
          "We believe great taste shouldn't cost a fortune."
        </h2>
        <div className="w-16 h-px bg-white/30 mb-12 mx-auto"></div>
        <p className="text-white/50 uppercase tracking-[0.3em] text-[10px] md:text-xs">
          Small cans. Big personality. Real flavour.
        </p>
      </ScrollReveal>
    </section>
  );
}
