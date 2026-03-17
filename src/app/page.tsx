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

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden selection:bg-white selection:text-black">
      <Navbar />
      
      <section id="hero">
        <Hero />
      </section>

      <section id="brand">
        <BrandStatement />
      </section>

      <section id="flavours">
        <FlavourShowcase />
      </section>

      <section id="all-flavours">
        <FlavourGrid />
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
        <PriceCTA />
      </section>

      <Footer />
    </main>
  );
}