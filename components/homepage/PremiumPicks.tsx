'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { getHomepageProducts, Product } from '@/lib/data/products';

export function PremiumPicks() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProducts(getHomepageProducts('premium'));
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

  const featured = products[0];
  const picks = products.slice(1, 4);

  return (
    <section className="bg-[#0D0B08] py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-12 md:mb-16 flex flex-col items-start text-left max-w-[1440px] w-full mx-auto">
          <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.2em] text-[#C8963A] mb-3 block">
            Editor&apos;s Selection
          </span>
          <h2 className="font-[family-name:var(--font-display)] font-light text-[36px] md:text-[44px] text-white leading-tight mb-3">
            Curated for the <span className="text-[#C8963A]">Discerning</span> Shopper
          </h2>
          <p className="font-[family-name:var(--font-body)] font-normal text-[16px] text-white/60 leading-relaxed max-w-2xl">
            Hand-selected, luxury-grade products that meet our highest standards of craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Large featured card */}
          {featured && (
            <Link
               href={`/products/${featured.slug || featured.id}`}
              className="group relative bg-[#FDFAF6] rounded-[12px] overflow-hidden md:row-span-2 min-h-[400px] flex flex-col justify-end"
            >
              {featured.image ? (
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <>
                  <div className={`absolute inset-0 bg-gradient-to-br ${getGradient(featured.category)}`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-[family-name:var(--font-display)] text-[96px] text-white/8 select-none">
                      {featured.brand[0]}
                    </span>
                  </div>
                </>
              )}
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
              <div className="relative p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10 mt-auto">
                <p className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#C8963A] mb-1">
                  {featured.brand}
                </p>
                <h3 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-white leading-snug mb-2">
                  {featured.title}
                </h3>
                <p className="font-[family-name:var(--font-body)] text-[14px] text-white/70 line-clamp-2 mb-3">
                  Premium picks from our vetted collection.
                </p>
                <p className="font-[family-name:var(--font-heading)] font-bold text-[22px] text-white">
                  {formatPrice(featured.price)}
                </p>
              </div>
            </Link>
          )}

          {/* 3 smaller cards stacked */}
          <div className="flex flex-col gap-4">
            {picks.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug || product.id}`}
                className="group bg-[#FDFAF6] rounded-[12px] overflow-hidden flex flex-row h-full min-h-[120px]"
              >
                <div className={`w-[140px] md:w-[180px] shrink-0 bg-gradient-to-br ${getGradient(product.category)} relative overflow-hidden`}>
                  {product.image ? (
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image}
                      alt={product.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-[family-name:var(--font-display)] text-[48px] text-white/10 select-none">
                        {product.brand[0]}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-center p-5 flex-1 min-w-0">
                  <div className="mb-2">
                    <Badge variant="premium">Premium</Badge>
                  </div>
                  <p className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#C8963A] mb-1">
                    {product.brand}
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] font-medium text-[18px] text-[#1A1510] leading-snug mb-2 group-hover:text-[#C8963A] transition-colors duration-200 truncate">
                    {product.title}
                  </h3>
                  <p className="font-[family-name:var(--font-heading)] font-bold text-[18px] text-[#0D0B08]">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
