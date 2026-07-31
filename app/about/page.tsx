import React from 'react';
import { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';

export const metadata: Metadata = {
  title: 'About Us | Retail Puzzle',
  description: 'Learn more about Retail Puzzle, Pakistan\'s premium e-commerce marketplace.',
};

export default function AboutPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#F8F4EE] pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 md:px-16 text-center">
          <h1 className="font-[family-name:var(--font-display)] text-5xl text-[#1A1510] mb-6">About Retail Puzzle</h1>
          <p className="font-[family-name:var(--font-body)] text-[#6B5E4E] text-lg leading-relaxed mb-8">
            Retail Puzzle was founded with a single mission: to provide Pakistan with a truly premium, trustworthy marketplace. We believe that shopping online should be a seamless, elegant experience.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-left">
            <div className="bg-[#FDFAF6] p-6 rounded-xl border border-[#DDD4C4]">
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#C8963A] mb-3">Authenticity</h3>
              <p className="text-[#6B5E4E] text-sm">Every seller is strictly vetted. We guarantee the authenticity of every product sold on our platform.</p>
            </div>
            <div className="bg-[#FDFAF6] p-6 rounded-xl border border-[#DDD4C4]">
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#C8963A] mb-3">Premium Quality</h3>
              <p className="text-[#6B5E4E] text-sm">From fashion to electronics, we curate the best products from top brands and skilled artisans.</p>
            </div>
            <div className="bg-[#FDFAF6] p-6 rounded-xl border border-[#DDD4C4]">
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#C8963A] mb-3">Customer First</h3>
              <p className="text-[#6B5E4E] text-sm">Our dedicated support team ensures your shopping experience is flawless from click to delivery.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
