'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { RatingStars } from '@/components/ui/RatingStars';
import { Product } from '@/lib/data/products';

export function ProductCard({ product }: { product: Product }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const formatPrice = (p: number) => `PKR ${p.toLocaleString('en-PK')}`;

  const getGradient = (category: string) => {
    switch (category) {
      case 'fashion': return 'linear-gradient(135deg, #2C1810, #6B3A2A)';
      case 'electronics': return 'linear-gradient(135deg, #0D1B2A, #1B3A5C)';
      case 'beauty': return 'linear-gradient(135deg, #2D1520, #6B2D45)';
      case 'home': return 'linear-gradient(135deg, #1A1F0D, #3D4A1F)';
      case 'jewelry': return 'linear-gradient(135deg, #1A1208, #4A3520)';
      default: return 'linear-gradient(135deg, #2C1810, #6B3A2A)';
    }
  };

  return (
    <div className={`group bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg flex flex-col h-full ${product.stockCount === 0 ? 'opacity-60' : ''}`}>
      <Link href={`/products/${product.slug}`} className="block relative w-full aspect-[4/5] bg-[#EFE9DE] shrink-0 overflow-hidden" style={{ background: getGradient(product.category) }}>
        
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && <Badge variant="newArrival">New</Badge>}
          {product.isSale && product.comparePrice && <Badge variant="sale">Sale</Badge>}
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute top-3 right-3 w-[32px] h-[32px] rounded-full bg-[#FDFAF6]/80 backdrop-blur flex items-center justify-center transition-transform active:scale-90 hover:bg-[#FDFAF6]"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart 
            size={18} 
            className={`transition-all duration-300 ${
              isWishlisted ? 'fill-[#C8963A] text-[#C8963A]' : 'text-[#6B5E4E]'
            }`} 
          />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden md:flex">
          <button className="bg-[#0D0B08] text-[#FDFAF6] font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase px-6 py-2 rounded-full whitespace-nowrap shadow-md">
            Quick View
          </button>
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link href={`/store/${product.storeSlug}`} className="text-[#C8963A] text-xs font-semibold uppercase tracking-widest font-[family-name:var(--font-heading)] mb-1.5 hover:underline w-fit">
          {product.brand}
        </Link>

        <Link href={`/products/${product.slug}`} className="group-hover:text-[#C8963A] transition-colors">
          <h3 className="font-[family-name:var(--font-display)] font-medium text-[19px] text-[#1A1510] leading-tight line-clamp-2 mb-2">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mb-3 mt-auto">
          <RatingStars value={product.rating} size="sm" />
          <span className="font-[family-name:var(--font-body)] text-[13px] text-[#6B5E4E]">
            ({product.reviewCount})
          </span>
        </div>

        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span className="font-[family-name:var(--font-heading)] font-bold text-[18px] text-[#1A1510]">
            {formatPrice(product.price)}
          </span>
          {product.comparePrice && product.comparePrice > product.price && (
            <span className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] line-through">
              {formatPrice(product.comparePrice)}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3 border-t border-[#DDD4C4]/50">
          {product.stockCount > 5 ? (
            <Badge variant="inStock">In Stock</Badge>
          ) : product.stockCount > 0 ? (
            <Badge variant="lowStock">Only {product.stockCount} left</Badge>
          ) : (
            <Badge variant="outOfStock">Out of Stock</Badge>
          )}
        </div>
      </div>
    </div>
  );
}
