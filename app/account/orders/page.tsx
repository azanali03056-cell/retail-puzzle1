'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { SAMPLE_ORDERS, OrderStatus, Order } from '@/lib/data/orders'
import { Button } from '@/components/ui/Button'
import { ShoppingBag, Truck, CheckCircle2, Clock, XCircle, ArrowRight } from 'lucide-react'

const TABS: { label: string; value: 'all' | OrderStatus }[] = [
  { label: 'All', value: 'all' },
  { label: 'Processing', value: 'processing' },
  { label: 'Dispatched', value: 'dispatched' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
]

const CATEGORY_GRADIENTS: Record<string, string> = {
  fashion: 'from-[#C8963A]/30 to-[#8B6914]/20',
  electronics: 'from-[#3A6BC8]/30 to-[#1A3A6B]/20',
  beauty: 'from-[#C83A6B]/30 to-[#6B1A3A]/20',
  home: 'from-[#3AC86B]/30 to-[#1A6B3A]/20',
  jewelry: 'from-[#C8963A]/40 to-[#C83A6B]/20',
}

export default function MyOrdersPage() {
  const router = useRouter()
  const [selectedTab, setSelectedTab] = useState<'all' | OrderStatus>('all')

  const filteredOrders = SAMPLE_ORDERS.filter((order) => {
    if (selectedTab === 'all') return true
    return order.status === selectedTab
  })

  const formatPrice = (p: number) => `PKR ${p.toLocaleString('en-PK')}`
  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleDateString('en-PK', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const renderStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'delivered':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2D7A4F]/10 text-[#2D7A4F] font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-wider">
            <CheckCircle2 size={12} /> Delivered
          </span>
        )
      case 'dispatched':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C8963A]/15 text-[#C8963A] font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-wider">
            <Truck size={12} /> Dispatched
          </span>
        )
      case 'processing':
      case 'confirmed':
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#B8860B]/15 text-[#B8860B] font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-wider">
            <Clock size={12} /> Processing
          </span>
        )
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C43B3B]/10 text-[#C43B3B] font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-wider">
            <XCircle size={12} /> Cancelled
          </span>
        )
    }
  }

  const renderPaymentBadge = (method: string) => {
    const labelMap: Record<string, string> = {
      jazzcash: 'JazzCash',
      easypaisa: 'EasyPaisa',
      cod: 'Cash on Delivery',
    }
    return (
      <span className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">
        {labelMap[method] || method}
      </span>
    )
  }

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] font-medium text-[36px] text-[#1A1510] mb-6">
        My Orders
      </h1>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#DDD4C4] mb-6 overflow-x-auto no-scrollbar">
        {TABS.map((tab) => {
          const isActive = selectedTab === tab.value
          return (
            <button
              key={tab.value}
              onClick={() => setSelectedTab(tab.value)}
              className={`pb-3 px-3 font-[family-name:var(--font-heading)] font-semibold text-[12px] uppercase tracking-wider transition-colors relative whitespace-nowrap ${
                isActive ? 'text-[#C8963A]' : 'text-[#6B5E4E] hover:text-[#1A1510]'
              }`}
            >
              {tab.label}
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8963A]" />
              )}
            </button>
          )
        })}
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl py-16 px-4 flex flex-col items-center justify-center text-center">
          <ShoppingBag size={56} className="text-[#DDD4C4] mb-4" />
          <h2 className="font-[family-name:var(--font-display)] font-medium text-[28px] text-[#1A1510] mb-2">
            No orders yet
          </h2>
          <p className="font-[family-name:var(--font-body)] text-[16px] text-[#9C8E80] mb-6 max-w-sm">
            Your completed and active orders will appear here once you place a purchase.
          </p>
          <Button onClick={() => router.push('/categories/fashion')}>
            Start Shopping
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order: Order) => {
            const visibleItems = order.items.slice(0, 2)
            const remainingCount = order.items.length - 2

            return (
              <div
                key={order.id}
                className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
              >
                {/* Header */}
                <div className="bg-[#F8F4EE] border-b border-[#DDD4C4] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div>
                      <span className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase text-[#9C8E80] mr-1.5">
                        ORDER
                      </span>
                      <span className="font-[family-name:var(--font-heading)] font-bold text-[13px] text-[#C8963A]">
                        {order.orderNumber}
                      </span>
                    </div>
                    <span className="text-[#DDD4C4]">•</span>
                    <span className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">
                      {formatDate(order.placedAt)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {renderPaymentBadge(order.paymentMethod)}
                    {renderStatusBadge(order.status)}
                  </div>
                </div>

                {/* Items */}
                <div className="px-5 py-4 space-y-3">
                  {visibleItems.map((item) => {
                    const gradient = CATEGORY_GRADIENTS[item.category] || CATEGORY_GRADIENTS.fashion
                    return (
                      <div key={item.id} className="flex items-center gap-3">
                        <div
                          className={`w-[40px] h-[40px] rounded overflow-hidden flex-shrink-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}
                        >
                          <span className="font-[family-name:var(--font-display)] font-semibold text-[16px] text-[#1A1510]/50">
                            {item.brand.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-[family-name:var(--font-body)] font-medium text-[14px] text-[#1A1510] truncate">
                            {item.title}
                          </p>
                          {item.variant && (
                            <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">
                              {item.variant}
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510]">
                            {formatPrice(item.price)}
                          </p>
                          <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">
                            Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                    )
                  })}

                  {remainingCount > 0 && (
                    <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] pt-1">
                      +{remainingCount} more {remainingCount === 1 ? 'item' : 'items'}
                    </p>
                  )}
                </div>

                {/* Footer */}
                <div className="border-t border-[#DDD4C4]/60 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mr-2">Total:</span>
                    <span className="font-[family-name:var(--font-heading)] font-bold text-[16px] text-[#1A1510]">
                      {formatPrice(order.total)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {order.status === 'delivered' && (
                      <>
                        <Link href="/account/orders">
                          <Button variant="outline" size="sm">
                            Leave Review
                          </Button>
                        </Link>
                        <Link href={`/orders/track/${order.orderNumber}`}>
                          <Button variant="ghost" size="sm">
                            Return Item
                          </Button>
                        </Link>
                      </>
                    )}

                    {order.status === 'dispatched' && (
                      <Link href={`/orders/track/${order.orderNumber}`}>
                        <Button size="sm" className="flex items-center gap-1">
                          Track Order <ArrowRight size={14} />
                        </Button>
                      </Link>
                    )}

                    {order.status === 'processing' && (
                      <Link href={`/orders/track/${order.orderNumber}`}>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </Link>
                    )}

                    {order.status === 'cancelled' && (
                      <Link href="/categories/fashion">
                        <Button variant="ghost" size="sm">
                          Shop Again
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
