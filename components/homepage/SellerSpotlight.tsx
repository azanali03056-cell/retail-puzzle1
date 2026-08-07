'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, MapPin, Calendar, Star } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const SELLER = {
  name: 'Origins PK',
  avatar: 'O',
  location: 'Lahore, Pakistan',
  memberSince: 'Member since 2022',
  rating: 4.8,
  reviewCount: 342,
  description: 'We source premium fabrics and handcrafted goods from local Pakistani artisans. Every product tells a story of craftsmanship, heritage, and sustainable practice.',
  href: '/store/origins-pk',
};

const SELLER_PRODUCTS = [
  { id: 301, name: 'Hand-Woven Silk Scarf', price: 4200, image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&q=80' },
  { id: 302, name: 'Ajrak Print Table Runner', price: 2800, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80' },
  { id: 303, name: 'Multani Craft Ceramic Set', price: 5900, image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400&q=80' },
];

export function SellerSpotlight() {
  return (
    <section className="bg-[#F8F4EE] py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-12 md:mb-16 flex flex-col items-start text-left max-w-[1440px] w-full mx-auto">
          <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.2em] text-[#C8963A] mb-3 block">
            Featured Artisan
          </span>
          <h2 className="font-[family-name:var(--font-display)] font-light text-[36px] md:text-[44px] text-[#0D0B08] leading-tight mb-3">
            Meet the <span className="text-[#C8963A]">Maker</span>
          </h2>
          <p className="font-[family-name:var(--font-body)] font-normal text-[16px] text-[#6B5E4E] leading-relaxed max-w-2xl">
            Discover the stories and authentic craftsmanship behind Pakistan&apos;s finest independent sellers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-10">
          {/* Seller Card */}
          <div className="md:col-span-2 bg-[#FDFAF6] rounded-[12px] p-6 md:p-8 border border-[#DDD4C4]">
            {/* Avatar */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-[88px] h-[88px] rounded-full border-2 border-[#C8963A] flex items-center justify-center bg-[#EFE9DE] shrink-0">
                <span className="font-[family-name:var(--font-display)] font-semibold text-[36px] text-[#0D0B08]">
                  {SELLER.avatar}
                </span>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] font-medium text-[28px] text-[#0D0B08] leading-tight">
                  {SELLER.name}
                </h3>
                <div className="mt-1">
                  <Badge variant="verified">Verified Seller</Badge>
                </div>
              </div>
            </div>

            {/* Meta */}
            <div className="flex flex-col gap-2 mb-5">
              <div className="flex items-center gap-2 text-[#6B5E4E]">
                <MapPin size={14} />
                <span className="font-[family-name:var(--font-body)] text-[14px]">{SELLER.location}</span>
              </div>
              <div className="flex items-center gap-2 text-[#6B5E4E]">
                <Calendar size={14} />
                <span className="font-[family-name:var(--font-body)] text-[14px]">{SELLER.memberSince}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star size={14} className="text-[#0D0B08] fill-[#0D0B08]" />
                <span className="font-[family-name:var(--font-body)] font-bold text-[14px] text-[#0D0B08]">
                  {SELLER.rating}
                </span>
                <span className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">
                  ({SELLER.reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="font-[family-name:var(--font-body)] text-[15px] text-[#6B5E4E] leading-relaxed mb-6">
              {SELLER.description}
            </p>

            <Link href={SELLER.href}>
              <Button variant="primary">Visit Store →</Button>
            </Link>
          </div>

          {/* Seller Products */}
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SELLER_PRODUCTS.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group"
              >
                <div className={`relative aspect-[4/5] rounded-[8px] bg-[#EFE9DE] overflow-hidden mb-3`}>
                  {product.image ? (
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-[family-name:var(--font-display)] text-[48px] text-white/10 select-none">
                        O
                      </span>
                    </div>
                  )}
                  <button
                    className="absolute top-3 right-3 w-[32px] h-[32px] rounded-full bg-white/90 flex items-center justify-center text-[#6B5E4E] hover:text-[#C43B3B] transition-colors duration-200 z-10"
                    onClick={(e) => e.preventDefault()}
                  >
                    <Heart size={16} />
                  </button>
                </div>
                <p className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#C8963A] mb-1">
                  {SELLER.name}
                </p>
                <h3 className="font-[family-name:var(--font-display)] font-medium text-[18px] text-[#1A1510] leading-snug mb-2 group-hover:text-[#C8963A] transition-colors duration-200">
                  {product.name}
                </h3>
                <p className="font-[family-name:var(--font-heading)] font-bold text-[18px] text-[#0D0B08]">
                  PKR {product.price.toLocaleString()}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
