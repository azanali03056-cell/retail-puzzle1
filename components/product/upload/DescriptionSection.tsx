'use client'

import React from 'react'
import { Sparkles, CheckCircle2, Key } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface DescriptionSectionProps {
  description: string
  onChange: (value: string) => void
  onAiGenerate: () => void
  isGenerating: boolean
  aiSummary: string
  onAiSummaryChange: (value: string) => void
  category: string
  hasGeminiKey: boolean
  onConnectGemini: () => void
}

export function DescriptionSection({
  description,
  onChange,
  onAiGenerate,
  isGenerating,
  aiSummary,
  onAiSummaryChange,
  hasGeminiKey,
  onConnectGemini,
}: DescriptionSectionProps) {
  const wasGenerated = description.length > 50

  return (
    <section className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 mb-4">
      <div className="mb-6">
        <span className="font-[family-name:var(--font-display)] font-bold text-[48px] text-[#DDD4C4] leading-none block">
          02
        </span>
        <h2 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-[#1A1510] mt-1">
          Description
        </h2>
        <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] mt-1">
          Tell buyers what makes this product special.
        </p>
      </div>

      {/* AI GENERATOR PANEL */}
      <div className="bg-[#FDF5E6] border border-[#C8963A]/30 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-[#C8963A]" />
            <span className="font-[family-name:var(--font-heading)] font-semibold text-[13px] text-[#C8963A]">
              AI Description Generator
            </span>
          </div>
          {hasGeminiKey ? (
            <span className="font-[family-name:var(--font-heading)] font-medium text-[10px] uppercase text-[#2D7A4F]">
              ✓ Gemini Connected
            </span>
          ) : (
            <button
              onClick={onConnectGemini}
              className="flex items-center gap-1.5 font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase text-[#C8963A] hover:text-[#DBA84A] transition-colors"
            >
              <Key size={12} />
              Connect Gemini
            </button>
          )}
        </div>

        {!hasGeminiKey ? (
          <div className="text-center py-4">
            <Key size={28} className="text-[#9C8E80] mx-auto mb-2" />
            <p className="font-[family-name:var(--font-body)] text-[13px] text-[#6B5E4E] mb-3">
              Connect your Google Gemini API key to generate professional product descriptions with AI.
            </p>
            <Button variant="outline" size="sm" onClick={onConnectGemini}>
              <Key size={14} className="mr-2" />
              Connect Google Gemini
            </Button>
          </div>
        ) : (
          <>
            <textarea
              value={aiSummary}
              onChange={(e) => onAiSummaryChange(e.target.value)}
              placeholder={`Describe your product briefly in plain words...\nExample: Blue silk kurta, handmade in Lahore, size M, machine washable, includes matching dupatta, premium quality fabric`}
              className="w-full min-h-[80px] bg-white border border-[#DDD4C4] rounded p-3 font-[family-name:var(--font-body)] text-[14px] text-[#1A1510] placeholder:text-[#9C8E80] outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] transition-all duration-200 resize-y"
            />
            <Button
              variant="primary"
              className="w-full mt-3"
              onClick={onAiGenerate}
              isLoading={isGenerating}
              disabled={!aiSummary.trim()}
            >
              {isGenerating ? (
                'Generating your description...'
              ) : (
                <>
                  <Sparkles size={16} className="mr-2" />
                  Generate with AI
                </>
              )}
            </Button>
          </>
        )}

        {wasGenerated && (
          <div className="flex items-center gap-2 mt-3">
            <CheckCircle2 size={16} className="text-[#2D7A4F] shrink-0" />
            <span className="font-[family-name:var(--font-body)] text-[13px] text-[#2D7A4F]">
              AI description generated! Review and edit as needed.
            </span>
          </div>
        )}
      </div>

      {/* RICH TEXT AREA */}
      <div>
        <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#9C8E80]">
          Product Description
        </label>
        <textarea
          value={description}
          onChange={(e) => onChange(e.target.value.slice(0, 2000))}
          placeholder={`Write a detailed product description...\nInclude: materials, care instructions, sizing notes, what makes this product special`}
          className="w-full min-h-[200px] bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-4 font-[family-name:var(--font-body)] text-[16px] text-[#1A1510] leading-[1.7] placeholder:text-[#9C8E80] outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] transition-all duration-200 resize-y"
        />
        <div className="flex justify-end mt-1">
          <span className={`font-[family-name:var(--font-body)] text-[12px] ${description.length > 1800 ? 'text-[#B8860B]' : 'text-[#9C8E80]'}`}>
            {description.length}/2000
          </span>
        </div>
      </div>
    </section>
  )
}
