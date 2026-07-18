'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, ShoppingCart, Package, BarChart2, Settings } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Overview', href: '/dashboard/seller', icon: LayoutDashboard },
  { label: 'Orders', href: '/dashboard/seller/orders', icon: ShoppingCart },
  { label: 'Products', href: '/dashboard/seller/products', icon: Package },
  { label: 'Analytics', href: '/dashboard/seller/analytics', icon: BarChart2 },
  { label: 'Settings', href: '/dashboard/seller/settings', icon: Settings },
]

export function DashboardMobileNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#FDFAF6] border-t border-[#DDD4C4] z-50 flex items-center justify-around px-2 pb-safe lg:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
              isActive ? 'text-[#C8963A]' : 'text-[#6B5E4E]'
            }`}
          >
            <item.icon size={20} className={isActive ? 'text-[#C8963A]' : ''} />
            <span className="font-[family-name:var(--font-heading)] text-[10px] font-semibold">
              {item.label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
