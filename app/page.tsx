'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BenefitsStrip from '@/components/BenefitsStrip';
import ProductSection from '@/components/ProductSection';
import Footer from '@/components/Footer';
import { products, categorySlugs } from '@/data/products';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      
      {/* Product Sections */}
      <section className="py-8">
        <ProductSection
          title={categorySlugs.tshirts}
          products={products.tshirts}
          categorySlug="tshirts"
        />
      </section>

      <section className="py-8 bg-gray-50">
        <ProductSection
          title={categorySlugs.hoodies}
          products={products.hoodies}
          categorySlug="hoodies"
        />
      </section>

      <section className="py-8">
        <ProductSection
          title={categorySlugs.pyjamas}
          products={products.pyjamas}
          categorySlug="pyjamas"
        />
      </section>

      <section className="py-8 bg-gray-50">
        <ProductSection
          title={categorySlugs.shorts}
          products={products.shorts}
          categorySlug="shorts"
        />
      </section>

      <section className="py-8">
        <ProductSection
          title={categorySlugs['track-pants']}
          products={products['track-pants']}
          categorySlug="track-pants"
        />
      </section>

      <BenefitsStrip />

      <Footer />
    </main>
  );
}
