'use client'

import React, { useState } from 'react'
import { DollarSign, ArrowUpRight, ArrowDownRight, CreditCard, Building2, CheckCircle, Clock } from 'lucide-react'

// Mock Payout Requests
const initialPayoutRequests = [
  { id: 'PR-101', store: 'Khaadi', amount: 450000, date: '2023-11-20', status: 'pending', method: 'Bank Transfer' },
  { id: 'PR-102', store: 'Sapphire', amount: 125000, date: '2023-11-18', status: 'completed', method: 'JazzCash' },
  { id: 'PR-103', store: 'J.', amount: 89000, date: '2023-11-15', status: 'completed', method: 'Bank Transfer' },
  { id: 'PR-104', store: 'Origins PK', amount: 320000, date: '2023-11-21', status: 'pending', method: 'Bank Transfer' },
]

export default function AdminFinancePage() {
  const [requests, setRequests] = useState(initialPayoutRequests)
  const [confirmPayout, setConfirmPayout] = useState<string | null>(null)

  const handleApprove = (id: string) => {
    setRequests(prev => prev.map(req => req.id === id ? { ...req, status: 'completed' } : req))
    setConfirmPayout(null)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-[#1A1510]">Finance & Payouts</h1>
        <p className="text-[#6B5E4E] mt-1">Manage platform revenue, seller payouts, and fee structures.</p>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#FDFAF6] p-6 rounded-xl border border-[#DDD4C4] shadow-sm">
          <p className="text-[#6B5E4E] text-sm font-medium">Total Platform Revenue (YTD)</p>
          <h3 className="text-2xl font-bold text-[#C8963A] mt-2">Rs. 14,250,000</h3>
          <div className="mt-4 flex items-center gap-1.5 text-sm">
            <ArrowUpRight className="w-4 h-4 text-[#2D7A4F]" />
            <span className="font-medium text-[#2D7A4F]">+18.5%</span>
            <span className="text-[#9C8E80]">vs last year</span>
          </div>
        </div>

        <div className="bg-[#FDFAF6] p-6 rounded-xl border border-[#DDD4C4] shadow-sm">
          <p className="text-[#6B5E4E] text-sm font-medium">Pending Payouts</p>
          <h3 className="text-2xl font-bold text-[#1A1510] mt-2">Rs. 770,000</h3>
          <div className="mt-4 flex items-center gap-1.5 text-sm">
            <Clock className="w-4 h-4 text-[#B8860B]" />
            <span className="font-medium text-[#B8860B]">{requests.filter(r => r.status === 'pending').length} requests</span>
            <span className="text-[#9C8E80]">require attention</span>
          </div>
        </div>

        <div className="bg-[#FDFAF6] p-6 rounded-xl border border-[#DDD4C4] shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[#6B5E4E] text-sm font-medium">Platform Commission Rate</p>
            <h3 className="text-2xl font-bold text-[#1A1510] mt-2">8.5%</h3>
          </div>
          <button className="text-sm font-medium text-[#C8963A] hover:text-[#1A1510] transition-colors text-left mt-4">
            Configure Rates &rarr;
          </button>
        </div>
      </div>

      {/* Payout Requests Table */}
      <div className="bg-white rounded-xl border border-[#DDD4C4] overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[#DDD4C4] flex justify-between items-center bg-[#F8F4EE]">
          <h3 className="font-heading font-semibold text-[#1A1510]">Recent Payout Requests</h3>
          <button className="text-sm font-medium text-[#1A1510] bg-white border border-[#DDD4C4] px-4 py-2 rounded-lg hover:bg-[#FDFAF6]">
            Process All Pending
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="border-b border-[#DDD4C4] bg-[#FDFAF6]">
              <tr>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Request ID</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Store</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Amount</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Method</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Date</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Status</th>
                <th className="px-6 py-4 text-right font-semibold text-[#1A1510]">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD4C4]">
              {requests.map((request) => (
                <tr key={request.id} className="hover:bg-[#FDFAF6] transition-colors">
                  <td className="px-6 py-4 font-medium text-[#1A1510]">{request.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <StoreIcon className="w-4 h-4 text-[#9C8E80]" />
                      <span className="font-medium text-[#1A1510]">{request.store}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-[#2D7A4F]">
                    Rs. {request.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-[#6B5E4E]">
                    <div className="flex items-center gap-1.5">
                      {request.method === 'Bank Transfer' ? <Building2 className="w-4 h-4" /> : <CreditCard className="w-4 h-4" />}
                      {request.method}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#6B5E4E]">
                    {new Date(request.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    {request.status === 'completed' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#2D7A4F]/10 text-[#2D7A4F]">
                        <CheckCircle className="w-3.5 h-3.5" />
                        Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#B8860B]/10 text-[#B8860B]">
                        <Clock className="w-3.5 h-3.5" />
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {request.status === 'pending' ? (
                      <button 
                        onClick={() => setConfirmPayout(request.id)}
                        className="text-sm font-medium text-[#C8963A] hover:text-[#1A1510] transition-colors"
                      >
                        Approve
                      </button>
                    ) : (
                      <span className="text-sm text-[#9C8E80]">Paid</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {confirmPayout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[400px] shadow-2xl border border-[#DDD4C4]">
            <h3 className="font-display text-xl font-bold text-[#1A1510]">Approve Payout</h3>
            <p className="text-[#6B5E4E] mt-2 text-sm">Are you sure you want to approve this payout? The funds will be transferred to the seller&apos;s account.</p>
            <div className="flex gap-3 mt-6 justify-end">
              <button 
                onClick={() => setConfirmPayout(null)} 
                className="px-4 py-2 border border-[#DDD4C4] rounded-lg text-sm font-medium text-[#1A1510] hover:bg-[#F8F4EE]"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleApprove(confirmPayout)} 
                className="px-4 py-2 bg-[#2D7A4F] text-white rounded-lg text-sm font-medium hover:bg-[#2D7A4F]/90"
              >
                Confirm Payout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function StoreIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
      <path d="M2 7h20" />
      <path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7" />
    </svg>
  )
}
