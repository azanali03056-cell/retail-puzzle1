import React from 'react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { Hero3DWrapper } from '@/components/homepage/Hero3DWrapper';
import { FeaturedCategories } from '@/components/homepage/FeaturedCategories';
import { NewArrivals } from '@/components/homepage/NewArrivals';
import { PremiumPicks } from '@/components/homepage/PremiumPicks';
import { TrendingNow } from '@/components/homepage/TrendingNow';
import { SellerSpotlight } from '@/components/homepage/SellerSpotlight';
import { TrustSignals } from '@/components/homepage/TrustSignals';
import { Newsletter } from '@/components/homepage/Newsletter';

export const dynamic = 'force-dynamic';

const MODEL_PATHS = [
  '/3d/perfume.glb', '/3d/sneaker.glb', '/3d/phone.glb', '/3d/watch.glb',
  '/3d/bag.glb', '/3d/headphones.glb', '/3d/kurta.glb', '/3d/skincare.glb',
];

export default function Home() {
  // eslint-disable-next-line react-hooks/purity
  const initialModel = MODEL_PATHS[Math.floor(Math.random() * MODEL_PATHS.length)];

  return (
    <>
      <link rel="preload" href={initialModel} as="fetch" crossOrigin="anonymous" />
      <AnnouncementBar />
      <Header />
      <main className="pb-[64px] md:pb-0">
        <Hero3DWrapper initialModel={initialModel} />
        <FeaturedCategories />
        <NewArrivals />
        <PremiumPicks />
        <TrendingNow />
        <SellerSpotlight />
        <TrustSignals />
        <Newsletter />
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}