'use client'

import React, { useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { AdminSidebar } from '@/components/admin/AdminSidebar'
import { AdminHeader } from '@/components/admin/AdminHeader'
import { Loader2 } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoaded } = useUser()
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    if (isLoaded) {
      if (!user) {
        router.push('/')
      } else if (user.publicMetadata?.role !== 'admin') {
        router.push('/')
      } else {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsAuthorized(true)
      }
    }
  }, [isLoaded, user, router])

  if (!isLoaded || !isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F4EE]">
        <Loader2 className="w-8 h-8 animate-spin text-[#C8963A]" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8F4EE] flex">
      <AdminSidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <AdminHeader />
        <main className="p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  )
}
