"use client";

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { ShoppingBag, X, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Collections', href: '#flavours' },
  { label: 'Philosophy',  href: '#about'    },
  { label: 'Stockists',   href: '#buy'      },
];

export function Navbar() {
  const [isScrolled,     setIsScrolled]     = useState(false);
  const [mobileOpen,     setMobileOpen]     = useState(false);
  const [date,           setDate]           = useState<Date | undefined>();
  const [cartCount,      setCartCount]      = useState(0);
  const [reserveOpen,    setReserveOpen]    = useState(false);
  const [confirmed,      setConfirmed]      = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Close mobile menu on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [mobileOpen]);

  const handleConfirm = () => {
    if (!date) return;
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      setReserveOpen(false);
      setDate(undefined);
    }, 2000);
  };

  return (
    <>
      {/* ── Main Navbar ── */}
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 flex items-center px-6 md:px-16 transition-all duration-700",
          isScrolled
            ? "h-[68px] bg-[#0A0A0A]/92 backdrop-blur-2xl border-b border-white/[0.06]"
            : "h-24 bg-transparent"
        )}
      >
        {/* ── Left nav links (desktop) ── */}
        <div className="flex-1 hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group relative text-[9px] uppercase tracking-[0.4em] font-light text-white/40 hover:text-white/90 transition-colors duration-400"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-white/40 group-hover:w-full transition-all duration-400" />
            </Link>
          ))}
        </div>

        {/* ── Center logo ── */}
        <div className="flex-1 flex justify-center md:justify-center">
          <Link
            href="/"
            className="font-headline text-xl md:text-2xl tracking-[0.55em] text-white font-light hover:opacity-60 transition-opacity duration-500 select-none"
          >
            BUY ME
          </Link>
        </div>

        {/* ── Right actions ── */}
        <div className="flex-1 flex justify-end items-center gap-5">

          {/* Cart icon */}
          <button
            className="relative text-white/40 hover:text-white transition-colors duration-300 p-1.5"
            aria-label="Cart"
          >
            <ShoppingBag size={17} strokeWidth={1.2} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-[14px] h-[14px] bg-white text-black text-[7px] flex items-center justify-center rounded-full font-medium">
                {cartCount}
              </span>
            )}
          </button>

          {/* Reserve Now — desktop */}
          <Dialog open={reserveOpen} onOpenChange={setReserveOpen}>
            <DialogTrigger asChild>
              <button className="hidden sm:flex relative group overflow-hidden border border-white/15 text-white/50 hover:text-white px-8 h-10 text-[9px] uppercase tracking-[0.4em] font-light transition-all duration-500 hover:border-white/30 items-center">
                <span className="relative z-10">Reserve Now</span>
                <div className="absolute inset-0 bg-white/[0.05] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              </button>
            </DialogTrigger>

            <DialogContent className="bg-[#0D0D0D] border border-white/8 text-white rounded-none sm:max-w-[420px] p-8">
              <DialogHeader>
                <p className="text-[8px] uppercase tracking-[0.6em] text-white/25 text-center mb-3 font-light">
                  Buy Me · Reserve
                </p>
                <DialogTitle className="font-headline text-3xl font-light tracking-[0.05em] text-center mb-1">
                  {confirmed ? 'Reservation Confirmed' : 'Select Your Date'}
                </DialogTitle>
                <p className="text-white/25 text-[10px] text-center tracking-widest font-light mt-1">
                  {confirmed
                    ? `Delivering ${date?.toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}`
                    : 'Choose a preferred delivery date'}
                </p>
              </DialogHeader>

              {!confirmed ? (
                <>
                  <div className="flex items-center gap-3 my-5">
                    <div className="flex-1 h-px bg-white/8" />
                    <div className="w-1 h-1 rounded-full bg-white/15" />
                    <div className="flex-1 h-px bg-white/8" />
                  </div>

                  <div className="flex justify-center">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      className="rounded-none border-none"
                      classNames={{
                        months: "text-white/70",
                        day_selected: "bg-white !text-black hover:bg-white hover:text-black font-medium",
                        day_today: "text-white underline underline-offset-4",
                        day: "text-white/50 hover:text-white hover:bg-white/8 rounded-none transition-colors",
                        head_cell: "text-white/20 text-[9px] uppercase tracking-widest font-light",
                        nav_button: "text-white/30 hover:text-white border border-white/10 hover:border-white/30 rounded-none transition-colors",
                        caption: "text-white/60 font-headline font-light tracking-widest text-sm",
                      }}
                    />
                  </div>

                  <button
                    onClick={handleConfirm}
                    disabled={!date}
                    className={cn(
                      "w-full h-12 mt-4 text-[10px] uppercase tracking-[0.45em] font-light transition-all duration-300",
                      date
                        ? "bg-white text-black hover:bg-white/90"
                        : "bg-white/8 text-white/20 cursor-not-allowed"
                    )}
                  >
                    Confirm Reservation
                  </button>

                  {date && (
                    <p className="text-center text-white/20 text-[9px] tracking-widest mt-3 font-light">
                      {date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center gap-5 py-8">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                    <span className="text-white/60 text-lg">✓</span>
                  </div>
                  <p className="text-white/35 text-[10px] tracking-[0.4em] uppercase font-light text-center">
                    We'll see you then
                  </p>
                </div>
              )}
            </DialogContent>
          </Dialog>

          <button
            className="md:hidden text-white/50 hover:text-white transition-colors p-1.5"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={18} strokeWidth={1.2} />
          </button>
        </div>
      </nav>

      {/* ── Mobile fullscreen overlay menu ── */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-500 md:hidden",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMobileOpen(false)}
      />

      <div
        ref={menuRef}
        className={cn(
          "fixed top-0 right-0 bottom-0 z-[70] w-[75vw] max-w-[320px] bg-[#0D0D0D] border-l border-white/[0.07] flex flex-col px-10 py-12 transition-transform duration-600 ease-out md:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <button
          className="self-end text-white/30 hover:text-white transition-colors mb-14"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <X size={18} strokeWidth={1.2} />
        </button>

        <p className="font-headline text-2xl tracking-[0.5em] text-white/80 font-light mb-14 select-none">
          BUY ME
        </p>

        <nav className="flex flex-col gap-8 flex-1">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-white/40 hover:text-white text-[11px] uppercase tracking-[0.5em] font-light transition-colors duration-300"
              style={{ transitionDelay: mobileOpen ? `${i * 60}ms` : '0ms' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => { setMobileOpen(false); setReserveOpen(true); }}
          className="border border-white/15 text-white/50 h-12 text-[9px] uppercase tracking-[0.45em] font-light hover:border-white/30 hover:text-white transition-all duration-300 mt-auto"
        >
          Reserve Now
        </button>

        <p className="text-white/15 text-[8px] uppercase tracking-[0.4em] font-light mt-6 text-center">
          Est. 2024 · Pure Sparkling Water
        </p>
      </div>
    </>
  );
}
