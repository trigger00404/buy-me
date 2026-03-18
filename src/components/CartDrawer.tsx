"use client";

import React, { useEffect } from 'react';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const FLAVOUR_DATA = [
  {
    id:          'golden-hour',
    name:        'Golden Hour',
    sub:         'Mango Fizz',
    price:       49,
    color:       '#F59E0B',
    colorBorder: 'rgba(245, 158, 11, 0.2)',
    colorGlow:   'rgba(245, 158, 11, 0.12)',
    image:       '/images/tropical-flavour.png',
  },
  {
    id:          'midnight-berry',
    name:        'Midnight Berry',
    sub:         'Wild Blueberry',
    price:       49,
    color:       '#7C3AED',
    colorBorder: 'rgba(124, 58, 237, 0.2)',
    colorGlow:   'rgba(124, 58, 237, 0.12)',
    image:       '/images/berry-flavour.png',
  },
  {
    id:          'the-edge',
    name:        'The Edge',
    sub:         'Lime & Salt',
    price:       49,
    color:       '#10B981',
    colorBorder: 'rgba(16, 185, 129, 0.2)',
    colorGlow:   'rgba(16, 185, 129, 0.12)',
    image:       '/images/citrus-flavour.png',
  },
  {
    id:          'first-bloom',
    name:        'First Bloom',
    sub:         'Rose & Lychee',
    price:       49,
    color:       '#F43F5E',
    colorBorder: 'rgba(244, 63, 94, 0.2)',
    colorGlow:   'rgba(244, 63, 94, 0.12)',
    image:       '/images/mint-flavour.png',
  },
];

export type CartItem = { id: string; quantity: number };

interface CartDrawerProps {
  open:     boolean;
  onClose:  () => void;
  cart:     CartItem[];
  onUpdate: (id: string, quantity: number) => void;
  onClear:  () => void;
}

