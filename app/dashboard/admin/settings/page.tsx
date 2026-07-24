'use client'

import React, { useState } from 'react'
import { Save, Shield, Globe, CreditCard, Mail, Key } from 'lucide-react'

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('general')

  const tabs = [
    { id: 'general', name: 'General', icon: Globe },
    { id: 'finance', name: 'Finance & Fees', icon: CreditCard },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'notifications', name: 'Notifications', icon: Mail },
    { id: 'api', name: 'API Keys', icon: Key },
  ]

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#1A1510]">Platform Settings</h1>
          <p className="text-[#6B5E4E] mt-1 text-sm">Configure global marketplace preferences</p>
        </div>
        <button className="px-5 py-2.5 bg-[#C8963A] text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-[#B8860B] transition-colors shadow-sm">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-1">
          {tabs.map(tab => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-[#1A1510] text-[#C8963A]' 
                    : 'text-[#6B5E4E] hover:bg-[#F8F4EE] hover:text-[#1A1510]'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#C8963A]' : 'text-[#9C8E80]'}`} />
                {tab.name}
              </button>
            )
          })}
        </div>

        {/* Settings Content */}
        <div className="flex-1 bg-white rounded-xl border border-[#DDD4C4] shadow-sm p-6 w-full">
          {activeTab === 'general' && (
            <div className="space-y-6">
              <h3 className="font-heading font-semibold text-[#1A1510] text-lg border-b border-[#DDD4C4] pb-4">
                General Settings
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#1A1510] mb-1">Platform Name</label>
                  <input 
                    type="text" 
                    defaultValue="Retail Puzzle"
                    className="w-full max-w-md px-4 py-2 bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg text-sm focus:outline-none focus:border-[#C8963A]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#1A1510] mb-1">Support Email</label>
                  <input 
                    type="email" 
                    defaultValue="support@retailpuzzle.com"
                    className="w-full max-w-md px-4 py-2 bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg text-sm focus:outline-none focus:border-[#C8963A]"
                  />
                </div>

                <div className="pt-4 border-t border-[#DDD4C4]">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-[#C8963A] bg-[#FDFAF6] border-[#DDD4C4] rounded focus:ring-[#C8963A]" />
                    <span className="text-sm font-medium text-[#1A1510]">Enable Maintenance Mode</span>
                  </label>
                  <p className="text-[#6B5E4E] text-xs mt-1 ml-7">
                    When enabled, the public facing site will show a maintenance page. Admins can still log in.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'finance' && (
            <div className="space-y-6">
              <h3 className="font-heading font-semibold text-[#1A1510] text-lg border-b border-[#DDD4C4] pb-4">
                Finance & Fees
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#1A1510] mb-1">Global Commission Rate (%)</label>
                  <input 
                    type="number" 
                    defaultValue="8.5"
                    step="0.1"
                    className="w-full max-w-md px-4 py-2 bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg text-sm focus:outline-none focus:border-[#C8963A]"
                  />
                  <p className="text-[#6B5E4E] text-xs mt-1">Default percentage taken from each sale.</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#1A1510] mb-1">Minimum Payout Amount (Rs.)</label>
                  <input 
                    type="number" 
                    defaultValue="5000"
                    className="w-full max-w-md px-4 py-2 bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg text-sm focus:outline-none focus:border-[#C8963A]"
                  />
                </div>

                <div className="pt-4 border-t border-[#DDD4C4]">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-[#C8963A] bg-[#FDFAF6] border-[#DDD4C4] rounded focus:ring-[#C8963A]" />
                    <span className="text-sm font-medium text-[#1A1510]">Enable Auto-Payouts</span>
                  </label>
                  <p className="text-[#6B5E4E] text-xs mt-1 ml-7">
                    Automatically process seller payouts on the 1st of every month if balance exceeds minimum.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'general' && activeTab !== 'finance' && (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-[#F8F4EE] rounded-full flex items-center justify-center mb-4">
                <Globe className="w-8 h-8 text-[#9C8E80]" />
              </div>
              <h4 className="text-lg font-medium text-[#1A1510]">Settings module coming soon</h4>
              <p className="text-[#6B5E4E] text-sm mt-1 max-w-sm">
                This configuration section is currently under development.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
