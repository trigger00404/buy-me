
import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export function WhyBuyMe() {
  const stats = [
    { label: "BOLD FLAVOURS", value: "4" },
    { label: "100% NATURAL", value: "Pure" },
    { label: "ONLY", value: "₹45" }
  ];

  return (
    <section className="py-32 bg-background border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat, idx) => (
            <ScrollReveal key={idx} className={`flex flex-col items-center justify-center py-8 md:py-16 ${idx > 0 ? 'pt-16 md:pt-16' : ''}`}>
              <div className="text-white/40 uppercase tracking-[0.4em] text-[10px] mb-4 font-medium">{stat.label}</div>
              <div className="text-4xl md:text-6xl font-headline font-light tracking-tighter">{stat.value}</div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
