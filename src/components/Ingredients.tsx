import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export function Ingredients() {
  const items = [
    "No artificial sweeteners",
    "No preservatives",
    "Natural fruit extracts",
    "Zero guilt content"
  ];

  return (
    <section className="py-24 border-y border-white/5 bg-[#0A0A0A]">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12">
        <ScrollReveal className="flex-1">
          <h2 className="text-4xl md:text-5xl font-headline font-light tracking-tight leading-tight">
            Nothing artificial. <br />
            <span className="italic opacity-50">Ever.</span>
          </h2>
        </ScrollReveal>
        
        <div className="hidden md:block w-px h-32 bg-white/10 mx-12"></div>
        
        <ScrollReveal className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-4 group">
              <div className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-white transition-colors"></div>
              <p className="text-xs uppercase tracking-[0.2em] font-light text-white/60 group-hover:text-white transition-colors">
                {item}
              </p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}