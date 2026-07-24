'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUser, useClerk } from '@clerk/nextjs'
import { Package, Heart, User, MapPin, HelpCircle, LogOut } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'My Orders', href: '/account/orders', icon: Package },
  { label: 'Wishlist', href: '/account/wishlist', icon: Heart },
  { label: 'My Profile', href: '/account/profile', icon: User },
  { label: 'Saved Addresses', href: '/account/addresses', icon: MapPin },
  { label: 'Help & FAQ', href: '/faq', icon: HelpCircle },
]

export function AccountSidebar() {
  const pathname = usePathname()
  const { user } = useUser()
  const { signOut } = useClerk()

  const displayName = user?.fullName || user?.firstName || 'Buyer Account'
  const displayEmail = user?.primaryEmailAddress?.emailAddress || 'buyer@example.com'
  const initial = displayName.charAt(0).toUpperCase()

  return (
    <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl overflow-hidden shadow-sm">
      {/* Top Profile Card */}
      <div className="p-5 flex items-center gap-4 border-b border-[#DDD4C4]">
        {user?.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.imageUrl}
            alt={displayName}
            className="w-14 h-14 rounded-full object-cover border border-[#DDD4C4]"
          />
        ) : (
          <div className="w-14 h-14 rounded-full bg-[#0D0B08] text-[#FDFAF6] flex items-center justify-center font-[family-name:var(--font-display)] font-semibold text-2xl">
            {initial}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h2 className="font-[family-name:var(--font-display)] font-medium text-[18px] text-[#1A1510] truncate">
            {displayName}
          </h2>
          <p className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] truncate">
            {displayEmail}
          </p>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="py-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || (item.href !== '/account' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-5 py-3.5 flex items-center gap-3 font-[family-name:var(--font-heading)] font-medium text-[13px] transition-all duration-200 ${
                isActive
                  ? 'bg-[#FDF5E6] border-l-2 border-[#C8963A] text-[#C8963A]'
                  : 'text-[#6B5E4E] hover:bg-[#F8F4EE] hover:text-[#1A1510]'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-[#C8963A]' : 'text-[#9C8E80]'} />
              <span>{item.label}</span>
            </Link>
          )
        })}

        <button
          onClick={() => (signOut ? signOut() : (window.location.href = '/'))}
          className="w-full px-5 py-3.5 flex items-center gap-3 font-[family-name:var(--font-heading)] font-medium text-[13px] text-[#C43B3B] hover:bg-[#FDEAEA] transition-all duration-200 border-t border-[#DDD4C4]/50 mt-1"
        >
          <LogOut size={18} className="text-[#C43B3B]" />
          <span>Sign Out</span>
        </button>
      </nav>
    </div>
  )
}
