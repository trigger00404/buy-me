
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-1000 h-24 flex items-center px-6 md:px-16",
        isScrolled ? "bg-background/90 backdrop-blur-xl border-b border-white/5 h-20" : "bg-transparent"
      )}
    >
      <div className="flex-1 hidden md:flex items-center gap-12 text-[10px] uppercase tracking-[0.3em] font-bold text-white/60">
        <Link href="#flavours" className="hover:text-white transition-colors">Collections</Link>
        <Link href="#about" className="hover:text-white transition-colors">Philosophy</Link>
        <Link href="#buy" className="hover:text-white transition-colors">Stockists</Link>
      </div>

      <div className="flex-1 flex justify-center">
        <Link href="/" className="font-headline text-2xl md:text-3xl tracking-[0.4em] text-white font-light transition-all hover:opacity-70">
          BUY ME
        </Link>
      </div>

      <div className="flex-1 flex justify-end items-center gap-6">
        <button className="text-white/60 hover:text-white transition-colors p-2">
          <ShoppingBag size={18} strokeWidth={1.5} />
        </button>
        <Button 
          variant="outline" 
          className="rounded-none bg-transparent border-white/20 hover:bg-white hover:text-black transition-all text-[9px] uppercase tracking-[0.3em] font-bold px-8 h-10 hidden sm:flex"
        >
          Reserve Now
        </Button>
      </div>
    </nav>
  );
}
