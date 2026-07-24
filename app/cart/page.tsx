'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileNav } from '@/components/layout/MobileNav'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Button } from '@/components/ui/Button'
import { useCart } from '@/hooks/useCart'
import { ShoppingBag, Trash2, Minus, Plus, Lock, RotateCcw, ShieldCheck, Tag, X } from 'lucide-react'

const CATEGORY_GRADIENTS: Record<string, string> = {
  fashion: 'from-[#C8963A]/30 to-[#8B6914]/20',
  electronics: 'from-[#3A6BC8]/30 to-[#1A3A6B]/20',
  beauty: 'from-[#C83A6B]/30 to-[#6B1A3A]/20',
  home: 'from-[#3AC86B]/30 to-[#1A6B3A]/20',
  jewelry: 'from-[#C8963A]/40 to-[#C83A6B]/20',
}

export default function CartPage() {
  const router = useRouter()
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart()
  const [promoCode, setPromoCode] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)
  const [promoError, setPromoError] = useState('')
  const [showClearConfirm, setShowClearConfirm] = useState(false)

  const formatPrice = (p: number) => `PKR ${p.toLocaleString('en-PK')}`

  const discountPercent = appliedPromo === 'LAUNCH20' ? 20 : 0
  const discountAmount = Math.round(cart.total * discountPercent / 100)
  const deliveryFee = cart.total > 2000 ? 0 : 150
  const finalTotal = cart.total - discountAmount + deliveryFee

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'LAUNCH20') {
      setAppliedPromo('LAUNCH20')
      setPromoError('')
    } else {
      setPromoError('Invalid promo code')
      setAppliedPromo(null)
    }
  }

  const handleClearPromo = () => {
    setAppliedPromo(null)
    setPromoCode('')
    setPromoError('')
  }

  const handleClearCart = () => {
    clearCart()
    setShowClearConfirm(false)
    setAppliedPromo(null)
    setPromoCode('')
  }

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#F8F4EE] pt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-16 py-8">
          {/* Page Title */}
          <div className="flex items-baseline gap-3 mb-8">
            <h1 className="font-[family-name:var(--font-display)] font-medium text-[40px] text-[#1A1510]">
              Shopping Cart
            </h1>
            <span className="font-[family-name:var(--font-body)] text-[16px] text-[#9C8E80]">
              ({cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'})
            </span>
          </div>

          {cart.items.length === 0 ? (
            /* Empty Cart */
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <ShoppingBag size={64} className="text-[#DDD4C4]" />
              <h2 className="font-[family-name:var(--font-display)] font-medium text-[28px] text-[#1A1510]">
                Your cart is empty
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[16px] text-[#9C8E80]">
                Explore our premium collection and find something you love
              </p>
              <Button onClick={() => router.push('/categories/fashion')} className="mt-4">
                Shop Now
              </Button>
            </div>
          ) : (
            /* Cart Content */
            <div className="flex flex-col lg:flex-row gap-8">
              {/* LEFT — Cart Items */}
              <div className="lg:w-[65%]">
                <div className="flex flex-col gap-4">
                  {cart.items.map((item) => {
                    const gradient = CATEGORY_GRADIENTS[item.category] || CATEGORY_GRADIENTS.fashion
                    return (
                      <div key={item.id} className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-4 flex gap-4">
                        {/* Product image */}
                        <div className={`w-[80px] h-[80px] rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                          <span className="font-[family-name:var(--font-display)] text-[24px] text-[#1A1510]/40">
                            {item.brand.charAt(0)}
                          </span>
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <p className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase text-[#C8963A] tracking-widest">
                            {item.brand}
                          </p>
                          <p className="font-[family-name:var(--font-body)] font-medium text-[16px] text-[#1A1510] line-clamp-2 leading-tight mt-0.5">
                            {item.title}
                          </p>
                          {item.variant && (
                            <p className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] mt-0.5">
                              {item.variant}
                            </p>
                          )}

                          <div className="flex items-center justify-between mt-3">
                            <div>
                              <span className="font-[family-name:var(--font-heading)] font-bold text-[18px] text-[#1A1510]">
                                {formatPrice(item.price * item.quantity)}
                              </span>
                              {item.comparePrice && item.comparePrice > item.price && (
                                <span className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80] line-through ml-2">
                                  {formatPrice(item.comparePrice * item.quantity)}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-3">
                              {/* Quantity stepper */}
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="w-[32px] h-[32px] flex items-center justify-center bg-[#0D0B08] text-white rounded"
                                >
                                  <Minus size={14} />
                                </button>
                                <span className="w-[32px] text-center font-[family-name:var(--font-body)] text-[15px] text-[#1A1510]">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-[32px] h-[32px] flex items-center justify-center bg-[#0D0B08] text-white rounded"
                                >
                                  <Plus size={14} />
                                </button>
                              </div>

                              {/* Remove */}
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 text-[#9C8E80] hover:text-[#C43B3B] transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Clear cart */}
                <div className="mt-4">
                  {!showClearConfirm ? (
                    <button
                      onClick={() => setShowClearConfirm(true)}
                      className="flex items-center gap-2 font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] hover:text-[#C43B3B] transition-colors"
                    >
                      <Trash2 size={14} /> Clear Cart
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-3">
                      <span className="font-[family-name:var(--font-body)] text-[13px] text-[#1A1510]">
                        Remove all items?
                      </span>
                      <Button variant="danger" size="sm" onClick={handleClearCart}>
                        Yes, clear
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => setShowClearConfirm(false)}>
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT — Order Summary */}
              <div className="lg:w-[35%]">
                <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5 lg:sticky lg:top-24">
                  <h2 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510] mb-4">
                    Order Summary
                  </h2>

                  {/* Promo Code */}
                  <div className="mb-4">
                    {appliedPromo ? (
                      <div className="flex items-center justify-between bg-[#EFE9DE] rounded-lg p-3">
                        <div className="flex items-center gap-2">
                          <Tag size={14} className="text-[#2D7A4F]" />
                          <span className="font-[family-name:var(--font-body)] text-[13px] text-[#2D7A4F] font-medium">
                            {appliedPromo} applied — {discountPercent}% off
                          </span>
                        </div>
                        <button onClick={handleClearPromo} className="text-[#9C8E80] hover:text-[#C43B3B]">
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Enter promo code"
                          value={promoCode}
                          onChange={(e) => { setPromoCode(e.target.value); setPromoError('') }}
                          className="flex-1 h-[44px] px-3 rounded-[4px] bg-white border border-[#DDD4C4] font-[family-name:var(--font-body)] text-[14px] text-[#1A1510] placeholder:text-[#9C8E80] outline-none focus:border-[#C8963A]"
                        />
                        <Button size="sm" onClick={handleApplyPromo} disabled={!promoCode.trim()}>
                          Apply
                        </Button>
                      </div>
                    )}
                    {promoError && (
                      <p className="font-[family-name:var(--font-body)] text-[12px] text-[#C43B3B] mt-1">
                        {promoError}
                      </p>
                    )}
                  </div>

                  {/* Cost breakdown */}
                  <div className="space-y-2 mb-3">
                    <div className="flex justify-between">
                      <span className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">Subtotal</span>
                      <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">{formatPrice(cart.total)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between">
                        <span className="font-[family-name:var(--font-body)] text-[14px] text-[#2D7A4F]">Discount</span>
                        <span className="font-[family-name:var(--font-body)] text-[14px] text-[#2D7A4F]">-{formatPrice(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">Delivery</span>
                      <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
                        {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
                      </span>
                    </div>
                  </div>

                  <div className="h-[1px] bg-[#DDD4C4] my-3" />

                  <div className="flex items-baseline justify-between mb-5">
                    <span className="font-[family-name:var(--font-heading)] font-bold text-[20px] text-[#1A1510]">Total</span>
                    <span className="font-[family-name:var(--font-display)] font-bold text-[28px] text-[#C8963A]">
                      {formatPrice(finalTotal)}
                    </span>
                  </div>

                  <Button
                    className="w-full h-[52px]"
                    onClick={() => router.push('/checkout')}
                  >
                    Proceed to Checkout
                  </Button>

                  {/* Payment icons */}
                  <div className="flex items-center justify-center gap-1 mt-4">
                    <span className="font-[family-name:var(--font-body)] text-[11px] text-[#9C8E80]">Accepted:</span>
                    <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] text-[#6B5E4E]">
                      JazzCash · EasyPaisa · COD
                    </span>
                  </div>

                  {/* Trust row */}
                  <div className="flex items-center justify-center gap-4 mt-4 flex-wrap">
                    <div className="flex items-center gap-1">
                      <Lock size={12} className="text-[#9C8E80]" />
                      <span className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">Secure checkout</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <RotateCcw size={12} className="text-[#9C8E80]" />
                      <span className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">7-day returns</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ShieldCheck size={12} className="text-[#9C8E80]" />
                      <span className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">Verified sellers</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Back to shopping */}
          {cart.items.length > 0 && (
            <div className="mt-8">
              <Link
                href="/categories/fashion"
                className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80] hover:text-[#C8963A] transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <MobileNav />
    </>
  )
}
