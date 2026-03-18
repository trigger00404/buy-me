"use client";

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { ShoppingBag, X, Menu } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Collections', href: '#flavours' },
  { label: 'Philosophy',  href: '#about'    },
  { label: 'Stockists',   href: '#buy'      },
];

export function Navbar() {
  const [isScrolled,    setIsScrolled]    = useState(false);
  const [mobileOpen,    setMobileOpen]    = useState(false);
  const [date,          setDate]          = useState<Date | undefined>();
  const [cartCount,     setCartCount]     = useState(0);
  const [reserveOpen,   setReserveOpen]   = useState(false);
  const [confirmed,     setConfirmed]     = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);

  // Scroll detection + progress
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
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
    }, 2500);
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
              className="group relative text-[9px] uppercase tracking-[0.4em] font-light text-white/40 hover:text-white/90 transition-colors duration-500"
            >
              {link.label}
              {/* Underline slide on hover */}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-white/40 group-hover:w-full transition-all duration-400" />
            </Link>
          ))}
        </div>

        {/* ── Center logo — tightens on scroll ── */}
        <div className="flex-1 flex justify-center">
          <Link
            href="/"
            className={cn(
              "font-headline text-white font-light hover:opacity-60 transition-all duration-700 select-none",
              isScrolled
                ? "text-lg md:text-xl tracking-[0.45em]"
                : "text-xl md:text-2xl tracking-[0.55em]"
            )}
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

          {/* Reserve Now button + Dialog — desktop */}
          <Dialog open={reserveOpen} onOpenChange={setReserveOpen}>
            <DialogTrigger asChild>
              <button className="hidden sm:flex relative group overflow-hidden border border-white/15 text-white/50 hover:text-white px-8 h-10 text-[9px] uppercase tracking-[0.4em] font-light transition-all duration-500 hover:border-white/35 items-center gap-2">
                <span className="relative z-10">Reserve Now</span>
                {/* Slide fill on hover */}
                <div className="absolute inset-0 bg-white/[0.05] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              </button>
            </DialogTrigger>

            {/* ── Reserve Dialog ── */}
            <DialogContent className="bg-[#0D0D0D] border border-white/[0.08] text-white rounded-none sm:max-w-[420px] p-8">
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
                  {/* Divider */}
                  <div className="flex items-center gap-3 my-5">
                    <div className="flex-1 h-px bg-white/[0.08]" />
                    <div className="w-1 h-1 rounded-full bg-white/15" />
                    <div className="flex-1 h-px bg-white/[0.08]" />
                  </div>

                  {/* Calendar */}
                  <div className="flex justify-center">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      className="rounded-none border-none"
                      classNames={{
                        months:      "text-white/70",
                        day_selected:"bg-white !text-black hover:bg-white hover:text-black font-medium",
                        day_today:   "text-white underline underline-offset-4",
                        day:         "text-white/50 hover:text-white hover:bg-white/[0.08] rounded-none transition-colors",
                        head_cell:   "text-white/20 text-[9px] uppercase tracking-widest font-light",
                        nav_button:  "text-white/30 hover:text-white border border-white/10 hover:border-white/30 rounded-none transition-colors",
                        caption:     "text-white/60 font-headline font-light tracking-widest text-sm",
                      }}
                    />
                  </div>

                  {/* Selected date display */}
                  {date && (
                    <p className="text-center text-white/20 text-[9px] tracking-widest mt-1 mb-3 font-light">
                      {date.toLocaleDateString('en-IN', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  )}

                  {/* Confirm button */}
                  <button
                    onClick={handleConfirm}
                    disabled={!date}
                    className={cn(
                      "w-full h-12 mt-2 text-[10px] uppercase tracking-[0.45em] font-light transition-all duration-300",
                      date
                        ? "bg-white text-black hover:bg-white/90 cursor-pointer"
                        : "bg-white/[0.06] text-white/20 cursor-not-allowed"
                    )}
                  >
                    Confirm Reservation
                  </button>
                </>
              ) : (
                /* ── Confirmed state ── */
                <>
                  <style>{`
                    @keyframes checkDraw {
                      from { opacity: 0; transform: scale(0.5) rotate(-10deg); }
                      to   { opacity: 1; transform: scale(1) rotate(0deg); }
                    }
                    .check-animate {
                      animation: checkDraw 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
                    }
                  `}</style>
                  <div className="flex flex-col items-center gap-5 py-10">
                    <div className="check-animate w-14 h-14 rounded-full border border-white/20 flex items-center justify-center">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path
                          d="M4 10L8.5 14.5L16 6"
                          stroke="rgba(255,255,255,0.55)"
                          strokeWidth="1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="text-center">
                      <p className="font-headline text-xl font-light tracking-widest text-white/70 mb-2">
                        Confirmed
                      </p>
                      <p className="text-white/25 text-[9px] tracking-[0.5em] uppercase font-light">
                        We'll see you then
                      </p>
                    </div>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>

          {/* Hamburger — mobile */}
          <button
            className="md:hidden text-white/50 hover:text-white transition-colors p-1.5"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={18} strokeWidth={1.2} />
          </button>
        </div>

        {/* ── Scroll progress bar ── */}
        {isScrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.05]">
            <div
              className="h-full bg-white/20 transition-all duration-150 ease-out"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        )}
      </nav>

      {/* ── Mobile backdrop ── */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-500 md:hidden",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMobileOpen(false)}
      />

      {/* ── Mobile slide-in panel ── */}
      <div
        ref={menuRef}
        className={cn(
          "fixed top-0 right-0 bottom-0 z-[70] w-[75vw] max-w-[320px] bg-[#0D0D0D] border-l border-white/[0.07] flex flex-col px-10 py-12 transition-transform duration-500 ease-out md:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Close */}
        <button
          className="self-end text-white/30 hover:text-white transition-colors mb-14"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <X size={18} strokeWidth={1.2} />
        </button>

        {/* Logo */}
        <p className="font-headline text-2xl tracking-[0.5em] text-white/80 font-light mb-16 select-none">
          BUY ME
        </p>

        {/* Nav links — staggered fade + slide */}
        <nav className="flex flex-col gap-9 flex-1">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-[11px] uppercase tracking-[0.5em] font-light text-white/40 hover:text-white"
              style={{
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? 'translateX(0)' : 'translateX(20px)',
                transition: `opacity 0.4s ease ${i * 80}ms, transform 0.4s ease ${i * 80}ms, color 0.3s ease`,
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Reserve button */}
        <button
          onClick={() => { setMobileOpen(false); setReserveOpen(true); }}
          className="border border-white/15 text-white/45 h-12 text-[9px] uppercase tracking-[0.45em] font-light hover:border-white/30 hover:text-white transition-all duration-300 mt-auto"
        >
          Reserve Now
        </button>

        {/* Bottom label */}
        <p className="text-white/12 text-[8px] uppercase tracking-[0.4em] font-light mt-6 text-center">
          Est. 2024 · Pure Sparkling Water
        </p>
      </div>
    </>
  );
}
