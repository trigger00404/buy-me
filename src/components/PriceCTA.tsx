
import React from 'react';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from './ScrollReveal';

export function PriceCTA() {
  return (
    <section id="buy" className="py-48 md:py-72 flex flex-col items-center text-center px-6">
      <ScrollReveal className="max-w-4xl">
        <h2 className="text-4xl md:text-6xl font-headline font-light mb-6 tracking-tight leading-tight">
          All the luxury. <br />
          None of the guilt.
        </h2>
        <p className="text-white/60 text-lg md:text-xl font-light mb-12 tracking-wide">
          Starting at ₹45 per can. Experience pure refreshment.
        </p>
        <Button className="bg-white text-black hover:bg-white/90 rounded-none px-16 h-16 text-xs uppercase tracking-[0.3em] font-bold">
          Buy Now
        </Button>
      </ScrollReveal>
    </section>
  );
}
