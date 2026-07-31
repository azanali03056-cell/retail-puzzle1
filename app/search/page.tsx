'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { PRODUCTS } from '@/lib/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'

function SearchResults() {
    const searchParams = useSearchParams()
    const query = searchParams.get('q') || ''

    const results = query.trim().length > 0
        ? PRODUCTS.filter(p =>
            p.title.toLowerCase().includes(query.toLowerCase()) ||
            p.brand.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase())
        )
        : PRODUCTS

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-16 py-8">
            <h1 className="font-[family-name:var(--font-display)] text-4xl text-[#1A1510] mb-2">
                {query ? `Results for "${query}"` : 'All Products'}
            </h1>
            <p className="font-[family-name:var(--font-body)] text-[#6B5E4E] mb-8">
                {results.length} products found
            </p>
            {results.length === 0 ? (
                <div className="text-center py-24">
                    <p className="font-[family-name:var(--font-display)] text-3xl text-[#1A1510] mb-2">
                        No results found
                    </p>
                    <p className="font-[family-name:var(--font-body)] text-[#6B5E4E]">
                        Try a different search term
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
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
            <main className="min-h-screen bg-[#F8F4EE] pt-20">
                <Suspense fallback={
                    <div className="max-w-7xl mx-auto px-4 md:px-16 py-8">
                        <div className="animate-pulse h-10 w-64 bg-[#EFE9DE] rounded mb-8" />
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="aspect-[4/5] bg-[#EFE9DE] rounded-lg animate-pulse" />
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