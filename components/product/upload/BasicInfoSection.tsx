'use client'

import React from 'react'
import { Select } from '@/components/ui/Select'

const CATEGORIES = [
  { value: 'fashion', label: 'Fashion' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'beauty', label: 'Beauty' },
  { value: 'home', label: 'Home & Lifestyle' },
  { value: 'jewelry', label: 'Jewelry' },
]

const SUBCATEGORIES: Record<string, { value: string; label: string }[]> = {
  fashion: [
    { value: 'clothing', label: 'Clothing' },
    { value: 'shoes', label: 'Shoes' },
    { value: 'bags', label: 'Bags' },
    { value: 'accessories', label: 'Accessories' },
    { value: 'jewelry', label: 'Jewelry' },
  ],
  electronics: [
    { value: 'phones', label: 'Phones' },
    { value: 'laptops', label: 'Laptops' },
    { value: 'audio', label: 'Audio' },
    { value: 'cameras', label: 'Cameras' },
    { value: 'accessories', label: 'Accessories' },
  ],
  beauty: [
    { value: 'skincare', label: 'Skincare' },
    { value: 'makeup', label: 'Makeup' },
    { value: 'haircare', label: 'Haircare' },
    { value: 'fragrance', label: 'Fragrance' },
    { value: 'tools', label: 'Tools' },
  ],
  home: [
    { value: 'furniture', label: 'Furniture' },
    { value: 'kitchen', label: 'Kitchen' },
    { value: 'decor', label: 'Decor' },
    { value: 'bedding', label: 'Bedding' },
    { value: 'lighting', label: 'Lighting' },
  ],
  jewelry: [
    { value: 'rings', label: 'Rings' },
    { value: 'necklaces', label: 'Necklaces' },
    { value: 'earrings', label: 'Earrings' },
    { value: 'bracelets', label: 'Bracelets' },
    { value: 'sets', label: 'Sets' },
  ],
}

interface BasicInfoSectionProps {
  formData: {
    title: string
    slug: string
    category: string
    subcategory: string
  }
  onChange: (field: string, value: string) => void
}

export function BasicInfoSection({ formData, onChange }: BasicInfoSectionProps) {
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value.slice(0, 100)
    onChange('title', title)
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
    onChange('slug', slug)
  }

  const handleCategoryChange = (value: string) => {
    onChange('category', value)
    onChange('subcategory', '')
  }

  return (
    <section className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 mb-4">
      <div className="mb-6">
        <span className="font-[family-name:var(--font-display)] font-bold text-[48px] text-[#DDD4C4] leading-none block">
          01
        </span>
        <h2 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-[#1A1510] mt-1">
          Basic Information
        </h2>
        <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] mt-1">
          The fundamentals buyers see first.
        </p>
      </div>

      {/* Product Title */}
      <div className="mb-5">
        <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
          Product Title <span className="text-[#C43B3B]">*</span>
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={handleTitleChange}
          placeholder="e.g. Embroidered Lawn Suit 3-Piece — Summer Collection 2025"
          className="w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border border-[1.5px] border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] placeholder:text-[#6B5E4E] transition-all duration-200 outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]"
        />
        <div className="flex items-center justify-between mt-1.5">
          <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">
            URL: retailpuzzle.pk/products/{formData.slug || '[auto-generated-slug]'}
          </p>
          <span className={`font-[family-name:var(--font-body)] text-[12px] ${formData.title.length > 80 ? 'text-[#B8860B]' : 'text-[#9C8E80]'}`}>
            {formData.title.length}/100
          </span>
        </div>
      </div>

      {/* Category + Subcategory */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
            Category <span className="text-[#C43B3B]">*</span>
          </label>
          <Select
            options={CATEGORIES}
            value={formData.category}
            onChange={handleCategoryChange}
            placeholder="Select a category"
          />
        </div>
        <div>
          <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
            Subcategory <span className="text-[#C43B3B]">*</span>
          </label>
          <Select
            options={formData.category ? (SUBCATEGORIES[formData.category] || []) : []}
            value={formData.subcategory}
            onChange={(value) => onChange('subcategory', value)}
            placeholder={formData.category ? 'Select subcategory' : 'Select category first'}
            disabled={!formData.category}
          />
        </div>
      </div>
    </section>
  )
}
