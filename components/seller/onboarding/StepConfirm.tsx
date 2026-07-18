'use client'

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Rocket } from 'lucide-react';
import Image from 'next/image';
import { BusinessData } from './StepBusiness';
import { PaymentData } from './StepPayment';
import { StoreData } from './StepStoreSetup';

interface StepConfirmProps {
  formData: {
    business: BusinessData;
    payment: PaymentData;
    store: StoreData;
  };
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export function StepConfirm({ formData, onBack, onSubmit, isSubmitting }: StepConfirmProps) {
  const [agreed, setAgreed] = useState(false);

  const { business, payment, store } = formData;
  const logoPreview = store.logoFile ? URL.createObjectURL(store.logoFile) : null;

  return (
    <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-6 md:p-8">
      <h2 className="font-[family-name:var(--font-display)] font-medium text-3xl text-[#1A1510] mb-2">
        Review & Launch Your Store
      </h2>
      <p className="font-[family-name:var(--font-body)] text-base text-[#6B5E4E] mb-8">
        Everything look good? Launch your store and start selling.
      </p>

      <div className="space-y-6 mb-8">
        {/* CARD 1: Business Info */}
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-5 relative">
          <div className="flex justify-between items-start mb-3">
            <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase text-[#9C8E80] tracking-widest">
              BUSINESS DETAILS
            </h3>
            <button type="button" onClick={onBack} className="text-[#C8963A] font-[family-name:var(--font-body)] text-sm hover:underline">
              Edit
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80] mb-1">Store Name</p>
              <p className="font-[family-name:var(--font-body)] text-sm text-[#1A1510] font-medium">{business.storeName}</p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80] mb-1">Category</p>
              <p className="font-[family-name:var(--font-body)] text-sm text-[#1A1510] font-medium capitalize">{business.category}</p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80] mb-1">Location</p>
              <p className="font-[family-name:var(--font-body)] text-sm text-[#1A1510] font-medium">{business.city}, {business.province}</p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80] mb-1">Phone</p>
              <p className="font-[family-name:var(--font-body)] text-sm text-[#1A1510] font-medium">{business.phone}</p>
            </div>
          </div>
        </div>

        {/* CARD 2: Payment */}
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-5">
          <div className="flex justify-between items-start mb-3">
            <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase text-[#9C8E80] tracking-widest">
              PAYMENT ACCOUNTS
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80] mb-1">JazzCash</p>
              <p className="font-[family-name:var(--font-body)] text-sm text-[#1A1510] font-medium">{payment.jazzcash || 'Not added'}</p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80] mb-1">EasyPaisa</p>
              <p className="font-[family-name:var(--font-body)] text-sm text-[#1A1510] font-medium">{payment.easypaisa || 'Not added'}</p>
            </div>
          </div>
        </div>

        {/* CARD 3: Store Profile */}
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-5">
          <div className="flex justify-between items-start mb-3">
            <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase text-[#9C8E80] tracking-widest">
              STORE PROFILE
            </h3>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-lg border border-[#DDD4C4] bg-[#F8F4EE] flex items-center justify-center overflow-hidden shrink-0 relative">
              {logoPreview ? (
                <Image src={logoPreview} alt="Logo" fill className="object-cover" />
              ) : (
                <span className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80] text-center px-1">No logo</span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80] mb-1">Description</p>
              <p className="font-[family-name:var(--font-body)] text-sm text-[#1A1510] leading-relaxed line-clamp-3">
                {store.description.length > 100 ? `${store.description.substring(0, 100)}...` : store.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 mb-6">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1 w-5 h-5 rounded border-[#DDD4C4] text-[#C8963A] focus:ring-[#C8963A]"
        />
        <p className="font-[family-name:var(--font-body)] text-sm text-[#1A1510] leading-relaxed font-medium">
          I confirm all information is accurate and I agree to Retail Puzzle&apos;s Seller Agreement and Terms of Service.
        </p>
      </div>

      {agreed && (
        <div className="bg-[#C8963A] rounded-lg p-4 flex items-center gap-3 mb-6 animate-in fade-in slide-in-from-bottom-2">
          <Rocket size={20} className="text-[#0D0B08] shrink-0" />
          <p className="font-[family-name:var(--font-body)] text-sm text-[#0D0B08] font-medium">
            Your store will go live immediately after submission.
          </p>
        </div>
      )}

      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between border-t border-[#DDD4C4] gap-4">
        <Button type="button" variant="ghost" onClick={onBack} disabled={isSubmitting} className="text-[#6B5E4E] w-full sm:w-auto">
          ← Edit Details
        </Button>
        <Button 
          type="button" 
          onClick={onSubmit} 
          disabled={!agreed || isSubmitting} 
          className="bg-[#C8963A] hover:bg-[#B3832B] text-white px-8 h-[52px] w-full sm:w-auto font-bold tracking-widest uppercase"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Launching...</span>
            </div>
          ) : (
            <>🚀 Launch My Store</>
          )}
        </Button>
      </div>
    </div>
  );
}
