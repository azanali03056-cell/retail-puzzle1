'use client';

import React from 'react';
import Link from 'next/link';
import { Shirt, Smartphone, Sparkles, Home, Gem, ShoppingBag } from 'lucide-react';

const CATEGORIES = [
  {
    name: 'Fashion',
    href: '/categories/fashion',
    icon: Shirt,
    gradient: 'linear-gradient(135deg, #2C1810, #6B3A2A)',
  },
  {
    name: 'Electronics',
    href: '/categories/electronics',
    icon: Smartphone,
    gradient: 'linear-gradient(135deg, #0D1B2A, #1B3A5C)',
  },
  {
    name: 'Beauty',
    href: '/categories/beauty',
    icon: Sparkles,
    gradient: 'linear-gradient(135deg, #2D1520, #6B2D45)',
  },
  {
    name: 'Home & Lifestyle',
    href: '/categories/home',
    icon: Home,
    gradient: 'linear-gradient(135deg, #1A1F0D, #3D4A1F)',
  },
  {
    name: 'Jewelry',
    href: '/categories/jewelry',
    icon: Gem,
    gradient: 'linear-gradient(135deg, #1A1208, #4A3520)',
  },
  {
    name: 'All Products',
    href: '/categories',
    icon: ShoppingBag,
    gradient: 'linear-gradient(135deg, #0D0B08, #2A2520)',
  },
];

export function FeaturedCategories() {
  return (
    <section className="bg-[#EFE9DE] py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-10 md:mb-14">
          <h2 className="font-[family-name:var(--font-display)] font-medium text-[32px] md:text-[40px] text-[#0D0B08] mb-3">
            Shop by Category
          </h2>
          <p className="font-[family-name:var(--font-body)] font-normal text-[16px] text-[#6B5E4E] max-w-lg">
            Find exactly what you want across fashion, tech, beauty, home, and jewelry.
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
              {/* Gradient Background */}
              <div
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                style={{ background: cat.gradient }}
              />
              {/* Dark gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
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
