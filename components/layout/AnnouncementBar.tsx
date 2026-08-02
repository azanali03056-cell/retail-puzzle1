'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const STORAGE_KEY = 'rp_announcement_dismissed';

const MESSAGES = [
  '🎉 Welcome to Retail Puzzle — Pakistan\'s Premium Marketplace',
  '💵 Cash on Delivery available nationwide — zero risk',
  '✅ Free seller signup — only 5% on sales, nothing else',
  '🚚 Free delivery on orders above PKR 2,000',
  '🔄 7-day hassle-free returns on all products',
];

export function AnnouncementBar() {
  const [visible, setVisible] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) {
      requestAnimationFrame(() => setVisible(true));
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
        setFade(true);
      }, 300);
    }, 4000);
    return () => clearInterval(interval);
  }, [visible]);

  const handleDismiss = () => {
    setVisible(false);
    setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, 'true');
    }, 200);
  };

  if (!visible && typeof window !== 'undefined' && localStorage.getItem(STORAGE_KEY)) {
    return null;
  }

  return (
    <div
      className={`
        w-full bg-[#0D0B08] border-b border-[#C8963A]/30 overflow-hidden transition-all duration-200 ease-out
        ${visible ? 'h-[40px] opacity-100' : 'h-0 opacity-0'}
      `}
    >
      <div className="relative flex items-center justify-center h-[40px] px-12">
        <p
          className={`font-[family-name:var(--font-heading)] font-medium text-[11px] tracking-[0.1em] text-[#C8963A] transition-opacity duration-300 ${fade ? 'opacity-100' : 'opacity-0'}`}
        >
          {MESSAGES[msgIndex]}
        </p>
        <button
          onClick={handleDismiss}
          className="absolute right-4 p-1 text-white/50 hover:text-white transition-colors"
          aria-label="Dismiss announcement"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
