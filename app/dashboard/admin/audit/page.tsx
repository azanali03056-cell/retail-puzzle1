'use client'

import React, { useState } from 'react'
import { Shield, Activity, User, Download, Search, AlertTriangle, CheckCircle, Settings, Store, ShoppingBag } from 'lucide-react'

// Mock Audit Logs (10 entries for Check 7)
const mockLogs = [
  { id: 'log_1', user: 'Admin System', action: 'system_update', details: 'Updated platform commission rates', timestamp: '2023-11-23T10:45:00', type: 'system' },
  { id: 'log_2', user: 'Zainab (Admin)', action: 'seller_suspended', details: 'Suspended Skechers PK due to policy violation', timestamp: '2023-11-23T09:12:00', type: 'warning' },
  { id: 'log_3', user: 'Ali (Admin)', action: 'payout_approved', details: 'Approved payout PR-102 for Sapphire', timestamp: '2023-11-22T16:30:00', type: 'success' },
  { id: 'log_4', user: 'Ali (Admin)', action: 'product_flagged', details: 'Flagged listing ID #49281', timestamp: '2023-11-22T14:20:00', type: 'warning' },
  { id: 'log_5', user: 'System', action: 'automated_backup', details: 'Daily database snapshot completed', timestamp: '2023-11-22T00:00:00', type: 'system' },
  { id: 'log_6', user: 'Zainab (Admin)', action: 'discount_created', details: 'Created LAUNCH20 discount code', timestamp: '2023-11-21T11:05:00', type: 'success' },
  { id: 'log_7', user: 'Admin System', action: 'content_published', details: 'Updated homepage hero banner', timestamp: '2023-11-20T18:45:00', type: 'success' },
  { id: 'log_8', user: 'Ali (Admin)', action: 'seller_approved', details: 'Approved new seller J. Official', timestamp: '2023-11-19T10:20:00', type: 'success' },
  { id: 'log_9', user: 'System', action: 'failed_login', details: 'Multiple failed logins for support@retail.pk', timestamp: '2023-11-18T22:15:00', type: 'danger' },
  { id: 'log_10', user: 'Zainab (Admin)', action: 'settings_updated', details: 'Changed global timezone settings', timestamp: '2023-11-17T09:00:00', type: 'system' },
]

export default function AdminAuditPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredLogs = mockLogs.filter(log => 
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.details.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getLogIcon = (action: string) => {
    if (action.includes('seller')) return <Store className="w-4 h-4" />
    if (action.includes('payout')) return <Activity className="w-4 h-4" />
    if (action.includes('product')) return <ShoppingBag className="w-4 h-4" />
    if (action.includes('settings') || action.includes('system')) return <Settings className="w-4 h-4" />
    return <Shield className="w-4 h-4" />
  }

  const getTypeStyle = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-[#B8860B]/10 text-[#B8860B]'
      case 'danger': return 'bg-[#C43B3B]/10 text-[#C43B3B]'
      case 'success': return 'bg-[#2D7A4F]/10 text-[#2D7A4F]'
      default: return 'bg-[#6B5E4E]/10 text-[#6B5E4E]'
    }
  }

  const exportCSV = () => {
    const headers = ['ID', 'User', 'Action', 'Details', 'Timestamp']
    const csvContent = [
      headers.join(','),
      ...mockLogs.map(log => 
        [log.id, `"${log.user}"`, log.action, `"${log.details}"`, log.timestamp].join(',')
      )
    ].join('\\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob)
      link.setAttribute('href', url)
      link.setAttribute('download', 'audit_logs_export.csv')
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#1A1510]">Audit Logs</h1>
          <p className="text-[#6B5E4E] mt-1 text-sm">Track all administrative and system actions</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9C8E80]" />
            <input
              type="text"
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-[#DDD4C4] rounded-lg text-sm focus:outline-none focus:border-[#C8963A]"
            />
          </div>
          <button 
            onClick={exportCSV}
            className="px-4 py-2 bg-white border border-[#DDD4C4] rounded-lg text-[#1A1510] text-sm font-medium flex items-center gap-2 hover:bg-[#F8F4EE] transition-colors"
          >
            <Download className="w-4 h-4" />
            Export as CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#DDD4C4] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#F8F4EE] border-b border-[#DDD4C4]">
              <tr>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Timestamp</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">User</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Action</th>
                <th className="px-6 py-4 font-semibold text-[#1A1510]">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD4C4]">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-[#FDFAF6] transition-colors">
                  <td className="px-6 py-4 text-[#6B5E4E] font-medium">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 font-medium text-[#1A1510]">
                      <User className="w-4 h-4 text-[#9C8E80]" />
                      {log.user}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-md ${getTypeStyle(log.type)}`}>
                        {getLogIcon(log.action)}
                      </span>
                      <span className="font-medium text-[#1A1510] capitalize">{log.action.replace('_', ' ')}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#6B5E4E]">
                    {log.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
