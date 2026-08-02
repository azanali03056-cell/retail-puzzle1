'use client'

import React, { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import { useUser } from '@clerk/nextjs'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Product, getCustomProducts } from '@/lib/data/products'
import { Search, Pencil, Trash2, ToggleLeft, ToggleRight } from 'lucide-react'

type StatusFilter = 'all' | 'active' | 'inactive' | 'draft'

const CATEGORY_OPTIONS = ['All', 'Fashion', 'Electronics', 'Beauty', 'Home', 'Jewelry']

// Simulate product statuses (since the data model only has inStock)
function getProductStatus(p: { inStock: boolean; stockCount: number }): 'active' | 'inactive' | 'draft' {
  if (!p.inStock) return 'inactive'
  if (p.stockCount <= 2) return 'draft'
  return 'active'
}

const statusBadgeMap: Record<string, 'inStock' | 'outOfStock' | 'lowStock'> = {
  active: 'inStock',
  inactive: 'outOfStock',
  draft: 'lowStock',
}

export default function ProductsPage() {
  const { user } = useUser()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const allCustom = getCustomProducts()
      const sellerId = user?.id || 'retail-puzzle-seller-id'
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProducts(allCustom.filter((p: Product) => p.sellerId === sellerId))
    }
  }, [user])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())

      const pStatus = getProductStatus(p)
      const matchesStatus = statusFilter === 'all' || pStatus === statusFilter

      const matchesCategory =
        categoryFilter === 'All' ||
        p.category.toLowerCase() === categoryFilter.toLowerCase()

      return matchesSearch && matchesStatus && matchesCategory
    })
  }, [products, searchQuery, statusFilter, categoryFilter])

  return (
    <>
      <DashboardHeader title="Products" />

      <div className="p-6">
        {/* TOP ROW */}
        <div className="flex items-center justify-between mb-6">
          <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">
            {filtered.length} Products
          </p>
          <Link href="/dashboard/seller/products/new">
            <Button variant="primary" size="sm">
              Add Product +
            </Button>
          </Link>
        </div>

        {/* FILTER ROW */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C8E80]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full h-[44px] pl-11 pr-4 rounded-[4px] bg-[#FDFAF6] border border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] font-[family-name:var(--font-body)] text-[14px] transition-all duration-200 outline-none"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'active', 'inactive', 'draft'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-widest px-3 py-2 rounded transition-colors ${
                  statusFilter === s
                    ? 'bg-[#C8963A] text-[#0D0B08]'
                    : 'bg-transparent border border-[#DDD4C4] text-[#6B5E4E] hover:bg-[#EFE9DE]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-[44px] px-4 rounded-[4px] bg-[#FDFAF6] border border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] font-[family-name:var(--font-body)] text-[14px] transition-all duration-200 outline-none"
          >
            {CATEGORY_OPTIONS.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* PRODUCTS TABLE */}
        {filtered.length > 0 ? (
          <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl overflow-hidden">
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#DDD4C4] bg-[#F8F4EE]">
                    {['', 'Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
                      <th
                        key={h}
                        className="py-3 px-4 font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#9C8E80]"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((product) => {
                    const pStatus = getProductStatus(product)
                    return (
                      <tr key={product.id} className="border-b border-[#DDD4C4]/50 last:border-0 hover:bg-[#F8F4EE]/50 transition-colors">
                        <td className="py-3 px-4">
                          <div className="w-10 h-10 rounded bg-gradient-to-br from-[#DDD4C4] to-[#EFE9DE] shrink-0" />
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-[family-name:var(--font-display)] font-medium text-[16px] text-[#1A1510]">
                            {product.title}
                          </p>
                          <p className="font-[family-name:var(--font-heading)] text-[11px] text-[#C8963A] uppercase tracking-widest">
                            {product.brand}
                          </p>
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant="category">{product.category}</Badge>
                        </td>
                        <td className="py-3 px-4 font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510] whitespace-nowrap">
                          PKR {product.price.toLocaleString()}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`font-[family-name:var(--font-heading)] font-semibold text-[14px] ${product.stockCount === 0 ? 'text-[#C43B3B]' : 'text-[#1A1510]'}`}>
                            {product.stockCount}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant={statusBadgeMap[pStatus]}>
                            {pStatus}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button className="p-1.5 rounded hover:bg-[#EFE9DE] text-[#6B5E4E] hover:text-[#1A1510] transition-colors">
                              <Pencil size={15} />
                            </button>
                            <button className="p-1.5 rounded hover:bg-[#EFE9DE] text-[#6B5E4E] hover:text-[#1A1510] transition-colors">
                              {pStatus === 'active' ? <ToggleRight size={18} className="text-[#2D7A4F]" /> : <ToggleLeft size={18} />}
                            </button>
                            <button className="p-1.5 rounded hover:bg-[#FDEAEA] text-[#6B5E4E] hover:text-[#C43B3B] transition-colors">
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card Layout */}
            <div className="md:hidden p-4 space-y-4">
              {filtered.map((product) => {
                const pStatus = getProductStatus(product)
                return (
                  <div key={product.id} className="border border-[#DDD4C4] rounded-lg p-4">
                    <div className="flex gap-3">
                      <div className="w-14 h-14 rounded bg-gradient-to-br from-[#DDD4C4] to-[#EFE9DE] shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-[family-name:var(--font-display)] font-medium text-[15px] text-[#1A1510] truncate">{product.title}</p>
                        <p className="font-[family-name:var(--font-heading)] text-[11px] text-[#C8963A] uppercase tracking-widest">{product.brand}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510]">
                            PKR {product.price.toLocaleString()}
                          </span>
                          <Badge variant={statusBadgeMap[pStatus]}>{pStatus}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#EFE9DE] flex items-center justify-center">
              <Search size={32} className="text-[#9C8E80]" />
            </div>
            <p className="font-[family-name:var(--font-display)] text-[22px] text-[#1A1510] mb-2">
              No products yet
            </p>
            <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] mb-6">
              Start selling by adding your first product.
            </p>
            <Link href="/dashboard/seller/products/new">
              <Button variant="primary">Add Your First Product</Button>
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
