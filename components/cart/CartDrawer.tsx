'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { ShoppingBag, Trash2, Minus, Plus } from 'lucide-react'
import { Drawer } from '@/components/ui/Drawer'
import { Button } from '@/components/ui/Button'
import { useCart } from '@/hooks/useCart'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

const CATEGORY_GRADIENTS: Record<string, string> = {
  fashion: 'from-[#C8963A]/30 to-[#8B6914]/20',
  electronics: 'from-[#3A6BC8]/30 to-[#1A3A6B]/20',
  beauty: 'from-[#C83A6B]/30 to-[#6B1A3A]/20',
  home: 'from-[#3AC86B]/30 to-[#1A6B3A]/20',
  jewelry: 'from-[#C8963A]/40 to-[#C83A6B]/20',
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const router = useRouter()
  const { cart, removeFromCart, updateQuantity } = useCart()

  const formatPrice = (p: number) => `PKR ${p.toLocaleString('en-PK')}`
  const freeDeliveryThreshold = 2000
  const remaining = freeDeliveryThreshold - cart.total

  const title = (
    <span>
      Your Cart{' '}
      <span className="font-[family-name:var(--font-body)] text-[14px] font-normal text-[#9C8E80]">
        ({cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'})
      </span>
    </span>
  )

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={title}>
      <div className="flex flex-col h-full -m-6">
        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <ShoppingBag size={48} className="text-[#DDD4C4]" />
              <h3 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-[#1A1510]">
                Your cart is empty
              </h3>
              <p className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80]">
                Explore our premium collection
              </p>
              <Button
                onClick={() => { router.push('/categories/fashion'); onClose() }}
                className="mt-2"
              >
                Shop Now
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {cart.items.map((item) => {
                const gradient = CATEGORY_GRADIENTS[item.category] || CATEGORY_GRADIENTS.fashion
                return (
                  <div key={item.id} className="bg-[#F8F4EE] rounded-lg p-3 flex gap-3">
                    {/* Product image placeholder */}
                    <div className={`w-[64px] h-[64px] rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                      <span className="font-[family-name:var(--font-display)] text-[20px] text-[#1A1510]/40">
                        {item.brand.charAt(0)}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase text-[#C8963A] tracking-widest">
                        {item.brand}
                      </p>
                      <p className="font-[family-name:var(--font-body)] font-medium text-[14px] text-[#1A1510] line-clamp-2 leading-tight mt-0.5">
                        {item.title}
                      </p>
                      {item.variant && (
                        <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mt-0.5">
                          {item.variant}
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-2">
                        <span className="font-[family-name:var(--font-heading)] font-bold text-[16px] text-[#1A1510]">
                          {formatPrice(item.price * item.quantity)}
                        </span>

                        <div className="flex items-center gap-1">
                          {/* Quantity stepper */}
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-[28px] h-[28px] flex items-center justify-center bg-[#0D0B08] text-white rounded"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-[28px] text-center font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-[28px] h-[28px] flex items-center justify-center bg-[#0D0B08] text-white rounded"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-1 mt-1.5 group"
                      >
                        <Trash2 size={12} className="text-[#9C8E80] group-hover:text-[#C43B3B] transition-colors" />
                        <span className="font-[family-name:var(--font-body)] text-[11px] text-[#9C8E80] group-hover:text-[#C43B3B] transition-colors">
                          Remove
                        </span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div className="border-t border-[#DDD4C4] p-4 shrink-0 bg-[#FDFAF6]">
            <div className="flex items-center justify-between mb-2">
              <span className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80]">
                Subtotal
              </span>
              <span className="font-[family-name:var(--font-heading)] font-bold text-[18px] text-[#1A1510]">
                {formatPrice(cart.total)}
              </span>
            </div>

            {remaining <= 0 ? (
              <p className="font-[family-name:var(--font-body)] text-[12px] text-[#2D7A4F] mb-3">
                ✓ Free delivery on this order
              </p>
            ) : (
              <p className="font-[family-name:var(--font-body)] text-[12px] text-[#B8860B] mb-3">
                Add {formatPrice(remaining)} more for free delivery
              </p>
            )}

            <Button
              className="w-full h-[52px]"
              onClick={() => { router.push('/checkout'); onClose() }}
            >
              Proceed to Checkout
            </Button>

            <button
              onClick={onClose}
              className="w-full mt-3 text-center font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] hover:text-[#1A1510] transition-colors"
            >
              or continue shopping
            </button>
          </div>
        )}
      </div>
    </Drawer>
  )
}
