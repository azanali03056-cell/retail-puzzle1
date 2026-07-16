'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { getSellerBySlug } from '@/lib/data/sellers';
import { PRODUCTS } from '@/lib/data/products';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { RatingStars } from '@/components/ui/RatingStars';
import { Select } from '@/components/ui/Select';
import {
  MapPin,
  Calendar,
  Package,
  MessageCircle,
  ShieldCheck,
  Truck,
  RotateCcw,
} from 'lucide-react';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'top_rated', label: 'Top Rated' },
];

export default function StoreStorefrontPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const seller = getSellerBySlug(slug);
  const [sortBy, setSortBy] = useState('newest');

  if (!seller) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-[#F8F4EE] flex items-center justify-center flex-col gap-6">
          <Package size={64} className="text-[#DDD4C4]" />
          <h1 className="font-[family-name:var(--font-display)] text-4xl text-[#1A1510]">
            Store Not Found
          </h1>
          <p className="font-[family-name:var(--font-body)] text-[16px] text-[#6B5E4E]">
            The store you&apos;re looking for doesn&apos;t exist or has been
            removed.
          </p>
          <Link href="/">
            <Button>Browse Products</Button>
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const products = PRODUCTS.filter((p) => p.storeSlug === slug);

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'price_low') return a.price - b.price;
    if (sortBy === 'price_high') return b.price - a.price;
    if (sortBy === 'top_rated') return b.rating - a.rating;
    return Number(b.id) - Number(a.id);
  });

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#F8F4EE]">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 md:px-16 pt-24 pb-2">
          <nav className="font-[family-name:var(--font-heading)] font-medium text-[11px] uppercase tracking-wider">
            <Link
              href="/"
              className="text-[#9C8E80] hover:text-[#1A1510] transition-colors"
            >
              Home
            </Link>
            <span className="text-[#C8963A] mx-2">/</span>
            <span className="text-[#9C8E80]">Sellers</span>
            <span className="text-[#C8963A] mx-2">/</span>
            <span className="text-[#6B5E4E]">{seller.storeName}</span>
          </nav>
        </div>

        {/* SECTION 1: STORE BANNER */}
        <div
          className="relative w-full h-[180px] md:h-[280px]"
          style={{ background: seller.bannerGradient }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* SECTION 2: IDENTITY BLOCK */}
        <div className="bg-[#FDFAF6] border-b border-[#DDD4C4]">
          <div className="max-w-7xl mx-auto px-4 md:px-16">
            <div className="flex flex-col sm:flex-row gap-5 pb-0">
              {/* Avatar */}
              <div className="-mt-12 shrink-0">
                <div className="w-[88px] h-[88px] rounded-full bg-[#0D0B08] text-white flex items-center justify-center font-[family-name:var(--font-display)] font-medium text-[40px] ring-4 ring-[#C8963A] ring-offset-2 ring-offset-[#FDFAF6]">
                  {seller.storeName.charAt(0)}
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0 py-4">
                {/* Row 1: Name + Badge + Contact */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h1 className="font-[family-name:var(--font-display)] font-medium text-[32px] text-[#1A1510] leading-tight">
                      {seller.storeName}
                    </h1>
                    {seller.isVerified && (
                      <span className="inline-flex items-center gap-1 px-[12px] py-[4px] rounded-[4px] font-[family-name:var(--font-heading)] font-semibold uppercase text-[10px] tracking-[0.15em] bg-[#EBF5EF] text-[#2D7A4F]">
                        <ShieldCheck size={12} />
                        Verified Seller
                      </span>
                    )}
                  </div>
                  <div className="sm:ml-auto shrink-0">
                    <a
                      href={`https://wa.me/923001234567?text=${encodeURIComponent(`Hi ${seller.storeName}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="sm">
                        <MessageCircle size={14} className="mr-2" />
                        Contact Seller
                      </Button>
                    </a>
                  </div>
                </div>

                {/* Row 2: Location, Member since, Sales */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] mb-0">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} />
                    {seller.city}, {seller.province}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} />
                    Member since {seller.memberSince}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Package size={14} />
                    {seller.totalSales.toLocaleString()} sales
                  </span>
                </div>

                {/* Row 3: Stats Bar */}
                <div className="flex flex-wrap gap-0 py-4 border-t border-[#DDD4C4] mt-4">
                  {[
                    {
                      value: String(products.length),
                      label: 'Products',
                    },
                    {
                      value: seller.totalSales.toLocaleString(),
                      label: 'Total Sales',
                    },
                    {
                      value: `${seller.rating}★`,
                      label: 'Avg Rating',
                    },
                    {
                      value: `${seller.responseRate}%`,
                      label: 'Response Rate',
                    },
                  ].map((stat, idx) => (
                    <div
                      key={stat.label}
                      className={`flex-1 min-w-[80px] text-center ${idx > 0 ? 'border-l border-[#DDD4C4]' : ''}`}
                    >
                      <div className="font-[family-name:var(--font-heading)] font-bold text-[22px] text-[#C8963A]">
                        {stat.value}
                      </div>
                      <div className="font-[family-name:var(--font-heading)] font-medium text-[11px] uppercase text-[#9C8E80] tracking-widest">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: STORE DESCRIPTION */}
        <div className="max-w-7xl mx-auto px-4 md:px-16 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: About */}
            <div className="lg:w-[65%]">
              <h2 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-[#1A1510] mb-3">
                About {seller.storeName}
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[16px] text-[#6B5E4E] leading-relaxed">
                {seller.description}
              </p>
            </div>

            {/* Right: Store Policies */}
            <div className="lg:w-[35%]">
              <div className="bg-[#FDFAF6] rounded-lg p-5 border border-[#DDD4C4]">
                <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[12px] uppercase text-[#9C8E80] tracking-widest mb-3">
                  Store Policies
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <RotateCcw
                      size={16}
                      className="text-[#C8963A] shrink-0 mt-0.5"
                    />
                    <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
                      {seller.policies.returns}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Truck
                      size={16}
                      className="text-[#C8963A] shrink-0 mt-0.5"
                    />
                    <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
                      {seller.policies.shipping}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      size={16}
                      className="text-[#C8963A] shrink-0 mt-0.5"
                    />
                    <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
                      {seller.policies.authentic}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: PRODUCTS */}
        <div className="bg-[#EFE9DE] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-16">
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-8">
              <h2 className="font-[family-name:var(--font-display)] font-medium text-[32px] text-[#1A1510]">
                All Products from {seller.storeName}
              </h2>
              <div className="w-[180px]">
                <Select
                  options={SORT_OPTIONS}
                  value={sortBy}
                  onChange={setSortBy}
                />
              </div>
            </div>

            {sortedProducts.length === 0 ? (
              <div className="text-center py-16">
                <Package size={64} className="text-[#DDD4C4] mx-auto mb-4" />
                <h3 className="font-[family-name:var(--font-display)] font-medium text-[28px] text-[#1A1510] mb-2">
                  No products yet
                </h3>
                <p className="font-[family-name:var(--font-body)] text-[16px] text-[#6B5E4E]">
                  This seller hasn&apos;t listed any products yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* SECTION 5: SELLER REVIEWS */}
        <div className="bg-[#F8F4EE] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-16">
            <h2 className="font-[family-name:var(--font-display)] font-medium text-[32px] text-[#1A1510] mb-8">
              Customer Reviews
            </h2>

            <div className="flex flex-col md:flex-row gap-12">
              {/* Left: Rating Summary */}
              <div className="md:w-1/3">
                <div className="flex items-end gap-3 mb-6">
                  <span className="font-[family-name:var(--font-display)] font-bold text-[72px] text-[#C8963A] leading-none">
                    {seller.rating.toFixed(1)}
                  </span>
                  <div className="pb-2">
                    <RatingStars value={seller.rating} size="lg" />
                    <div className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] mt-1">
                      ({seller.reviewCount} reviews)
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { star: 5, pct: 68 },
                    { star: 4, pct: 22 },
                    { star: 3, pct: 7 },
                    { star: 2, pct: 2 },
                    { star: 1, pct: 1 },
                  ].map((row) => (
                    <div key={row.star} className="flex items-center gap-3">
                      <span className="font-[family-name:var(--font-body)] font-semibold text-[13px] text-[#1A1510] w-4">
                        {row.star}★
                      </span>
                      <div className="flex-1 h-2 bg-[#DDD4C4] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#C8963A] rounded-full"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] w-8 text-right">
                        {row.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Sample Reviews */}
              <div className="md:w-2/3 space-y-6">
                {[
                  {
                    name: 'Ayesha K.',
                    rating: 5,
                    date: 'November 3, 2024',
                    text: `Absolutely love the quality from ${seller.storeName}! Ordered a shawl and it arrived beautifully packed within 2 days to Islamabad. The fabric is exactly as described, very premium feel. Will order again.`,
                  },
                  {
                    name: 'Muhammad A.',
                    rating: 4,
                    date: 'October 15, 2024',
                    text: `Fast delivery and genuine products. The customer service was very helpful when I had a sizing question — responded on WhatsApp within minutes. Only giving 4 stars because the packaging could be slightly better.`,
                  },
                  {
                    name: 'Fatima R.',
                    rating: 5,
                    date: 'September 28, 2024',
                    text: `This is my third order from ${seller.storeName} and they never disappoint. The authenticity of their products is unmatched on any other marketplace. Highly recommended for anyone looking for genuine Pakistani craftsmanship.`,
                  },
                ].map((rev, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FDFAF6] rounded-lg p-4 border border-[#DDD4C4]"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#0D0B08] text-white flex items-center justify-center font-[family-name:var(--font-heading)] font-semibold">
                          {rev.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510] flex items-center gap-2">
                            {rev.name}
                            <span className="bg-[#2D7A4F]/10 text-[#2D7A4F] text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-medium">
                              Verified Purchase
                            </span>
                          </div>
                          <div className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mt-0.5">
                            {rev.date}
                          </div>
                        </div>
                      </div>
                      <RatingStars value={rev.rating} size="sm" />
                    </div>
                    <p className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510] leading-relaxed mb-3">
                      {rev.text}
                    </p>
                    <div className="flex items-center gap-3 font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">
                      <span>Was this helpful?</span>
                      <button className="hover:text-[#1A1510] transition-colors font-medium">
                        Yes ({12 - idx * 3})
                      </button>
                      <button className="hover:text-[#1A1510] transition-colors font-medium">
                        No (0)
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
