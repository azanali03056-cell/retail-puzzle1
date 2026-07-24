'use client'

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '@/lib/data/products';
import { Badge } from '@/components/ui/Badge';
import { RatingStars } from '@/components/ui/RatingStars';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/hooks/useCart';
import { CheckCircle2, AlertCircle, XCircle, Heart, Truck, RotateCcw, Shield, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';

export function ProductInfo({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [wishlisted, setWishlisted] = useState<boolean>(false);
  const [showNotify, setShowNotify] = useState<boolean>(false);
  const [addedToCart, setAddedToCart] = useState<boolean>(false);

  const formatPrice = (p: number) => `PKR ${p.toLocaleString('en-PK')}`;

  const getVariants = (category: string) => {
    switch (category) {
      case 'fashion': return ["XS", "S", "M", "L", "XL", "XXL"];
      case 'electronics': return ["Black", "White", "Blue"];
      case 'beauty': return ["30ml", "50ml", "100ml"];
      default: return null;
    }
  };

  const variants = getVariants(product.category);
  const variantLabel = product.category === 'fashion' || product.category === 'beauty' ? 'SIZE' : 'COLOR';

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= Math.min(product.stockCount, 10)) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      title: product.title,
      brand: product.brand,
      price: product.price,
      comparePrice: product.comparePrice,
      category: product.category,
      quantity,
      variant: selectedVariant || undefined,
      storeSlug: product.storeSlug,
      sellerId: product.sellerId,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart({
      productId: product.id,
      title: product.title,
      brand: product.brand,
      price: product.price,
      comparePrice: product.comparePrice,
      category: product.category,
      quantity,
      variant: selectedVariant || undefined,
      storeSlug: product.storeSlug,
      sellerId: product.sellerId,
    });
    router.push('/checkout');
  };

  return (
    <div className="space-y-6">
      {/* 1. BRAND + BADGES ROW */}
      <div className="flex items-center justify-between">
        <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase text-[#C8963A] tracking-widest">
          {product.brand}
        </span>
        <div className="flex gap-2">
          {product.isNew && <Badge variant="newArrival">New</Badge>}
          {product.isSale && product.comparePrice && <Badge variant="sale">Sale</Badge>}
        </div>
      </div>

      {/* 2. PRODUCT TITLE */}
      <h1 className="font-[family-name:var(--font-display)] font-medium text-4xl text-[#1A1510] leading-tight">
        {product.title}
      </h1>

      {/* 3. RATING ROW */}
      <div className="flex items-center gap-2">
        <RatingStars value={product.rating} size="md" />
        <span className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">
          {product.reviewCount} reviews
        </span>
      </div>

      {/* 4. PRICE SECTION */}
      <div>
        <div className="flex items-baseline gap-3 mb-1">
          <span className="font-[family-name:var(--font-heading)] font-bold text-3xl text-[#1A1510]">
            {formatPrice(product.price)}
          </span>
          {product.comparePrice && product.comparePrice > product.price && (
            <span className="font-[family-name:var(--font-body)] text-lg text-[#9C8E80] line-through">
              {formatPrice(product.comparePrice)}
            </span>
          )}
        </div>
        {product.comparePrice && product.comparePrice > product.price && (
          <p className="font-[family-name:var(--font-body)] text-[14px] text-[#C43B3B]">
            Save {formatPrice(product.comparePrice - product.price)}
          </p>
        )}
      </div>
      
      <div className="h-[1px] bg-[#DDD4C4] w-full" />

      {/* 5. STOCK INDICATOR */}
      <div className="flex items-center gap-2">
        {product.stockCount > 5 ? (
          <>
            <CheckCircle2 size={16} className="text-[#2D7A4F]" />
            <span className="font-[family-name:var(--font-body)] text-[14px] text-[#2D7A4F]">In Stock</span>
          </>
        ) : product.stockCount > 0 ? (
          <>
            <AlertCircle size={16} className="text-[#B8860B]" />
            <span className="font-[family-name:var(--font-body)] text-[14px] text-[#B8860B]">
              Only {product.stockCount} left — order soon
            </span>
          </>
        ) : (
          <>
            <XCircle size={16} className="text-[#C43B3B]" />
            <span className="font-[family-name:var(--font-body)] text-[14px] text-[#C43B3B]">Out of Stock</span>
          </>
        )}
      </div>

      {/* 6. VARIANT SELECTOR */}
      {variants && (
        <div>
          <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase mb-3 text-[#1A1510]">
            {variantLabel}
          </h3>
          <div className="flex flex-wrap gap-2">
            {variants.map((v) => (
              <button
                key={v}
                onClick={() => setSelectedVariant(v)}
                className={`px-4 py-2 rounded-full font-[family-name:var(--font-body)] text-[14px] transition-all
                  ${selectedVariant === v 
                    ? 'border-2 border-[#C8963A] bg-[#FDF5E6] text-[#C8963A] font-semibold' 
                    : 'border border-[#DDD4C4] bg-[#FDFAF6] text-[#1A1510] hover:border-[#C8963A]'
                  }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 7. QUANTITY SELECTOR */}
      <div>
        <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase mb-3 text-[#1A1510]">
          QUANTITY
        </h3>
        <div className="flex items-center">
          <button
            onClick={() => handleQuantityChange(-1)}
            disabled={product.stockCount === 0 || quantity <= 1}
            className="w-[36px] h-[36px] flex items-center justify-center bg-[#0D0B08] text-white disabled:opacity-50"
          >
            <Minus size={16} />
          </button>
          <div className="w-[48px] flex items-center justify-center font-[family-name:var(--font-body)] text-[16px] text-[#1A1510]">
            {quantity}
          </div>
          <button
            onClick={() => handleQuantityChange(1)}
            disabled={product.stockCount === 0 || quantity >= Math.min(product.stockCount, 10)}
            className="w-[36px] h-[36px] flex items-center justify-center bg-[#0D0B08] text-white disabled:opacity-50"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* 8. CTA BUTTONS */}
      <div className="pt-2">
        {product.inStock ? (
          <div className="flex flex-col lg:flex-row gap-3">
            <Button
              className="flex-1 h-[52px]"
              onClick={handleAddToCart}
            >
              {addedToCart ? (
                <>
                  <CheckCircle2 size={16} className="mr-2" />
                  Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingBag size={16} className="mr-2" />
                  Add to Cart
                </>
              )}
            </Button>
            <Button
              variant="secondary"
              className="flex-1 h-[52px]"
              onClick={handleBuyNow}
            >
              Buy Now
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <Button 
              variant="outline" 
              className="w-full h-[52px] border-[#0D0B08] text-[#0D0B08]"
              onClick={() => setShowNotify(true)}
            >
              NOTIFY ME WHEN AVAILABLE
            </Button>
            {showNotify && (
              <div className="flex gap-2 animate-in fade-in slide-in-from-top-2">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="flex-1 px-4 border border-[#DDD4C4] rounded font-[family-name:var(--font-body)] text-[14px] bg-[#FDFAF6] outline-none focus:border-[#C8963A]" 
                />
                <Button className="bg-[#C8963A] hover:bg-[#B3832B] text-white px-6">
                  Notify Me
                </Button>
              </div>
            )}
          </div>
        )}
        
        <button 
          onClick={() => setWishlisted(!wishlisted)}
          className="flex items-center gap-2 mt-4 group"
        >
          <Heart size={18} className={`transition-colors ${wishlisted ? 'fill-[#C8963A] text-[#C8963A]' : 'text-[#6B5E4E]'}`} />
          <span className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] group-hover:underline">
            Save to Wishlist
          </span>
        </button>
      </div>

      {/* 9. SELLER CARD */}
      <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-4">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-[48px] h-[48px] rounded-full bg-[#0D0B08] text-white flex items-center justify-center font-[family-name:var(--font-display)] text-xl">
            {product.brand.charAt(0)}
          </div>
          <div>
            <div className="font-[family-name:var(--font-display)] font-medium text-[18px] text-[#1A1510]">
              {product.brand}
            </div>
            <div className="inline-flex items-center gap-1 mt-1">
              <CheckCircle2 size={12} className="text-[#2D7A4F]" />
              <span className="font-[family-name:var(--font-body)] text-[12px] text-[#2D7A4F]">Verified Seller</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-4 border-y border-[#DDD4C4]/50 py-3">
          <div>
            <div className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase text-[#9C8E80]">Rating</div>
            <div className="font-[family-name:var(--font-body)] font-semibold text-[14px] text-[#1A1510]">4.8★</div>
          </div>
          <div>
            <div className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase text-[#9C8E80]">Response</div>
            <div className="font-[family-name:var(--font-body)] font-semibold text-[14px] text-[#1A1510]">98%</div>
          </div>
          <div>
            <div className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase text-[#9C8E80]">Location</div>
            <div className="font-[family-name:var(--font-body)] font-semibold text-[14px] text-[#1A1510]">Lahore</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a href={`/store/${product.storeSlug}`} className="flex-1 inline-flex items-center justify-center font-[family-name:var(--font-heading)] font-bold uppercase text-[11px] tracking-[0.15em] h-[36px] px-4 rounded-[4px] bg-transparent border border-[#DDD4C4] text-[#0D0B08] hover:bg-[#0D0B08] hover:text-[#FDFAF6] transition-all duration-200">
            Visit Store →
          </a>
          <a href={`https://wa.me/923001234567?text=${encodeURIComponent(`Hi, I'm interested in ${product.title}`)}`} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center font-[family-name:var(--font-heading)] font-bold uppercase text-[11px] tracking-[0.15em] h-[36px] px-4 rounded-[4px] bg-transparent text-[#6B5E4E] hover:bg-[#EFE9DE] hover:text-[#1A1510] transition-all duration-200">
            <MessageCircle size={14} className="mr-2" /> WhatsApp
          </a>
        </div>
      </div>

      {/* 10. TRUST MICRO-SIGNALS */}
      <div className="flex flex-col sm:flex-row gap-4 pt-2">
        <div className="flex items-center gap-2">
          <Truck size={14} className="text-[#C8963A]" />
          <span className="font-[family-name:var(--font-body)] text-[12px] text-[#6B5E4E]">Free delivery above PKR 2,000</span>
        </div>
        <div className="flex items-center gap-2">
          <RotateCcw size={14} className="text-[#C8963A]" />
          <span className="font-[family-name:var(--font-body)] text-[12px] text-[#6B5E4E]">7-day easy returns</span>
        </div>
        <div className="flex items-center gap-2">
          <Shield size={14} className="text-[#C8963A]" />
          <span className="font-[family-name:var(--font-body)] text-[12px] text-[#6B5E4E]">Verified seller</span>
        </div>
      </div>
    </div>
  );
}
