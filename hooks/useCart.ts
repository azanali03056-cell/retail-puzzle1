'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  getCart,
  addToCart as addToCartFn,
  removeFromCart as removeFromCartFn,
  updateQuantity as updateQuantityFn,
  clearCart as clearCartFn,
  CartState,
  CartItem,
} from '@/lib/cart'

export function useCart() {
  const [cart, setCart] = useState<CartState>({
    items: [],
    total: 0,
    itemCount: 0,
  })

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCart(getCart())
    const handler = () => setCart(getCart())
    window.addEventListener('cart-updated', handler)
    window.addEventListener('storage', handler)
    return () => {
      window.removeEventListener('cart-updated', handler)
      window.removeEventListener('storage', handler)
    }
  }, [])

  const addToCart = useCallback((item: Omit<CartItem, 'id'>) => {
    const result = addToCartFn(item)
    setCart(result)
    return result
  }, [])

  const removeFromCart = useCallback((id: string) => {
    const result = removeFromCartFn(id)
    setCart(result)
  }, [])

  const updateQuantity = useCallback((id: string, qty: number) => {
    const result = updateQuantityFn(id, qty)
    setCart(result)
  }, [])

  const clearCart = useCallback(() => {
    clearCartFn()
    setCart({ items: [], total: 0, itemCount: 0 })
  }, [])

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  }
}
