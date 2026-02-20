'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { products } from '@/data/products';

export default function BestsellersPage() {
  // Show bestsellers from each category
  const bestsellers = [
    products.tshirts[0],
    products.hoodies[0],
    products.pyjamas[0],
    products.shorts[0],
    products['track-pants'][0],
    products.tshirts[1],
    products.hoodies[1],
    products.pyjamas[1],
  ];

  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-12 text-center">Bestsellers</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestsellers.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative w-full h-96 bg-gray-100 rounded-lg overflow-hidden mb-4">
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
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
