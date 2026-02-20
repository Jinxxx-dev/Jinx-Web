'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { products } from '@/data/products';

export default function SalePage() {
  // Show products on sale (discounted prices)
  const saleProducts = [
    { ...products.tshirts[3], originalPrice: 1099, salePrice: 799 },
    { ...products.hoodies[2], originalPrice: 2899, salePrice: 2199 },
    { ...products.pyjamas[1], originalPrice: 2199, salePrice: 1699 },
    { ...products.shorts[2], originalPrice: 1399, salePrice: 999 },
    { ...products['track-pants'][2], originalPrice: 2199, salePrice: 1799 },
    { ...products.tshirts[4], originalPrice: 999, salePrice: 699 },
  ];

  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-12 text-center">Sale</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {saleProducts.map((product) => {
              const discount = Math.round(
                ((product.originalPrice - product.salePrice) / product.originalPrice) * 100
              );
              return (
                <div key={product.id} className="group cursor-pointer relative">
                  <div className="absolute top-4 right-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -{discount}%
                  </div>
                  <div className="relative w-full h-96 bg-gray-100 rounded-lg overflow-hidden mb-4">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                  <div className="flex items-center space-x-2">
                    <p className="text-gray-400 line-through">₹{product.originalPrice}</p>
                    <p className="text-red-600 font-bold">₹{product.salePrice}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
