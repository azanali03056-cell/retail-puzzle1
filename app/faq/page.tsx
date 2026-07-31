import React from 'react';
import { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';

export const metadata: Metadata = {
  title: 'FAQ | Retail Puzzle',
  description: 'Frequently Asked Questions about Retail Puzzle.',
};

const FAQS = [
  {
    q: 'How do I track my order?',
    a: 'You will receive a tracking link via email once your order has been dispatched. You can also track it directly from your Account Dashboard under Orders.'
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept Credit/Debit Cards, JazzCash, EasyPaisa, and Cash on Delivery (COD) for eligible orders.'
  },
  {
    q: 'How do I return an item?',
    a: 'If you are not satisfied with your purchase, you can initiate a return within 7 days of delivery from your Orders page. The item must be unused and in original packaging.'
  },
  {
    q: 'How long does delivery take?',
    a: 'Standard delivery takes 3-5 business days across Pakistan. Express delivery (available in select cities) takes 1-2 business days.'
  },
  {
    q: 'Are all products authentic?',
    a: 'Yes! We have a strict vetting process for all sellers on our platform to ensure 100% authenticity and premium quality.'
  }
];

export default function FAQPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#F8F4EE] pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 md:px-16">
          <h1 className="font-[family-name:var(--font-display)] text-5xl text-[#1A1510] mb-12 text-center">Frequently Asked Questions</h1>
          
          <div className="space-y-6">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-[#FDFAF6] p-6 rounded-xl border border-[#DDD4C4]">
                <h3 className="font-[family-name:var(--font-heading)] font-semibold text-lg text-[#1A1510] mb-2">{faq.q}</h3>
                <p className="font-[family-name:var(--font-body)] text-[#6B5E4E]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
