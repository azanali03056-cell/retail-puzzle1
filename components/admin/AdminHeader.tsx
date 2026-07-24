'use client'

import React from 'react'
import { UserButton } from '@clerk/nextjs'
import { Bell } from 'lucide-react'

export function AdminHeader() {
  return (
    <header className="h-16 bg-[#FDFAF6] border-b border-[#DDD4C4] px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="font-heading font-semibold text-[#1A1510]">
        Dashboard
      </div>
      <div className="flex items-center gap-6">
        <button className="relative text-[#6B5E4E] hover:text-[#1A1510] transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C43B3B] text-white text-[10px] flex items-center justify-center rounded-full font-bold">
            3
          </span>
        </button>
        <UserButton />
      </div>
    </header>
  )
}
