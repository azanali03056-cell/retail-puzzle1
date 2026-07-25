'use client'

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';

export interface BusinessData {
  storeName: string;
  category: string;
  city: string;
  province: string;
  phone: string;
}

interface StepBusinessProps {
  onNext: (data: BusinessData) => void;
  onBack: () => void;
  defaultValues?: Partial<BusinessData>;
}

const CATEGORY_OPTIONS = [
  { value: 'fashion', label: 'Fashion' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'beauty', label: 'Beauty' },
  { value: 'home-lifestyle', label: 'Home & Lifestyle' },
  { value: 'jewelry', label: 'Jewelry' },
];

const PROVINCE_OPTIONS = [
  { value: 'punjab', label: 'Punjab' },
  { value: 'sindh', label: 'Sindh' },
  { value: 'kpk', label: 'KPK' },
  { value: 'balochistan', label: 'Balochistan' },
  { value: 'ict', label: 'Islamabad (ICT)' },
  { value: 'ajk', label: 'Azad Kashmir' },
  { value: 'gb', label: 'Gilgit-Baltistan' },
];

export function StepBusiness({ onNext, onBack, defaultValues }: StepBusinessProps) {
  const { register, handleSubmit, control, formState: { errors }, watch } = useForm<BusinessData>({
    defaultValues: defaultValues || {}
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const storeName = watch('storeName');
  const slug = storeName ? storeName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') : '[store-name-slug]';

  return (
    <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-6 md:p-8">
      <h2 className="font-[family-name:var(--font-display)] font-medium text-3xl text-[#1A1510] mb-8">
        Tell Us About Your Business
      </h2>

      <form onSubmit={handleSubmit(onNext)} className="space-y-6">
        <div>
          <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
            Store Name
          </label>
          <input
            type="text"
            {...register('storeName', { 
              required: 'Store name is required', 
              minLength: { value: 3, message: 'Minimum 3 characters' },
              maxLength: { value: 50, message: 'Maximum 50 characters' }
            })}
            className={`w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border font-[family-name:var(--font-body)] transition-all duration-200 outline-none ${errors.storeName ? 'border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]' : 'border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'}`}
            placeholder="e.g. Origins PK, Khaadi Boutique"
          />
          {errors.storeName && <p className="mt-1 text-xs text-[#C43B3B]">{errors.storeName.message}</p>}
          <p className="mt-1.5 font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">
            This will be your public store URL: retailpuzzle.pk/store/{slug}
          </p>
        </div>

        <div>
          <Controller
            name="category"
            control={control}
            rules={{ required: 'Please select a primary category' }}
            render={({ field }) => (
              <Select
                label="Primary Category"
                options={CATEGORY_OPTIONS}
                value={field.value}
                onChange={field.onChange}
                error={errors.category?.message}
                placeholder="Select category"
              />
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
              City
            </label>
            <input
              type="text"
              {...register('city', { required: 'City is required' })}
              className={`w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border font-[family-name:var(--font-body)] transition-all duration-200 outline-none ${errors.city ? 'border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]' : 'border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'}`}
              placeholder="e.g. Karachi, Lahore, Islamabad"
            />
            {errors.city && <p className="mt-1 text-xs text-[#C43B3B]">{errors.city.message}</p>}
          </div>

          <div>
            <Controller
              name="province"
              control={control}
              rules={{ required: 'Please select a province' }}
              render={({ field }) => (
                <Select
                  label="Province"
                  options={PROVINCE_OPTIONS}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.province?.message}
                  placeholder="Select province"
                />
              )}
            />
          </div>
        </div>

        <div>
          <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
            Business Phone
          </label>
          <input
            type="tel"
            {...register('phone', { 
              required: 'Phone number is required',
              pattern: { value: /^03\d{9}$/, message: 'Must start with 03 and be 11 digits long' }
            })}
            className={`w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border font-[family-name:var(--font-body)] transition-all duration-200 outline-none ${errors.phone ? 'border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]' : 'border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'}`}
            placeholder="03XX XXXXXXX"
          />
          {errors.phone && <p className="mt-1 text-xs text-[#C43B3B]">{errors.phone.message}</p>}
        </div>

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
