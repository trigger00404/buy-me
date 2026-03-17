import React from 'react';
import Image from 'next/image';
import { Instagram } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function InstagramStrip() {
  const instaImages = PlaceHolderImages.filter(img => img.id.startsWith('insta-'));
  
  // Double the images for seamless loop
  const displayImages = [...instaImages, ...instaImages];

  return (
    <section className="py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="container mx-auto px-6 mb-12 flex flex-col items-center">
        <div className="flex items-center gap-3 mb-4">
          <Instagram size={14} className="text-white/40" />
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/40">Follow @BuyMe</span>
        </div>
      </div>

      <div className="relative flex overflow-hidden group">
        <div className="flex animate-scroll hover:pause whitespace-nowrap">
          {displayImages.map((img, i) => (
            <div key={i} className="relative w-[250px] md:w-[350px] aspect-square flex-shrink-0 mx-2 overflow-hidden">
              <Image
                src={img.imageUrl}
                alt={img.description}
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 opacity-60 hover:opacity-100"
                data-ai-hint={img.imageHint}
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}