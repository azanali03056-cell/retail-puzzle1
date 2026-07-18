'use client'

import { useUser } from '@clerk/nextjs'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState, Suspense } from 'react'
import Link from 'next/link'

function SellerDashboardContent() {
  const { user, isLoaded } = useUser()
  const router = useRouter()
  const searchParams = useSearchParams()
  const onboardingComplete = searchParams.get('onboarding') === 'complete'

  useEffect(() => {
    if (!isLoaded) return
    // Allow bypassing the role check in Sprint 8 if they just finished onboarding simulation
    if (onboardingComplete) return

    const role = user?.publicMetadata?.role as string | undefined
    if (!user || (role !== 'seller' && role !== 'admin')) {
      router.push('/')
    }
  }, [user, isLoaded, router, onboardingComplete])

  if (!isLoaded) return (
    <div className="min-h-screen bg-[#F8F4EE] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#C8963A] border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F8F4EE] flex flex-col items-center justify-center gap-6 p-4">
      {onboardingComplete && (
        <div className="bg-[#EBF5EF] border border-[#2D7A4F]/30 p-6 rounded-lg max-w-2xl w-full text-center mb-8">
          <p className="font-[family-name:var(--font-display)] text-2xl text-[#2D7A4F] mb-4 font-medium">
            🎉 Your store is live! Start by adding your first product.
          </p>
          <Link
            href="/dashboard/seller/products/new"
            className="inline-block bg-[#C8963A] text-white px-8 py-3 rounded text-sm font-bold tracking-widest uppercase font-[family-name:var(--font-heading)] hover:bg-[#B3832B] transition-colors"
          >
            Add Product →
          </Link>
        </div>
      )}

      <h1 className="font-[family-name:var(--font-display)] text-4xl text-[#0D0B08]">
        Seller Dashboard
      </h1>
      <p className="font-[family-name:var(--font-body)] text-[#6B5E4E]">
        Welcome, {user?.firstName || 'Seller'}. Full dashboard coming in Sprint 9.
      </p>
      <Link
        href="/"
        className="border border-[#0D0B08] text-[#0D0B08] px-6 py-2 rounded text-xs font-bold tracking-widest uppercase font-[family-name:var(--font-heading)] hover:bg-[#0D0B08] hover:text-white transition-colors"
      >
        Go to Homepage
      </Link>
    </div>
  )
}

export default function SellerDashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F8F4EE] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#C8963A] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <SellerDashboardContent />
    </Suspense>
  )
}