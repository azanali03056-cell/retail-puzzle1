import React from 'react';
import { PackageSearch } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Product } from '@/lib/data/products';
import { ProductCard } from './ProductCard';
import { ProductSkeleton } from './ProductSkeleton';

export interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  onClearFilters?: () => void;
}

export function ProductGrid({
  products,
  isLoading = false,
  onClearFilters,
}: ProductGridProps) {
  
  if (!isLoading && products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4 text-center">
        <PackageSearch size={56} className="text-[#9C8E80] mx-auto mb-6" />
        <h3 className="font-[family-name:var(--font-display)] font-medium text-[32px] text-[#1A1510] mb-3">
          Nothing found here.
        </h3>
        <p className="font-[family-name:var(--font-body)] text-[16px] text-[#6B5E4E] mb-8">
          Try adjusting your filters.
        </p>
        <Button variant="primary" className="!bg-[#C8963A] text-[#0D0B08] hover:bg-[#B38531]" onClick={onClearFilters}>
          Clear Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
      {isLoading ? (
        Array.from({ length: 8 }).map((_, i) => (
          <ProductSkeleton key={`skeleton-${i}`} />
        ))
      ) : (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      )}
    </div>
  );
}
