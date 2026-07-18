'use client'

import React, { useState } from 'react'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { TrendingUp, TrendingDown } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'

/* ───── hardcoded data ───── */
const viewsOrdersData = [
  { day: 'Mon', views: 420, orders: 12 },
  { day: 'Tue', views: 380, orders: 9 },
  { day: 'Wed', views: 510, orders: 15 },
  { day: 'Thu', views: 390, orders: 11 },
  { day: 'Fri', views: 480, orders: 14 },
  { day: 'Sat', views: 350, orders: 8 },
  { day: 'Sun', views: 317, orders: 7 },
]

const categoryRevenueData = [
  { name: 'Fashion', value: 45 },
  { name: 'Electronics', value: 30 },
  { name: 'Beauty', value: 15 },
  { name: 'Home', value: 7 },
  { name: 'Jewelry', value: 3 },
]

const PIE_COLORS = ['#C8963A', '#6B5E4E', '#DDD4C4', '#2D7A4F', '#C43B3B']

const searchTerms = [
  { term: 'lawn suits', searches: 234, shown: 3, ctr: '28%' },
  { term: 'pashmina shawl', searches: 89, shown: 1, ctr: '67%' },
  { term: 'leather bag', searches: 156, shown: 2, ctr: '41%' },
  { term: 'silk maxi', searches: 67, shown: 1, ctr: '52%' },
  { term: 'embroidered dupatta', searches: 198, shown: 1, ctr: '38%' },
]

function BarTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string }>; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#0D0B08] text-white rounded-lg px-3 py-2 text-sm font-[family-name:var(--font-body)]">
      <p className="text-white/60 text-xs mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-[12px]">
          {p.dataKey === 'views' ? 'Views' : 'Orders'}: <span className="font-semibold">{p.value}</span>
        </p>
      ))}
    </div>
  )
}

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState<'7D' | '30D' | '90D' | 'Custom'>('30D')

  const kpiCards = [
    { label: 'Total Views', value: '2,847', trend: '+18% vs last period', positive: true },
    { label: 'Conversion Rate', value: '3.2%', trend: '-0.4% vs last period', positive: false },
    { label: 'Avg Order Value', value: `PKR ${(9450).toLocaleString()}`, trend: '+22% vs last period', positive: true },
    { label: 'Repeat Buyers', value: '34%', trend: '+5% vs last period', positive: true },
  ]

  return (
    <>
      <DashboardHeader title="Analytics" />

      <div className="p-6">
        {/* Date Range Toggle */}
        <div className="flex gap-2 mb-6">
          {(['7D', '30D', '90D', 'Custom'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-widest px-4 py-2 rounded transition-colors ${
                dateRange === range
                  ? 'bg-[#C8963A] text-[#0D0B08]'
                  : 'bg-transparent border border-[#DDD4C4] text-[#6B5E4E] hover:bg-[#EFE9DE]'
              }`}
            >
              {range === 'Custom' ? 'Custom' : `Last ${range}`}
            </button>
          ))}
        </div>

        {/* KPI CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {kpiCards.map((card) => (
            <div
              key={card.label}
              className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5"
            >
              <p className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.15em] text-[#9C8E80] mb-3">
                {card.label}
              </p>
              <p className="font-[family-name:var(--font-display)] font-bold text-[36px] text-[#1A1510] leading-none mb-2">
                {card.value}
              </p>
              <p className={`font-[family-name:var(--font-body)] text-[13px] flex items-center gap-1 ${card.positive ? 'text-[#2D7A4F]' : 'text-[#C43B3B]'}`}>
                {card.positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {card.trend}
              </p>
            </div>
          ))}
        </div>

        {/* CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Views vs Orders */}
          <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5">
            <h2 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510] mb-6">
              Views vs Orders
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={viewsOrdersData}>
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
                />
                <Tooltip content={<BarTooltip />} />
                <Bar dataKey="views" fill="#C8963A" radius={[4, 4, 0, 0]} />
                <Bar dataKey="orders" fill="#0D0B08" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue by Category */}
          <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5">
            <h2 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510] mb-6">
              Revenue by Category
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryRevenueData}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  dataKey="value"
                  label={({ name, value }: { name?: string; value?: number }) => `${name || ''} ${value || 0}%`}
                  labelLine={false}
                >
                  {categoryRevenueData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index]} />
                  ))}
                </Pie>
                <Legend
                  formatter={(value: string) => (
                    <span className="font-[family-name:var(--font-body)] text-[12px] text-[#1A1510]">{value}</span>
                  )}
                />
                <Tooltip
                  formatter={(value: unknown) => [`${value}%`, 'Revenue']}
                  contentStyle={{ backgroundColor: '#0D0B08', borderRadius: 8, border: 'none', color: '#fff', fontFamily: 'var(--font-body)' }}
                  itemStyle={{ color: '#fff' }}
                  labelStyle={{ color: 'rgba(255,255,255,0.6)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SEARCH TERMS TABLE */}
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5">
          <h2 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510] mb-6">
            What Buyers Are Searching For
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#DDD4C4]">
                  {['Search Term', 'Searches', 'Your Products Shown', 'CTR'].map((h) => (
                    <th
                      key={h}
                      className="pb-3 font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#9C8E80] pr-6"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {searchTerms.map((term) => (
                  <tr key={term.term} className="border-b border-[#DDD4C4]/50 last:border-0">
                    <td className="py-3 pr-6 font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
                      &ldquo;{term.term}&rdquo;
                    </td>
                    <td className="py-3 pr-6 font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510]">
                      {term.searches}
                    </td>
                    <td className="py-3 pr-6 font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">
                      {term.shown}
                    </td>
                    <td className="py-3 font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#C8963A]">
                      {term.ctr}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
