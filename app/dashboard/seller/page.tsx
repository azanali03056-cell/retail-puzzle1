'use client'

import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'

export default function SellerDashboardPage() {
  const { user, isLoaded } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (!isLoaded) return
    const role = user?.publicMetadata?.role as string | undefined
    if (!user || (role !== 'seller' && role !== 'admin')) {
      router.push('/')
    }
  }, [user, isLoaded, router])

  if (!isLoaded) return (
    <div className="min-h-screen bg-[#F8F4EE] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#C8963A] border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F8F4EE] flex flex-col items-center justify-center gap-6">
      <h1 className="font-[family-name:var(--font-display)] text-4xl text-[#0D0B08]">
        Seller Dashboard
      </h1>
      <p className="font-[family-name:var(--font-body)] text-[#6B5E4E]">
        Welcome, {user?.firstName || 'Seller'}. Full dashboard coming in Sprint 9.
      </p>
      <Link
        href="/"
        className="border border-[#0D0B08] text-[#0D0B08] px-6 py-2 rounded text-xs font-bold tracking-widest uppercase font-[family-name:var(--font-heading)]"
      >
        Go to Homepage
      </Link>
    </div>
  )
}