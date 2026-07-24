'use client'

import React, { useState } from 'react'
import { SAMPLE_ORDERS as orders } from '@/lib/data/orders'
import { Search, Filter, MoreVertical, Eye, Package } from 'lucide-react'

export default function AdminOrdersPage() {
  const [searchTerm, setSearchTerm] = useState('')

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filteredOrders = orders.filter((order: any) => 
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.shippingName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-[#2D7A4F]/10 text-[#2D7A4F]'
      case 'cancelled': return 'bg-[#C43B3B]/10 text-[#C43B3B]'
      case 'pending': return 'bg-[#B8860B]/10 text-[#B8860B]'
      case 'confirmed': return 'bg-[#C8963A]/10 text-[#C8963A]'
      default: return 'bg-[#6B5E4E]/10 text-[#6B5E4E]'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#1A1510]">Global Orders</h1>
          <p className="text-[#6B5E4E] mt-1 text-sm">Monitor all platform transactions</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9C8E80]" />
            <input
              type="text"
              placeholder="Search by ID or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-[#DDD4C4] rounded-lg text-sm focus:outline-none focus:border-[#C8963A]"
            />
          </div>
          <button className="px-4 py-2 bg-white border border-[#DDD4C4] rounded-lg text-[#1A1510] text-sm font-medium flex items-center gap-2 hover:bg-[#F8F4EE]">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#DDD4C4] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#F8F4EE] border-b border-[#DDD4C4]">
              <tr>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Order ID</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Customer</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Date</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Status</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Items</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Total</th>
                <th className="px-6 py-4 text-right font-semibold text-[#1A1510]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD4C4]">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {filteredOrders.map((order: any) => (
                <tr key={order.id} className="hover:bg-[#FDFAF6] transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-medium text-[#1A1510]">{order.id}</span>
                    <div className="text-[#6B5E4E] text-xs mt-0.5 capitalize">{order.paymentMethod}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-[#1A1510]">{order.shippingName}</div>
                    <div className="text-[#6B5E4E] text-xs mt-0.5">{order.shippingCity}</div>
                  </td>
                  <td className="px-6 py-4 text-[#6B5E4E]">
                    {new Date(order.placedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-[#6B5E4E]">
                      <Package className="w-4 h-4 text-[#9C8E80]" />
                      {order.items.length} items
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-[#1A1510]">
                    Rs. {order.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="text-[#C8963A] hover:bg-[#C8963A]/10 p-1.5 rounded transition-colors" title="View Details">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-[#9C8E80] hover:text-[#1A1510] p-1.5 rounded transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
