'use client'

import React, { useState } from 'react'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { Tabs } from '@/components/ui/Tabs'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { MoreVertical, Search, X } from 'lucide-react'

/* ───── hardcoded orders ───── */
type OrderStatus = 'Pending' | 'Processing' | 'Dispatched' | 'Delivered' | 'Cancelled'

interface Order {
  id: string
  date: string
  product: string
  city: string
  amount: number
  payment: string
  status: OrderStatus
}

const ALL_ORDERS: Order[] = [
  { id: 'LXQ-20250601-0042', date: 'Jun 1, 2025', product: 'Embroidered Lawn Suit', city: 'Karachi', amount: 5490, payment: 'JazzCash', status: 'Pending' },
  { id: 'LXQ-20250601-0040', date: 'Jun 1, 2025', product: 'Leather Wallet', city: 'Multan', amount: 3200, payment: 'COD', status: 'Pending' },
  { id: 'LXQ-20250601-0039', date: 'Jun 1, 2025', product: 'Pashmina Shawl', city: 'Lahore', amount: 28500, payment: 'EasyPaisa', status: 'Processing' },
  { id: 'LXQ-20250531-0038', date: 'May 31, 2025', product: 'Cotton Kurta Set', city: 'Peshawar', amount: 4100, payment: 'JazzCash', status: 'Pending' },
  { id: 'LXQ-20250531-0035', date: 'May 31, 2025', product: 'Leather Crossbody Bag', city: 'Islamabad', amount: 7850, payment: 'COD', status: 'Dispatched' },
  { id: 'LXQ-20250530-0028', date: 'May 30, 2025', product: 'Silk Formal Maxi', city: 'Rawalpindi', amount: 12990, payment: 'EasyPaisa', status: 'Delivered' },
  { id: 'LXQ-20250529-0021', date: 'May 29, 2025', product: 'Hand-Woven Silk Scarf', city: 'Faisalabad', amount: 4200, payment: 'JazzCash', status: 'Delivered' },
  { id: 'LXQ-20250528-0017', date: 'May 28, 2025', product: 'Embroidered Dupatta', city: 'Quetta', amount: 2800, payment: 'EasyPaisa', status: 'Cancelled' },
]

const statusBadgeMap: Record<OrderStatus, 'newArrival' | 'sale' | 'category' | 'inStock' | 'outOfStock'> = {
  Pending: 'newArrival',
  Processing: 'sale',
  Dispatched: 'category',
  Delivered: 'inStock',
  Cancelled: 'outOfStock',
}

const paymentBadgeMap: Record<string, 'bestSeller' | 'trending' | 'premium'> = {
  JazzCash: 'bestSeller',
  EasyPaisa: 'trending',
  COD: 'premium',
}

const CARRIER_OPTIONS = [
  { value: 'tcs', label: 'TCS' },
  { value: 'leopard', label: 'Leopard' },
  { value: 'mnp', label: 'M&P' },
  { value: 'postex', label: 'PostEx' },
  { value: 'blueex', label: 'BlueEx' },
]

