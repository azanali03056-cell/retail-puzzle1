'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

const FEATURED = {
  id: 101,
  brand: 'Origins',
  name: 'Hand-Embroidered Pashmina Shawl',
  price: 28500,
  description: 'Crafted by artisans in Kashmir, this pashmina features intricate hand embroidery passed down through generations.',
  gradient: 'from-[#1A1208] to-[#4A3520]',
};

const PICKS = [
  { id: 102, brand: 'Limelight', name: 'Silk Formal Maxi', price: 12990, gradient: 'from-[#2D1520] to-[#6B2D45]' },
  { id: 103, brand: 'Ego', name: 'Block Heel Sandals', price: 4490, gradient: 'from-[#2C1810] to-[#6B3A2A]' },
  { id: 104, brand: 'Outfitters', name: 'Premium Denim Jacket', price: 6990, gradient: 'from-[#0D1B2A] to-[#1B3A5C]' },
];

export function PremiumPicks() {
  return (
    <section className="bg-[#0D0B08] py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-10 md:mb-14">
          <h2 className="font-[family-name:var(--font-display)] font-medium text-[32px] md:text-[40px] text-white mb-3">
            Curated for the Discerning Shopper
          </h2>
          <p className="font-[family-name:var(--font-body)] font-normal text-[16px] text-white/60 max-w-lg">
            Hand-selected products that meet our highest standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Large featured card */}
          <Link
            href={`/products/${FEATURED.id}`}
            className="group relative bg-[#FDFAF6] rounded-[12px] overflow-hidden md:row-span-2"
          >
            <div className={`aspect-[3/4] md:aspect-auto md:h-full bg-gradient-to-br ${FEATURED.gradient} relative`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-[96px] text-white/8 select-none">
                  {FEATURED.brand[0]}
                </span>
              </div>
              <div className="absolute top-4 left-4">
                <Badge variant="premium">Premium</Badge>
              </div>
              <button
                className="absolute top-4 right-4 w-[36px] h-[36px] rounded-full bg-white/90 flex items-center justify-center text-[#6B5E4E] hover:text-[#C43B3B] transition-colors z-10"
                onClick={(e) => e.preventDefault()}
              >
                <Heart size={18} />
              </button>
              {/* Bottom info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                <p className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#C8963A] mb-1">
                  {FEATURED.brand}
                </p>
                <h3 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-white leading-snug mb-2">
                  {FEATURED.name}
                </h3>
                <p className="font-[family-name:var(--font-body)] text-[14px] text-white/70 line-clamp-2 mb-3">
                  {FEATURED.description}
                </p>
                <p className="font-[family-name:var(--font-heading)] font-bold text-[22px] text-white">
                  PKR {FEATURED.price.toLocaleString()}
                </p>
              </div>
            </div>
          </Link>

          {/* 3 smaller cards stacked */}
          {PICKS.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group bg-[#FDFAF6] rounded-[12px] overflow-hidden flex flex-row"
            >
              <div className={`w-[140px] md:w-[180px] shrink-0 bg-gradient-to-br ${product.gradient} relative`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-[family-name:var(--font-display)] text-[48px] text-white/10 select-none">
                    {product.brand[0]}
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-center p-5 min-h-[140px]">
                <div className="mb-2">
                  <Badge variant="premium">Premium</Badge>
                </div>
                <p className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#C8963A] mb-1">
                  {product.brand}
                </p>
                <h3 className="font-[family-name:var(--font-display)] font-medium text-[18px] text-[#1A1510] leading-snug mb-2 group-hover:text-[#C8963A] transition-colors duration-200">
                  {product.name}
                </h3>
                <p className="font-[family-name:var(--font-heading)] font-bold text-[18px] text-[#0D0B08]">
                  PKR {product.price.toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
