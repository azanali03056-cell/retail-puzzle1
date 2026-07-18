'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  BarChart2, 
  Wallet, 
  Settings, 
  HelpCircle, 
  ExternalLink 
} from 'lucide-react'
import { UserButton } from '@clerk/nextjs'

import { useSidebar } from '@/components/providers/SidebarContext'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Overview', href: '/dashboard/seller', icon: LayoutDashboard },
  { label: 'Orders', href: '/dashboard/seller/orders', icon: ShoppingCart, badge: 3 },
  { label: 'Products', href: '/dashboard/seller/products', icon: Package },
  { label: 'Analytics', href: '/dashboard/seller/analytics', icon: BarChart2 },
  { label: 'Payouts', href: '/dashboard/seller/payouts', icon: Wallet },
  { label: 'Settings', href: '/dashboard/seller/settings', icon: Settings },
]

export function SellerSidebar({ storeName = "Origins PK" }: { storeName?: string }) {
  const pathname = usePathname()
  const { isCollapsed, toggleSidebar } = useSidebar()

  return (
    <aside 
      className={`bg-[#0D0B08] h-screen sticky top-0 border-r border-white/5 flex-col z-30 hidden lg:flex transition-all duration-300 shrink-0 ${
        isCollapsed ? 'w-[80px]' : 'w-[260px]'
      }`}
    >
      {/* COLLAPSE TOGGLE */}
      <button 
        onClick={toggleSidebar}
        className="absolute -right-3 top-6 w-6 h-6 bg-[#C8963A] rounded-full flex items-center justify-center text-[#0D0B08] shadow-md hover:scale-110 transition-transform z-40"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* TOP SECTION */}
      <div className={`p-6 ${isCollapsed ? 'items-center px-2' : ''}`}>
        <Link href="/" className={`inline-flex font-[family-name:var(--font-display)] font-semibold tracking-tight mb-8 ${isCollapsed ? 'text-[16px]' : 'text-[20px]'}`}>
          <span className="text-white">{isCollapsed ? 'R' : 'Retail'}</span>
          <span className="text-[#C8963A]">{isCollapsed ? 'P' : 'Puzzle'}</span>
        </Link>
        
        <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-10 h-10 rounded-full bg-[#1A1510] border border-white/10 flex items-center justify-center text-[#C8963A] font-[family-name:var(--font-display)] text-lg shrink-0">
            {storeName.charAt(0)}
          </div>
          {!isCollapsed && (
            <div className="overflow-hidden">
              <p className="font-[family-name:var(--font-heading)] font-semibold text-[13px] text-white truncate">
                {storeName}
              </p>
              <p className="font-[family-name:var(--font-heading)] font-normal text-[11px] text-white/50 truncate">
                Seller Account
              </p>
            </div>
          )}
        </div>
      </div>

      {/* NAV SECTION */}
      <nav className={`flex-1 py-4 space-y-1 overflow-y-auto overflow-x-hidden ${isCollapsed ? 'px-2' : 'px-3'}`}>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center rounded-lg transition-colors relative group ${
                isCollapsed ? 'justify-center px-0 py-3' : 'justify-between px-3 py-2.5'
              } ${
                isActive 
                  ? 'bg-white/10 text-[#C8963A] border-l-[3px] border-[#C8963A]' 
                  : 'text-white/60 hover:bg-white/5 hover:text-white border-l-[3px] border-transparent'
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              <div className="flex items-center gap-3">
                <item.icon size={isCollapsed ? 22 : 18} />
                {!isCollapsed && (
                  <span className="font-[family-name:var(--font-heading)] font-medium text-[13px] whitespace-nowrap">
                    {item.label}
                  </span>
                )}
              </div>
              {!isCollapsed && item.badge && (
                <span className="bg-[#C8963A] text-[#0D0B08] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* DIVIDER + BOTTOM SECTION */}
      <div className={`border-t border-white/10 p-3 space-y-1 ${isCollapsed ? 'px-2' : ''}`}>
        <Link 
          href="/faq" 
          className={`flex items-center gap-3 rounded-lg py-2.5 text-white/50 hover:text-white transition-colors ${
            isCollapsed ? 'justify-center px-0' : 'px-3'
          }`}
          title={isCollapsed ? "Help & Support" : undefined}
        >
          <HelpCircle size={isCollapsed ? 22 : 18} />
          {!isCollapsed && (
            <span className="font-[family-name:var(--font-heading)] font-medium text-[13px] whitespace-nowrap">
              Help & Support
            </span>
          )}
        </Link>
        <Link 
          href="/store/origins-pk" 
          className={`flex items-center gap-3 rounded-lg py-2.5 text-white/50 hover:text-white transition-colors ${
            isCollapsed ? 'justify-center px-0' : 'px-3'
          }`}
          title={isCollapsed ? "View My Store" : undefined}
        >
          <ExternalLink size={isCollapsed ? 22 : 18} />
          {!isCollapsed && (
            <span className="font-[family-name:var(--font-heading)] font-medium text-[13px] whitespace-nowrap">
              View My Store
            </span>
          )}
        </Link>
      </div>

      <div className={`p-4 border-t border-white/10 flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
        <UserButton appearance={{ elements: { userButtonAvatarBox: "w-8 h-8" } }} />
        {!isCollapsed && (
          <span className="font-[family-name:var(--font-heading)] font-normal text-[12px] text-white/50 whitespace-nowrap">
            Account Settings
          </span>
        )}
      </div>
    </aside>
  )
}
