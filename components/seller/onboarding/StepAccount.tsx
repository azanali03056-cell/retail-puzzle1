'use client'

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

interface StepAccountProps {
  onNext: () => void;
  isSignedIn: boolean;
  userEmail?: string;
  userName?: string;
}

export function StepAccount({ onNext, isSignedIn, userEmail, userName }: StepAccountProps) {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // eslint-disable-next-line react-hooks/incompatible-library
  const password = watch('password');

  const onSubmit = () => {
    onNext();
  };

  return (
    <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-6 md:p-8">
      <h2 className="font-[family-name:var(--font-display)] font-medium text-3xl text-[#1A1510] mb-2">
        Create Your Seller Account
      </h2>
      <p className="font-[family-name:var(--font-body)] text-base text-[#6B5E4E] mb-8">
        Join thousands of sellers on Pakistan&apos;s premium marketplace
      </p>

      {isSignedIn ? (
        <div className="space-y-6">
          <div className="flex items-center gap-4 bg-[#F8F4EE] p-4 rounded-lg border border-[#DDD4C4]">
            <div className="w-12 h-12 bg-[#0D0B08] text-white rounded-full flex items-center justify-center font-[family-name:var(--font-display)] text-xl font-medium">
              {userName ? userName.charAt(0).toUpperCase() : userEmail ? userEmail.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <p className="font-[family-name:var(--font-body)] font-medium text-[#1A1510]">{userName || 'Seller'}</p>
              <p className="font-[family-name:var(--font-body)] text-sm text-[#6B5E4E]">{userEmail}</p>
            </div>
          </div>
          <p className="font-[family-name:var(--font-body)] text-[#1A1510]">
            You are signed in as <span className="font-semibold">{userEmail}</span>. Continue to the next step to set up your business details.
          </p>
          <Button onClick={onNext} className="w-full bg-[#C8963A] hover:bg-[#B3832B] text-white h-12 text-sm font-semibold tracking-widest uppercase">
            Continue →
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
              Full Name
            </label>
            <input
              type="text"
              {...register('fullName', { required: 'Full name is required', minLength: { value: 2, message: 'Minimum 2 characters' } })}
              className={`w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border font-[family-name:var(--font-body)] transition-all duration-200 outline-none ${errors.fullName ? 'border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]' : 'border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'}`}
              placeholder="e.g. Ali Khan"
            />
            {errors.fullName && <p className="mt-1 text-xs text-[#C43B3B]">{errors.fullName.message as string}</p>}
          </div>

          <div>
            <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
              Email Address
            </label>
            <input
              type="email"
              {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' } })}
              className={`w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border font-[family-name:var(--font-body)] transition-all duration-200 outline-none ${errors.email ? 'border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]' : 'border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'}`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-1 text-xs text-[#C43B3B]">{errors.email.message as string}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Minimum 8 characters' } })}
                  className={`w-full h-[48px] pl-4 pr-10 rounded-[4px] bg-[#FDFAF6] border font-[family-name:var(--font-body)] transition-all duration-200 outline-none ${errors.password ? 'border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]' : 'border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'}`}
                  placeholder="Min 8 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9C8E80] hover:text-[#1A1510]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-[#C43B3B]">{errors.password.message as string}</p>}
            </div>

            <div>
              <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  {...register('confirmPassword', { 
                    required: 'Please confirm password',
                    validate: value => value === password || 'Passwords do not match'
                  })}
                  className={`w-full h-[48px] pl-4 pr-10 rounded-[4px] bg-[#FDFAF6] border font-[family-name:var(--font-body)] transition-all duration-200 outline-none ${errors.confirmPassword ? 'border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]' : 'border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'}`}
                  placeholder="Confirm password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9C8E80] hover:text-[#1A1510]"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1 text-xs text-[#C43B3B]">{errors.confirmPassword.message as string}</p>}
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                {...register('agreement', { required: 'You must agree to continue' })}
                className="mt-1 w-4 h-4 rounded border-[#DDD4C4] text-[#C8963A] focus:ring-[#C8963A]"
              />
              <div className="font-[family-name:var(--font-body)] text-sm text-[#6B5E4E] leading-relaxed">
                By creating an account, you agree to our{' '}
                <Link href="#" className="text-[#C8963A] hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link href="#" className="text-[#C8963A] hover:underline">Privacy Policy</Link>.
                <p className="mt-1 font-semibold text-[#1A1510]">
                  I understand that Retail Puzzle charges a 5% commission on completed sales.
                </p>
                {errors.agreement && <p className="mt-1 text-xs text-[#C43B3B]">{errors.agreement.message as string}</p>}
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Button type="submit" className="w-full bg-[#C8963A] hover:bg-[#B3832B] text-white h-12 text-sm font-semibold tracking-widest uppercase">
              Create Account & Continue →
            </Button>
          </div>
          
          <p className="text-center font-[family-name:var(--font-body)] text-sm text-[#6B5E4E] pt-2">
            Already have an account?{' '}
            <Link href="/auth/sign-in" className="text-[#C8963A] hover:underline font-semibold">
              Sign In
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}
