'use client'

import React, { useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { SellerSidebar } from '@/components/dashboard/SellerSidebar'
import { DashboardMobileNav } from '@/components/dashboard/DashboardMobileNav'
import { ToastProvider } from '@/components/ui/Toast'
import { SidebarProvider, useSidebar } from '@/components/providers/SidebarContext'

function MainContent({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex-1 min-w-0 min-h-screen pb-20 lg:pb-0">
      {children}
    </main>
  );
}

export default function SellerDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, isLoaded } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (!isLoaded) return

    // Allow access if onboarding was just completed (Sprint 8 bypass)
    const params = new URLSearchParams(window.location.search)
    if (params.get('onboarding') === 'complete') return

    const role = user?.publicMetadata?.role as string | undefined
    if (!user || (role !== 'seller' && role !== 'admin')) {
      router.push('/')
    }
  }, [user, isLoaded, router])

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#F8F4EE] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#C8963A] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <ToastProvider>
      <SidebarProvider>
        <div className="min-h-screen bg-[#F8F4EE] flex">
          <SellerSidebar />
          <MainContent>
            <DashboardMobileNav />
            {children}
          </MainContent>
        </div>
      </SidebarProvider>
    </ToastProvider>
  )
}
