'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useCart } from '@/hooks/useCart'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import {
  Lock, ChevronLeft, Truck, Banknote, ShieldCheck, ChevronDown, ChevronUp,
  Check,
} from 'lucide-react'

const PROVINCES = [
  { value: 'punjab', label: 'Punjab' },
  { value: 'sindh', label: 'Sindh' },
  { value: 'kpk', label: 'Khyber Pakhtunkhwa' },
  { value: 'balochistan', label: 'Balochistan' },
  { value: 'islamabad', label: 'Islamabad Capital Territory' },
  { value: 'ajk', label: 'Azad Jammu & Kashmir' },
  { value: 'gb', label: 'Gilgit-Baltistan' },
]

interface OrderData {
  email: string
  fullName: string
  phone: string
  addressLine1: string
  addressLine2: string
  city: string
  province: string
  postalCode: string
  buyerNotes: string
  paymentMethod: '' | 'jazzcash' | 'easypaisa' | 'cod'
  jazzCashNumber: string
  easyPaisaNumber: string
}

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, clearCart } = useCart()
  const [step, setStep] = useState(1)
  const [isPlacing, setIsPlacing] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const [orderData, setOrderData] = useState<OrderData>({
    email: '',
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    province: '',
    postalCode: '',
    buyerNotes: '',
    paymentMethod: '',
    jazzCashNumber: '',
    easyPaisaNumber: '',
  })

  const formatPrice = (p: number) => `PKR ${p.toLocaleString('en-PK')}`
  const deliveryFee = cart.total > 2000 ? 0 : 150
  const codFee = orderData.paymentMethod === 'cod' ? 50 : 0
  const finalTotal = cart.total + deliveryFee + codFee

  const updateField = (field: keyof OrderData, value: string) => {
    setOrderData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => { const n = { ...prev }; delete n[field]; return n })
    }
  }

  // Validation
  const validateStep1 = () => {
    const e: Record<string, string> = {}
    if (!orderData.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(orderData.email)) e.email = 'Enter a valid email'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateStep2 = () => {
    const e: Record<string, string> = {}
    if (!orderData.fullName.trim()) e.fullName = 'Full name is required'
    if (!orderData.phone.trim()) e.phone = 'Phone number is required'
    else if (!/^03\d{9}$/.test(orderData.phone.replace(/\s/g, ''))) e.phone = 'Enter valid 03XX XXXXXXX format'
    if (!orderData.addressLine1.trim()) e.addressLine1 = 'Address is required'
    else if (orderData.addressLine1.trim().length < 10) e.addressLine1 = 'Address must be at least 10 characters'
    if (!orderData.city.trim()) e.city = 'City is required'
    if (!orderData.province) e.province = 'Province is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateStep3 = () => {
    const e: Record<string, string> = {}
    if (!orderData.paymentMethod) e.paymentMethod = 'Please select a payment method'
    if (orderData.paymentMethod === 'jazzcash' && !orderData.jazzCashNumber.trim()) {
      e.jazzCashNumber = 'JazzCash number is required'
    }
    if (orderData.paymentMethod === 'easypaisa' && !orderData.easyPaisaNumber.trim()) {
      e.easyPaisaNumber = 'EasyPaisa number is required'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2)
    else if (step === 2 && validateStep2()) setStep(3)
  }

  const handleBack = () => {
    setErrors({})
    setStep(prev => Math.max(1, prev - 1))
  }

  const handlePlaceOrder = async () => {
    if (!validateStep3()) return
    setIsPlacing(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    const orderNumber = `LXQ-${Date.now().toString().slice(-8)}`
    
    const orderItems = cart.items.map(i => ({
      title: i.title,
      brand: i.brand,
      quantity: i.quantity,
      price: i.price,
      variant: i.variant,
    }))

    // Send buyer confirmation email
    fetch('/api/email/order-confirmed', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        buyerEmail: orderData.email,
        buyerName: orderData.fullName || 'Valued Customer',
        orderNumber,
        items: orderItems,
        subtotal: cart.total,
        deliveryFee: cart.total > 2000 ? 0 : 150,
        discount: 0,
        total: cart.total + (cart.total > 2000 ? 0 : 150),
        shippingAddress: orderData.addressLine1,
        shippingCity: orderData.city,
        estimatedDelivery: new Date(
          Date.now() + 5 * 24 * 60 * 60 * 1000
        ).toLocaleDateString('en-PK', {
          weekday: 'long', year: 'numeric',
          month: 'long', day: 'numeric'
        }),
        paymentMethod: orderData.paymentMethod,
        trackingUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/orders/track/${orderNumber}`,
      }),
    }).catch(console.error) // Fire and forget — don't block checkout

    clearCart()
    router.push(`/orders/confirmed/${orderNumber}`)
  }

  // Redirect if cart is empty and not placing
  if (cart.items.length === 0 && !isPlacing) {
    return (
      <div className="min-h-screen bg-[#F8F4EE] flex flex-col">
        {/* Checkout header */}
        <div className="bg-[#FDFAF6] border-b border-[#DDD4C4] h-14 flex items-center px-4 md:px-8">
          <Link href="/" className="flex items-center gap-0">
            <span className="font-[family-name:var(--font-display)] font-semibold text-[20px] text-[#1A1510]">Retail</span>
            <span className="font-[family-name:var(--font-display)] font-semibold text-[20px] text-[#C8963A]">Puzzle</span>
          </Link>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <h1 className="font-[family-name:var(--font-display)] font-medium text-[32px] text-[#1A1510]">Your cart is empty</h1>
          <Button onClick={() => router.push('/categories/fashion')}>Shop Now</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8F4EE] flex flex-col">
      {/* Checkout Header */}
      <div className="bg-[#FDFAF6] border-b border-[#DDD4C4] h-14 flex items-center justify-between px-4 md:px-8 shrink-0 sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-0">
          <span className="font-[family-name:var(--font-display)] font-semibold text-[20px] text-[#1A1510]">Retail</span>
          <span className="font-[family-name:var(--font-display)] font-semibold text-[20px] text-[#C8963A]">Puzzle</span>
        </Link>

        {/* Step Indicator */}
        <div className="hidden sm:flex items-center gap-0">
          {[
            { num: 1, label: 'Contact' },
            { num: 2, label: 'Shipping' },
            { num: 3, label: 'Payment' },
          ].map((s, i) => (
            <React.Fragment key={s.num}>
              {i > 0 && (
                <div className={`w-8 h-[2px] ${step > s.num - 1 ? 'bg-[#C8963A]' : 'bg-[#DDD4C4]'}`} />
              )}
              <div className="flex items-center gap-1.5">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-colors
                  ${step > s.num ? 'bg-[#C8963A] text-white' : step === s.num ? 'bg-[#C8963A] text-white' : 'bg-[#DDD4C4] text-[#9C8E80]'}
                `}>
                  {step > s.num ? <Check size={12} /> : s.num}
                </div>
                <span className={`font-[family-name:var(--font-heading)] text-[11px] uppercase tracking-wider
                  ${step >= s.num ? 'text-[#1A1510]' : 'text-[#9C8E80]'}
                `}>
                  {s.label}
                </span>
              </div>
            </React.Fragment>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <Lock size={14} className="text-[#9C8E80]" />
          <span className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">Secure Checkout</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto px-4 md:px-8 py-8 w-full">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT — Step Form */}
          <div className="lg:w-[60%]">
            {/* STEP 1: Contact */}
            {step === 1 && (
              <div>
                <h2 className="font-[family-name:var(--font-display)] font-medium text-[28px] text-[#1A1510] mb-6">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <Input
                    label="Email Address *"
                    type="email"
                    placeholder="your@email.com"
                    value={orderData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    error={errors.email}
                  />
                  <p className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80]">
                    We&apos;ll send your order confirmation and tracking updates to this email.
                  </p>
                </div>
                <div className="mt-8 flex justify-end">
                  <Button onClick={handleNext} size="lg">
                    Continue to Shipping
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 2: Shipping */}
            {step === 2 && (
              <div>
                <h2 className="font-[family-name:var(--font-display)] font-medium text-[28px] text-[#1A1510] mb-6">
                  Delivery Address
                </h2>
                <div className="space-y-4">
                  <Input
                    label="Full Name *"
                    placeholder="Muhammad Ali Khan"
                    value={orderData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    error={errors.fullName}
                  />
                  <Input
                    label="Phone Number *"
                    placeholder="03XX XXXXXXX"
                    value={orderData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    error={errors.phone}
                  />
                  <Input
                    label="Address Line 1 *"
                    placeholder="House/Flat no, Street name, Area"
                    value={orderData.addressLine1}
                    onChange={(e) => updateField('addressLine1', e.target.value)}
                    error={errors.addressLine1}
                  />
                  <Input
                    label="Address Line 2"
                    placeholder="Apartment, suite, landmark (optional)"
                    value={orderData.addressLine2}
                    onChange={(e) => updateField('addressLine2', e.target.value)}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="City *"
                      placeholder="Lahore"
                      value={orderData.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      error={errors.city}
                    />
                    <Select
                      label="Province *"
                      options={PROVINCES}
                      value={orderData.province}
                      onChange={(v) => updateField('province', v)}
                      placeholder="Select province"
                      error={errors.province}
                    />
                  </div>
                  <Input
                    label="Postal Code"
                    placeholder="54000 (optional)"
                    value={orderData.postalCode}
                    onChange={(e) => updateField('postalCode', e.target.value)}
                  />

                  {/* Order Notes */}
                  <div>
                    <label className="mb-1.5 block font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
                      Order Notes
                    </label>
                    <textarea
                      placeholder="Special instructions for your order..."
                      value={orderData.buyerNotes}
                      onChange={(e) => updateField('buyerNotes', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-3 rounded-[4px] bg-[#FDFAF6] border border-[1.5px] border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#1A1510] placeholder:text-[#6B5E4E] outline-none focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Delivery info */}
                <div className="bg-[#EFE9DE] rounded-lg p-4 mt-5 flex items-start gap-3">
                  <Truck size={16} className="text-[#C8963A] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510] font-medium">
                      Standard delivery: 3-5 business days
                    </p>
                    <p className="font-[family-name:var(--font-body)] text-[12px] text-[#6B5E4E] mt-0.5">
                      Express delivery not yet available in your area
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-1 font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80] hover:text-[#1A1510] transition-colors"
                  >
                    <ChevronLeft size={16} /> Back to Contact
                  </button>
                  <Button onClick={handleNext} size="lg">
                    Continue to Payment
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 3: Payment */}
            {step === 3 && (
              <div>
                <h2 className="font-[family-name:var(--font-display)] font-medium text-[28px] text-[#1A1510] mb-6">
                  Payment Method
                </h2>

                <div className="space-y-3">
                  {/* JazzCash */}
                  <button
                    type="button"
                    onClick={() => updateField('paymentMethod', 'jazzcash')}
                    className={`w-full text-left border rounded-xl p-4 transition-all ${
                      orderData.paymentMethod === 'jazzcash'
                        ? 'border-2 border-[#C8963A] bg-[#FDF5E6]'
                        : 'border-[#DDD4C4] bg-[#FDFAF6] hover:border-[#C8963A]/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#d4145a] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
                        J
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-heading)] font-bold text-[14px] text-[#1A1510]">JazzCash</p>
                        <p className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80]">Pay via JazzCash mobile wallet</p>
                      </div>
                    </div>
                    {orderData.paymentMethod === 'jazzcash' && (
                      <div className="mt-3 pl-[52px]">
                        <Input
                          label="JazzCash Mobile Number"
                          placeholder="03XX XXXXXXX"
                          value={orderData.jazzCashNumber}
                          onChange={(e) => updateField('jazzCashNumber', e.target.value)}
                          error={errors.jazzCashNumber}
                        />
                        <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mt-1">
                          You will receive an OTP on this number
                        </p>
                      </div>
                    )}
                  </button>

                  {/* EasyPaisa */}
                  <button
                    type="button"
                    onClick={() => updateField('paymentMethod', 'easypaisa')}
                    className={`w-full text-left border rounded-xl p-4 transition-all ${
                      orderData.paymentMethod === 'easypaisa'
                        ? 'border-2 border-[#C8963A] bg-[#FDF5E6]'
                        : 'border-[#DDD4C4] bg-[#FDFAF6] hover:border-[#C8963A]/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#1d9e34] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
                        E
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-heading)] font-bold text-[14px] text-[#1A1510]">EasyPaisa</p>
                        <p className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80]">Pay via EasyPaisa mobile account</p>
                      </div>
                    </div>
                    {orderData.paymentMethod === 'easypaisa' && (
                      <div className="mt-3 pl-[52px]">
                        <Input
                          label="EasyPaisa Account Number"
                          placeholder="03XX XXXXXXX"
                          value={orderData.easyPaisaNumber}
                          onChange={(e) => updateField('easyPaisaNumber', e.target.value)}
                          error={errors.easyPaisaNumber}
                        />
                      </div>
                    )}
                  </button>

                  {/* COD */}
                  <button
                    type="button"
                    onClick={() => updateField('paymentMethod', 'cod')}
                    className={`w-full text-left border rounded-xl p-4 transition-all ${
                      orderData.paymentMethod === 'cod'
                        ? 'border-2 border-[#C8963A] bg-[#FDF5E6]'
                        : 'border-[#DDD4C4] bg-[#FDFAF6] hover:border-[#C8963A]/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#C8963A]/20 flex items-center justify-center shrink-0">
                        <Banknote size={20} className="text-[#C8963A]" />
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-heading)] font-bold text-[14px] text-[#1A1510]">Cash on Delivery</p>
                        <p className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80]">Pay when your order arrives</p>
                      </div>
                    </div>
                    {orderData.paymentMethod === 'cod' && (
                      <div className="mt-3 bg-[#EFE9DE] rounded p-3 ml-[52px]">
                        <p className="font-[family-name:var(--font-body)] text-[13px] text-[#6B5E4E] leading-relaxed">
                          Have exact change ready · COD orders are processed within 24 hours · PKR 50 COD fee added to your order
                        </p>
                      </div>
                    )}
                  </button>
                </div>
                {errors.paymentMethod && (
                  <p className="font-[family-name:var(--font-body)] text-[12px] text-[#C43B3B] mt-2">{errors.paymentMethod}</p>
                )}

                {/* Security badge */}
                <div className="flex items-center gap-2 mt-5">
                  <ShieldCheck size={16} className="text-[#C8963A]" />
                  <span className="font-[family-name:var(--font-body)] text-[13px] text-[#6B5E4E]">
                    100% Secure · Your payment info is never stored
                  </span>
                </div>

                {/* Review Order Accordion */}
                <div className="mt-6 border border-[#DDD4C4] rounded-xl overflow-hidden">
                  <button
                    onClick={() => setReviewOpen(!reviewOpen)}
                    className="w-full flex items-center justify-between p-4 bg-[#FDFAF6] hover:bg-[#F8F4EE] transition-colors"
                  >
                    <span className="font-[family-name:var(--font-heading)] font-semibold text-[13px] uppercase tracking-wider text-[#1A1510]">
                      Review Your Order ({cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'})
                    </span>
                    {reviewOpen ? <ChevronUp size={16} className="text-[#9C8E80]" /> : <ChevronDown size={16} className="text-[#9C8E80]" />}
                  </button>
                  {reviewOpen && (
                    <div className="p-4 border-t border-[#DDD4C4] space-y-3">
                      {cart.items.map(item => (
                        <div key={item.id} className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded bg-[#EFE9DE] flex items-center justify-center shrink-0">
                            <span className="font-[family-name:var(--font-display)] text-[14px] text-[#9C8E80]">{item.brand.charAt(0)}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-[family-name:var(--font-body)] text-[13px] text-[#1A1510] truncate">{item.title}</p>
                            <p className="font-[family-name:var(--font-body)] text-[11px] text-[#9C8E80]">Qty: {item.quantity}</p>
                          </div>
                          <span className="font-[family-name:var(--font-heading)] font-semibold text-[13px] text-[#1A1510]">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Navigation */}
                <div className="mt-8 flex flex-col gap-3">
                  <Button
                    size="lg"
                    className="w-full h-[56px]"
                    onClick={handlePlaceOrder}
                    isLoading={isPlacing}
                    disabled={!orderData.paymentMethod}
                  >
                    {isPlacing ? 'Placing your order...' : 'Place Order'}
                  </Button>
                  <button
                    onClick={handleBack}
                    className="flex items-center justify-center gap-1 font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80] hover:text-[#1A1510] transition-colors"
                  >
                    <ChevronLeft size={16} /> Back to Shipping
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT — Order Summary (sticky) */}
          <div className="lg:w-[40%]">
            <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5 lg:sticky lg:top-20">
              <h3 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510] mb-4">
                Order Summary
              </h3>

              {/* Items */}
              <div className="space-y-3 mb-4">
                {cart.items.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#EFE9DE] flex items-center justify-center shrink-0">
                      <span className="font-[family-name:var(--font-display)] text-[16px] text-[#9C8E80]">{item.brand.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-[family-name:var(--font-body)] text-[13px] text-[#1A1510] truncate">{item.title}</p>
                      <p className="font-[family-name:var(--font-body)] text-[11px] text-[#9C8E80]">
                        {item.variant ? `${item.variant} · ` : ''}Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="font-[family-name:var(--font-heading)] font-semibold text-[13px] text-[#1A1510] shrink-0">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="h-[1px] bg-[#DDD4C4] my-3" />

              {/* Cost breakdown */}
              <div className="space-y-2 mb-3">
                <div className="flex justify-between">
                  <span className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">Subtotal</span>
                  <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">{formatPrice(cart.total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">Delivery</span>
                  <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
                    {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
                  </span>
                </div>
                {codFee > 0 && (
                  <div className="flex justify-between">
                    <span className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E]">COD Fee</span>
                    <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">{formatPrice(codFee)}</span>
                  </div>
                )}
              </div>

              <div className="h-[1px] bg-[#DDD4C4] my-3" />

              <div className="flex items-baseline justify-between">
                <span className="font-[family-name:var(--font-heading)] font-bold text-[18px] text-[#1A1510]">Total</span>
                <span className="font-[family-name:var(--font-display)] font-bold text-[26px] text-[#C8963A]">
                  {formatPrice(finalTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
