'use client';

import React from 'react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { Hero3D } from '@/components/homepage/Hero3D';
import { FeaturedCategories } from '@/components/homepage/FeaturedCategories';
import { NewArrivals } from '@/components/homepage/NewArrivals';
import { PremiumPicks } from '@/components/homepage/PremiumPicks';
import { TrendingNow } from '@/components/homepage/TrendingNow';
import { SellerSpotlight } from '@/components/homepage/SellerSpotlight';
import { TrustSignals } from '@/components/homepage/TrustSignals';
import { Newsletter } from '@/components/homepage/Newsletter';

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
        <Newsletter />
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}