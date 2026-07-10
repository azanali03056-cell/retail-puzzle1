'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

const PRODUCTS = [
  { id: 1, brand: 'Sapphire', name: 'Embroidered Lawn Suit', price: 5490, category: 'Fashion' },
  { id: 2, brand: 'Khaadi', name: 'Printed Cotton Kurta', price: 3200, category: 'Fashion' },
  { id: 3, brand: 'Samsung', name: 'Galaxy Buds3 Pro', price: 42999, category: 'Electronics' },
  { id: 4, brand: 'J.', name: 'Leather Crossbody Bag', price: 7850, category: 'Accessories' },
  { id: 5, brand: 'Medora', name: 'Musk Oud Perfume 100ml', price: 2450, category: 'Beauty' },
  { id: 6, brand: 'Bonanza', name: 'Wool Shawl Winter Collection', price: 4990, category: 'Fashion' },
  { id: 7, brand: 'Xiaomi', name: 'Redmi Note 14 Pro', price: 64999, category: 'Electronics' },
  { id: 8, brand: 'Hemani', name: 'Herbal Hair Oil Set', price: 1290, category: 'Beauty' },
];

const GRADIENTS = [
  'from-[#2C1810] to-[#6B3A2A]',
  'from-[#0D1B2A] to-[#1B3A5C]',
  'from-[#1A1208] to-[#4A3520]',
  'from-[#2D1520] to-[#6B2D45]',
  'from-[#1A1F0D] to-[#3D4A1F]',
  'from-[#0D0B08] to-[#2A2520]',
  'from-[#0D1B2A] to-[#1B3A5C]',
  'from-[#2C1810] to-[#6B3A2A]',
];

export function NewArrivals() {
  return (
    <section className="bg-[#F8F4EE] py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Header row */}
        <div className="flex items-end justify-between mb-8 md:mb-10">
          <h2 className="font-[family-name:var(--font-display)] font-medium text-[28px] md:text-[36px] text-[#0D0B08]">
            Just Landed
          </h2>
          <Link
            href="/categories?sort=newest"
            className="font-[family-name:var(--font-heading)] font-semibold text-[12px] uppercase tracking-[0.12em] text-[#C8963A] hover:text-[#DBA84A] transition-colors duration-200"
          >
            View All →
          </Link>
        </div>

        {/* Horizontal scroll */}
        <div
          className="flex gap-4 overflow-x-auto pb-4"
          style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none' }}
        >
          {PRODUCTS.map((product, i) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group flex-shrink-0 w-[240px]"
              style={{ scrollSnapAlign: 'start' }}
            >
              {/* Image placeholder */}
              <div className={`relative aspect-[4/5] rounded-[8px] bg-gradient-to-br ${GRADIENTS[i]} overflow-hidden mb-3`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-[family-name:var(--font-display)] text-[48px] text-white/10 select-none">
                    {product.brand[0]}
                  </span>
                </div>
                {/* Wishlist heart */}
                <button
                  className="absolute top-3 right-3 w-[32px] h-[32px] rounded-full bg-white/90 flex items-center justify-center text-[#6B5E4E] hover:text-[#C43B3B] transition-colors duration-200 z-10"
                  onClick={(e) => e.preventDefault()}
                >
                  <Heart size={16} />
                </button>
                {/* New Arrival badge */}
                <div className="absolute top-3 left-3">
                  <Badge variant="newArrival">New Arrival</Badge>
                </div>
              </div>

              {/* Product info */}
              <p className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#C8963A] mb-1">
                {product.brand}
              </p>
              <h3 className="font-[family-name:var(--font-display)] font-medium text-[19px] text-[#1A1510] leading-snug line-clamp-2 mb-2 group-hover:text-[#C8963A] transition-colors duration-200">
                {product.name}
              </h3>
              <p className="font-[family-name:var(--font-heading)] font-bold text-[18px] text-[#0D0B08]">
                PKR {product.price.toLocaleString()}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
