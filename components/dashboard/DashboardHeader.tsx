'use client'

import React from 'react'
import Link from 'next/link'
import { Bell } from 'lucide-react'
import { UserButton } from '@clerk/nextjs'

interface DashboardHeaderProps {
  title: string
}

export function DashboardHeader({ title }: DashboardHeaderProps) {
  return (
    <header className="h-[64px] bg-[#FDFAF6] border-b border-[#DDD4C4] sticky top-0 z-20 flex items-center justify-between px-6">
      <div className="flex items-center">
        <h1 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-[#1A1510]">
          {title}
        </h1>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative cursor-pointer">
          <Bell size={20} className="text-[#6B5E4E] hover:text-[#1A1510] transition-colors" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-[#C8963A] rounded-full border border-[#FDFAF6]"></span>
        </div>
        
        <Link 
          href="/store/origins-pk" 
          className="font-[family-name:var(--font-heading)] font-semibold text-[13px] text-[#C8963A] hover:underline"
        >
          View Store →
        </Link>
        
        <div className="hidden sm:block">
          <UserButton appearance={{ elements: { userButtonAvatarBox: "w-8 h-8" } }} />
        </div>
      </div>
    </header>
  )
}
