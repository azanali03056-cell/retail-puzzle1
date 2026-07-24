'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { PRODUCTS as products } from '@/lib/data/products'
import { Search, Filter, MoreVertical, Star, ShieldAlert } from 'lucide-react'

export default function AdminProductsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filteredProducts = products.filter((product: any) => 
    product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#1A1510]">Products Catalog</h1>
          <p className="text-[#6B5E4E] mt-1 text-sm">Monitor and moderate all listed products</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9C8E80]" />
            <input
              type="text"
              placeholder="Search products..."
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
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Product</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Price</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Category</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Stock</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Rating</th>
                <th className="px-6 py-4 text-right font-semibold text-[#1A1510]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD4C4]">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {filteredProducts.map((product: any) => (
                <tr key={product.id} className="hover:bg-[#FDFAF6] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-16 rounded-md overflow-hidden bg-[#F8F4EE] flex-shrink-0 border border-[#DDD4C4]">
                        {product.image ? (
                          <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#E5DCD3] text-[#9C8E80] text-[10px] font-bold text-center leading-tight p-1">
                            NO IMG
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-[#1A1510] max-w-[200px] truncate">{product.title}</div>
                        <div className="text-[#6B5E4E] text-xs mt-0.5">{product.brand}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-[#1A1510]">
                    Rs. {product.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-[#F8F4EE] text-[#6B5E4E] text-xs font-medium rounded-full">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-medium ${product.stockCount > 0 ? 'text-[#2D7A4F]' : 'text-[#C43B3B]'}`}>
                      {product.stockCount > 0 ? `${product.stockCount} in stock` : 'Out of stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#C8963A] fill-[#C8963A]" />
                      <span className="font-medium text-[#1A1510]">{product.rating}</span>
                      <span className="text-[#9C8E80] text-xs">({product.reviewCount})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="text-[#C43B3B] hover:bg-[#C43B3B]/10 p-1.5 rounded transition-colors" title="Flag Product">
                        <ShieldAlert className="w-4 h-4" />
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
