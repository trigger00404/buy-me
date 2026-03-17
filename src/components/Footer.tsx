
import React from 'react';
import Link from 'next/link';
import { Instagram, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-20 bg-[#0A0A0A] border-t border-white/5 px-6 md:px-12 flex flex-col items-center">
      <div className="font-headline text-3xl tracking-[0.3em] text-white mb-12">
        BUY ME
      </div>
      
      <div className="flex flex-wrap justify-center gap-8 text-[10px] uppercase tracking-[0.3em] font-medium text-white/50 mb-12">
        <Link href="#" className="hover:text-white transition-colors">Contact</Link>
        <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
        <Link href="#" className="hover:text-white transition-colors">Terms</Link>
        <Link href="#" className="hover:text-white transition-colors">Wholesale</Link>
      </div>

      <div className="flex gap-8 mb-12">
        <Link href="#" className="text-white/40 hover:text-white transition-colors">
          <Instagram size={18} />
        </Link>
        <Link href="#" className="text-white/40 hover:text-white transition-colors">
          <Twitter size={18} />
        </Link>
        <Link href="#" className="text-white/40 hover:text-white transition-colors">
          <Facebook size={18} />
        </Link>
      </div>

      <div className="text-white/30 text-[9px] uppercase tracking-[0.4em] font-light">
        &copy; {new Date().getFullYear()} Buy Me Beverages Inc. All Rights Reserved.
      </div>
    </footer>
  );
}
