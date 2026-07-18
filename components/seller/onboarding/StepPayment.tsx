'use client'

import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { Info } from 'lucide-react';

export interface PaymentData {
  jazzcash?: string;
  easypaisa?: string;
}

interface StepPaymentProps {
  onNext: (data: PaymentData) => void;
  onBack: () => void;
  defaultValues?: Partial<PaymentData>;
}

export function StepPayment({ onNext, onBack, defaultValues }: StepPaymentProps) {
  const { register, handleSubmit, formState: { errors }, watch, setError, clearErrors } = useForm<PaymentData>({
    defaultValues: defaultValues || {}
  });

  const onSubmit = (data: PaymentData) => {
    if (!data.jazzcash && !data.easypaisa) {
      setError('root', { type: 'manual', message: 'Please add at least one payment method' });
      return;
    }
    clearErrors('root');
    onNext(data);
  };

  return (
    <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-6 md:p-8">
      <h2 className="font-[family-name:var(--font-display)] font-medium text-3xl text-[#1A1510] mb-2">
        Set Up Your Payment Account
      </h2>
      <p className="font-[family-name:var(--font-body)] text-base text-[#6B5E4E] mb-8">
        This is where Retail Puzzle will send your earnings after each sale. At least one payment method required.
      </p>

      <div className="bg-[#FDF5E6] border border-[#C8963A]/30 rounded-lg p-4 mb-6 flex items-start gap-3">
        <Info size={16} className="text-[#C8963A] shrink-0 mt-0.5" />
        <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] leading-relaxed">
          Payments are released within 3-5 business days after order delivery confirmation. Minimum payout: PKR 1,000.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* JAZZCASH */}
        <div>
          <label className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-full bg-[#1A1510] text-[#C8963A] flex items-center justify-center font-bold text-xs">J</div>
            <span className="font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510]">JazzCash</span>
          </label>
          <input
            type="tel"
            {...register('jazzcash', {
              pattern: { value: /^03\d{9}$/, message: 'Must start with 03 and be 11 digits long' }
            })}
            className={`w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border font-[family-name:var(--font-body)] transition-all duration-200 outline-none ${errors.jazzcash ? 'border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]' : 'border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'}`}
            placeholder="03XX XXXXXXX"
          />
          {errors.jazzcash && <p className="mt-1 text-xs text-[#C43B3B]">{errors.jazzcash.message}</p>}
        </div>

        {/* EASYPAISA */}
        <div>
          <label className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-full bg-[#2D7A4F] text-white flex items-center justify-center font-bold text-xs">E</div>
            <span className="font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510]">EasyPaisa</span>
          </label>
          <input
            type="tel"
            {...register('easypaisa', {
              pattern: { value: /^03\d{9}$/, message: 'Must start with 03 and be 11 digits long' }
            })}
            className={`w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border font-[family-name:var(--font-body)] transition-all duration-200 outline-none ${errors.easypaisa ? 'border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]' : 'border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'}`}
            placeholder="03XX XXXXXXX"
          />
          {errors.easypaisa && <p className="mt-1 text-xs text-[#C43B3B]">{errors.easypaisa.message}</p>}
        </div>

        {errors.root && (
          <p className="text-center text-[#C43B3B] font-[family-name:var(--font-body)] text-[14px] p-3 bg-[#C43B3B]/10 rounded-md">
            {errors.root.message}
          </p>
        )}

        <div className="pt-4 flex items-center justify-between border-t border-[#DDD4C4] mt-8">
          <Button type="button" variant="ghost" onClick={onBack} className="text-[#6B5E4E]">
            ← Back
          </Button>
          <Button type="submit" className="bg-[#C8963A] hover:bg-[#B3832B] text-white px-8">
            Continue →
          </Button>
        </div>
      </form>
    </div>
  );
}
