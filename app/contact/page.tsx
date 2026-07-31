import React from 'react';
import { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Contact Us | Retail Puzzle',
  description: 'Get in touch with Retail Puzzle customer support.',
};

export default function ContactPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#F8F4EE] pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 md:px-16">
          <h1 className="font-[family-name:var(--font-display)] text-5xl text-[#1A1510] mb-4 text-center">Contact Us</h1>
          <p className="font-[family-name:var(--font-body)] text-[#6B5E4E] text-center mb-12">
            Have a question? We&apos;re here to help. Fill out the form below and our team will get back to you within 24 hours.
          </p>
          
          <form className="bg-[#FDFAF6] p-8 rounded-xl border border-[#DDD4C4] shadow-sm flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-[family-name:var(--font-heading)] text-sm font-semibold text-[#1A1510]">Name</label>
              <input type="text" className="border border-[#DDD4C4] rounded-md p-3 focus:outline-none focus:border-[#C8963A]" placeholder="Your Name" required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-[family-name:var(--font-heading)] text-sm font-semibold text-[#1A1510]">Email</label>
              <input type="email" className="border border-[#DDD4C4] rounded-md p-3 focus:outline-none focus:border-[#C8963A]" placeholder="your@email.com" required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-[family-name:var(--font-heading)] text-sm font-semibold text-[#1A1510]">Message</label>
              <textarea rows={5} className="border border-[#DDD4C4] rounded-md p-3 focus:outline-none focus:border-[#C8963A] resize-none" placeholder="How can we help?" required></textarea>
            </div>
            <Button type="submit" variant="primary" size="lg" className="w-full mt-2">Send Message</Button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
