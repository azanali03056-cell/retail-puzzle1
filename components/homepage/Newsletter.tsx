'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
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
        <Input
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="!h-[52px]"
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
    <section className="bg-[#FDF5E6] py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-[560px] mx-auto text-center">
        <h2 className="font-[family-name:var(--font-display)] font-medium text-[28px] md:text-[36px] text-[#0D0B08] mb-4">
          Stay Ahead of the Puzzle
        </h2>
        <p className="font-[family-name:var(--font-body)] font-normal text-[16px] text-[#6B5E4E] leading-relaxed mb-8">
          New arrivals, exclusive deals, and seller spotlights — before everyone else. No spam, ever.
        </p>
        <ToastProvider>
          <NewsletterForm />
        </ToastProvider>
      </div>
    </section>
  );
}
