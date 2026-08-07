export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'dispatched'
  | 'delivered'
  | 'cancelled'

export type PaymentMethod = 'jazzcash' | 'easypaisa' | 'cod'

export interface OrderItem {
  id: string
  productId: string
  title: string
  brand: string
  price: number
  quantity: number
  variant?: string
  storeSlug: string
  category: string
}

export interface Order {
  id: string
  orderNumber: string
  status: OrderStatus
  paymentMethod: PaymentMethod
  paymentStatus: 'paid' | 'pending' | 'cod'
  items: OrderItem[]
  subtotal: number
  deliveryFee: number
  discount: number
  total: number
  shippingName: string
  shippingPhone: string
  shippingAddress: string
  shippingCity: string
  shippingProvince: string
  trackingNumber?: string
  carrier?: string
  placedAt: string
  confirmedAt?: string
  processingAt?: string
  dispatchedAt?: string
  deliveredAt?: string
  estimatedDelivery: string
}

export const SAMPLE_ORDERS: Order[] = [
  {
    id: 'ord-001',
    orderNumber: 'LXQ-20250615-0089',
    status: 'delivered',
    paymentMethod: 'jazzcash',
    paymentStatus: 'paid',
    items: [
      {
        id: 'oi-001',
        productId: '1',
        title: 'Embroidered Lawn Suit 3-Piece',
        brand: 'Khaadi',
        price: 5490,
        quantity: 1,
        variant: 'Size M',
        storeSlug: 'khaadi-official',
        category: 'fashion',
      },
    ],
    subtotal: 5490,
    deliveryFee: 0,
    discount: 0,
    total: 5490,
    shippingName: 'Azan Ali',
    shippingPhone: '03001234567',
    shippingAddress: 'House 14, Street 5, Gulshan Colony',
    shippingCity: 'Rawalpindi',
    shippingProvince: 'Punjab',
    trackingNumber: 'TCS-2025-88471',
    carrier: 'TCS',
    placedAt: '2025-06-15T10:30:00Z',
    confirmedAt: '2025-06-15T11:00:00Z',
    processingAt: '2025-06-15T14:00:00Z',
    dispatchedAt: '2025-06-16T09:00:00Z',
    deliveredAt: '2025-06-18T16:45:00Z',
    estimatedDelivery: '2025-06-20',
  },
  {
    id: 'ord-002',
    orderNumber: 'LXQ-20250622-0104',
    status: 'dispatched',
    paymentMethod: 'easypaisa',
    paymentStatus: 'paid',
    items: [
      {
        id: 'oi-002',
        productId: '8',
        title: 'Hand-Embroidered Pashmina Shawl',
        brand: 'Origins PK',
        price: 28500,
        quantity: 1,
        storeSlug: 'origins-pk',
        category: 'fashion',
      },
    ],
    subtotal: 28500,
    deliveryFee: 0,
    discount: 5700,
    total: 22800,
    shippingName: 'Azan Ali',
    shippingPhone: '03001234567',
    shippingAddress: 'House 14, Street 5, Gulshan Colony',
    shippingCity: 'Rawalpindi',
    shippingProvince: 'Punjab',
    trackingNumber: 'LEP-447821',
    carrier: 'Leopard',
    placedAt: '2025-06-22T15:20:00Z',
    confirmedAt: '2025-06-22T16:00:00Z',
    processingAt: '2025-06-23T10:00:00Z',
    dispatchedAt: '2025-06-24T08:30:00Z',
    estimatedDelivery: '2025-06-27',
  },
  {
    id: 'ord-003',
    orderNumber: 'LXQ-20250701-0118',
    status: 'processing',
    paymentMethod: 'cod',
    paymentStatus: 'cod',
    items: [
      {
        id: 'oi-003',
        productId: '11',
        title: 'Galaxy Buds Pro',
        brand: 'Samsung',
        price: 42999,
        quantity: 1,
        storeSlug: 'samsung-pk',
        category: 'electronics',
      },
      {
        id: 'oi-004',
        productId: '17',
        title: 'Musk Oud Perfume 100ml',
        brand: 'Hemani',
        price: 2450,
        quantity: 2,
        storeSlug: 'hemani',
        category: 'beauty',
      },
    ],
    subtotal: 47899,
    deliveryFee: 150,
    discount: 0,
    total: 48049,
    shippingName: 'Azan Ali',
    shippingPhone: '03001234567',
    shippingAddress: 'House 14, Street 5, Gulshan Colony',
    shippingCity: 'Rawalpindi',
    shippingProvince: 'Punjab',
    placedAt: '2025-07-01T12:00:00Z',
    confirmedAt: '2025-07-01T13:00:00Z',
    processingAt: '2025-07-01T18:00:00Z',
    estimatedDelivery: '2025-07-06',
  },
]
