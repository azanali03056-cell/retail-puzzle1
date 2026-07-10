'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

const PRODUCTS = [
  { id: 201, brand: 'Gul Ahmed', name: 'Digital Printed Lawn 3-Piece', price: 4790, gradient: 'from-[#2C1810] to-[#6B3A2A]' },
  { id: 202, brand: 'Infinix', name: 'Hot 50 Pro+ 256GB', price: 37999, gradient: 'from-[#0D1B2A] to-[#1B3A5C]' },
  { id: 203, brand: 'Alkaram', name: 'Embroidered Chiffon Dupatta', price: 3690, gradient: 'from-[#2D1520] to-[#6B2D45]' },
  { id: 204, brand: 'Bata', name: 'North Star Running Shoes', price: 5490, gradient: 'from-[#1A1F0D] to-[#3D4A1F]' },
  { id: 205, brand: 'WB by Hemani', name: 'Tea Tree Face Wash 200ml', price: 890, gradient: 'from-[#1A1208] to-[#4A3520]' },
  { id: 206, brand: 'Ideas', name: 'Velvet Cushion Covers Set', price: 2490, gradient: 'from-[#0D0B08] to-[#2A2520]' },
  { id: 207, brand: 'Tecno', name: 'Spark 30C 5G', price: 44999, gradient: 'from-[#0D1B2A] to-[#1B3A5C]' },
  { id: 208, brand: 'Zeen', name: 'Cambric Printed Shirt', price: 2990, gradient: 'from-[#2C1810] to-[#6B3A2A]' },
];

export function TrendingNow() {
  return (
    <section className="bg-[#EFE9DE] py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-10 md:mb-14">
          <h2 className="font-[family-name:var(--font-display)] font-medium text-[32px] md:text-[40px] text-[#0D0B08] mb-3">
            What Everyone Is Buying
          </h2>
          <p className="font-[family-name:var(--font-body)] font-normal text-[16px] text-[#6B5E4E]">
            The products your city is talking about.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group"
            >
              <div className={`relative aspect-[4/5] rounded-[8px] bg-gradient-to-br ${product.gradient} overflow-hidden mb-3`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-[family-name:var(--font-display)] text-[48px] text-white/10 select-none">
                    {product.brand[0]}
                  </span>
                </div>
                <button
                  className="absolute top-3 right-3 w-[32px] h-[32px] rounded-full bg-white/90 flex items-center justify-center text-[#6B5E4E] hover:text-[#C43B3B] transition-colors duration-200 z-10"
                  onClick={(e) => e.preventDefault()}
                >
                  <Heart size={16} />
                </button>
                <div className="absolute top-3 left-3">
                  <Badge variant="trending">Trending</Badge>
                </div>
              </div>
              <p className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#C8963A] mb-1">
                {product.brand}
              </p>
              <h3 className="font-[family-name:var(--font-display)] font-medium text-[16px] md:text-[19px] text-[#1A1510] leading-snug line-clamp-2 mb-2 group-hover:text-[#C8963A] transition-colors duration-200">
                {product.name}
              </h3>
              <p className="font-[family-name:var(--font-heading)] font-bold text-[16px] md:text-[18px] text-[#0D0B08]">
                PKR {product.price.toLocaleString()}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
