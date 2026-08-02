'use client';

import React from 'react';
import { ShieldCheck, CreditCard, RotateCcw, Headphones } from 'lucide-react';

const SIGNALS = [
  {
    icon: CreditCard,
    title: 'Cash on Delivery',
    description: 'Pay when you receive. COD available across all of Pakistan — zero risk.',
  },
  {
    icon: ShieldCheck,
    title: '100% Authentic',
    description: 'Every seller is verified. Every product is genuine. Guaranteed.',
  },
  {
    icon: RotateCcw,
    title: '7-Day Returns',
    description: 'Not satisfied? Return within 7 days for a full refund. No questions asked.',
  },
  {
    icon: Headphones,
    title: 'WhatsApp Support',
    description: 'Message any seller directly on WhatsApp. We respond within 2 hours.',
  },
];

export function TrustSignals() {
  return (
    <section className="bg-[#0D0B08] py-16 md:py-20 px-6 md:px-8 border-y border-[#C8963A]/20">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
          {SIGNALS.map((signal) => (
            <div key={signal.title} className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-[#C8963A]/40 transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-[#C8963A]/10 border border-[#C8963A]/30 flex items-center justify-center mb-5 text-[#C8963A]">
                <signal.icon size={26} />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] font-bold text-[13px] uppercase tracking-[0.15em] text-white mb-2">
                {signal.title}
              </h3>
              <p className="font-[family-name:var(--font-body)] font-normal text-[14px] text-white/60 leading-relaxed max-w-xs">
                {signal.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
