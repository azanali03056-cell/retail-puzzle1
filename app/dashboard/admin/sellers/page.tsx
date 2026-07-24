'use client'

import React, { useState } from 'react'
import { SELLERS as initialSellers } from '@/lib/data/sellers'
import { CheckCircle, XCircle, Search, Filter, MoreVertical, Clock } from 'lucide-react'
import { useToast } from '@/components/ui/Toast'

export default function AdminSellersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [sellers, setSellers] = useState(initialSellers)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const { toast } = useToast()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filteredSellers = sellers.filter((seller: any) => 
    seller.storeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    seller.storeSlug.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleReinstate = (id: string) => {
    setSellers(prev => prev.map(s => s.id === id ? { ...s, status: 'approved' } : s))
    toast({ title: 'Seller reinstated successfully', variant: 'success' })
    setOpenMenu(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#1A1510]">Sellers Management</h1>
          <p className="text-[#6B5E4E] mt-1 text-sm">View and manage platform sellers</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9C8E80]" />
            <input
              type="text"
              placeholder="Search sellers..."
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
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#F8F4EE] border-b border-[#DDD4C4]">
              <tr>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Store Details</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Joined</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Rating</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Status</th>
                <th className="px-6 py-4 text-right font-semibold text-[#1A1510]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD4C4]">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {filteredSellers.map((seller: any) => (
                <tr key={seller.id} className="hover:bg-[#FDFAF6] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#F8F4EE] flex items-center justify-center font-bold text-[#C8963A]">
                        {seller.storeName.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-[#1A1510]">{seller.storeName}</div>
                        <div className="text-[#6B5E4E] text-xs">{seller.storeSlug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#6B5E4E]">
                    {seller.memberSince}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <span className="font-medium text-[#1A1510]">{seller.rating}</span>
                      <span className="text-[#9C8E80] text-xs">({seller.reviewCount})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {seller.status === 'approved' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#2D7A4F]/10 text-[#2D7A4F]">
                        <CheckCircle className="w-3.5 h-3.5" />
                        Active
                      </span>
                    ) : seller.status === 'suspended' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#C43B3B]/10 text-[#C43B3B]">
                        <XCircle className="w-3.5 h-3.5" />
                        Suspended
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#B8860B]/10 text-[#B8860B]">
                        <Clock className="w-3.5 h-3.5" />
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right relative">
                    <button 
                      onClick={() => setOpenMenu(openMenu === seller.id ? null : seller.id)}
                      className="text-[#9C8E80] hover:text-[#1A1510] p-1"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>
                    {openMenu === seller.id && (
                      <div className="absolute right-8 top-10 bg-white border border-[#DDD4C4] rounded-lg shadow-lg py-1 z-10 w-32 border">
                        {seller.status === 'suspended' ? (
                          <button 
                            onClick={() => handleReinstate(seller.id)}
                            className="w-full text-left px-4 py-2 text-sm text-[#2D7A4F] hover:bg-[#F8F4EE]"
                          >
                            Reinstate
                          </button>
                        ) : (
                          <button 
                            onClick={() => setOpenMenu(null)}
                            className="w-full text-left px-4 py-2 text-sm text-[#C43B3B] hover:bg-[#F8F4EE]"
                          >
                            Suspend
                          </button>
                        )}
                      </div>
                    )}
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
