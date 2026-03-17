
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { BrandStatement } from '@/components/BrandStatement';
import { FlavourShowcase } from '@/components/FlavourShowcase';
import { WhyBuyMe } from '@/components/WhyBuyMe';
import { PriceCTA } from '@/components/PriceCTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />
      <BrandStatement />
      <FlavourShowcase />
      <WhyBuyMe />
      <PriceCTA />
      <Footer />
    </main>
  );
}
