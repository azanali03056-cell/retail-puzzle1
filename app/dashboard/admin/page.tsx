'use client'

import React from 'react'
import { DollarSign, Users, ShoppingBag, Store, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react'
import { SAMPLE_ORDERS as orders } from '@/lib/data/orders'
import { SELLERS as sellers } from '@/lib/data/sellers'

export default function AdminOverviewPage() {
  // Simple calculations from mock data
  const totalRevenue = orders
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .filter((o: any) => o.status !== 'cancelled')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .reduce((sum: number, o: any) => sum + o.total, 0)
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pendingOrders = orders.filter((o: any) => o.status === 'pending').length
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const activeSellers = sellers.filter((s: any) => s.status === 'approved').length

  const stats = [
    {
      name: 'Total Revenue',
      value: `Rs. ${totalRevenue.toLocaleString()}`,
      trend: '+12.5%',
      isPositive: true,
      icon: DollarSign,
    },
    {
      name: 'Active Sellers',
      value: activeSellers.toString(),
      trend: '+4.2%',
      isPositive: true,
      icon: Store,
    },
    {
      name: 'Pending Orders',
      value: pendingOrders.toString(),
      trend: '-2.1%',
      isPositive: false,
      icon: Clock,
    },
    {
      name: 'Total Buyers',
      value: '12,450',
      trend: '+18.2%',
      isPositive: true,
      icon: Users,
    },
  ]

  const recentActivities = [
    { id: 1, text: 'Seller "Khaadi" published 4 new products', time: '2 hours ago', icon: ShoppingBag },
    { id: 2, text: 'Payout of Rs. 450,000 processed for "Sapphire"', time: '5 hours ago', icon: DollarSign },
    { id: 3, text: 'New seller registration: "Gul Ahmed"', time: '1 day ago', icon: Store },
    { id: 4, text: 'System backup completed successfully', time: '1 day ago', icon: Clock },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-[#1A1510]">Overview</h1>
        <p className="text-[#6B5E4E] mt-1">Here&apos;s what&apos;s happening on your platform today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="bg-[#FDFAF6] p-6 rounded-xl border border-[#DDD4C4] shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[#6B5E4E] text-sm font-medium">{stat.name}</p>
                  <h3 className="text-2xl font-bold text-[#C8963A] mt-2">{stat.value}</h3>
                </div>
                <div className="p-3 bg-[#F8F4EE] rounded-lg">
                  <Icon className="w-5 h-5 text-[#9C8E80]" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1.5">
                {stat.isPositive ? (
                  <ArrowUpRight className="w-4 h-4 text-[#2D7A4F]" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 text-[#C43B3B]" />
                )}
                <span className={`text-sm font-medium ${stat.isPositive ? 'text-[#2D7A4F]' : 'text-[#C43B3B]'}`}>
                  {stat.trend}
                </span>
                <span className="text-[#9C8E80] text-sm ml-1">vs last month</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Mock Chart Area */}
        <div className="lg:col-span-2 bg-[#FDFAF6] p-6 rounded-xl border border-[#DDD4C4] shadow-sm flex flex-col">
          <h3 className="text-lg font-heading font-semibold text-[#1A1510] mb-6">Revenue Over Time</h3>
          <div className="flex-1 min-h-[300px] flex items-end gap-2 justify-between pt-8">
            {/* Simple CSS bars for mock chart */}
            {[40, 70, 45, 90, 65, 85, 100, 75, 50, 80, 60, 95].map((height, i) => (
              <div key={i} className="w-full bg-[#F8F4EE] rounded-t-sm group relative h-full flex items-end">
                <div 
                  className="w-full bg-[#C8963A]/40 group-hover:bg-[#C8963A] transition-colors rounded-t-sm"
                  style={{ height: `${height}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-[#9C8E80]">
            <span>Jan</span>
            <span>Mar</span>
            <span>May</span>
            <span>Jul</span>
            <span>Sep</span>
            <span>Nov</span>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-[#FDFAF6] p-6 rounded-xl border border-[#DDD4C4] shadow-sm">
          <h3 className="text-lg font-heading font-semibold text-[#1A1510] mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {recentActivities.map((activity, i) => {
              const Icon = activity.icon
              return (
                <div key={activity.id} className="flex gap-4 relative">
                  {i !== recentActivities.length - 1 && (
                    <div className="absolute top-8 left-4 bottom-[-1.5rem] w-[1px] bg-[#DDD4C4]" />
                  )}
                  <div className="w-8 h-8 rounded-full bg-[#F8F4EE] border border-[#DDD4C4] flex items-center justify-center flex-shrink-0 z-10">
                    <Icon className="w-4 h-4 text-[#C8963A]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#1A1510] leading-snug">{activity.text}</p>
                    <p className="text-xs text-[#9C8E80] mt-1">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}