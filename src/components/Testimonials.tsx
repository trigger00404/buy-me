import React from 'react';
import { ScrollReveal } from './ScrollReveal';

const QUOTES = [
  { text: "Finally, a sparkling water that tastes like actual luxury without the markup.", name: "Aria", city: "London" },
  { text: "The Citrus variant is a revelation. Clean, crisp, and perfectly balanced.", name: "Julian", city: "Mumbai" },
  { text: "Minimal design meets maximal flavour. This is now a staple in my kitchen.", name: "Sasha", city: "New York" },
];

export function Testimonials() {
  return (
    <section className="py-32 px-6 md:px-12 bg-[#0A0A0A]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {QUOTES.map((q, i) => (
            <ScrollReveal key={i} className={`delay-[${i * 200}ms]`}>
              <div className="flex flex-col h-full">
                <blockquote className="text-xl md:text-2xl font-headline italic font-light leading-relaxed mb-8 opacity-90">
                  "{q.text}"
                </blockquote>
                <div className="mt-auto">
                  <div className="w-12 h-px bg-white/20 mb-6"></div>
                  <div className="text-[10px] uppercase tracking-[0.4em] font-medium">
                    {q.name} <span className="opacity-30 mx-2">|</span> {q.city}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}