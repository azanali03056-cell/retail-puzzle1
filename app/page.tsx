'use client'

import Link from 'next/link'
import { Show, UserButton } from '@clerk/nextjs'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F4EE] flex flex-col items-center justify-center">

      <h1 className="text-5xl text-[#0D0B08] mb-3 font-serif">
        Retail Puzzle
      </h1>

      <p className="text-sm text-[#C8963A] mb-3 tracking-widest uppercase font-semibold">
        Pakistan Premium Marketplace
      </p>

      <p className="text-base text-[#6B5E4E] mb-10 text-center max-w-md leading-relaxed">
        Discover premium products from verified sellers across Pakistan.
      </p>

      <Show when="signed-out">
        <div className="flex gap-4">
          <Link
            href="/auth/sign-up"
            className="bg-[#C8963A] text-[#0D0B08] px-9 py-3 rounded text-xs font-bold tracking-widest uppercase"
          >
            Start Selling
          </Link>
          <Link
            href="/auth/sign-in"
            className="border border-[#0D0B08] text-[#0D0B08] px-9 py-3 rounded text-xs font-bold tracking-widest uppercase"
          >
            Sign In
          </Link>
        </div>
      </Show>

      <Show when="signed-in">
        <div className="flex flex-col items-center gap-4">
          <UserButton />
          <p className="text-sm text-[#6B5E4E]">You are signed in</p>
          <Link
            href="/dashboard"
            className="bg-[#C8963A] text-[#0D0B08] px-9 py-3 rounded text-xs font-bold tracking-widest uppercase"
          >
            Go to Dashboard
          </Link>
        </div>
      </Show>

    </div>
  )
}