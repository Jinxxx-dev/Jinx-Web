'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import ScrollReveal from './ScrollReveal';

interface ProductSectionProps {
  title: string;
  products: Product[];
  categorySlug: string;
}

export default function ProductSection({ title, products, categorySlug }: ProductSectionProps) {
  return (
    <ScrollReveal className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-4xl font-bold text-gray-900">{title}</h2>
          <Link
            href={`/category/${categorySlug}`}
            className="text-gray-700 hover:text-black font-medium transition-colors flex items-center space-x-2"
          >
            <span>View All</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>

        {/* Horizontal Scrollable Product Grid */}
        <div className="overflow-x-auto scrollbar-hide scroll-smooth">
          <div 
            className="flex space-x-6 pb-4" 
            style={{ 
              scrollSnapType: 'x mandatory',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                className="flex-shrink-0 w-64 md:w-72"
                style={{ scrollSnapAlign: 'start' }}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/category/${categorySlug}`}>
                  <div className="group cursor-pointer">
                    <div className="relative w-full h-80 bg-gray-100 rounded-lg overflow-hidden mb-4">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 256px, 288px"
                      />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-gray-700 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 font-medium">₹{product.price}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
