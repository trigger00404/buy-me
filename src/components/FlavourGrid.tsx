"use client";

import React from 'react';
import Image from 'next/image';
import { ScrollReveal } from './ScrollReveal';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const GRID_FLAVOURS = [
  { id: 'citrus', name: 'Zesty Citrus', color: 'rgba(102, 54, 25, 0.4)', imageId: 'citrus-flavour', note: 'Sun-drenched brilliance' },
  { id: 'berry', name: 'Forest Berry', color: 'rgba(85, 41, 59, 0.4)', imageId: 'berry-flavour', note: 'Velvet fruit essence' },
  { id: 'mint', name: 'Crystal Mint', color: 'rgba(38, 77, 77, 0.4)', imageId: 'mint-flavour', note: 'Icy garden extraction' },
  { id: 'tropical', name: 'Golden Tropical', color: 'rgba(102, 68, 25, 0.4)', imageId: 'tropical-flavour', note: 'Exotic volcanic layer' },
];

export function FlavourGrid() {
  return (
    <section className="py-32 px-6 md:px-12 bg-[#0A0A0A]">
      <div className="container mx-auto">
        <ScrollReveal>
          <div className="text-center mb-24">
            <span className="text-white/30 uppercase tracking-[0.5em] text-[10px] block mb-4">The Selection</span>
            <h2 className="text-4xl md:text-6xl font-headline font-light tracking-tight">Browse All Curations</h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {GRID_FLAVOURS.map((f, i) => {
            const img = PlaceHolderImages.find(p => p.id === f.imageId);
            return (
              <ScrollReveal key={f.id} className={`delay-[${i * 100}ms]`}>
                <div className="group relative aspect-[3/4] bg-[#141414] border border-white/5 p-8 flex flex-col items-center justify-between transition-all duration-700 hover:-translate-y-2 hover:border-white/20">
                  {/* Hover Glow */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none blur-3xl"
                    style={{ background: `radial-gradient(circle at center, ${f.color} 0%, transparent 70%)` }}
                  ></div>
                  
                  <div className="relative w-full h-[60%] transition-transform duration-700 group-hover:scale-110">
                    {img && (
                      <Image
                        src={img.imageUrl}
                        alt={f.name}
                        fill
                        className="object-contain drop-shadow-2xl"
                        data-ai-hint={img.imageHint}
                      />
                    )}
                  </div>
                  
                  <div className="text-center z-10">
                    <h3 className="text-lg md:text-xl font-headline font-light mb-2">{f.name}</h3>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">{f.note}</p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}