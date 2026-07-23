'use client'

import React, { useState } from 'react'
import { Toggle } from '@/components/ui/Toggle'
import { Button } from '@/components/ui/Button'
import { X } from 'lucide-react'

export interface Variant {
  id: string
  name: string // e.g. "M / Red"
  size?: string
  color?: string
  material?: string
  stock: number
  priceModifier: number
}

interface VariantsSectionProps {
  variants: Variant[]
  onChange: (variants: Variant[]) => void
}

export function VariantsSection({ variants, onChange }: VariantsSectionProps) {
  const [hasVariants, setHasVariants] = useState(variants.length > 0)
  
  // Single stock tracking for non-variant products
  const [singleStock, setSingleStock] = useState('0')

  const [activeTypes, setActiveTypes] = useState({
    size: false,
    color: false,
    material: false
  })
  
  const [values, setValues] = useState({
    size: '',
    color: '',
    material: ''
  })

  const toggleType = (type: keyof typeof activeTypes) => {
    setActiveTypes(prev => ({ ...prev, [type]: !prev[type] }))
  }

  const generateCombinations = () => {
    const parse = (val: string): (string | undefined)[] => val.split(',').map(s => s.trim()).filter(Boolean)
    const sizes: (string | undefined)[] = activeTypes.size ? parse(values.size) : [undefined]
    const colors: (string | undefined)[] = activeTypes.color ? parse(values.color) : [undefined]
    const materials: (string | undefined)[] = activeTypes.material ? parse(values.material) : [undefined]

    if (sizes.length === 0) sizes.push(undefined)
    if (colors.length === 0) colors.push(undefined)
    if (materials.length === 0) materials.push(undefined)

    const newVariants: Variant[] = []

    sizes.forEach(size => {
      colors.forEach(color => {
        materials.forEach(material => {
          if (!size && !color && !material) return
          
          const parts = [size, color, material].filter(Boolean)
          const name = parts.join(' / ')
          
          // Check if it already exists
          if (!variants.some(v => v.name === name)) {
            newVariants.push({
              id: Math.random().toString(36).substring(2, 9),
              name,
              size,
              color,
              material,
              stock: 0,
              priceModifier: 0
            })
          }
        })
      })
    })

    if (newVariants.length > 0) {
      onChange([...variants, ...newVariants])
    }
  }

  const removeVariant = (id: string) => {
    onChange(variants.filter(v => v.id !== id))
  }

  const updateVariant = (id: string, field: 'stock' | 'priceModifier', value: string) => {
    const num = parseFloat(value) || 0
    onChange(variants.map(v => v.id === id ? { ...v, [field]: num } : v))
  }

  return (
    <section className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 mb-4">
      <div className="mb-6">
        <span className="font-[family-name:var(--font-display)] font-bold text-[48px] text-[#DDD4C4] leading-none block">
          05
        </span>
        <h2 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-[#1A1510] mt-1">
          Variants
        </h2>
        <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] mt-1 mb-4">
          Does this product have different sizes, colors, or materials?
        </p>
        <Toggle 
          checked={hasVariants} 
          onChange={setHasVariants} 
          label="Add Variants" 
        />
      </div>

      {!hasVariants ? (
        <div className="w-full md:w-1/3">
          <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
            Stock Quantity
          </label>
          <input
            type="number"
            min="0"
            value={singleStock}
            onChange={(e) => setSingleStock(e.target.value)}
            className="w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border border-[1.5px] border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] transition-all duration-200 outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]"
          />
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3">
            {(['size', 'color', 'material'] as const).map(type => (
              <button
                key={type}
                onClick={() => toggleType(type)}
                className={`px-4 py-2 rounded-full border text-[13px] font-[family-name:var(--font-heading)] font-semibold uppercase tracking-wider transition-colors ${
                  activeTypes[type] 
                    ? 'border-[#C8963A] bg-[#FDF5E6] text-[#C8963A]' 
                    : 'border-[#DDD4C4] text-[#6B5E4E] hover:border-[#C8963A]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {activeTypes.size && (
              <div>
                <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
                  Size Values
                </label>
                <input
                  type="text"
                  value={values.size}
                  onChange={(e) => setValues(prev => ({...prev, size: e.target.value}))}
                  placeholder="XS, S, M, L, XL, XXL"
                  className="w-full h-[48px] px-4 rounded-[4px] bg-white border border-[1.5px] border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] placeholder:text-[#9C8E80] transition-all duration-200 outline-none focus:border-[#C8963A]"
                />
              </div>
            )}
            {activeTypes.color && (
              <div>
                <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
                  Color Values
                </label>
                <input
                  type="text"
                  value={values.color}
                  onChange={(e) => setValues(prev => ({...prev, color: e.target.value}))}
                  placeholder="Red, Blue, Green"
                  className="w-full h-[48px] px-4 rounded-[4px] bg-white border border-[1.5px] border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] placeholder:text-[#9C8E80] transition-all duration-200 outline-none focus:border-[#C8963A]"
                />
              </div>
            )}
            {activeTypes.material && (
              <div>
                <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
                  Material Values
                </label>
                <input
                  type="text"
                  value={values.material}
                  onChange={(e) => setValues(prev => ({...prev, material: e.target.value}))}
                  placeholder="Cotton, Silk, Polyester"
                  className="w-full h-[48px] px-4 rounded-[4px] bg-white border border-[1.5px] border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] placeholder:text-[#9C8E80] transition-all duration-200 outline-none focus:border-[#C8963A]"
                />
              </div>
            )}

            {(activeTypes.size || activeTypes.color || activeTypes.material) && (
              <Button variant="outline" onClick={generateCombinations}>
                Add Variant Combination
              </Button>
            )}
          </div>

          {variants.length > 0 && (
            <div className="mt-6 border border-[#DDD4C4] rounded-lg overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#EFE9DE]">
                  <tr>
                    <th className="p-3 font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-wider text-[#6B5E4E]">Variant</th>
                    <th className="p-3 font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-wider text-[#6B5E4E] w-32">Stock</th>
                    <th className="p-3 font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-wider text-[#6B5E4E] w-40">Price Adj.</th>
                    <th className="p-3 font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-wider text-[#6B5E4E] w-12"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDD4C4] bg-white">
                  {variants.map((v) => (
                    <tr key={v.id}>
                      <td className="p-3 font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
                        {v.name}
                      </td>
                      <td className="p-2">
                        <input
                          type="number"
                          min="0"
                          value={v.stock}
                          onChange={(e) => updateVariant(v.id, 'stock', e.target.value)}
                          className="w-full h-9 px-2 rounded bg-white border border-[#DDD4C4] text-[13px] outline-none focus:border-[#C8963A]"
                        />
                      </td>
                      <td className="p-2">
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[12px] text-[#9C8E80]">±</span>
                          <input
                            type="number"
                            value={v.priceModifier}
                            onChange={(e) => updateVariant(v.id, 'priceModifier', e.target.value)}
                            className="w-full h-9 pl-6 pr-2 rounded bg-white border border-[#DDD4C4] text-[13px] outline-none focus:border-[#C8963A]"
                          />
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => removeVariant(v.id)}
                          className="text-[#C43B3B] hover:bg-[#FDEAEA] p-1.5 rounded-full transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
