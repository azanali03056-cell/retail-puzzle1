'use client'

import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface SEOSectionProps {
  metaTitle: string
  metaDescription: string
  slug: string
  onChange: (field: string, value: string) => void
}

export function SEOSection({ metaTitle, metaDescription, slug, onChange }: SEOSectionProps) {
  const [isOpen, setIsOpen] = useState(false)

  const titleLength = metaTitle.length
  const titleColor = titleLength <= 50 ? 'text-[#2D7A4F]' : titleLength <= 60 ? 'text-[#B8860B]' : 'text-[#C43B3B]'
  const titleText = titleLength <= 50 ? 'Good' : titleLength <= 60 ? 'Fair' : 'Too long'

  const descLength = metaDescription.length
  const descColor = descLength <= 120 ? 'text-[#2D7A4F]' : descLength <= 160 ? 'text-[#B8860B]' : 'text-[#C43B3B]'
  
  return (
    <section className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl mb-4 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 bg-[#FDFAF6] hover:bg-[#FDF5E6] transition-colors"
      >
        <div className="flex items-center gap-4">
          <span className="font-[family-name:var(--font-display)] font-bold text-[48px] text-[#DDD4C4] leading-none block">
            06
          </span>
          <div className="text-left">
            <h2 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-[#1A1510] mt-1">
              Advanced — Search Engine Optimization
            </h2>
          </div>
        </div>
        {isOpen ? <ChevronUp size={24} className="text-[#6B5E4E]" /> : <ChevronDown size={24} className="text-[#6B5E4E]" />}
      </button>

      {isOpen && (
        <div className="p-6 pt-0 border-t border-[#DDD4C4]">
          <div className="mb-6 mt-4">
            <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
              SEO TITLE
            </label>
            <input
              type="text"
              value={metaTitle}
              onChange={(e) => onChange('metaTitle', e.target.value)}
              className="w-full h-[48px] px-4 rounded-[4px] bg-white border border-[1.5px] border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] transition-all duration-200 outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]"
            />
            <div className="flex items-center justify-between mt-1.5">
              <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">
                Shown in Google search results as the page title
              </p>
              <span className={`font-[family-name:var(--font-body)] text-[12px] ${titleColor}`}>
                {titleLength} characters — {titleText}
              </span>
            </div>
          </div>

          <div className="mb-6">
            <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
              SEO DESCRIPTION
            </label>
            <textarea
              rows={3}
              value={metaDescription}
              onChange={(e) => onChange('metaDescription', e.target.value)}
              className="w-full bg-white border border-[1.5px] border-[#DDD4C4] rounded-[4px] p-4 font-[family-name:var(--font-body)] text-[14px] text-[#1A1510] transition-all duration-200 outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]"
            />
            <div className="flex items-center justify-between mt-1.5">
              <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">
                Shown in Google search results below the title
              </p>
              <span className={`font-[family-name:var(--font-body)] text-[12px] ${descColor}`}>
                {descLength} characters
              </span>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
              Google Preview
            </label>
            <div className="bg-white border border-[#DDD4C4] rounded-lg p-4 font-sans">
              <div className="text-[12px] text-[#202124] mb-1 truncate">
                retailpuzzle.pk › products › {slug || 'product-slug'}
              </div>
              <div className="text-[18px] text-[#1a0dab] truncate hover:underline cursor-pointer">
                {metaTitle || 'Product Title — Retail Puzzle'}
              </div>
              <div className="text-[14px] text-[#4d5156] mt-1 line-clamp-2">
                {metaDescription || 'Detailed product description will appear here in search results. Make it compelling to attract buyers.'}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
