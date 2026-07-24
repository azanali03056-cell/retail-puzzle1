'use client'

import React, { useState } from 'react'
import { Layout, MessageSquare, Image as ImageIcon, Save, MonitorPlay } from 'lucide-react'

export default function AdminContentPage() {
  const [announcement, setAnnouncement] = useState('FLASH SALE: 20% OFF ALL SUMMER ARRIVALS. USE CODE SUMMER20')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-[#1A1510]">Content Management</h1>
        <p className="text-[#6B5E4E] mt-1 text-sm">Manage homepage banners, announcements, and featured categories</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor Settings */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-[#DDD4C4] shadow-sm space-y-6">
            <div>
              <h3 className="font-heading font-semibold text-[#1A1510] flex items-center gap-2 mb-4">
                <MessageSquare className="w-5 h-5 text-[#C8963A]" />
                Announcement Bar
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#1A1510] mb-2">Message Text</label>
                  <textarea 
                    value={announcement}
                    onChange={(e) => setAnnouncement(e.target.value)}
                    className="w-full px-3 py-2 border border-[#DDD4C4] rounded-lg text-sm focus:outline-none focus:border-[#C8963A]"
                    rows={3}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="active" className="rounded text-[#C8963A] focus:ring-[#C8963A]" defaultChecked />
                  <label htmlFor="active" className="text-sm text-[#1A1510]">Show on website</label>
                </div>
              </div>
            </div>

            <hr className="border-[#DDD4C4]" />

            <div>
              <h3 className="font-heading font-semibold text-[#1A1510] flex items-center gap-2 mb-4">
                <ImageIcon className="w-5 h-5 text-[#C8963A]" />
                Hero Banner
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#1A1510] mb-2">Heading</label>
                  <input 
                    type="text" 
                    defaultValue="The Summer Collection"
                    className="w-full px-3 py-2 border border-[#DDD4C4] rounded-lg text-sm focus:outline-none focus:border-[#C8963A]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1510] mb-2">Image URL</label>
                  <input 
                    type="text" 
                    defaultValue="/hero-bg.jpg"
                    className="w-full px-3 py-2 border border-[#DDD4C4] rounded-lg text-sm focus:outline-none focus:border-[#C8963A]"
                  />
                </div>
              </div>
            </div>
          </div>

          <button className="w-full py-3 bg-[#1A1510] text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-[#1A1510]/90 transition-colors shadow-md">
            <Save className="w-4 h-4" />
            Publish Changes
          </button>
        </div>

        {/* Live Preview */}
        <div className="lg:col-span-2">
          <div className="bg-[#1A1510] rounded-xl overflow-hidden shadow-2xl border border-[#333]">
            <div className="bg-[#222] px-4 py-2 border-b border-[#333] flex items-center gap-3">
              <MonitorPlay className="w-4 h-4 text-[#9C8E80]" />
              <span className="text-xs font-medium text-[#9C8E80] tracking-wider uppercase">Live Preview</span>
            </div>
            
            <div className="bg-white min-h-[500px]">
              {/* Preview Announcement Bar */}
              <div className="bg-[#1A1510] text-[#F8F4EE] text-center text-xs py-2 tracking-wide font-medium">
                {announcement}
              </div>
              
              {/* Preview Header */}
              <div className="h-14 border-b flex items-center px-6 justify-between">
                <div className="font-display font-bold text-lg tracking-widest">RETAIL PUZZLE</div>
                <div className="flex gap-4 text-xs font-medium text-[#1A1510]">
                  <span>NEW ARRIVALS</span>
                  <span>BRANDS</span>
                  <span>SALE</span>
                </div>
              </div>

              {/* Preview Hero */}
              <div className="h-64 bg-[#F8F4EE] flex items-center justify-center border-b">
                <div className="text-center">
                  <h2 className="font-display text-4xl mb-2">The Summer Collection</h2>
                  <div className="inline-block px-6 py-2 bg-[#1A1510] text-white text-xs tracking-widest uppercase">Shop Now</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
