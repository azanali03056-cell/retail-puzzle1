'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const STORAGE_KEY = 'rp_announcement_dismissed';

export function AnnouncementBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) {
      requestAnimationFrame(() => setVisible(true));
    }
  }, []);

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
        w-full bg-[#C8963A] overflow-hidden transition-all duration-200 ease-out
        ${visible ? 'h-[40px] opacity-100' : 'h-0 opacity-0'}
      `}
    >
      <div className="relative flex items-center justify-center h-[40px] px-12">
        <p className="font-[family-name:var(--font-heading)] font-medium text-[12px] text-[#0D0B08] tracking-[0.05em]">
          Welcome to Retail Puzzle — Pakistan&apos;s Premium Marketplace
        </p>
        <button
          onClick={handleDismiss}
          className="absolute right-4 p-1 text-[#0D0B08] hover:opacity-70 transition-opacity"
          aria-label="Dismiss announcement"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
