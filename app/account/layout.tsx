'use client'

import React from 'react'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileNav } from '@/components/layout/MobileNav'
import { AccountSidebar } from '@/components/account/AccountSidebar'
import { AccountMobileTabs } from '@/components/account/AccountMobileTabs'

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <div className="min-h-screen bg-[#F8F4EE] pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-16 py-8">
          {/* Mobile Tab Bar */}
          <div className="lg:hidden w-full mb-6">
            <AccountMobileTabs />
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-[260px] flex-shrink-0 sticky top-24">
              <AccountSidebar />
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0 w-full">
              {children}
            </main>
          </div>
        </div>
      </div>
      <Footer />
      <MobileNav />
    </>
  )
}
