
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ScrollReveal } from './ScrollReveal';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const FLAVOURS = [
  {
    id: 'citrus',
    name: 'Citrus',
    desc: 'Zesty brightness extracted from hand-picked sun-ripened oranges.',
    bgColor: 'bg-flavour-citrus',
    imageId: 'citrus-flavour'
  },
  {
    id: 'berry',
    name: 'Berry',
    desc: 'A sophisticated symphony of wild forest berries and deep rose notes.',
    bgColor: 'bg-flavour-berry',
    imageId: 'berry-flavour'
  },
  {
    id: 'mint',
    name: 'Mint',
    desc: 'The crisp, clean essence of fresh garden mint. Cooling redefined.',
    bgColor: 'bg-flavour-mint',
    imageId: 'mint-flavour'
  },
  {
    id: 'tropical',
    name: 'Tropical',
    desc: 'Golden mango and passionfruit notes layered over volcanic bubbles.',
    bgColor: 'bg-flavour-tropical',
    imageId: 'tropical-flavour'
  }
];

export function FlavourShowcase() {
  return (
    <section id="flavours" className="w-full">
      <div className="snap-container h-screen w-full scroll-smooth">
        {FLAVOURS.map((f, i) => {
          const flavourImage = PlaceHolderImages.find(img => img.id === f.imageId);
          return (
            <div key={f.id} className={`snap-item h-full w-full ${f.bgColor} flex flex-col md:flex-row items-center justify-center px-6 md:px-24 relative overflow-hidden`}>
              {/* Background Large Number */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-headline font-bold text-white/[0.02] pointer-events-none select-none">
                0{i + 1}
              </div>
              
              <div className="flex-1 flex justify-center items-center z-10 w-full mb-8 md:mb-0">
                <div className="relative w-[240px] h-[380px] md:w-[380px] md:h-[580px] drop-shadow-[0_25px_50px_rgba(0,0,0,0.3)] transition-all duration-700 hover:rotate-2 hover:scale-105">
                  {flavourImage && (
                    <Image
                      src={flavourImage.imageUrl}
                      alt={f.name}
                      fill
                      className="object-contain"
                      data-ai-hint={flavourImage.imageHint}
                    />
                  )}
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left z-10 max-w-xl">
                <ScrollReveal>
                  <span className="text-white/40 uppercase tracking-[0.5em] text-[10px] mb-4 block font-bold">Limited Edition</span>
                  <h3 className="text-6xl md:text-9xl font-headline font-light mb-8 tracking-tighter">{f.name}</h3>
                  <div className="h-px w-12 bg-white/30 mb-8 md:ml-0 mx-auto"></div>
                  <p className="text-white/80 text-base md:text-lg font-light mb-10 max-w-sm tracking-wide leading-relaxed">
                    {f.desc}
                  </p>
                  <Link 
                    href={`#`} 
                    className="group inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold text-white/90 hover:text-white transition-all border-b border-white/20 pb-2 hover:border-white"
                  >
                    Experience the flavor
                    <span className="transform group-hover:translate-x-3 transition-transform duration-500">→</span>
                  </Link>
                </ScrollReveal>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
