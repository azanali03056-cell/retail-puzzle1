
'use client';

import dynamic from 'next/dynamic';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { FeaturedCategories } from '@/components/homepage/FeaturedCategories';
import { NewArrivals } from '@/components/homepage/NewArrivals';
import { PremiumPicks } from '@/components/homepage/PremiumPicks';
import { TrendingNow } from '@/components/homepage/TrendingNow';
import { SellerSpotlight } from '@/components/homepage/SellerSpotlight';
import { TrustSignals } from '@/components/homepage/TrustSignals';
import { SellerCTA } from '@/components/homepage/SellerCTA';
import { Newsletter } from '@/components/homepage/Newsletter';

const Hero3D = dynamic(
  () => import('@/components/homepage/Hero3D').then(mod => ({ default: mod.Hero3D })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full min-h-screen bg-[#F8F4EE] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-2 border-[#C8963A] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="font-[family-name:var(--font-body)] text-sm text-[#6B5E4E]">
            Loading experience...
          </p>
        </div>
      </div>
    )
  }
);



export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="pb-[64px] md:pb-0">
        <Hero3D />
        <FeaturedCategories />
        <NewArrivals />
        <PremiumPicks />
        <TrendingNow />
        <SellerSpotlight />
        <TrustSignals />
        <SellerCTA />
        <Newsletter />
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}