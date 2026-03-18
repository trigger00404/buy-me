"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { BrandStatement } from '@/components/BrandStatement';
import { FlavourShowcase } from '@/components/FlavourShowcase';
import { FlavourGrid } from '@/components/FlavourGrid';
import { Ingredients } from '@/components/Ingredients';
import { WhyBuyMe } from '@/components/WhyBuyMe';
import { Testimonials } from '@/components/Testimonials';
import { InstagramStrip } from '@/components/InstagramStrip';
import { PriceCTA } from '@/components/PriceCTA';
import { Footer } from '@/components/Footer';
import { CartDrawer, type CartItem } from '@/components/CartDrawer';

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCart(prev => {
      if (quantity <= 0) return prev.filter(item => item.id !== id);
      const exists = prev.find(item => item.id === id);
      if (exists) {
        return prev.map(item => item.id === id ? { ...item, quantity } : item);
      }
      return [...prev, { id, quantity }];
    });
  };

  const handleAddToCart = (id: string) => {
    handleUpdateQuantity(id, (cart.find(i => i.id === id)?.quantity || 0) + 1);
  };

  const handleOrderAll = () => {
    const ids = ['golden-hour', 'midnight-berry', 'the-edge', 'first-bloom'];
    setCart(prev => {
      let next = [...prev];
      ids.forEach(id => {
        const exists = next.find(i => i.id === id);
        if (exists) {
          next = next.map(i => i.id === id ? { ...i, quantity: i.quantity + 1 } : i);
        } else {
          next.push({ id, quantity: 1 });
        }
      });
      return next;
    });
  };

  const handleClearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden selection:bg-white selection:text-black">
      <Navbar 
        onCartOpen={() => setIsCartOpen(true)}
        cartCount={cartCount}
      />
      
      <CartDrawer 
        open={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onUpdate={handleUpdateQuantity}
        onClear={handleClearCart}
      />
      
      <section id="hero">
        <Hero />
      </section>

      <section id="brand">
        <BrandStatement />
      </section>

      <section id="flavours">
        <FlavourShowcase cart={cart} onAddToCart={handleAddToCart} />
      </section>

      <section id="all-flavours">
        <FlavourGrid cart={cart} onAddToCart={handleAddToCart} onOrderAll={handleOrderAll} />
      </section>

      <section id="ingredients">
        <Ingredients />
      </section>

      <section id="why">
        <WhyBuyMe />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="social">
        <InstagramStrip />
      </section>

      <section id="buy">
        <PriceCTA cart={cart} onAddToCart={handleAddToCart} />
      </section>

      <Footer />
    </main>
  );
}
