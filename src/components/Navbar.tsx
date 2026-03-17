
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700 h-20 flex items-center px-6 md:px-12",
        isScrolled ? "bg-background/95 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      )}
    >
      <div className="flex-1 hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-medium text-white/70">
        <Link href="#flavours" className="hover:text-white transition-colors">Flavours</Link>
        <Link href="#about" className="hover:text-white transition-colors">About</Link>
        <Link href="#buy" className="hover:text-white transition-colors">Where to Buy</Link>
      </div>

      <div className="flex-1 flex justify-center">
        <Link href="/" className="font-headline text-2xl tracking-[0.25em] text-white">
          BUY ME
        </Link>
      </div>

      <div className="flex-1 flex justify-end">
        <Button variant="outline" className="rounded-none bg-transparent border-white/20 hover:bg-white hover:text-black transition-all text-[11px] uppercase tracking-[0.2em] px-8 h-10">
          Order Now
        </Button>
      </div>
    </nav>
  );
}
