import { SELLERS } from '@/lib/data/sellers'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'

export default function SellersPage() {
    return (
        <>
            <AnnouncementBar />
            <Header />
            <main className="min-h-screen bg-[#F8F4EE] pt-20">
                <div className="max-w-7xl mx-auto px-4 md:px-16 py-12">
                    <h1 className="font-[family-name:var(--font-display)] text-5xl text-[#1A1510] mb-2">
                        Our Sellers
                    </h1>
                    <p className="font-[family-name:var(--font-body)] text-[#6B5E4E] text-lg mb-10">
                        Discover premium verified sellers on Retail Puzzle
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {SELLERS.map(seller => (
                            <Link key={seller.id} href={`/store/${seller.storeSlug}`}>
                                <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                                    <div className="h-24" style={{ background: seller.bannerGradient }} />
                                    <div className="p-5">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-12 h-12 rounded-full bg-[#0D0B08] flex items-center justify-center text-white font-[family-name:var(--font-display)] text-xl -mt-8 border-2 border-[#C8963A]">
                                                {seller.storeName[0]}
                                            </div>
                                            <div>
                                                <h3 className="font-[family-name:var(--font-display)] text-xl text-[#1A1510]">
                                                    {seller.storeName}
                                                </h3>
                                                <p className="font-[family-name:var(--font-body)] text-sm text-[#9C8E80]">
                                                    {seller.city}, {seller.province}
                                                </p>
                                            </div>
                                        </div>
                                        <p className="font-[family-name:var(--font-body)] text-sm text-[#6B5E4E] line-clamp-2 mb-3">
                                            {seller.description}
                                        </p>
                                        <div className="flex justify-between text-xs">
                                            <span className="font-[family-name:var(--font-heading)] uppercase tracking-wide text-[#C8963A]">
                                                {seller.rating}★ Rating
                                            </span>
                                            <span className="font-[family-name:var(--font-body)] text-[#9C8E80]">
                                                {seller.totalSales.toLocaleString()} sales
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="text-center py-12 bg-[#EFE9DE] rounded-xl">
                        <h2 className="font-[family-name:var(--font-display)] text-3xl text-[#1A1510] mb-2">
                            Want to sell on Retail Puzzle?
                        </h2>
                        <p className="font-[family-name:var(--font-body)] text-[#6B5E4E] mb-6">
                            Join thousands of sellers. 5% commission only on completed sales.
                        </p>
                        <Link
                            href="/seller/signup"
                            className="bg-[#C8963A] text-[#0D0B08] px-10 py-3 rounded font-[family-name:var(--font-heading)] text-xs font-bold uppercase tracking-widest"
                        >
                            Start Selling
                        </Link>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}