export function CartDrawer({ open, onClose, cart, onUpdate, onClear }: CartDrawerProps) {
  const router = useRouter();

  // Lock body scroll
  useEffect(() => {
    if (typeof window === 'undefined') return;
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const cartWithData = cart
    .map(item => ({
      ...item,
      flavour: FLAVOUR_DATA.find(f => f.id === item.id),
    }))
    .filter(item => item.flavour && item.quantity > 0);

  const subtotal  = cartWithData.reduce((sum, item) => sum + (item.flavour!.price * item.quantity), 0);
  const delivery  = subtotal >= 199 ? 0 : 40;
  const total     = subtotal + delivery;
  const isEmpty   = cartWithData.length === 0;

  const handleCheckout = () => {
    onClose();
    // Save cart to sessionStorage for checkout page
    sessionStorage.setItem('buyme-cart', JSON.stringify(cart));
    // In a real app we'd redirect to /checkout, here we just show a toast or message
    alert('Proceeding to checkout with ' + cartWithData.length + ' items.');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm transition-opacity duration-500",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 z-[90] w-full max-w-[420px] bg-[#0D0D0D] border-l border-white/[0.07] flex flex-col transition-transform duration-500 ease-out",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-7 border-b border-white/[0.06]">
          <div>
            <p className="text-[8px] uppercase tracking-[0.6em] text-white/20 font-light mb-1">
              Your Selection
            </p>
            <h2 className="font-headline font-light text-white/80 text-xl tracking-wide text-left">
              Cart
              {!isEmpty && (
                <span className="text-white/30 text-sm ml-2 font-light">
                  ({cartWithData.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-white/30 hover:text-white transition-colors p-1"
          >
            <X size={18} strokeWidth={1.2} />
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-5">
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center h-full gap-5 text-center">
              <ShoppingBag size={32} strokeWidth={0.8} className="text-white/15" />
              <div>
                <p className="font-headline font-light text-white/30 text-lg mb-1">
                  Your cart is empty
                </p>
                <p className="text-[9px] uppercase tracking-[0.4em] text-white/15 font-light">
                  Add a flavour to begin
                </p>
              </div>
              <button
                onClick={onClose}
                className="border border-white/10 text-white/30 hover:text-white hover:border-white/25 px-8 py-3 text-[8px] uppercase tracking-[0.45em] font-light transition-all duration-300 mt-4"
              >
                Explore Flavours
              </button>
            </div>
          ) : (
            cartWithData.map(item => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 border transition-colors duration-300"
                style={{ borderColor: 'rgba(255,255,255,0.05)' }}
              >
                {/* Image */}
                <div
                  className="relative w-16 h-20 flex-shrink-0 rounded-lg overflow-hidden"
                  style={{ background: `linear-gradient(160deg, ${item.flavour!.color}15, transparent)` }}
                >
                  <Image
                    src={item.flavour!.image}
                    alt={item.flavour!.name}
                    fill
                    className="object-contain p-1"
                    style={{
                      filter: `drop-shadow(0 4px 12px ${item.flavour!.colorGlow})`,
                    }}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 text-left">
                  <p
                    className="font-headline font-light text-white/80 leading-tight mb-0.5"
                    style={{ fontSize: '1rem' }}
                  >
                    {item.flavour!.name}
                  </p>
                  <p className="text-[8px] uppercase tracking-[0.4em] text-white/25 font-light mb-3">
                    {item.flavour!.sub}
                  </p>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onUpdate(item.id, item.quantity - 1)}
                      className="w-6 h-6 border border-white/10 text-white/40 hover:text-white hover:border-white/25 flex items-center justify-center text-sm transition-all duration-200"
                    >
                      −
                    </button>
                    <span className="text-white/60 text-sm font-light w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdate(item.id, item.quantity + 1)}
                      className="w-6 h-6 border border-white/10 text-white/40 hover:text-white hover:border-white/25 flex items-center justify-center text-sm transition-all duration-200"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Price + remove */}
                <div className="flex flex-col items-end gap-3">
                  <p
                    className="font-headline font-light"
                    style={{ color: item.flavour!.color, fontSize: '1.1rem' }}
                  >
                    ₹{item.flavour!.price * item.quantity}
                  </p>
                  <button
                    onClick={() => onUpdate(item.id, 0)}
                    className="text-white/15 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={13} strokeWidth={1.2} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer — order summary + checkout */}
        {!isEmpty && (
          <div className="px-8 py-6 border-t border-white/[0.06] space-y-4">

            {/* Summary */}
            <div className="space-y-2">
              <div className="flex justify-between text-[9px] uppercase tracking-[0.4em] font-light text-white/30">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-[9px] uppercase tracking-[0.4em] font-light">
                <span className="text-white/30 text-left">Delivery</span>
                <span style={{ color: delivery === 0 ? '#10B981' : 'rgba(255,255,255,0.3)' }}>
                  {delivery === 0 ? 'Free' : `₹${delivery}`}
                </span>
              </div>
              {delivery > 0 && (
                <p className="text-[7px] uppercase tracking-[0.4em] text-white/15 font-light text-left">
                  Add ₹{199 - subtotal} more for free delivery
                </p>
              )}
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-white/[0.06]" />
              <div className="w-1 h-1 rounded-full bg-white/10" />
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            {/* Total */}
            <div className="flex justify-between items-center">
              <p className="text-[9px] uppercase tracking-[0.5em] text-white/40 font-light text-left">
                Total
              </p>
              <p className="font-headline font-light text-white/90 text-2xl">
                ₹{total}
              </p>
            </div>

            {/* Checkout button */}
            <button
              onClick={handleCheckout}
              className="group w-full bg-white text-black h-14 flex items-center justify-center gap-3 text-[9px] uppercase tracking-[0.5em] font-medium transition-all duration-300 hover:bg-white/90 active:scale-[0.98]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight
                size={13}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            {/* Clear cart */}
            <button
              onClick={onClear}
              className="w-full text-[8px] uppercase tracking-[0.4em] text-white/15 hover:text-white/35 font-light transition-colors duration-300 py-1"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
