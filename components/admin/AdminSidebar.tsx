'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Users, 
  UserCircle, 
  Package, 
  ShoppingCart, 
  Wallet, 
  Ticket, 
  FileText, 
  History, 
  Settings 
} from 'lucide-react'

const navItems = [
  { name: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
  { name: 'Sellers', href: '/dashboard/admin/sellers', icon: Users },
  { name: 'Buyers', href: '/dashboard/admin/buyers', icon: UserCircle },
  { name: 'Products', href: '/dashboard/admin/products', icon: Package },
  { name: 'Orders', href: '/dashboard/admin/orders', icon: ShoppingCart },
  { name: 'Finance', href: '/dashboard/admin/finance', icon: Wallet },
  { name: 'Discounts', href: '/dashboard/admin/discounts', icon: Ticket },
  { name: 'Content', href: '/dashboard/admin/content', icon: FileText },
  { name: 'Audit Logs', href: '/dashboard/admin/audit', icon: History },
  { name: 'Settings', href: '/dashboard/admin/settings', icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-0 left-0 h-screen w-[280px] shrink-0 bg-[#0D0B08] text-[#F8F4EE] border-r border-[#1A1510]">
      <div className="p-6">
        <Link href="/dashboard/admin" className="block">
          <h1 className="font-display text-2xl font-semibold tracking-wide text-white">
            RETAIL PUZZLE
          </h1>
          <p className="text-[#9C8E80] text-sm mt-1">Admin Portal</p>
        </Link>
      </div>

      <nav className="mt-6 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-[#1A1510] text-[#C8963A]' 
                  : 'text-[#9C8E80] hover:bg-[#1A1510] hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.name}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
