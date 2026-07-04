'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge, BadgeVariant } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { Toggle } from '@/components/ui/Toggle';
import { ToastProvider, useToast } from '@/components/ui/Toast';
import { Modal } from '@/components/ui/Modal';
import { Drawer } from '@/components/ui/Drawer';
import { Tabs } from '@/components/ui/Tabs';
import { Accordion } from '@/components/ui/Accordion';
import { RatingStars } from '@/components/ui/RatingStars';
import { Skeleton } from '@/components/ui/Skeleton';

function PreviewContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toggleVal, setToggleVal] = useState(false);
  const [checkboxVal, setCheckboxVal] = useState(false);
  const [selectVal, setSelectVal] = useState('');
  const [radioVal, setRadioVal] = useState('1');
  const [rating, setRating] = useState(3.5);

  const { toast } = useToast();

  const handleToast = (variant: 'success' | 'error' | 'info' | 'warning') => {
    toast({
      variant,
      title: `${variant.charAt(0).toUpperCase() + variant.slice(1)} Notification`,
      description: 'This is a sample toast message for Retail Puzzle.',
    });
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] p-8">
      <div className="max-w-6xl mx-auto space-y-12 pb-24">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-[40px] font-semibold text-[var(--color-brand)] mb-2">
            Retail Puzzle Design System
          </h1>
          <p className="font-[family-name:var(--font-body)] text-[var(--color-text-muted)]">
            Component preview page
          </p>
        </div>

        <section className="space-y-6">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold uppercase text-[var(--color-brand)]">
            Buttons
          </h2>
          <div className="flex flex-wrap gap-4 items-end">
            <Button variant="primary">Add to Cart</Button>
            <Button variant="secondary">View Details</Button>
            <Button variant="outline">Learn More</Button>
            <Button variant="ghost">Cancel</Button>
            <Button variant="danger">Remove Item</Button>
            <Button variant="icon"><Search size={20} /></Button>
          </div>
          <div className="flex flex-wrap gap-4 items-end">
            <Button size="sm" variant="primary">Small</Button>
            <Button size="md" variant="primary">Medium</Button>
            <Button size="lg" variant="primary">Large</Button>
            <Button isLoading variant="primary">Loading</Button>
            <Button disabled variant="primary">Disabled</Button>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold uppercase text-[var(--color-brand)]">
            Badges
          </h2>
          <div className="flex flex-wrap gap-4">
            {(['newArrival', 'premium', 'bestSeller', 'sale', 'inStock', 'lowStock', 'outOfStock', 'verified', 'trending', 'category'] as BadgeVariant[]).map((variant) => (
              <Badge key={variant} variant={variant}>
                {variant.replace(/([A-Z])/g, ' $1').trim()}
              </Badge>
            ))}
          </div>
        </section>

        <section className="space-y-6 max-w-md">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold uppercase text-[var(--color-brand)]">
            Inputs & Select
          </h2>
          <Input label="Email Address" placeholder="Enter your email" />
          <Input label="Password" type="password" placeholder="Enter password" error="Invalid credentials" />
          <Input label="Disabled" placeholder="Cannot edit" disabled />
          
          <Select
            label="Sort By"
            value={selectVal}
            onChange={setSelectVal}
            options={[
              { value: 'price_asc', label: 'Price: Low to High' },
              { value: 'price_desc', label: 'Price: High to Low' },
              { value: 'newest', label: 'Newest Arrivals' },
            ]}
          />
        </section>

        <section className="space-y-6">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold uppercase text-[var(--color-brand)]">
            Controls
          </h2>
          <div className="flex gap-12">
            <div className="space-y-4">
              <Checkbox label="I agree to terms" checked={checkboxVal} onChange={() => setCheckboxVal(!checkboxVal)} />
              <Checkbox label="Disabled option" disabled checked={false} />
            </div>
            <RadioGroup
              name="shipping"
              value={radioVal}
              onChange={setRadioVal}
              options={[
                { value: '1', label: 'Standard Delivery' },
                { value: '2', label: 'Express Delivery' },
              ]}
            />
            <div className="space-y-4">
              <Toggle checked={toggleVal} onChange={setToggleVal} label="Enable notifications" />
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold uppercase text-[var(--color-brand)]">
            Toasts & Overlays
          </h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" onClick={() => handleToast('success')}>Success Toast</Button>
            <Button variant="outline" onClick={() => handleToast('error')}>Error Toast</Button>
            <Button variant="outline" onClick={() => handleToast('info')}>Info Toast</Button>
            <Button variant="outline" onClick={() => handleToast('warning')}>Warning Toast</Button>
            
            <Button variant="primary" onClick={() => setIsModalOpen(true)}>Open Modal</Button>
            <Button variant="secondary" onClick={() => setIsDrawerOpen(true)}>Open Drawer</Button>
          </div>

          <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Checkout">
            <p className="mb-4">Are you ready to complete your purchase? You will be redirected to our secure payment gateway.</p>
            <div className="flex justify-end gap-3 mt-8">
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setIsModalOpen(false)}>Proceed to Pay</Button>
            </div>
          </Modal>

          <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Shopping Cart">
            <div className="space-y-4">
              <p>Your cart is currently empty.</p>
              <Button variant="primary" className="w-full">Continue Shopping</Button>
            </div>
          </Drawer>
        </section>

        <section className="space-y-6 max-w-2xl">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold uppercase text-[var(--color-brand)]">
            Tabs & Accordion
          </h2>
          <Tabs
            tabs={[
              { id: 'desc', label: 'Description', content: <p>Premium handcrafted leather bag imported straight from local artisans.</p> },
              { id: 'spec', label: 'Specifications', content: <p>Material: 100% Leather<br/>Size: 30cm x 40cm</p> },
              { id: 'reviews', label: 'Reviews', content: <p>No reviews yet.</p> },
            ]}
          />
          <div className="mt-8">
            <Accordion
              items={[
                { id: '1', title: 'Shipping Policy', content: <p>Standard shipping takes 3-5 business days across Pakistan.</p> },
                { id: '2', title: 'Return Policy', content: <p>You have 7 days to return any unused items with original tags attached.</p> },
              ]}
            />
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold uppercase text-[var(--color-brand)]">
            Rating Stars & Skeleton
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <RatingStars value={rating} size="lg" interactive onChange={setRating} />
              <span className="font-[family-name:var(--font-body)]">{rating} / 5</span>
            </div>
            <RatingStars value={2.5} size="md" />
            <RatingStars value={4} size="sm" />
          </div>

          <div className="space-y-4 mt-8">
            <div className="flex gap-4">
              <Skeleton width={64} height={64} className="rounded-full" />
              <div className="space-y-2 flex-1 max-w-sm">
                <Skeleton height={24} />
                <Skeleton height={20} width="60%" />
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

export default function PreviewPage() {
  return (
    <ToastProvider>
      <PreviewContent />
    </ToastProvider>
  );
}
