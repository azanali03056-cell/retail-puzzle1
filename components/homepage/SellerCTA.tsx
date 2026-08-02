'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Store, TrendingUp, Clock, Banknote } from 'lucide-react';

export function SellerCTA() {
  return (
    <section className="bg-[#F8F4EE] py-16 md:py-20 px-6 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="bg-gradient-to-br from-[#0D0B08] via-[#15120D] to-[#0D0B08] border border-[#C8963A]/30 rounded-3xl p-8 md:p-14 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex flex-col lg:flex-row gap-10 items-center relative overflow-hidden">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C8963A]/10 blur-3xl rounded-full pointer-events-none" />

          {/* Left: CTA Text */}
          <div className="flex-1 text-center lg:text-left relative z-10 w-full flex flex-col lg:items-start items-center">
            <p className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.2em] text-[#C8963A] mb-3">
              For Sellers
            </p>
            <h2 className="font-[family-name:var(--font-display)] font-light text-3xl md:text-5xl text-white mb-4 leading-tight">
              Sell on Pakistan&apos;s
              <span className="text-[#C8963A] font-normal"> Premium </span>
              Marketplace
            </h2>
            <p className="font-[family-name:var(--font-body)] text-[16px] text-white/70 leading-relaxed max-w-lg mb-8 mx-auto lg:mx-0">
              List your products for free. We only take 5% when you make a sale. Zero monthly fees, zero risk. Your store goes live in 5 minutes.
            </p>
            <Link href="/seller/signup">
              <Button variant="primary" size="lg">Start Selling — It&apos;s Free</Button>
            </Link>
          </div>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-2 gap-4 w-full lg:w-auto lg:min-w-[320px]">
            {[
              { icon: Banknote, value: '95%', label: 'Payout Rate' },
              { icon: Clock, value: '3-5 Days', label: 'Fast Payouts' },
              { icon: Store, value: 'PKR 0', label: 'Monthly Fee' },
              { icon: TrendingUp, value: '5 Min', label: 'Setup Time' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 border border-white/10 rounded-lg p-4 text-center">
                <stat.icon size={20} className="text-[#C8963A] mx-auto mb-2" />
                <div className="font-[family-name:var(--font-display)] text-xl text-white mb-1">{stat.value}</div>
                <div className="font-[family-name:var(--font-heading)] text-[10px] uppercase tracking-wider text-white/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
