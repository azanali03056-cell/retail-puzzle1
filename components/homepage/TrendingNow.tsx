'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { getHomepageProducts, Product } from '@/lib/data/products';

export function TrendingNow() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProducts(getHomepageProducts('trending'));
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
    <section className="bg-[#EFE9DE] py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-12 md:mb-16 flex flex-col items-start text-left max-w-[1440px] w-full mx-auto">
          <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.2em] text-[#C8963A] mb-3 block">
            Most Popular
          </span>
          <h2 className="font-[family-name:var(--font-display)] font-light text-[36px] md:text-[44px] text-[#0D0B08] leading-tight mb-3">
            What Everyone Is <span className="text-[#C8963A]">Buying</span>
          </h2>
          <p className="font-[family-name:var(--font-body)] font-normal text-[16px] text-[#6B5E4E] leading-relaxed max-w-2xl">
            The top-rated items and viral favorites trending across major cities today.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {products.slice(0, 8).map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug || product.id}`}
              className="group"
            >
              <div className={`relative aspect-[4/5] rounded-[8px] bg-gradient-to-br ${getGradient(product.category)} overflow-hidden mb-3`}>
                {product.image ? (
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-[family-name:var(--font-display)] text-[48px] text-white/10 select-none">
                      {product.brand[0]}
                    </span>
                  </div>
                )}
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
                {product.title}
              </h3>
              <p className="font-[family-name:var(--font-heading)] font-bold text-[16px] md:text-[18px] text-[#0D0B08]">
                {formatPrice(product.price)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
