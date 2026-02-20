'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { products, categorySlugs } from '@/data/products';

export default function DiscoverPage() {
  const categories = [
    { slug: 'tshirts', name: categorySlugs.tshirts, products: products.tshirts },
    { slug: 'hoodies', name: categorySlugs.hoodies, products: products.hoodies },
    { slug: 'pyjamas', name: categorySlugs.pyjamas, products: products.pyjamas },
    { slug: 'shorts', name: categorySlugs.shorts, products: products.shorts },
    { slug: 'track-pants', name: categorySlugs['track-pants'], products: products['track-pants'] },
  ];

  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-12 text-center">Discover</h1>
          {categories.map((category) => (
            <div key={category.slug} className="mb-16">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold">{category.name}</h2>
                <Link
                  href={`/category/${category.slug}`}
                  className="text-gray-700 hover:text-black font-medium transition-colors"
                >
                  View All →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.products.slice(0, 4).map((product) => (
                  <Link key={product.id} href={`/category/${category.slug}`}>
                    <div className="group cursor-pointer">
                      <div className="relative w-full h-80 bg-gray-100 rounded-lg overflow-hidden mb-4">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                      <p className="text-gray-600 font-medium">₹{product.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
