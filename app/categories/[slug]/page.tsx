'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { SlidersHorizontal } from 'lucide-react';
import { getProductsByCategory, getCategoryName } from '@/lib/data/products';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { FilterSidebar } from '@/components/product/FilterSidebar';
import { FilterChips } from '@/components/product/FilterChips';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Drawer } from '@/components/ui/Drawer';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'top_rated', label: 'Top Rated' },
];

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  
  const categoryName = getCategoryName(slug);
  
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.title = `${categoryName} | Retail Puzzle — Pakistan's Premium Marketplace`;
  }, [categoryName]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [activeFilters, sortBy, slug]);

  const updateFilters = (newFilters: Record<string, string>) => {
    setIsLoading(true);
    setActiveFilters(newFilters);
  };

  const updateSortBy = (val: string) => {
    setIsLoading(true);
    setSortBy(val);
  };

  const removeFilter = (key: string) => {
    setIsLoading(true);
    const newFilters = { ...activeFilters };
    delete newFilters[key];
    setActiveFilters(newFilters);
  };

  let filtered = getProductsByCategory(slug);
  
  if (activeFilters.inStock === 'true') {
    filtered = filtered.filter(p => p.inStock);
  }
  if (activeFilters.rating) {
    const ratingNum = Number(activeFilters.rating);
    filtered = filtered.filter(p => p.rating >= ratingNum);
  }
  if (activeFilters.minPrice) {
    const min = Number(activeFilters.minPrice);
    filtered = filtered.filter(p => p.price >= min);
  }
  if (activeFilters.maxPrice) {
    const max = Number(activeFilters.maxPrice);
    filtered = filtered.filter(p => p.price <= max);
  }

  // Sorting
  filtered.sort((a, b) => {
    if (sortBy === 'price_low') return a.price - b.price;
    if (sortBy === 'price_high') return b.price - a.price;
    if (sortBy === 'top_rated') return b.rating - a.rating;
    // newest
    return Number(b.id) - Number(a.id);
  });

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#F8F4EE] pt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-16 py-8">
          <nav className="font-[family-name:var(--font-heading)] font-medium text-[11px] uppercase tracking-wider mb-4">
            <Link href="/" className="text-[#9C8E80] hover:text-[#1A1510] transition-colors">Home</Link>
            <span className="text-[#C8963A] mx-2">/</span>
            <span className="text-[#6B5E4E]">{categoryName}</span>
          </nav>
          
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
            <div>
              <h1 className="font-[family-name:var(--font-display)] font-medium text-[40px] text-[#1A1510] mb-2">{categoryName}</h1>
              <p className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80]">{filtered.length} products</p>
            </div>
            <div className="w-[180px]">
              <Select 
                options={SORT_OPTIONS}
                value={sortBy}
                onChange={updateSortBy}
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-16 pb-16">
          <div className="flex gap-8">
            <div className="hidden lg:block">
              <FilterSidebar
                activeFilters={activeFilters}
                onFilterChange={updateFilters}
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="lg:hidden mb-4">
                <Button variant="outline" className="w-full flex items-center justify-center gap-2" onClick={() => setShowMobileFilter(true)}>
                  <SlidersHorizontal size={16} /> Filter
                </Button>
              </div>

              <FilterChips
                filters={activeFilters}
                onRemove={removeFilter}
                onClearAll={() => updateFilters({})}
              />

              <ProductGrid
                products={filtered}
                isLoading={isLoading}
                onClearFilters={() => updateFilters({})}
              />

              <div className="mt-8 text-center pt-8">
                <p className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80]">
                  Showing {filtered.length} products
                </p>
              </div>
            </div>
          </div>
        </div>

        {showMobileFilter && (
          <Drawer isOpen={showMobileFilter} onClose={() => setShowMobileFilter(false)} title="Filters">
            <FilterSidebar activeFilters={activeFilters} onFilterChange={updateFilters} />
          </Drawer>
        )}
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
