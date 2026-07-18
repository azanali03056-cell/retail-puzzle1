'use client'

import React, { useState } from 'react'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'

/* ───── hardcoded data ───── */
const payoutHistory = [
  { date: 'Jun 1, 2025', amount: 32400, method: 'JazzCash', status: 'Completed', ref: 'TXN-4521' },
  { date: 'May 15, 2025', amount: 28900, method: 'JazzCash', status: 'Completed', ref: 'TXN-4288' },
  { date: 'May 1, 2025', amount: 19750, method: 'EasyPaisa', status: 'Completed', ref: 'TXN-4102' },
  { date: 'Apr 15, 2025', amount: 41200, method: 'JazzCash', status: 'Completed', ref: 'TXN-3891' },
  { date: 'Apr 1, 2025', amount: 15600, method: 'EasyPaisa', status: 'Completed', ref: 'TXN-3702' },
]

export default function PayoutsPage() {
  const [showModal, setShowModal] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'jazzcash' | 'easypaisa'>('jazzcash')

  const grossSales = 284500
  const platformFee = Math.round(grossSales * 0.05)
  const netEarnings = grossSales - platformFee
  const availableToWithdraw = 47850

  return (
    <>
      <DashboardHeader title="Payouts" />

      <div className="p-6">
        {/* EARNINGS SUMMARY */}
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 mb-6">
          <h2 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510] mb-6">
            Earnings Summary
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div>
              <p className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.15em] text-[#9C8E80] mb-2">
                Gross Sales
              </p>
              <p className="font-[family-name:var(--font-display)] font-bold text-[32px] text-[#C8963A] leading-none">
                PKR {grossSales.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.15em] text-[#9C8E80] mb-2">
                Platform Fee (5%)
              </p>
              <p className="font-[family-name:var(--font-display)] font-bold text-[32px] text-[#6B5E4E] leading-none">
                PKR {platformFee.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.15em] text-[#9C8E80] mb-2">
                Net Earnings
              </p>
              <p className="font-[family-name:var(--font-display)] font-bold text-[32px] text-[#0D0B08] leading-none">
                PKR {netEarnings.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.15em] text-[#9C8E80] mb-2">
                Available to Withdraw
              </p>
              <p className="font-[family-name:var(--font-display)] font-bold text-[32px] text-[#2D7A4F] leading-none">
                PKR {availableToWithdraw.toLocaleString()}
              </p>
            </div>
          </div>
          <Button variant="primary" onClick={() => setShowModal(true)}>
            Request Payout
          </Button>
        </div>

        {/* PAYOUT HISTORY */}
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5">
          <h2 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510] mb-6">
            Payout History
          </h2>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#DDD4C4]">
                  {['Date', 'Amount', 'Method', 'Status', 'Reference'].map((h) => (
                    <th
                      key={h}
                      className="pb-3 font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-[#9C8E80] pr-6"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payoutHistory.map((payout) => (
                  <tr key={payout.ref} className="border-b border-[#DDD4C4]/50 last:border-0">
                    <td className="py-3 pr-6 font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">
                      {payout.date}
                    </td>
                    <td className="py-3 pr-6 font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510]">
                      PKR {payout.amount.toLocaleString()}
                    </td>
                    <td className="py-3 pr-6">
                      <Badge variant={payout.method === 'JazzCash' ? 'bestSeller' : 'trending'}>
                        {payout.method}
                      </Badge>
                    </td>
                    <td className="py-3 pr-6">
                      <Badge variant="inStock">{payout.status}</Badge>
                    </td>
                    <td className="py-3 font-[family-name:var(--font-heading)] font-semibold text-[12px] text-[#9C8E80]">
                      {payout.ref}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Layout */}
          <div className="md:hidden space-y-4">
            {payoutHistory.map((payout) => (
              <div key={payout.ref} className="border border-[#DDD4C4] rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-[family-name:var(--font-body)] text-[12px] text-[#6B5E4E]">{payout.date}</span>
                  <Badge variant="inStock">{payout.status}</Badge>
                </div>
                <p className="font-[family-name:var(--font-heading)] font-semibold text-[16px] text-[#1A1510] mb-1">
                  PKR {payout.amount.toLocaleString()}
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant={payout.method === 'JazzCash' ? 'bestSeller' : 'trending'}>{payout.method}</Badge>
                  <span className="font-[family-name:var(--font-heading)] text-[11px] text-[#9C8E80]">{payout.ref}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PAYOUT REQUEST MODAL */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Request Payout">
        <div className="space-y-6">
          <div className="bg-[#EBF5EF] border border-[#2D7A4F]/20 rounded-lg p-4 text-center">
            <p className="font-[family-name:var(--font-body)] text-[14px] text-[#2D7A4F]">
              Available: <span className="font-bold">PKR {availableToWithdraw.toLocaleString()}</span>
            </p>
          </div>

          <div>
            <label className="block mb-2 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
              Payment Method
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setPaymentMethod('jazzcash')}
                className={`h-[48px] rounded-[4px] border font-[family-name:var(--font-heading)] font-semibold text-[13px] transition-all ${
                  paymentMethod === 'jazzcash'
                    ? 'border-[#C8963A] bg-[#FDF5E6] text-[#C8963A] ring-1 ring-[#C8963A]'
                    : 'border-[#DDD4C4] text-[#6B5E4E] hover:border-[#C8963A]'
                }`}
              >
                JazzCash
              </button>
              <button
                onClick={() => setPaymentMethod('easypaisa')}
                className={`h-[48px] rounded-[4px] border font-[family-name:var(--font-heading)] font-semibold text-[13px] transition-all ${
                  paymentMethod === 'easypaisa'
                    ? 'border-[#C8963A] bg-[#FDF5E6] text-[#C8963A] ring-1 ring-[#C8963A]'
                    : 'border-[#DDD4C4] text-[#6B5E4E] hover:border-[#C8963A]'
                }`}
              >
                EasyPaisa
              </button>
            </div>
          </div>

          <div>
            <label className="block mb-2 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
              Amount
            </label>
            <input
              type="text"
              readOnly
              value={`PKR ${availableToWithdraw.toLocaleString()}`}
              className="w-full h-[48px] px-4 rounded-[4px] bg-[#EFE9DE] border border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] font-semibold cursor-not-allowed"
            />
          </div>

          <Button
            variant="primary"
            className="w-full"
            onClick={() => setShowModal(false)}
          >
            Confirm Payout Request
          </Button>

          <p className="font-[family-name:var(--font-body)] text-[12px] text-[#6B5E4E] text-center">
            Min payout PKR 1,000 · Processed in 3-5 days
          </p>
        </div>
      </Modal>
    </>
  )
}
