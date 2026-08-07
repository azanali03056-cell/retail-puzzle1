export interface CartItem {
  id: string
  productId: string
  title: string
  brand: string
  price: number
  comparePrice?: number
  category: string
  quantity: number
  variant?: string
  storeSlug: string
  sellerId: string
}

export interface CartState {
  items: CartItem[]
  total: number
  itemCount: number
}

const CART_KEY = 'lxq_cart'

function computeState(items: CartItem[]): CartState {
  return {
    items,
    total: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
  }
}

export function getCart(): CartState {
  if (typeof window === 'undefined') {
    return { items: [], total: 0, itemCount: 0 }
  }
  try {
    const stored = localStorage.getItem(CART_KEY)
    if (!stored) return { items: [], total: 0, itemCount: 0 }
    const items: CartItem[] = JSON.parse(stored)
    return computeState(items)
  } catch {
    return { items: [], total: 0, itemCount: 0 }
  }
}

export function addToCart(item: Omit<CartItem, 'id'>): CartState {
  const cart = getCart()
  const existingIdx = cart.items.findIndex(
    i => i.productId === item.productId && i.variant === item.variant
  )
  let newItems: CartItem[]
  if (existingIdx >= 0) {
    newItems = cart.items.map((i, idx) =>
      idx === existingIdx
        ? { ...i, quantity: i.quantity + item.quantity }
        : i
    )
  } else {
    newItems = [...cart.items, { ...item, id: Date.now().toString() }]
  }
  localStorage.setItem(CART_KEY, JSON.stringify(newItems))
  window.dispatchEvent(new Event('cart-updated'))
  return computeState(newItems)
}

export function removeFromCart(itemId: string): CartState {
  const cart = getCart()
  const newItems = cart.items.filter(i => i.id !== itemId)
  localStorage.setItem(CART_KEY, JSON.stringify(newItems))
  window.dispatchEvent(new Event('cart-updated'))
  return computeState(newItems)
}

export function updateQuantity(itemId: string, quantity: number): CartState {
  const cart = getCart()
  const newItems = quantity <= 0
    ? cart.items.filter(i => i.id !== itemId)
    : cart.items.map(i => i.id === itemId ? { ...i, quantity } : i)
  localStorage.setItem(CART_KEY, JSON.stringify(newItems))
  window.dispatchEvent(new Event('cart-updated'))
  return computeState(newItems)
}

export function clearCart(): void {
  localStorage.removeItem(CART_KEY)
  window.dispatchEvent(new Event('cart-updated'))
}
