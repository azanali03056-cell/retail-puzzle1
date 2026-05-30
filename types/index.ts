export type UserRole = 'buyer' | 'seller' | 'admin'

export interface Profile {
  id: string
  role: UserRole
  full_name: string | null
  email: string
  phone: string | null
  avatar_url: string | null
  status: 'active' | 'banned'
  created_at: string
}

export interface Seller {
  id: string
  profile_id: string
  store_name: string
  store_slug: string
  description: string | null
  logo_url: string | null
  banner_url: string | null
  city: string | null
  status: 'active' | 'banned' | 'suspended'
  store_health_score: number
  average_rating: number
  total_sales: number
  response_rate: number
  onboarding_banner_dismissed: boolean
}

export interface Product {
  id: string
  seller_id: string
  title: string
  slug: string
  description: string | null
  category_id: string | null
  status: 'draft' | 'active' | 'inactive' | 'removed'
  price: number
  compare_price: number | null
  is_featured: boolean
  view_count: number
  created_at: string
}

export interface ProductImage {
  id: string
  product_id: string
  url: string
  alt_text: string
  position: number
}

export interface ProductVariant {
  id: string
  product_id: string
  size: string | null
  color: string | null
  material: string | null
  price_modifier: number
  stock_quantity: number
}

export interface Order {
  id: string
  order_number: string
  buyer_id: string
  status: 'pending' | 'confirmed' | 'processing' | 'dispatched' | 'delivered' | 'cancelled' | 'refunded'
  subtotal: number
  total: number
  payment_method: 'jazzcash' | 'easypaisa' | 'cod'
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded'
  shipping_name: string
  shipping_city: string
  created_at: string
}

export interface CartItem {
  id: string
  buyer_id: string | null
  session_id: string | null
  product_id: string
  variant_id: string | null
  quantity: number
  product?: Product
  variant?: ProductVariant
  images?: ProductImage[]
}

export interface Review {
  id: string
  product_id: string
  buyer_id: string
  rating: number
  title: string | null
  body: string
  is_verified_purchase: boolean
  created_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  icon_name: string | null
  banner_url: string | null
  position: number
  parent_id: string | null
}
