'use client'

import React from 'react';
import { PRODUCTS } from '@/lib/data/products';
import { ProductCard } from '@/components/product/ProductCard';

export function RelatedProducts({ category, excludeId }: { category: string, excludeId: string }) {
  const related = PRODUCTS.filter(p => p.category === category && p.id !== excludeId).slice(0, 4);

  if (related.length === 0) return null;

  return (
    <div className="mt-24 border-t border-[#DDD4C4] pt-16">
      <h2 className="font-[family-name:var(--font-display)] font-medium text-[32px] text-[#1A1510] mb-8">
        You May Also Like
      </h2>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {related.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
