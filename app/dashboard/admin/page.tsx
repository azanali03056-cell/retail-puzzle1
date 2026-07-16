'use client'

import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'

export default function AdminDashboardPage() {
  const { user, isLoaded } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (!isLoaded) return
    const role = user?.publicMetadata?.role as string | undefined
    if (!user || role !== 'admin') {
      router.push('/')
    }
  }, [user, isLoaded, router])

  if (!isLoaded) return (
    <div className="min-h-screen bg-[#0D0B08] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#C8963A] border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-[#0D0B08] flex flex-col items-center justify-center gap-6">
      <h1 className="font-[family-name:var(--font-display)] text-4xl text-[#C8963A]">
        Admin Panel
      </h1>
      <p className="font-[family-name:var(--font-body)] text-[#EFE9DE]">
        Welcome, {user?.firstName || 'Admin'}. Full admin panel coming in Sprint 13.
      </p>
      <Link
        href="/"
        className="bg-[#C8963A] text-[#0D0B08] px-6 py-2 rounded text-xs font-bold tracking-widest uppercase font-[family-name:var(--font-heading)]"
      >
        Go to Homepage
      </Link>
    </div>
  )
}