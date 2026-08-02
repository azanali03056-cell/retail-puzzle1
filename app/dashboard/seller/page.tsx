'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useUser } from '@clerk/nextjs'
import { getCustomProducts } from '@/lib/data/products'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import {
  TrendingUp,
  ShoppingCart,
  Package,
  Star,
  CheckCircle2,
} from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const statusBadgeMap: Record<string, 'newArrival' | 'sale' | 'inStock' | 'category'> = {
  Pending: 'newArrival',
  Processing: 'sale',
  Dispatched: 'category',
  Delivered: 'inStock',
}

/* ───── custom tooltip ───── */
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#0D0B08] text-white rounded-lg px-3 py-2 text-sm font-[family-name:var(--font-body)]">
      <p className="text-white/60 text-xs">{label}</p>
      <p className="font-semibold">PKR {payload[0].value.toLocaleString()}</p>
    </div>
  )
}

export default function SellerDashboardOverview() {
  const { user } = useUser()
  const [chartRange, setChartRange] = useState<'7D' | '30D' | '90D'>('30D')
  const [activeProductsCount, setActiveProductsCount] = useState(0)
  const [revenue, setRevenue] = useState(0)
  const [ordersCount, setOrdersCount] = useState(0)
  const [ordersList, setOrdersList] = useState<any[]>([]) // eslint-disable-line @typescript-eslint/no-explicit-any

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const allCustom = getCustomProducts()
      const sellerId = user?.id || 'retail-puzzle-seller-id'
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const myProducts = allCustom.filter((p: any) => p.sellerId === sellerId)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveProductsCount(myProducts.length)

      // Fetch custom orders
      const storedOrders = localStorage.getItem('rp_custom_orders')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const myOrders = storedOrders ? JSON.parse(storedOrders).filter((o: any) => o.sellerId === sellerId) : []
      setOrdersCount(myOrders.length)
      setOrdersList(myOrders)

      // Calculate revenue
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const totalRev = myOrders.reduce((sum: number, o: any) => sum + (o.total || 0), 0)
      setRevenue(totalRev)
    }
  }, [user])

  const kpiCards = [
    { label: 'Total Revenue', value: `PKR ${revenue.toLocaleString()}`, trend: '+0% from last month', icon: TrendingUp },
    { label: 'Total Orders', value: ordersCount.toString(), trend: '+0% from last month', icon: ShoppingCart },
    { label: 'Active Products', value: activeProductsCount.toString(), trend: `+${activeProductsCount} this month`, icon: Package },
    { label: 'Store Rating', value: activeProductsCount > 0 ? '4.8★' : 'N/A', trend: 'N/A', icon: Star },
  ]

  const healthMetrics = [
    { label: 'Response Rate', value: '100%' },
    { label: 'On-time Dispatch', value: '100%' },
    { label: 'Return Rate', value: '0%' },
    { label: 'Review Score', value: activeProductsCount > 0 ? '4.8/5' : 'N/A' },
    { label: 'Active Products', value: activeProductsCount.toString() },
  ]

  const salesData = ordersList.length > 0 ? [
    { day: 'Today', sales: revenue }
  ] : [
    { day: 'Mon', sales: 0 },
    { day: 'Tue', sales: 0 },
    { day: 'Wed', sales: 0 },
    { day: 'Thu', sales: 0 },
    { day: 'Fri', sales: 0 },
    { day: 'Sat', sales: 0 },
    { day: 'Sun', sales: 0 },
  ]

  return (
    <>
      <DashboardHeader title="Overview" />

      <div className="p-6">
        {/* SECTION A — KPI CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((card) => (
            <div
              key={card.label}
              className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.15em] text-[#9C8E80]">
                  {card.label}
                </span>
                <card.icon size={20} className="text-[#C8963A]" />
              </div>
              <p className="font-[family-name:var(--font-display)] font-bold text-[40px] text-[#1A1510] leading-none mb-2">
                {card.value}
              </p>
              <p className="font-[family-name:var(--font-body)] text-[13px] text-[#2D7A4F] flex items-center gap-1">
                <TrendingUp size={14} /> {card.trend}
              </p>
            </div>
          ))}
        </div>

        {/* SECTION B — SALES CHART */}
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5 mt-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510]">
              Sales Overview
            </h2>
            <div className="flex gap-2">
              {(['7D', '30D', '90D'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setChartRange(range)}
                  className={`font-[family-name:var(--font-heading)] font-semibold text-[11px] px-3 py-1.5 rounded transition-colors ${
                    chartRange === range
                      ? 'bg-[#C8963A] text-[#0D0B08]'
                      : 'bg-transparent border border-[#DDD4C4] text-[#6B5E4E] hover:bg-[#EFE9DE]'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DDD4C4" />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12, fill: '#6B5E4E', fontFamily: 'var(--font-body)' }}
                axisLine={{ stroke: '#DDD4C4' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#6B5E4E', fontFamily: 'var(--font-body)' }}
                axisLine={{ stroke: '#DDD4C4' }}
                tickLine={false}
                tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#C8963A"
                strokeWidth={2}
                dot={{ fill: '#C8963A', r: 4 }}
                activeDot={{ r: 6, fill: '#C8963A' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* SECTION C — BOTTOM 2 COLS */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-6">
          {/* LEFT: Recent Orders */}
          <div className="lg:col-span-3 bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510]">
                Recent Orders
              </h2>
              <Link
                href="/dashboard/seller/orders"
                className="font-[family-name:var(--font-heading)] font-semibold text-[12px] text-[#C8963A] hover:underline uppercase tracking-widest"
              >
                View All →
              </Link>
            </div>
            {/* Table */}
            <div className="overflow-x-auto">
              {ordersList.length > 0 ? (
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-[#DDD4C4]">
                      {['Order #', 'Product', 'City', 'Amount', 'Status', 'Action'].map((h) => (
                        <th
                          key={h}
                          className="pb-3 font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#9C8E80]"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ordersList.map((order) => (
                      <tr
                        key={order.id}
                        className="border-b border-[#DDD4C4]/50 last:border-0"
                      >
                        <td className="py-3 font-[family-name:var(--font-heading)] font-semibold text-[12px] text-[#C8963A]">
                          {order.id}
                        </td>
                        <td className="py-3 font-[family-name:var(--font-body)] text-[13px] text-[#1A1510]">
                          {order.product}
                        </td>
                        <td className="py-3 font-[family-name:var(--font-body)] text-[13px] text-[#6B5E4E]">
                          {order.city}
                        </td>
                        <td className="py-3 font-[family-name:var(--font-heading)] font-semibold text-[13px] text-[#1A1510]">
                          PKR {order.amount.toLocaleString()}
                        </td>
                        <td className="py-3">
                          <Badge variant={statusBadgeMap[order.status] || 'category'}>
                            {order.status}
                          </Badge>
                        </td>
                        <td className="py-3">
                          <Button variant="outline" size="sm" className="text-[10px] h-[30px] px-3">
                            {order.action}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="text-center py-8">
                  <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">No orders received yet.</p>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Store Health */}
          <div className="lg:col-span-2 bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5">
            <h2 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510] mb-6">
              Store Health
            </h2>
            <div className="text-center mb-6">
              <span className="font-[family-name:var(--font-display)] font-bold text-[72px] text-[#C8963A] leading-none">
                87
              </span>
              <span className="font-[family-name:var(--font-body)] text-[18px] text-[#9C8E80]">
                /100
              </span>
            </div>
            {/* Progress Bar */}
            <div className="w-full h-3 rounded-full bg-[#DDD4C4] mb-6">
              <div
                className="h-full rounded-full bg-[#C8963A] transition-all duration-700"
                style={{ width: '87%' }}
              />
            </div>
            {/* Metrics */}
            <div className="space-y-3">
              {healthMetrics.map((m) => (
                <div key={m.label} className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
                    {m.label}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-[family-name:var(--font-heading)] font-semibold text-[13px] text-[#1A1510]">
                      {m.value}
                    </span>
                    <CheckCircle2 size={16} className="text-[#2D7A4F]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}