'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Shirt, Smartphone, Sparkles, Home, Gem, ShoppingBag } from 'lucide-react';

const CATEGORIES = [
  {
    name: 'Fashion',
    href: '/categories/fashion',
    icon: Shirt,
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050',
  },
  {
    name: 'Electronics',
    href: '/categories/electronics',
    icon: Smartphone,
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661',
  },
  {
    name: 'Beauty',
    href: '/categories/beauty',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348',
  },
  {
    name: 'Home & Lifestyle',
    href: '/categories/home',
    icon: Home,
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace',
  },
  {
    name: 'Jewelry',
    href: '/categories/jewelry',
    icon: Gem,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338',
  },
  {
    name: 'All Products',
    href: '/categories',
    icon: ShoppingBag,
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc',
  },
];

export function FeaturedCategories() {
  return (
    <section className="bg-[#EFE9DE] py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-12 md:mb-16 flex flex-col items-start text-left max-w-[1440px] w-full mx-auto">
          <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.2em] text-[#C8963A] mb-3 block">
            Curated Collections
          </span>
          <h2 className="font-[family-name:var(--font-display)] font-light text-[36px] md:text-[44px] text-[#0D0B08] leading-tight mb-3">
            Shop by <span className="text-[#C8963A]">Category</span>
          </h2>
          <p className="font-[family-name:var(--font-body)] font-normal text-[16px] text-[#6B5E4E] leading-relaxed max-w-2xl">
            Find authentic fashion, tech, beauty, home decor, and fine jewelry from Pakistan&apos;s most trusted sellers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="
                group relative overflow-hidden rounded-[8px]
                transition-all duration-300
                hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)]
              "
              style={{ aspectRatio: '1 / 1.2' }}
            >
              {/* Background Image */}
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 16vw"
                />
              </div>
              {/* Dark gradient overlay at bottom for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              {/* Amber border on hover */}
              <div className="absolute inset-0 rounded-[8px] border-2 border-transparent group-hover:border-[#C8963A] transition-colors duration-300 z-10" />
              {/* Icon */}
              <div className="absolute top-4 right-4 text-white/30 group-hover:text-white/50 transition-colors duration-300">
                <cat.icon size={22} />
              </div>
              {/* Category Name */}
              <div className="absolute bottom-5 left-5 z-10">
                <span className="font-[family-name:var(--font-display)] font-medium text-[20px] md:text-[22px] text-white">
                  {cat.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
