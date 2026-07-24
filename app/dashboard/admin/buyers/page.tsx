'use client'

import React, { useState } from 'react'
import { Search, Filter, MoreVertical, Mail, MapPin } from 'lucide-react'

// Mock Data for Buyers
const mockBuyers = [
  { id: 'b1', name: 'Ali Khan', email: 'ali.khan@example.com', orders: 12, spent: 45000, joinedAt: '2023-01-15', location: 'Karachi, Sindh' },
  { id: 'b2', name: 'Sara Ahmed', email: 'sara.ahmed@example.com', orders: 5, spent: 18500, joinedAt: '2023-04-22', location: 'Lahore, Punjab' },
  { id: 'b3', name: 'Usman Tariq', email: 'usman.t@example.com', orders: 2, spent: 4200, joinedAt: '2023-08-10', location: 'Islamabad, ICT' },
  { id: 'b4', name: 'Fatima Zohra', email: 'fatima.z@example.com', orders: 24, spent: 125000, joinedAt: '2022-11-05', location: 'Peshawar, KP' },
  { id: 'b5', name: 'Zainab Qureshi', email: 'zainab.q@example.com', orders: 8, spent: 29000, joinedAt: '2023-06-18', location: 'Multan, Punjab' },
]

export default function AdminBuyersPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredBuyers = mockBuyers.filter(buyer => 
    buyer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    buyer.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#1A1510]">Buyers Directory</h1>
          <p className="text-[#6B5E4E] mt-1 text-sm">Manage registered customers</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9C8E80]" />
            <input
              type="text"
              placeholder="Search buyers..."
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
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Customer</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Location</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Total Orders</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Total Spent</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Joined</th>
                <th className="px-6 py-4 text-right font-semibold text-[#1A1510]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD4C4]">
              {filteredBuyers.map((buyer) => (
                <tr key={buyer.id} className="hover:bg-[#FDFAF6] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#1A1510] text-[#F8F4EE] flex items-center justify-center font-bold">
                        {buyer.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-[#1A1510]">{buyer.name}</div>
                        <div className="text-[#6B5E4E] text-xs flex items-center gap-1 mt-0.5">
                          <Mail className="w-3 h-3" />
                          {buyer.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-[#6B5E4E]">
                      <MapPin className="w-4 h-4 text-[#9C8E80]" />
                      {buyer.location}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-[#1A1510]">
                    {buyer.orders}
                  </td>
                  <td className="px-6 py-4 font-medium text-[#2D7A4F]">
                    Rs. {buyer.spent.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-[#6B5E4E]">
                    {new Date(buyer.joinedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#9C8E80] hover:text-[#1A1510] p-1">
                      <MoreVertical className="w-5 h-5" />
                    </button>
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
