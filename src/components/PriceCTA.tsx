
"use client";

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from './ScrollReveal';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const COLLECTION_ITEMS = [
  { id: 'citrus', name: 'Zesty Citrus', price: '₹45', imageId: 'citrus-flavour' },
  { id: 'berry', name: 'Forest Berry', price: '₹45', imageId: 'berry-flavour' },
  { id: 'mint', name: 'Crystal Mint', price: '₹45', imageId: 'mint-flavour' },
  { id: 'tropical', name: 'Golden Tropical', price: '₹45', imageId: 'tropical-flavour' },
];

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
          <Sheet>
            <SheetTrigger asChild>
              <Button className="bg-white text-black hover:bg-white/90 rounded-none px-20 h-16 text-[10px] uppercase tracking-[0.4em] font-bold shadow-2xl transition-all hover:px-24">
                Shop The Collection
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#0A0A0A] border-l border-white/10 text-white w-full sm:max-w-md p-0 overflow-y-auto">
              <SheetHeader className="p-8 border-b border-white/5">
                <SheetTitle className="font-headline text-3xl font-light tracking-[0.2em] text-center">Curated Selection</SheetTitle>
              </SheetHeader>
              <div className="p-8 space-y-12">
                {COLLECTION_ITEMS.map((item) => {
                  const img = PlaceHolderImages.find(p => p.id === item.imageId);
                  return (
                    <div key={item.id} className="flex items-center gap-6 group">
                      <div className="relative w-24 h-32 bg-white/5 flex-shrink-0">
                        {img && (
                          <Image 
                            src={img.imageUrl} 
                            alt={item.name} 
                            fill 
                            className="object-contain p-4 group-hover:scale-110 transition-transform duration-500" 
                            data-ai-hint={img.imageHint}
                          />
                        )}
                      </div>
                      <div className="flex-1 text-left">
                        <h4 className="font-headline text-xl mb-1 tracking-wider">{item.name}</h4>
                        <p className="text-white/40 text-[10px] uppercase tracking-widest mb-4">{item.price}</p>
                        <button className="text-[9px] uppercase tracking-[0.3em] border-b border-white/20 pb-1 hover:border-white transition-colors">
                          Add to collection
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="p-8 border-t border-white/5 mt-auto">
                <Button className="w-full bg-white text-black rounded-none h-14 text-[10px] uppercase tracking-[0.4em] font-bold">
                  Checkout — All Curations
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </ScrollReveal>

      {/* Background decoration */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] aspect-square bg-white/[0.02] rounded-full blur-[100px]"></div>
      <div className="absolute top-[10%] right-[-5%] w-[30%] aspect-square bg-white/[0.01] rounded-full blur-[80px]"></div>
    </section>
  );
}
