'use client'

import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { Upload, ChevronDown, ChevronUp } from 'lucide-react';
import Image from 'next/image';

export interface StoreData {
  description: string;
  logoFile?: File;
  bannerFile?: File;
  instagram?: string;
  whatsapp?: string;
}

interface StepStoreSetupProps {
  onNext: (data: StoreData) => void;
  onBack: () => void;
  defaultValues?: Partial<StoreData>;
}

export function StepStoreSetup({ onNext, onBack, defaultValues }: StepStoreSetupProps) {
  const { register, handleSubmit, formState: { errors }, watch } = useForm<StoreData>({
    defaultValues: defaultValues || {}
  });

  const [logoFile, setLogoFile] = useState<File | undefined>(defaultValues?.logoFile);
  const [bannerFile, setBannerFile] = useState<File | undefined>(defaultValues?.bannerFile);
  const [logoPreview, setLogoPreview] = useState<string | null>(defaultValues?.logoFile ? URL.createObjectURL(defaultValues.logoFile) : null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(defaultValues?.bannerFile ? URL.createObjectURL(defaultValues.bannerFile) : null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [bannerError, setBannerError] = useState<string | null>(null);
  const [showSocials, setShowSocials] = useState(false);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  // eslint-disable-next-line react-hooks/incompatible-library
  const description = watch('description') || '';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'banner') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      if (type === 'logo') setLogoError('File size must be less than 5MB');
      else setBannerError('File size must be less than 5MB');
      return;
    }

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      if (type === 'logo') setLogoError('Only JPG, PNG, or WEBP allowed');
      else setBannerError('Only JPG, PNG, or WEBP allowed');
      return;
    }

    if (type === 'logo') {
      setLogoError(null);
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
    } else {
      setBannerError(null);
      setBannerFile(file);
      setBannerPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = (data: StoreData) => {
    onNext({
      ...data,
      logoFile,
      bannerFile
    });
  };

  return (
    <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-6 md:p-8">
      <h2 className="font-[family-name:var(--font-display)] font-medium text-3xl text-[#1A1510] mb-8">
        Set Up Your Store
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {/* LOGO UPLOAD */}
        <div>
          <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[12px] tracking-[0.15em] text-[#1A1510]">
            Store Logo
          </label>
          <div 
            onClick={() => logoInputRef.current?.click()}
            className="w-[120px] h-[120px] border border-dashed border-[#DDD4C4] rounded-lg bg-[#FDFAF6] cursor-pointer flex flex-col items-center justify-center overflow-hidden hover:border-[#C8963A] transition-colors relative"
          >
            {logoPreview ? (
              <Image src={logoPreview} alt="Logo preview" fill className="object-cover" />
            ) : (
              <>
                <Upload size={24} className="text-[#9C8E80] mb-2" />
                <span className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80]">Upload Logo</span>
              </>
            )}
          </div>
          <input 
            type="file" 
            ref={logoInputRef} 
            onChange={(e) => handleFileChange(e, 'logo')}
            accept="image/jpeg, image/png, image/webp"
            className="hidden" 
          />
          {logoError && <p className="mt-1 text-xs text-[#C43B3B]">{logoError}</p>}
          <p className="mt-1 font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">Optional</p>
        </div>

        {/* BANNER UPLOAD */}
        <div>
          <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[12px] tracking-[0.15em] text-[#1A1510]">
            Store Banner
          </label>
          <div 
            onClick={() => bannerInputRef.current?.click()}
            className="w-full h-[120px] border border-dashed border-[#DDD4C4] rounded-lg bg-[#FDFAF6] cursor-pointer flex flex-col items-center justify-center overflow-hidden hover:border-[#C8963A] transition-colors relative"
          >
            {bannerPreview ? (
              <Image src={bannerPreview} alt="Banner preview" fill className="object-cover" />
            ) : (
              <>
                <Upload size={24} className="text-[#9C8E80] mb-2" />
                <span className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80]">Upload Banner (recommended: 1200x400px)</span>
              </>
            )}
          </div>
          <input 
            type="file" 
            ref={bannerInputRef} 
            onChange={(e) => handleFileChange(e, 'banner')}
            accept="image/jpeg, image/png, image/webp"
            className="hidden" 
          />
          {bannerError && <p className="mt-1 text-xs text-[#C43B3B]">{bannerError}</p>}
          <p className="mt-1 font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">Optional</p>
        </div>

        {/* STORE DESCRIPTION */}
        <div>
          <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[12px] tracking-[0.15em] text-[#1A1510]">
            About Your Store
          </label>
          <textarea
            {...register('description', { 
              required: 'Store description is required',
              minLength: { value: 20, message: 'Minimum 20 characters' },
              maxLength: { value: 500, message: 'Maximum 500 characters' }
            })}
            className={`w-full min-h-[120px] p-4 rounded-[4px] bg-[#FDFAF6] border font-[family-name:var(--font-body)] transition-all duration-200 outline-none resize-y ${errors.description ? 'border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]' : 'border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'}`}
            placeholder="Tell buyers what makes your store special..."
          />
          <div className="flex justify-between items-start mt-1">
            <div className="flex-1">
              {errors.description && <p className="text-xs text-[#C43B3B]">{errors.description.message}</p>}
            </div>
            <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] shrink-0 text-right">
              {description.length}/500
            </p>
          </div>
        </div>

        {/* SOCIAL LINKS */}
        <div className="border border-[#DDD4C4] rounded-lg overflow-hidden">
          <button 
            type="button"
            onClick={() => setShowSocials(!showSocials)}
            className="w-full flex items-center justify-between p-4 bg-[#F8F4EE] hover:bg-[#EFE9DE] transition-colors"
          >
            <span className="font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510]">
              Add Social Links (Optional)
            </span>
            {showSocials ? <ChevronUp size={20} className="text-[#6B5E4E]" /> : <ChevronDown size={20} className="text-[#6B5E4E]" />}
          </button>
          
          {showSocials && (
            <div className="p-4 bg-[#FDFAF6] border-t border-[#DDD4C4] space-y-4">
              <div>
                <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
                  Instagram
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-4 rounded-l-[4px] border border-r-0 border-[#DDD4C4] bg-[#EFE9DE] text-[#6B5E4E] text-sm">
                    @
                  </span>
                  <input
                    type="text"
                    {...register('instagram')}
                    className="w-full h-[48px] px-4 rounded-r-[4px] bg-[#FDFAF6] border border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] font-[family-name:var(--font-body)] transition-all duration-200 outline-none"
                    placeholder="username"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
                  WhatsApp
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-4 rounded-l-[4px] border border-r-0 border-[#DDD4C4] bg-[#EFE9DE] text-[#6B5E4E] text-sm">
                    +92
                  </span>
                  <input
                    type="tel"
                    {...register('whatsapp')}
                    className="w-full h-[48px] px-4 rounded-r-[4px] bg-[#FDFAF6] border border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] font-[family-name:var(--font-body)] transition-all duration-200 outline-none"
                    placeholder="3XX XXXXXXX"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-[#DDD4C4] mt-8">
          <Button type="button" variant="ghost" onClick={onBack} className="text-[#6B5E4E]">
            ← Back
          </Button>
          <Button type="submit" className="bg-[#C8963A] hover:bg-[#B3832B] text-white px-8">
            Preview & Confirm →
          </Button>
        </div>
      </form>
    </div>
  );
}
