import React from 'react';
import { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { ShieldCheck, Star, HeartHandshake, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | Retail Puzzle — Pakistan\'s Premium Marketplace',
  description: 'Learn about Retail Puzzle\'s mission to build Pakistan\'s most trusted, premium e-commerce marketplace connecting authentic sellers with discerning buyers.',
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Authenticity',
    description: 'Every seller is strictly vetted. We guarantee the authenticity of every product sold on our platform — no exceptions.',
  },
  {
    icon: Star,
    title: 'Premium Quality',
    description: 'From fashion to electronics, we curate only the best products from top Pakistani brands and master artisans.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer First',
    description: 'Our dedicated support team ensures your shopping experience is flawless — from browsing to doorstep delivery.',
  },
  {
    icon: Zap,
    title: 'Empowering Sellers',
    description: 'We give independent sellers the tools and reach to grow a real business online, with zero upfront cost.',
  },
];

const STATS = [
  { value: '500+', label: 'Verified Sellers' },
  { value: '10K+', label: 'Products Listed' },
  { value: '50K+', label: 'Happy Buyers' },
  { value: '4.9★', label: 'Average Rating' },
];

export default function AboutPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#F8F4EE]">
        {/* Hero */}
        <section className="bg-[#0D0B08] pt-32 pb-20 px-6 md:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(200,150,58,0.08)_0%,_transparent_70%)]" />
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.25em] text-[#C8963A] mb-5 block">
              Our Story
            </span>
            <h1 className="font-[family-name:var(--font-display)] font-light text-[44px] md:text-[64px] text-white leading-tight mb-6">
              Built for <span className="text-[#C8963A]">Pakistan.</span><br />Built for <span className="text-[#C8963A]">Excellence.</span>
            </h1>
            <p className="font-[family-name:var(--font-body)] text-[17px] text-white/65 leading-relaxed max-w-xl mx-auto">
              Retail Puzzle was founded with a single mission: to give Pakistan a truly premium, trustworthy marketplace where every transaction is a pleasure.
            </p>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-[#1A1510] border-y border-[#C8963A]/20 py-10 px-6 md:px-8">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-[family-name:var(--font-display)] text-[32px] md:text-[40px] text-[#C8963A] leading-none mb-1">{stat.value}</div>
                <div className="font-[family-name:var(--font-heading)] font-medium text-[11px] uppercase tracking-[0.15em] text-white/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 px-6 md:px-8 max-w-3xl mx-auto text-center">
          <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.2em] text-[#C8963A] mb-4 block">
            Our Mission
          </span>
          <h2 className="font-[family-name:var(--font-display)] font-light text-[32px] md:text-[44px] text-[#0D0B08] leading-tight mb-6">
            Every Piece. <span className="text-[#C8963A]">Premium.</span>
          </h2>
          <p className="font-[family-name:var(--font-body)] text-[16px] text-[#6B5E4E] leading-relaxed">
            We believe that online shopping in Pakistan deserves to be an elegant, trustworthy, and inspiring experience. 
            That is why we verify every seller, curate every category, and put the buyer&apos;s peace of mind first — every single time.
          </p>
        </section>

        {/* Values */}
        <section className="pb-20 px-6 md:px-8 bg-[#EFE9DE] py-20">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-14">
              <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.2em] text-[#C8963A] mb-3 block">
                What We Stand For
              </span>
              <h2 className="font-[family-name:var(--font-display)] font-light text-[32px] md:text-[44px] text-[#0D0B08] leading-tight">
                Our Core <span className="text-[#C8963A]">Values</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VALUES.map((value) => (
                <div key={value.title} className="bg-[#FDFAF6] border border-[#DDD4C4] hover:border-[#C8963A]/50 rounded-2xl p-8 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(200,150,58,0.08)] group">
                  <div className="w-12 h-12 rounded-full bg-[#C8963A]/10 border border-[#C8963A]/30 flex items-center justify-center mb-5 text-[#C8963A] group-hover:bg-[#C8963A]/20 transition-colors">
                    <value.icon size={22} />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510] mb-3">{value.title}</h3>
                  <p className="font-[family-name:var(--font-body)] text-[15px] text-[#6B5E4E] leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
