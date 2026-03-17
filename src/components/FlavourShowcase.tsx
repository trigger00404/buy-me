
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
            <div key={f.id} className={`snap-item h-full w-full ${f.bgColor} flex flex-col md:flex-row items-center justify-center px-12 md:px-24 relative overflow-hidden`}>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-headline font-bold text-white/[0.03] pointer-events-none select-none">
                0{i + 1}
              </div>
              
              <div className="flex-1 flex justify-center items-center z-10 w-full mb-12 md:mb-0">
                <div className="relative w-[280px] h-[400px] md:w-[400px] md:h-[600px] drop-shadow-2xl">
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

              <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left z-10">
                <ScrollReveal>
                  <span className="text-white/40 uppercase tracking-[0.4em] text-[10px] mb-4 block font-medium">Selected Flavour</span>
                  <h3 className="text-6xl md:text-8xl font-headline font-light mb-6 tracking-tight">{f.name}</h3>
                  <p className="text-white/70 text-lg md:text-xl font-light mb-8 max-w-md tracking-wide leading-relaxed">
                    {f.desc}
                  </p>
                  <Link href={`/flavour/${f.id}`} className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] font-medium text-white/90 hover:text-white transition-all">
                    Discover 
                    <span className="transform group-hover:translate-x-2 transition-transform">→</span>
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
