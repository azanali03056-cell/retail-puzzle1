'use client'

import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function DashboardPage() {
  const { user, isLoaded, isSignedIn } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (!isLoaded) return
    if (!isSignedIn) {
      router.push('/sign-in')
      return
    }

    const role = user?.publicMetadata?.role as string | undefined

    if (role === 'admin') {
      router.replace('/dashboard/admin')
    } else if (role === 'seller') {
      router.replace('/dashboard/seller')
    } else {
      router.replace('/')
    }
  }, [user, isLoaded, isSignedIn, router])

  return (
    <div className="min-h-screen bg-[#F8F4EE] flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-[#C8963A] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#6B5E4E] text-sm">Loading your dashboard...</p>
      </div>
    </div>
  )
}