'use client'

import React from 'react'

interface PricingSectionProps {
  formData: {
    price: string
    comparePrice: string
    sku: string
    weight: string
  }
  onChange: (field: string, value: string) => void
}

export function PricingSection({ formData, onChange }: PricingSectionProps) {
  const price = parseFloat(formData.price)
  const comparePrice = parseFloat(formData.comparePrice)
  
  const hasDiscount = !isNaN(price) && !isNaN(comparePrice) && comparePrice > price
  const discountPercent = hasDiscount ? Math.round(((comparePrice - price) / comparePrice) * 100) : 0

  return (
    <section className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 mb-4">
      <div className="mb-6">
        <span className="font-[family-name:var(--font-display)] font-bold text-[48px] text-[#DDD4C4] leading-none block">
          04
        </span>
        <h2 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-[#1A1510] mt-1">
          Pricing & Inventory
        </h2>
        <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] mt-1">
          Set your price and keep track of your stock.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Selling Price */}
        <div>
          <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
            Selling Price (PKR) <span className="text-[#C43B3B]">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-[family-name:var(--font-body)] text-[#9C8E80] text-[14px]">
              PKR
            </span>
            <input
              type="number"
              min="1"
              value={formData.price}
              onChange={(e) => onChange('price', e.target.value)}
              className="w-full h-[48px] pl-12 pr-4 rounded-[4px] bg-[#FDFAF6] border border-[1.5px] border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] transition-all duration-200 outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]"
            />
          </div>
          <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mt-1.5">
            Buyers will see this price
          </p>
        </div>

        {/* Compare At Price */}
        <div>
          <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
            Original Price (PKR)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-[family-name:var(--font-body)] text-[#9C8E80] text-[14px]">
              PKR
            </span>
            <input
              type="number"
              value={formData.comparePrice}
              onChange={(e) => onChange('comparePrice', e.target.value)}
              className="w-full h-[48px] pl-12 pr-4 rounded-[4px] bg-[#FDFAF6] border border-[1.5px] border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] transition-all duration-200 outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]"
            />
          </div>
          <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mt-1.5">
            Shows as strikethrough to display discount
          </p>
        </div>

        {/* SKU */}
        <div>
          <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
            SKU / Product Code
          </label>
          <input
            type="text"
            value={formData.sku}
            onChange={(e) => onChange('sku', e.target.value)}
            placeholder="e.g. KHD-LAWN-001"
            className="w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border border-[1.5px] border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] placeholder:text-[#9C8E80] transition-all duration-200 outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]"
          />
        </div>
      </div>

      {hasDiscount && (
        <div className="mb-6 p-4 bg-[#EBF5EF] border border-[#2D7A4F]/30 rounded-lg flex items-center justify-between">
          <span className="font-[family-name:var(--font-body)] text-[14px] text-[#2D7A4F]">
            Buyers see: PKR {price.toLocaleString()} <span className="line-through opacity-70 ml-1">PKR {comparePrice.toLocaleString()}</span>
          </span>
          <span className="font-[family-name:var(--font-heading)] font-bold text-[12px] text-[#2D7A4F] uppercase bg-white px-2 py-1 rounded">
            {discountPercent}% OFF
          </span>
        </div>
      )}

      {/* Weight */}
      <div className="w-full md:w-1/3">
        <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
          Weight (grams)
        </label>
        <input
          type="number"
          value={formData.weight}
          onChange={(e) => onChange('weight', e.target.value)}
          placeholder="e.g. 350"
          className="w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border border-[1.5px] border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] placeholder:text-[#9C8E80] transition-all duration-200 outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]"
        />
        <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mt-1.5">
          Used for shipping calculations
        </p>
      </div>
    </section>
  )
}