function OrdersTable({ orders, searchQuery }: { orders: Order[]; searchQuery: string }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [dispatchForm, setDispatchForm] = useState<string | null>(null)
  const [carrier, setCarrier] = useState('')
  const [tracking, setTracking] = useState('')

  const filtered = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.product.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAction = (orderId: string, action: string) => {
    setOpenMenu(null)
    if (action === 'dispatch') {
      setDispatchForm(orderId)
    }
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-visible">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#DDD4C4]">
              {['Order #', 'Date', 'Product', 'City', 'Amount', 'Payment', 'Status', ''].map((h) => (
                <th
                  key={h}
                  className="pb-3 font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#9C8E80] whitespace-nowrap pr-4"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <React.Fragment key={order.id}>
                <tr className="border-b border-[#DDD4C4]/50">
                  <td className="py-3 pr-4 font-[family-name:var(--font-heading)] font-semibold text-[12px] text-[#C8963A] whitespace-nowrap">
                    {order.id}
                  </td>
                  <td className="py-3 pr-4 font-[family-name:var(--font-body)] text-[12px] text-[#6B5E4E] whitespace-nowrap">
                    {order.date}
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded bg-gradient-to-br from-[#DDD4C4] to-[#EFE9DE] shrink-0" />
                      <span className="font-[family-name:var(--font-body)] text-[13px] text-[#1A1510]">
                        {order.product}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-[family-name:var(--font-body)] text-[13px] text-[#6B5E4E]">
                    {order.city}
                  </td>
                  <td className="py-3 pr-4 font-[family-name:var(--font-heading)] font-semibold text-[13px] text-[#1A1510] whitespace-nowrap">
                    PKR {order.amount.toLocaleString()}
                  </td>
                  <td className="py-3 pr-4">
                    <Badge variant={paymentBadgeMap[order.payment] || 'category'}>
                      {order.payment}
                    </Badge>
                  </td>
                  <td className="py-3 pr-4">
                    <Badge variant={statusBadgeMap[order.status]}>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="py-3 relative">
                    <button
                      onClick={() => setOpenMenu(openMenu === order.id ? null : order.id)}
                      className="p-1 rounded hover:bg-[#EFE9DE] transition-colors text-[#6B5E4E]"
                    >
                      <MoreVertical size={16} />
                    </button>
                    {openMenu === order.id && (
                      <div className="absolute right-0 top-full mt-1 w-48 bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg shadow-lg z-50 py-1">
                        <button onClick={() => handleAction(order.id, 'processing')} className="w-full text-left px-4 py-2 text-[13px] font-[family-name:var(--font-body)] text-[#1A1510] hover:bg-[#EFE9DE]">
                          Mark Processing
                        </button>
                        <button onClick={() => handleAction(order.id, 'dispatch')} className="w-full text-left px-4 py-2 text-[13px] font-[family-name:var(--font-body)] text-[#1A1510] hover:bg-[#EFE9DE]">
                          Mark Dispatched
                        </button>
                        <button onClick={() => handleAction(order.id, 'delivered')} className="w-full text-left px-4 py-2 text-[13px] font-[family-name:var(--font-body)] text-[#1A1510] hover:bg-[#EFE9DE]">
                          Mark Delivered
                        </button>
                        <button onClick={() => handleAction(order.id, 'invoice')} className="w-full text-left px-4 py-2 text-[13px] font-[family-name:var(--font-body)] text-[#1A1510] hover:bg-[#EFE9DE]">
                          Print Invoice
                        </button>
                        <button onClick={() => handleAction(order.id, 'cancel')} className="w-full text-left px-4 py-2 text-[13px] font-[family-name:var(--font-body)] text-[#C43B3B] hover:bg-[#FDEAEA]">
                          Cancel
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
                {/* Inline dispatch form */}
                {dispatchForm === order.id && (
                  <tr className="bg-[#F8F4EE]">
                    <td colSpan={8} className="p-4">
                      <div className="flex flex-wrap items-end gap-4">
                        <div className="w-48">
                          <Select
                            label="Carrier"
                            options={CARRIER_OPTIONS}
                            value={carrier}
                            onChange={setCarrier}
                            placeholder="Select carrier"
                          />
                        </div>
                        <div className="flex-1 min-w-[200px]">
                          <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
                            Tracking Number
                          </label>
                          <input
                            type="text"
                            value={tracking}
                            onChange={(e) => setTracking(e.target.value)}
                            placeholder="Enter tracking number"
                            className="w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] font-[family-name:var(--font-body)] transition-all duration-200 outline-none"
                          />
                        </div>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => { setDispatchForm(null); setCarrier(''); setTracking(''); }}
                        >
                          Save Tracking Info
                        </Button>
                        <button onClick={() => setDispatchForm(null)} className="text-[#6B5E4E] hover:text-[#1A1510]">
                          <X size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout */}
      <div className="md:hidden space-y-4">
        {filtered.map((order) => (
          <div key={order.id} className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-[family-name:var(--font-heading)] font-semibold text-[12px] text-[#C8963A]">
                {order.id}
              </span>
              <Badge variant={statusBadgeMap[order.status]}>{order.status}</Badge>
            </div>
            <p className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510] mb-1">{order.product}</p>
            <p className="font-[family-name:var(--font-body)] text-[12px] text-[#6B5E4E] mb-2">{order.city} · {order.date}</p>
            <div className="flex items-center justify-between">
              <span className="font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510]">
                PKR {order.amount.toLocaleString()}
              </span>
              <Badge variant={paymentBadgeMap[order.payment] || 'category'}>{order.payment}</Badge>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="font-[family-name:var(--font-body)] text-[#6B5E4E]">No orders found.</p>
        </div>
      )}
    </>
  )
}

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const getCount = (status?: OrderStatus) =>
    status ? ALL_ORDERS.filter((o) => o.status === status).length : ALL_ORDERS.length

  const tabs = [
    { id: 'all', label: `All (${getCount()})`, content: <OrdersTable orders={ALL_ORDERS} searchQuery={searchQuery} /> },
    { id: 'pending', label: `Pending (${getCount('Pending')})`, content: <OrdersTable orders={ALL_ORDERS.filter((o) => o.status === 'Pending')} searchQuery={searchQuery} /> },
    { id: 'processing', label: `Processing (${getCount('Processing')})`, content: <OrdersTable orders={ALL_ORDERS.filter((o) => o.status === 'Processing')} searchQuery={searchQuery} /> },
    { id: 'dispatched', label: `Dispatched (${getCount('Dispatched')})`, content: <OrdersTable orders={ALL_ORDERS.filter((o) => o.status === 'Dispatched')} searchQuery={searchQuery} /> },
    { id: 'delivered', label: `Delivered (${getCount('Delivered')})`, content: <OrdersTable orders={ALL_ORDERS.filter((o) => o.status === 'Delivered')} searchQuery={searchQuery} /> },
    { id: 'cancelled', label: `Cancelled (${getCount('Cancelled')})`, content: <OrdersTable orders={ALL_ORDERS.filter((o) => o.status === 'Cancelled')} searchQuery={searchQuery} /> },
  ]

  return (
    <>
      <DashboardHeader title="Orders" />

      <div className="p-6">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C8E80]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by order # or product name"
            className="w-full h-[48px] pl-11 pr-4 rounded-[4px] bg-[#FDFAF6] border border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] font-[family-name:var(--font-body)] text-[14px] transition-all duration-200 outline-none"
          />
        </div>

        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5 overflow-visible">
          <Tabs tabs={tabs} defaultTab="all" />
        </div>
      </div>
    </>
  )
}
