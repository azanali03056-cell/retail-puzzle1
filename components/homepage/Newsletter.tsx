'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ToastProvider, useToast } from '@/components/ui/Toast';

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      toast({
        variant: 'success',
        title: "You're on the list!",
        description: 'Welcome to the Retail Puzzle community.',
      });
      setEmail('');
      setSubmitting(false);
    }, 600);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-[560px] mx-auto">
      <div className="flex-1">
        <input
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full h-[52px] px-5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 font-[family-name:var(--font-body)] text-[15px] focus:outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] transition-all duration-200"
          required
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={submitting}
        className="shrink-0"
      >
        Subscribe
      </Button>
    </form>
  );
}

export function Newsletter() {
  return (
    <section className="bg-[#F8F4EE] py-20 md:py-28 px-6 md:px-8">
      <div className="max-w-[840px] mx-auto text-center">
        <div className="bg-gradient-to-b from-[#0D0B08] via-[#15120D] to-[#0D0B08] border border-[#C8963A]/30 rounded-3xl p-8 sm:p-14 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C8963A]/15 blur-3xl rounded-full pointer-events-none" />

          {/* Badge */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C8963A]/10 border border-[#C8963A]/30 font-[family-name:var(--font-heading)] font-semibold uppercase text-[10px] tracking-[0.2em] text-[#C8963A] mb-6">
            ✨ Exclusive Access
          </span>

          <h2 className="font-[family-name:var(--font-display)] font-light text-[32px] sm:text-[40px] md:text-[48px] text-[#FDFAF6] leading-tight mb-4 max-w-xl mx-auto">
            Stay Ahead of the <span className="text-[#C8963A] font-normal">Puzzle</span>
          </h2>

          <p className="font-[family-name:var(--font-body)] font-normal text-[15px] sm:text-[17px] text-white/70 leading-relaxed max-w-lg mx-auto mb-10">
            Be the first to explore new artisan arrivals, private sales, and verified seller spotlights — delivered directly to your inbox.
          </p>

          <ToastProvider>
            <NewsletterForm />
          </ToastProvider>

          <p className="font-[family-name:var(--font-heading)] font-medium text-[11px] uppercase tracking-[0.1em] text-white/40 mt-6">
            🔒 No spam, ever. Unsubscribe with a single click.
          </p>
        </div>
      </div>
    </section>
  );
}
