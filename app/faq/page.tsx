'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { ChevronDown } from 'lucide-react';

const FAQ_CATEGORIES = [
  {
    category: 'Ordering & Payments',
    items: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept Credit/Debit Cards, JazzCash, EasyPaisa, Bank Transfer, and Cash on Delivery (COD) for all eligible orders across Pakistan.',
      },
      {
        q: 'Is Cash on Delivery available everywhere?',
        a: 'Yes! COD is available for all orders across Pakistan — major cities and towns included. Pay when your parcel arrives at your door.',
      },
      {
        q: 'Can I modify my order after placing it?',
        a: 'Orders can be modified within 2 hours of placement by contacting our support team on WhatsApp. After dispatch, modifications are not possible.',
      },
    ],
  },
  {
    category: 'Shipping & Delivery',
    items: [
      {
        q: 'How long does delivery take?',
        a: 'Standard delivery takes 3–5 business days across Pakistan. Express delivery is available in select major cities and takes 1–2 business days.',
      },
      {
        q: 'How do I track my order?',
        a: 'You will receive a tracking link via email and SMS once your order is dispatched. You can also track it live from your Account Dashboard under My Orders.',
      },
      {
        q: 'Do you offer free delivery?',
        a: 'Yes! All orders above PKR 2,000 qualify for free standard delivery. Orders below this amount have a flat PKR 150 delivery fee.',
      },
    ],
  },
  {
    category: 'Returns & Refunds',
    items: [
      {
        q: 'How do I return an item?',
        a: 'If you are not satisfied, you can initiate a return within 7 days of delivery from your Orders page. Items must be unused, in original packaging, with all tags intact.',
      },
      {
        q: 'How long does a refund take?',
        a: 'Once your return is received and inspected, refunds are processed within 3–5 business days to your original payment method.',
      },
    ],
  },
  {
    category: 'Sellers & Authenticity',
    items: [
      {
        q: 'Are all products authentic?',
        a: 'Absolutely. Every seller on Retail Puzzle undergoes a rigorous vetting process. We verify business registration, product samples, and maintain ongoing quality standards.',
      },
      {
        q: 'How do I become a seller?',
        a: 'Click "Start Selling" in the navigation. Signup is free, setup takes 5 minutes, and you only pay a 5% fee when you make a sale. No monthly fees, ever.',
      },
      {
        q: 'How fast will I get paid as a seller?',
        a: 'Payouts are processed within 3–5 business days of successful order delivery. You keep 95% of every sale.',
      },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${open ? 'border-[#C8963A]/60 bg-[#FDF5E6]' : 'border-[#DDD4C4] bg-[#FDFAF6] hover:border-[#C8963A]/30'}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 md:p-6 text-left gap-4"
      >
        <span className={`font-[family-name:var(--font-heading)] font-semibold text-[14px] md:text-[15px] leading-snug transition-colors ${open ? 'text-[#C8963A]' : 'text-[#1A1510]'}`}>
          {q}
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-[#C8963A] transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 md:px-6 pb-5 md:pb-6">
          <p className="font-[family-name:var(--font-body)] text-[15px] text-[#6B5E4E] leading-relaxed border-t border-[#DDD4C4] pt-4">
            {a}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FAQPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#F8F4EE]">
        {/* Hero */}
        <section className="bg-[#0D0B08] pt-32 pb-20 px-6 md:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(200,150,58,0.07)_0%,_transparent_70%)]" />
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.25em] text-[#C8963A] mb-5 block">
              Help Center
            </span>
            <h1 className="font-[family-name:var(--font-display)] font-light text-[44px] md:text-[56px] text-white leading-tight mb-5">
              Frequently Asked <span className="text-[#C8963A]">Questions</span>
            </h1>
            <p className="font-[family-name:var(--font-body)] text-[16px] text-white/60 leading-relaxed">
              Everything you need to know about shopping, selling, and getting support on Retail Puzzle.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-16 md:py-24 px-6 md:px-8">
          <div className="max-w-3xl mx-auto space-y-14">
            {FAQ_CATEGORIES.map((cat) => (
              <div key={cat.category}>
                <h2 className="font-[family-name:var(--font-heading)] font-bold text-[11px] uppercase tracking-[0.2em] text-[#C8963A] mb-5 border-b border-[#DDD4C4] pb-3">
                  {cat.category}
                </h2>
                <div className="space-y-3">
                  {cat.items.map((item) => (
                    <FAQItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="max-w-xl mx-auto mt-20 text-center bg-[#FDFAF6] border border-[#DDD4C4] rounded-3xl p-10">
            <h3 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-[#1A1510] mb-3">Still have questions?</h3>
            <p className="font-[family-name:var(--font-body)] text-[15px] text-[#6B5E4E] mb-6">
              Our team is available 7 days a week to help you with anything.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center h-[48px] px-8 rounded-lg bg-[#C8963A] text-[#0D0B08] font-[family-name:var(--font-heading)] font-bold text-[12px] uppercase tracking-[0.15em] hover:bg-[#DBA84A] transition-colors duration-200 shadow-sm active:scale-[0.98]"
            >
              Contact Support
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
