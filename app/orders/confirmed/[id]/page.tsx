'use client'

import React, { use, useEffect, useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, Package, Truck, Clock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

function getEstimatedDelivery(): string {
  const now = new Date()
  let businessDays = 0
  const target = new Date(now)
  while (businessDays < 5) {
    target.setDate(target.getDate() + 1)
    const day = target.getDay()
    if (day !== 0 && day !== 6) businessDays++
  }
  return target.toLocaleDateString('en-PK', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function OrderConfirmedPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: orderId } = use(params)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  const estimatedDate = getEstimatedDelivery()

  return (
    <div className="min-h-screen bg-[#F8F4EE]">
      {/* Simple header */}
      <div className="bg-[#FDFAF6] border-b border-[#DDD4C4] h-14 flex items-center justify-center">
        <Link href="/" className="flex items-center gap-0">
          <span className="font-[family-name:var(--font-display)] font-semibold text-[22px] text-[#1A1510]">Retail</span>
          <span className="font-[family-name:var(--font-display)] font-semibold text-[22px] text-[#C8963A]">Puzzle</span>
        </Link>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 pt-16 md:pt-24 pb-16">
        {/* Success Animation */}
        <div className="flex flex-col items-center text-center mb-8">
          <div
            className={`transition-all duration-700 ${mounted ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
            style={{
              animation: mounted ? 'scale-check 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' : 'none',
            }}
          >
            <CheckCircle2 size={80} className="text-[#2D7A4F]" strokeWidth={1.5} />
          </div>

          <h1
            className={`font-[family-name:var(--font-display)] font-medium text-[48px] text-[#1A1510] mt-6 transition-all duration-500 delay-300 ${
              mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            Order Confirmed!
          </h1>
          <p
            className={`font-[family-name:var(--font-body)] text-[16px] text-[#6B5E4E] mt-2 transition-all duration-500 delay-500 ${
              mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            Thank you for shopping on Retail Puzzle
          </p>
        </div>

        {/* Order Details Card */}
        <div
          className={`bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 mb-6 transition-all duration-500 delay-700 ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          {/* Order Number */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#9C8E80]">
                Order Number
              </p>
              <p className="font-[family-name:var(--font-heading)] font-bold text-[20px] text-[#C8963A] mt-0.5">
                {orderId}
              </p>
            </div>
          </div>

          {/* What Happens Next */}
          <div className="mb-6">
            <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.15em] text-[#1A1510] mb-4">
              What Happens Next
            </h3>

            <div className="space-y-0">
              {/* Step 1 - Confirmed */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-[#2D7A4F] flex items-center justify-center">
                    <CheckCircle2 size={16} className="text-white" />
                  </div>
                  <div className="w-[2px] h-8 bg-[#C8963A]" />
                </div>
                <div className="pb-4">
                  <p className="font-[family-name:var(--font-body)] font-medium text-[14px] text-[#1A1510]">Order Confirmed</p>
                  <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">Just now</p>
                </div>
              </div>

              {/* Step 2 - Preparing */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-[#C8963A] flex items-center justify-center">
                    <Package size={16} className="text-white" />
                  </div>
                  <div className="w-[2px] h-8 bg-[#DDD4C4]" />
                </div>
                <div className="pb-4">
                  <p className="font-[family-name:var(--font-body)] font-medium text-[14px] text-[#1A1510]">Seller Preparing</p>
                  <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">Within 24 hours</p>
                </div>
              </div>

              {/* Step 3 - Delivery */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-[#DDD4C4] flex items-center justify-center">
                    <Truck size={16} className="text-[#9C8E80]" />
                  </div>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-body)] font-medium text-[14px] text-[#9C8E80]">Delivery</p>
                  <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">3-5 business days</p>
                </div>
              </div>
            </div>
          </div>

          {/* Estimated delivery */}
          <div className="flex items-center gap-2 bg-[#EFE9DE] rounded-lg p-3">
            <Clock size={16} className="text-[#C8963A] shrink-0" />
            <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">
              Estimated Delivery: <span className="font-medium text-[#1A1510]">{estimatedDate}</span>
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-3 mb-8 transition-all duration-500 delay-1000 ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <Link href={`/orders/${orderId}`} className="flex-1">
            <Button className="w-full h-[52px]">
              <span className="flex items-center gap-2">
                Track My Order <ArrowRight size={16} />
              </span>
            </Button>
          </Link>
          <Link href="/" className="flex-1">
            <Button variant="outline" className="w-full h-[52px]">
              Continue Shopping
            </Button>
          </Link>
        </div>

        {/* Share */}
        <div
          className={`text-center transition-all duration-500 delay-[1200ms] ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <p className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] mb-2">Share your purchase:</p>
          <div className="flex items-center justify-center gap-3">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`Just ordered from Retail Puzzle! 🛍️ Check it out: https://retailpuzzle.pk`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] hover:bg-[#25D366]/20 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Just ordered from @RetailPuzzle! 🛍️ Pakistan's premium marketplace.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#1DA1F2]/10 flex items-center justify-center text-[#1DA1F2] hover:bg-[#1DA1F2]/20 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scale-check {
          0% { transform: scale(0); }
          60% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
      `}} />
    </div>
  )
}
