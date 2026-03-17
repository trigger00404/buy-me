
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [date, setDate] = useState<Date | undefined>(new Date());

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
        <button className="text-white/60 hover:text-white transition-colors p-2 relative group">
          <ShoppingBag size={18} strokeWidth={1.5} />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-white text-black text-[7px] flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity">0</span>
        </button>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button 
              variant="outline" 
              className="rounded-none bg-transparent border-white/20 hover:bg-white hover:text-black transition-all text-[9px] uppercase tracking-[0.3em] font-bold px-8 h-10 hidden sm:flex"
            >
              Reserve Now
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0A0A0A] border-white/10 text-white rounded-none sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl font-light tracking-widest text-center mb-4">Select Delivery Date</DialogTitle>
            </DialogHeader>
            <div className="flex justify-center py-4">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-none border-none text-white"
                classNames={{
                  day_selected: "bg-white text-black hover:bg-white hover:text-black",
                  day_today: "text-white underline underline-offset-4",
                }}
              />
            </div>
            <Button className="w-full bg-white text-black rounded-none h-12 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white/90">
              Confirm Reservation
            </Button>
          </DialogContent>
        </Dialog>
      </div>
    </nav>
  );
}
