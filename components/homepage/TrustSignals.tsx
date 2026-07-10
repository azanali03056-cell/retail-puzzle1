'use client';

import React from 'react';
import { ShieldCheck, CreditCard, RotateCcw, Headphones } from 'lucide-react';

const SIGNALS = [
  {
    icon: ShieldCheck,
    title: 'Trusted Sellers Only',
    description: 'Every seller is reviewed and held to our premium standard.',
  },
  {
    icon: CreditCard,
    title: 'Pay with Confidence',
    description: 'JazzCash, EasyPaisa, and COD — all secured and buyer-protected.',
  },
  {
    icon: RotateCcw,
    title: 'Hassle-Free Returns',
    description: '7-day return window on eligible products.',
  },
  {
    icon: Headphones,
    title: "We're Always Here",
    description: 'Questions? Our team responds within 2 hours — every day of the week.',
  },
];

export function TrustSignals() {
  return (
    <section className="bg-[#0D0B08] py-14 md:py-16 px-6 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {SIGNALS.map((signal) => (
            <div key={signal.title} className="flex flex-col items-center text-center md:items-start md:text-left">
              <signal.icon size={32} className="text-[#C8963A] mb-4" />
              <h3 className="font-[family-name:var(--font-heading)] font-bold text-[14px] uppercase tracking-[0.1em] text-white mb-2">
                {signal.title}
              </h3>
              <p className="font-[family-name:var(--font-body)] font-normal text-[14px] text-white/60 leading-relaxed">
                {signal.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
