'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Heart, ShoppingBag, User } from 'lucide-react';

const TABS = [
  { icon: Home, label: 'SHOP', href: '/' },
  { icon: Search, label: 'SEARCH', href: '/search' },
  { icon: Heart, label: 'WISHLIST', href: '/account/wishlist' },
  { icon: ShoppingBag, label: 'CART', href: '/cart' },
  { icon: User, label: 'ACCOUNT', href: '/account/orders' },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0D0B08] border-t border-white/8 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-stretch h-[64px]">
        {TABS.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`
                relative flex-1 flex flex-col items-center justify-center gap-1
                transition-colors duration-200
                ${isActive ? 'text-[#C8963A]' : 'text-white/50'}
              `}
            >
              {/* Active indicator */}
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[#C8963A]" />
              )}
              <tab.icon size={20} />
              <span className="font-[family-name:var(--font-heading)] font-medium text-[9px] uppercase tracking-[0.08em]">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
