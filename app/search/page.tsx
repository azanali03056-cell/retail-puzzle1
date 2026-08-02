'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { PRODUCTS } from '@/lib/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Search } from 'lucide-react'
import { useRouter } from 'next/navigation'

function SearchResults() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const query = searchParams.get('q') || ''
  const [localQuery, setLocalQuery] = useState(query)

  const results = query.trim().length > 0
    ? PRODUCTS.filter(p =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      )
    : PRODUCTS

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (localQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(localQuery.trim())}`)
    } else {
      router.push('/search')
    }
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-8 py-12">
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex items-center gap-3 mb-10 max-w-2xl">
        <div className="flex-1 flex items-center gap-3 bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl px-4 h-[52px] focus-within:border-[#C8963A] focus-within:ring-1 focus-within:ring-[#C8963A] transition-all">
          <Search size={18} className="text-[#9C8E80] shrink-0" />
          <input
            type="text"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Search products, brands, categories..."
            className="flex-1 bg-transparent font-[family-name:var(--font-body)] text-[15px] text-[#1A1510] placeholder-[#9C8E80] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="h-[52px] px-6 bg-[#C8963A] text-[#0D0B08] font-[family-name:var(--font-heading)] font-bold text-[11px] uppercase tracking-[0.15em] rounded-xl hover:bg-[#DBA84A] active:scale-[0.98] transition-all duration-200 shadow-sm"
        >
          Search
        </button>
      </form>

      {/* Header */}
      <div className="flex items-end justify-between mb-8 gap-4">
        <div>
          <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.2em] text-[#C8963A] mb-1 block">
            Search Results
          </span>
          <h1 className="font-[family-name:var(--font-display)] font-light text-[28px] md:text-[36px] text-[#0D0B08] leading-tight">
            {query ? (
              <>Results for &ldquo;<span className="text-[#C8963A]">{query}</span>&rdquo;</>
            ) : (
              <>All <span className="text-[#C8963A]">Products</span></>
            )}
          </h1>
        </div>
        <span className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80] shrink-0">
          {results.length} products found
        </span>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-32">
          <div className="w-16 h-16 rounded-full bg-[#EFE9DE] flex items-center justify-center mx-auto mb-5">
            <Search size={28} className="text-[#9C8E80]" />
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-[28px] text-[#1A1510] mb-3">No results found</h2>
          <p className="font-[family-name:var(--font-body)] text-[15px] text-[#6B5E4E]">
            Try a different search term or browse all categories
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
          {results.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function SearchPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#F8F4EE] pt-[72px]">
        {/* Page Header */}
        <div className="bg-[#0D0B08] py-10 px-6 md:px-8 border-b border-[#C8963A]/20">
          <div className="max-w-[1440px] mx-auto">
            <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.25em] text-[#C8963A] mb-2 block">
              Marketplace
            </span>
            <h1 className="font-[family-name:var(--font-display)] font-light text-[32px] text-white">
              Search <span className="text-[#C8963A]">Products</span>
            </h1>
          </div>
        </div>
        <Suspense fallback={
          <div className="max-w-[1440px] mx-auto px-6 md:px-8 py-12">
            <div className="animate-pulse h-[52px] w-full max-w-2xl bg-[#EFE9DE] rounded-xl mb-10" />
            <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-5">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="aspect-[4/5] bg-[#EFE9DE] rounded-xl animate-pulse" />
              ))}
            </div>
          </div>
        }>
          <SearchResults />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}