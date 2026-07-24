'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Package, Heart, User, MapPin, HelpCircle } from 'lucide-react'

const TABS = [
  { label: 'Orders', href: '/account/orders', icon: Package },
  { label: 'Wishlist', href: '/account/wishlist', icon: Heart },
  { label: 'Profile', href: '/account/profile', icon: User },
  { label: 'Addresses', href: '/account/addresses', icon: MapPin },
  { label: 'Help', href: '/faq', icon: HelpCircle },
]

export function AccountMobileTabs() {
  const pathname = usePathname()

  return (
    <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl overflow-x-auto no-scrollbar py-1 px-2 flex items-center gap-1 shadow-sm">
      {TABS.map((tab) => {
        const Icon = tab.icon
        const isActive = pathname === tab.href || (tab.href !== '/account' && pathname.startsWith(tab.href))
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg whitespace-nowrap font-[family-name:var(--font-heading)] font-semibold text-[12px] uppercase tracking-wider transition-all duration-200 ${
              isActive
                ? 'bg-[#C8963A] text-[#0D0B08]'
                : 'text-[#6B5E4E] hover:bg-[#F8F4EE] hover:text-[#1A1510]'
            }`}
          >
            <Icon size={16} />
            <span>{tab.label}</span>
          </Link>
        )
      })}
    </div>
  )
}
