'use client'

import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { StepAccount } from '@/components/seller/onboarding/StepAccount';
import { StepBusiness, BusinessData } from '@/components/seller/onboarding/StepBusiness';
import { StepPayment, PaymentData } from '@/components/seller/onboarding/StepPayment';
import { StepStoreSetup, StoreData } from '@/components/seller/onboarding/StepStoreSetup';
import { StepConfirm } from '@/components/seller/onboarding/StepConfirm';

const STEPS = [
  { id: 1, label: 'Account' },
  { id: 2, label: 'Business' },
  { id: 3, label: 'Payment' },
  { id: 4, label: 'Store Setup' },
  { id: 5, label: 'Confirm' }
];

export default function SellerSignupPage() {
  const { user, isLoaded, isSignedIn } = useUser();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [businessData, setBusinessData] = useState<BusinessData>({} as BusinessData);
  const [paymentData, setPaymentData] = useState<PaymentData>({});
  const [storeData, setStoreData] = useState<StoreData>({} as StoreData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoaded) return;
    if (user) {
      const role = user.publicMetadata?.role as string | undefined;
      if (role === 'seller' || role === 'admin') {
        router.replace('/dashboard');
      }
    }
  }, [user, isLoaded, router]);

  const handleNextToBusiness = () => {
    setStep(2);
  };

  const handleNextToPayment = (data: BusinessData) => {
    setBusinessData(data);
    setStep(3);
  };

  const handleNextToStoreSetup = (data: PaymentData) => {
    setPaymentData(data);
    setStep(4);
  };

  const handleNextToConfirm = (data: StoreData) => {
    setStoreData(data);
    setStep(5);
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Send seller welcome email
    fetch('/api/email/welcome-seller', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sellerName: user?.fullName || 'New Seller',
        sellerEmail: user?.primaryEmailAddress?.emailAddress,
        storeName: businessData.storeName,
        dashboardUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard/seller`,
        addProductUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard/seller/products/new`,
      }),
    }).catch(console.error);

    router.push('/dashboard/seller?onboarding=complete');
  };

  return (
    <div className="min-h-screen bg-[#F8F4EE]">
      {/* TOP BAR */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-[#FDFAF6] border-b border-[#DDD4C4] z-50">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <Link href="/" className="font-[family-name:var(--font-display)] font-semibold text-xl tracking-tight">
            <span className="bg-[#0D0B08] text-white px-2 py-0.5 rounded-l-md">Retail</span>
            <span className="text-[#C8963A]">Puzzle</span>
          </Link>
          <div className="flex items-center gap-3 font-[family-name:var(--font-body)] text-sm">
            <span className="text-[#6B5E4E] hidden sm:inline">Already a seller?</span>
            <Link href="/auth/sign-in" className="text-[#C8963A] hover:underline font-semibold">
              Sign In →
            </Link>
          </div>
        </div>
      </div>

      {/* PROGRESS INDICATOR */}
      <div className="sticky top-16 z-40 bg-[#FDFAF6] border-b border-[#DDD4C4] py-6 shadow-sm">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center justify-between relative">
            {STEPS.map((s, idx) => {
              const isCompleted = step > s.id;
              const isActive = step === s.id;
              
              return (
                <div key={s.id} className="relative flex flex-col items-center flex-1">
                  {/* Connecting Line (except for the first item) */}
                  {idx > 0 && (
                    <div className="absolute top-4 left-[-50%] right-[50%] -translate-y-1/2 -z-10">
                      <div className={`h-0.5 w-full ${step >= s.id ? 'bg-[#C8963A]' : 'bg-[#DDD4C4]'}`} />
                    </div>
                  )}
                  
                  {/* Circle */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-[family-name:var(--font-heading)] font-bold text-sm z-10 transition-colors
                    ${isCompleted ? 'bg-[#C8963A] text-white' : isActive ? 'bg-[#0D0B08] text-white' : 'bg-[#FDFAF6] border-2 border-[#DDD4C4] text-[#9C8E80]'}
                  `}>
                    {isCompleted ? <Check size={16} /> : s.id}
                  </div>
                  
                  {/* Label */}
                  <div className={`absolute top-10 font-[family-name:var(--font-heading)] text-[10px] uppercase tracking-widest text-center w-24 hidden md:block transition-colors
                    ${isActive ? 'text-[#1A1510] font-bold' : isCompleted ? 'text-[#C8963A] font-semibold' : 'text-[#9C8E80] font-medium'}
                  `}>
                    {s.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="max-w-3xl mx-auto px-4 pt-12 pb-24 md:pt-16">
        {step === 1 && (
          <div className="mb-12 text-center">
            <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-[#1A1510] mb-4">
              Start Selling on Pakistan&apos;s Premium Marketplace
            </h1>
            <p className="font-[family-name:var(--font-body)] text-lg text-[#6B5E4E] mb-8 max-w-2xl mx-auto">
              Zero upfront fees. Live in 5 minutes. Reach thousands of premium buyers who appreciate authenticity.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-4">
                <div className="font-[family-name:var(--font-display)] text-2xl text-[#C8963A] mb-1">95%</div>
                <div className="font-[family-name:var(--font-heading)] text-xs uppercase tracking-wider text-[#9C8E80]">Payouts</div>
              </div>
              <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-4">
                <div className="font-[family-name:var(--font-display)] text-2xl text-[#C8963A] mb-1">3-5</div>
                <div className="font-[family-name:var(--font-heading)] text-xs uppercase tracking-wider text-[#9C8E80]">Day Payouts</div>
              </div>
              <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-4">
                <div className="font-[family-name:var(--font-display)] text-2xl text-[#C8963A] mb-1">Zero</div>
                <div className="font-[family-name:var(--font-heading)] text-xs uppercase tracking-wider text-[#9C8E80]">Monthly Fees</div>
              </div>
              <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-4">
                <div className="font-[family-name:var(--font-display)] text-2xl text-[#C8963A] mb-1">100%</div>
                <div className="font-[family-name:var(--font-heading)] text-xs uppercase tracking-wider text-[#9C8E80]">Premium</div>
              </div>
            </div>
            <div className="h-px bg-[#DDD4C4] w-full max-w-xl mx-auto mb-12" />
          </div>
        )}
        {step === 1 && (
          <StepAccount 
            onNext={handleNextToBusiness} 
            isSignedIn={!!isSignedIn} 
            userEmail={user?.primaryEmailAddress?.emailAddress}
            userName={user?.fullName || undefined}
          />
        )}
        {step === 2 && (
          <StepBusiness 
            onNext={handleNextToPayment} 
            onBack={handleBack} 
            defaultValues={businessData}
          />
        )}
        {step === 3 && (
          <StepPayment 
            onNext={handleNextToStoreSetup} 
            onBack={handleBack} 
            defaultValues={paymentData}
          />
        )}
        {step === 4 && (
          <StepStoreSetup 
            onNext={handleNextToConfirm} 
            onBack={handleBack} 
            defaultValues={storeData}
          />
        )}
        {step === 5 && (
          <StepConfirm 
            formData={{ business: businessData, payment: paymentData, store: storeData }} 
            onBack={() => setStep(2)} 
            onSubmit={handleSubmit} 
            isSubmitting={isSubmitting}
          />
        )}
      </main>
    </div>
  );
}
