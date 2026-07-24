'use client'

import React, { useState } from 'react'
import { Ticket, Plus, Search, Tag, Calendar, Percent } from 'lucide-react'

// Mock Discount Data
const mockDiscounts = [
  { id: '1', code: 'LAUNCH20', type: 'percentage', value: 20, usageLimit: 1000, usedCount: 450, status: 'active', expiresAt: '2023-12-31' },
  { id: '2', code: 'WINTERSALE', type: 'percentage', value: 15, usageLimit: 5000, usedCount: 5000, status: 'expired', expiresAt: '2023-10-31' },
  { id: '3', code: 'FREESHIP', type: 'fixed', value: 250, usageLimit: 2000, usedCount: 180, status: 'active', expiresAt: '2024-01-31' },
  { id: '4', code: 'NEWUSER50', type: 'percentage', value: 50, usageLimit: null, usedCount: 1250, status: 'active', expiresAt: '2024-06-30' },
]

export default function AdminDiscountsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [discounts, setDiscounts] = useState(mockDiscounts)
  const [isCreating, setIsCreating] = useState(false)
  const [newCode, setNewCode] = useState({ code: '', type: 'percentage', value: 10, usageLimit: 100 })

  const filteredDiscounts = discounts.filter(d => 
    d.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    setDiscounts([{ 
      id: Math.random().toString(), 
      code: newCode.code,
      type: newCode.type,
      value: newCode.value,
      usageLimit: newCode.usageLimit || null,
      usedCount: 0, 
      status: 'active', 
      expiresAt: '2024-12-31'
    }, ...discounts])
    setIsCreating(false)
    setNewCode({ code: '', type: 'percentage', value: 10, usageLimit: 100 })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#1A1510]">Discounts & Promotions</h1>
          <p className="text-[#6B5E4E] mt-1 text-sm">Manage platform-wide coupon codes</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9C8E80]" />
            <input
              type="text"
              placeholder="Search code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-[#DDD4C4] rounded-lg text-sm focus:outline-none focus:border-[#C8963A]"
            />
          </div>
          <button 
            onClick={() => setIsCreating(true)}
            className="px-4 py-2 bg-[#1A1510] text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-[#1A1510]/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create Code
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#DDD4C4] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#F8F4EE] border-b border-[#DDD4C4]">
              <tr>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Code</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Discount</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Usage</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Expires</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Status</th>
                <th className="px-6 py-4 text-right font-semibold text-[#1A1510]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD4C4]">
              {filteredDiscounts.map((discount) => (
                <tr key={discount.id} className="hover:bg-[#FDFAF6] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#F8F4EE] flex items-center justify-center">
                        <Ticket className="w-4 h-4 text-[#C8963A]" />
                      </div>
                      <span className="font-bold text-[#1A1510] tracking-wider">{discount.code}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 font-medium text-[#1A1510]">
                      {discount.type === 'percentage' ? (
                        <Percent className="w-4 h-4 text-[#9C8E80]" />
                      ) : (
                        <Tag className="w-4 h-4 text-[#9C8E80]" />
                      )}
                      {discount.type === 'percentage' ? `${discount.value}% OFF` : `Rs. ${discount.value} OFF`}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-[#F8F4EE] rounded-full w-24 overflow-hidden">
                        <div 
                          className={`h-full ${discount.status === 'expired' ? 'bg-[#C43B3B]' : 'bg-[#C8963A]'}`}
                          style={{ width: discount.usageLimit ? `${(discount.usedCount / discount.usageLimit) * 100}%` : '50%' }}
                        />
                      </div>
                      <span className="text-xs text-[#6B5E4E]">
                        {discount.usedCount} {discount.usageLimit ? `/ ${discount.usageLimit}` : 'used'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-[#6B5E4E]">
                      <Calendar className="w-4 h-4 text-[#9C8E80]" />
                      {new Date(discount.expiresAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                      discount.status === 'active' 
                        ? 'bg-[#2D7A4F]/10 text-[#2D7A4F]' 
                        : 'bg-[#C43B3B]/10 text-[#C43B3B]'
                    }`}>
                      {discount.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-sm font-medium text-[#C8963A] hover:text-[#1A1510] transition-colors">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isCreating && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[500px] shadow-2xl border border-[#DDD4C4]">
            <h3 className="font-display text-xl font-bold text-[#1A1510]">Create Discount Code</h3>
            <form onSubmit={handleCreate} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1A1510] mb-1">Code Name</label>
                <input 
                  required
                  type="text" 
                  value={newCode.code}
                  onChange={e => setNewCode({...newCode, code: e.target.value.toUpperCase()})}
                  placeholder="e.g. SUMMER50"
                  className="w-full px-3 py-2 border rounded-lg uppercase"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#1A1510] mb-1">Type</label>
                  <select 
                    value={newCode.type}
                    onChange={e => setNewCode({...newCode, type: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed Amount</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1510] mb-1">Value</label>
                  <input 
                    required
                    type="number" 
                    value={newCode.value}
                    onChange={e => setNewCode({...newCode, value: Number(e.target.value)})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1A1510] mb-1">Usage Limit (optional)</label>
                <input 
                  type="number" 
                  value={newCode.usageLimit || ''}
                  onChange={e => setNewCode({...newCode, usageLimit: Number(e.target.value)})}
                  placeholder="Unlimited"
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div className="flex gap-3 mt-6 justify-end pt-4 border-t">
                <button 
                  type="button"
                  onClick={() => setIsCreating(false)} 
                  className="px-4 py-2 border border-[#DDD4C4] rounded-lg text-sm font-medium hover:bg-[#F8F4EE]"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-[#1A1510] text-white rounded-lg text-sm font-medium hover:bg-[#1A1510]/90"
                >
                  Create Code
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
