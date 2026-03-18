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
import type { CartItem } from '@/components/CartDrawer';

const COLLECTION_ITEMS = [
  { id: 'golden-hour', name: 'Golden Hour', price: '₹45', imageId: 'tropical-flavour' },
  { id: 'midnight-berry', name: 'Midnight Berry', price: '₹45', imageId: 'berry-flavour' },
  { id: 'the-edge', name: 'The Edge', price: '₹45', imageId: 'citrus-flavour' },
  { id: 'first-bloom', name: 'First Bloom', price: '₹45', imageId: 'mint-flavour' },
];

interface PriceCTAProps {
  cart: CartItem[];
  onAddToCart: (id: string) => void;
}

export function PriceCTA({ cart, onAddToCart }: PriceCTAProps) {
  return (
    <section id="buy" className="relative py-48 md:py-80 flex flex-col items-center text-center px-6 overflow-hidden">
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
                  const count = cart.find(i => i.id === item.id)?.quantity || 0;
                  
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
                        {count > 0 && (
                          <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white text-black flex items-center justify-center text-[10px] font-bold">
                            {count}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 text-left">
                        <h4 className="font-headline text-xl mb-1 tracking-wider">{item.name}</h4>
                        <p className="text-white/40 text-[10px] uppercase tracking-widest mb-4">{item.price}</p>
                        <button 
                          onClick={() => onAddToCart(item.id)}
                          className="text-[9px] uppercase tracking-[0.3em] border-b border-white/20 pb-1 hover:border-white transition-colors"
                        >
                          Add to collection
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="p-8 border-t border-white/5 mt-auto">
                <button className="w-full bg-white text-black rounded-none h-14 text-[9px] uppercase tracking-[0.45em] font-bold">
                  Checkout — All Curations
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </ScrollReveal>

      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] aspect-square bg-white/[0.02] rounded-full blur-[100px]"></div>
      <div className="absolute top-[10%] right-[-5%] w-[30%] aspect-square bg-white/[0.01] rounded-full blur-[80px]"></div>
    </section>
  );
}
