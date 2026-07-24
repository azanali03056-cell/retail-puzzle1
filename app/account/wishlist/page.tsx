'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { PRODUCTS, Product } from '@/lib/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { useCart } from '@/hooks/useCart'
import { useToast } from '@/components/ui/Toast'
import { Heart, ShoppingBag, X } from 'lucide-react'

const WISHLIST_KEY = 'rp_wishlist'

export function getWishlistIds(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem(WISHLIST_KEY)
    if (!stored) return ['1', '4', '8'] // Demo defaults
    return JSON.parse(stored)
  } catch {
    return ['1', '4', '8']
  }
}

export function removeFromWishlist(id: string): string[] {
  const current = getWishlistIds()
  const updated = current.filter((item) => item !== id)
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated))
  window.dispatchEvent(new Event('wishlist-updated'))
  return updated
}

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
]

export default function WishlistPage() {
  const { addToCart } = useCart()
  const { toast } = useToast()
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [sortBy, setSortBy] = useState('newest')

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWishlistIds(getWishlistIds())
    const handler = () => setWishlistIds(getWishlistIds())
    window.addEventListener('wishlist-updated', handler)
    window.addEventListener('storage', handler)
    return () => {
      window.removeEventListener('wishlist-updated', handler)
      window.removeEventListener('storage', handler)
    }
  }, [])

  const handleRemove = (productId: string) => {
    const updated = removeFromWishlist(productId)
    setWishlistIds(updated)
    toast({
      title: 'Item Removed',
      description: 'Product removed from your wishlist.',
      variant: 'default',
    })
  }

  const handleAddToCart = (product: Product) => {
    addToCart({
      productId: product.id,
      title: product.title,
      brand: product.brand,
      price: product.price,
      comparePrice: product.comparePrice,
      category: product.category,
      quantity: 1,
      storeSlug: product.storeSlug,
      sellerId: product.sellerId,
    })
    toast({
      title: 'Added to Cart',
      description: `${product.title} has been added to your cart.`,
      variant: 'success',
    })
  }

  // Get matching product objects
  const wishlistedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id))

  // Sort
  const sortedProducts = [...wishlistedProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price
    if (sortBy === 'price-high') return b.price - a.price
    return 0 // default
  })

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-display)] font-medium text-[36px] text-[#1A1510]">
            My Wishlist
          </h1>
          <p className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80]">
            {sortedProducts.length} {sortedProducts.length === 1 ? 'saved item' : 'saved items'}
          </p>
        </div>

        {sortedProducts.length > 0 && (
          <div className="w-[200px]">
            <Select
              options={SORT_OPTIONS}
              value={sortBy}
              onChange={setSortBy}
              placeholder="Sort by"
            />
          </div>
        )}
      </div>

      {sortedProducts.length === 0 ? (
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl py-16 px-4 flex flex-col items-center justify-center text-center">
          <Heart size={56} className="text-[#DDD4C4] mb-4" />
          <h2 className="font-[family-name:var(--font-display)] font-medium text-[28px] text-[#1A1510] mb-2">
            Your wishlist is empty
          </h2>
          <p className="font-[family-name:var(--font-body)] text-[16px] text-[#9C8E80] mb-6 max-w-sm">
            Save items you love by clicking the heart icon on any product to review and purchase them later.
          </p>
          <Link href="/categories/fashion">
            <Button>Discover Products</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <div key={product.id} className="flex flex-col h-full group/card relative">
              <ProductCard product={product} />

              <div className="mt-3 flex flex-col gap-2">
                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => handleAddToCart(product)}
                >
                  <ShoppingBag size={14} className="mr-1.5" /> Add to Cart
                </Button>

                <button
                  onClick={() => handleRemove(product.id)}
                  className="w-full flex items-center justify-center gap-1 py-1.5 font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] hover:text-[#C43B3B] transition-colors"
                >
                  <X size={14} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
