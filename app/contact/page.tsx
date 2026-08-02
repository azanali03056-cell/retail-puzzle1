'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Button } from '@/components/ui/Button';
import { Mail, MapPin, MessageCircle, Clock, CheckCircle2 } from 'lucide-react';

const CONTACT_INFO = [
  {
    icon: Mail,
    title: 'Email Us',
    detail: 'support@retailpuzzle.pk',
    sub: 'We reply within 24 hours',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    detail: '+92 300 123 4567',
    sub: 'Available 9am–9pm daily',
  },
  {
    icon: MapPin,
    title: 'Based In',
    detail: 'Rawalpindi, Pakistan',
    sub: 'Serving all of Pakistan',
  },
  {
    icon: Clock,
    title: 'Support Hours',
    detail: '9am – 9pm',
    sub: 'Monday to Saturday',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 800);
  };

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
              Get In Touch
            </span>
            <h1 className="font-[family-name:var(--font-display)] font-light text-[44px] md:text-[56px] text-white leading-tight mb-5">
              We&apos;re Here to <span className="text-[#C8963A]">Help</span>
            </h1>
            <p className="font-[family-name:var(--font-body)] text-[16px] text-white/60 leading-relaxed">
              Have a question about an order, a seller, or want to start selling? Our team responds to every message within 24 hours.
            </p>
          </div>
        </section>

        {/* Info Cards */}
        <section className="py-16 px-6 md:px-8 bg-[#EFE9DE]">
          <div className="max-w-[1100px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
            {CONTACT_INFO.map((item) => (
              <div key={item.title} className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-2xl p-5 text-center hover:border-[#C8963A]/50 hover:shadow-[0_8px_24px_rgba(200,150,58,0.08)] transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-[#C8963A]/10 border border-[#C8963A]/30 flex items-center justify-center mx-auto mb-3 text-[#C8963A]">
                  <item.icon size={18} />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] font-bold text-[11px] uppercase tracking-[0.15em] text-[#1A1510] mb-1">{item.title}</h3>
                <p className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510] font-medium mb-0.5">{item.detail}</p>
                <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">{item.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-16 px-6 md:px-8">
          <div className="max-w-2xl mx-auto">
            {submitted ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 rounded-full bg-[#EBF5EF] border border-[#2D7A4F]/20 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={32} className="text-[#2D7A4F]" />
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-[32px] text-[#1A1510] mb-3">Message Sent!</h2>
                <p className="font-[family-name:var(--font-body)] text-[16px] text-[#6B5E4E]">
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <>
                <div className="text-center mb-10">
                  <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.2em] text-[#C8963A] mb-3 block">
                    Send a Message
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] font-light text-[32px] md:text-[40px] text-[#0D0B08] leading-tight">
                    How Can We <span className="text-[#C8963A]">Help?</span>
                  </h2>
                </div>
                <form onSubmit={handleSubmit} className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-3xl p-8 md:p-10 shadow-sm flex flex-col gap-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="font-[family-name:var(--font-heading)] text-[11px] font-bold uppercase tracking-[0.12em] text-[#1A1510]">Your Name</label>
                      <input
                        type="text"
                        placeholder="Ali Ahmed"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="h-[48px] px-4 border border-[#DDD4C4] rounded-lg bg-[#F8F4EE] font-[family-name:var(--font-body)] text-[15px] text-[#1A1510] placeholder-[#9C8E80] focus:outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] transition-all"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-[family-name:var(--font-heading)] text-[11px] font-bold uppercase tracking-[0.12em] text-[#1A1510]">Email Address</label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-[48px] px-4 border border-[#DDD4C4] rounded-lg bg-[#F8F4EE] font-[family-name:var(--font-body)] text-[15px] text-[#1A1510] placeholder-[#9C8E80] focus:outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] transition-all"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-[family-name:var(--font-heading)] text-[11px] font-bold uppercase tracking-[0.12em] text-[#1A1510]">Subject</label>
                    <input
                      type="text"
                      placeholder="How can we help you?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="h-[48px] px-4 border border-[#DDD4C4] rounded-lg bg-[#F8F4EE] font-[family-name:var(--font-body)] text-[15px] text-[#1A1510] placeholder-[#9C8E80] focus:outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] transition-all"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-[family-name:var(--font-heading)] text-[11px] font-bold uppercase tracking-[0.12em] text-[#1A1510]">Message</label>
                    <textarea
                      rows={5}
                      placeholder="Tell us more about your query..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="px-4 py-3 border border-[#DDD4C4] rounded-lg bg-[#F8F4EE] font-[family-name:var(--font-body)] text-[15px] text-[#1A1510] placeholder-[#9C8E80] focus:outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] resize-none transition-all"
                      required
                    />
                  </div>
                  <Button type="submit" variant="primary" size="lg" className="w-full mt-2" isLoading={loading}>
                    Send Message
                  </Button>
                </form>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
