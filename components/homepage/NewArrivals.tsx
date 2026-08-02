'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { getHomepageProducts, Product } from '@/lib/data/products';

export function NewArrivals() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProducts(getHomepageProducts('newArrivals'));
  }, []);

  const formatPrice = (p: number) => `PKR ${p.toLocaleString('en-PK')}`;

  const getGradient = (category: string) => {
    switch (category.toLowerCase()) {
      case 'fashion': return 'from-[#2C1810] to-[#6B3A2A]';
      case 'electronics': return 'from-[#0D1B2A] to-[#1B3A5C]';
      case 'beauty': return 'from-[#2D1520] to-[#6B2D45]';
      case 'home': return 'from-[#1A1F0D] to-[#3D4A1F]';
      case 'jewelry': return 'from-[#1A1208] to-[#4A3520]';
      default: return 'from-[#0D0B08] to-[#2A2520]';
    }
  };

  return (
    <section className="bg-[#F8F4EE] py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14">
          <div className="mb-4 md:mb-0">
            <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.25em] text-[#C8963A] mb-3 block">
              Fresh Off The Marketplace
            </span>
            <h2 className="font-[family-name:var(--font-display)] font-light text-[36px] md:text-[44px] text-[#0D0B08] leading-tight">
              Just <span className="text-[#C8963A]">Landed</span>
            </h2>
          </div>
          <Link
            href="/categories?sort=newest"
            className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.15em] text-[#C8963A] hover:text-[#DBA84A] transition-colors duration-200 inline-flex items-center gap-1 border-b border-[#C8963A]/30 pb-0.5 hover:border-[#C8963A] shrink-0"
          >
            Explore All New Arrivals →
          </Link>
        </div>

        {/* Horizontal scroll */}
        <div
          className="flex gap-4 overflow-x-auto pb-4"
          style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none' }}
        >
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug || product.id}`}
              className="group flex-shrink-0 w-[240px]"
              style={{ scrollSnapAlign: 'start' }}
            >
              {/* Image placeholder */}
              <div className={`relative aspect-[4/5] rounded-[8px] bg-gradient-to-br ${getGradient(product.category)} overflow-hidden mb-3`}>
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 240px, 240px"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-[family-name:var(--font-display)] text-[48px] text-white/10 select-none">
                      {product.brand[0]}
                    </span>
                  </div>
                )}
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
                {product.title}
              </h3>
              <p className="font-[family-name:var(--font-heading)] font-bold text-[18px] text-[#0D0B08]">
                {formatPrice(product.price)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
