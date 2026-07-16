'use client';

import React, { useState } from 'react';
import { Product } from '@/lib/data/products';
import { Tabs, TabItem } from '@/components/ui/Tabs';
import { RatingStars } from '@/components/ui/RatingStars';
import { Button } from '@/components/ui/Button';

export function ProductTabs({ product }: { product: Product }) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [rating, setRating] = useState(0);

  const descriptionContent = (
    <div className="font-[family-name:var(--font-body)] text-[16px] text-[#1A1510] leading-relaxed max-w-3xl">
      <h2 className="font-[family-name:var(--font-display)] text-2xl mb-4">About {product.title}</h2>
      <p className="mb-4">
        Discover the perfect blend of style and quality with {product.title}. Carefully crafted by {product.brand}, this exceptional piece is designed to meet the highest standards of modern aesthetics while remaining deeply rooted in traditional craftsmanship.
      </p>
      <p className="mb-4">
        Our latest collection emphasizes sustainability and durability, ensuring that every purchase is not only a stylish addition to your lifestyle but also an environmentally conscious choice. The premium materials used in the manufacturing process provide unparalleled comfort and longevity.
      </p>
      <p className="mb-4">
        Whether you&apos;re looking for everyday essentials or a statement piece for a special occasion, {product.title} delivers on all fronts. {product.brand} has long been a trusted name in Pakistan&apos;s premium retail sector, consistently offering products that exceed customer expectations.
      </p>
      <p>
        Embrace elegance and functionality. Order yours today and experience the distinct quality that sets Retail Puzzle apart from the rest.
      </p>
    </div>
  );

  const specificationsContent = (
    <div className="max-w-3xl">
      <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg overflow-hidden">
        {[
          { key: 'Brand', value: product.brand },
          { key: 'Category', value: product.category, capitalize: true },
          { key: 'Rating', value: `${product.rating} / 5.0` },
          { key: 'Reviews', value: `${product.reviewCount} total reviews` },
          { key: 'SKU', value: `RP-${product.id}-001` },
          { key: 'Availability', value: product.inStock ? 'In Stock' : 'Out of Stock' },
        ].map((row, idx) => (
          <div key={row.key} className={`grid grid-cols-1 md:grid-cols-3 ${idx < 5 ? 'border-b border-[#DDD4C4]' : ''} ${idx % 2 === 0 ? 'bg-white' : 'bg-[#F8F4EE]'}`}>
            <div className={`p-4 font-[family-name:var(--font-heading)] font-semibold text-[12px] uppercase text-[#6B5E4E] ${idx % 2 === 0 ? 'bg-[#F8F4EE] md:bg-transparent' : ''} md:border-r md:border-[#DDD4C4]`}>
              {row.key}
            </div>
            <div className={`p-4 md:col-span-2 font-[family-name:var(--font-body)] text-[14px] text-[#1A1510] ${row.capitalize ? 'capitalize' : ''}`}>
              {row.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const reviewsContent = (
    <div className="flex flex-col md:flex-row gap-12">
      {/* Left: Summary */}
      <div className="w-full md:w-1/3">
        <div className="flex items-end gap-3 mb-6">
          <span className="font-[family-name:var(--font-display)] text-5xl text-[#1A1510] leading-none">{product.rating.toFixed(1)}</span>
          <div className="pb-1">
            <RatingStars value={product.rating} size="lg" />
            <div className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] mt-1">Based on {product.reviewCount} reviews</div>
          </div>
        </div>
        
        <div className="space-y-3 mb-8">
          {[
            { star: 5, pct: 68 },
            { star: 4, pct: 22 },
            { star: 3, pct: 7 },
            { star: 2, pct: 2 },
            { star: 1, pct: 1 },
          ].map((row) => (
            <div key={row.star} className="flex items-center gap-3">
              <span className="font-[family-name:var(--font-body)] font-semibold text-[13px] text-[#1A1510] w-4">{row.star}★</span>
              <div className="flex-1 h-2 bg-[#EFE9DE] rounded-full overflow-hidden">
                <div className="h-full bg-[#C8963A] rounded-full" style={{ width: `${row.pct}%` }} />
              </div>
              <span className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] w-8 text-right">{row.pct}%</span>
            </div>
          ))}
        </div>

        {!showReviewForm ? (
          <Button 
            onClick={() => setShowReviewForm(true)}
            className="w-full bg-[#C8963A] hover:bg-[#B3832B] text-white"
          >
            Write a Review
          </Button>
        ) : (
          <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-5">
            <h4 className="font-[family-name:var(--font-heading)] font-semibold text-[14px] mb-3 text-[#1A1510]">Your Rating</h4>
            <div className="flex gap-1 mb-4 cursor-pointer" onMouseLeave={() => setHoverRating(0)}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button 
                  key={star} 
                  type="button"
                  className={`text-2xl ${(hoverRating || rating) >= star ? 'text-[#C8963A]' : 'text-[#DDD4C4]'}`}
                  onMouseEnter={() => setHoverRating(star)}
                  onClick={() => setRating(star)}
                >
                  ★
                </button>
              ))}
            </div>
            <textarea 
              placeholder="Write your review here..."
              className="w-full bg-white border border-[#DDD4C4] rounded p-3 font-[family-name:var(--font-body)] text-[14px] min-h-[100px] mb-4 outline-none focus:border-[#C8963A]"
            />
            <div className="flex gap-2">
              <Button className="flex-1 bg-[#C8963A] hover:bg-[#B3832B] text-white" onClick={() => setShowReviewForm(false)}>Submit</Button>
              <Button variant="outline" className="flex-1 border-[#DDD4C4] text-[#6B5E4E]" onClick={() => setShowReviewForm(false)}>Cancel</Button>
            </div>
          </div>
        )}
      </div>

      {/* Right: Reviews List */}
      <div className="w-full md:w-2/3 space-y-6">
        {[
          { name: 'Fatima Z.', rating: 5, date: 'October 12, 2023', text: 'Absolutely love this! The quality is exactly as shown in the pictures. Delivery was fast to Islamabad and packaging was premium. Will definitely order again.' },
          { name: 'Ali Raza', rating: 4, date: 'September 28, 2023', text: 'Good product overall. The finishing is great and it fits perfectly. Giving it 4 stars only because the delivery was delayed by a day. Otherwise highly recommended.' },
          { name: 'Ayesha M.', rating: 5, date: 'September 15, 2023', text: 'I bought this as a gift for my sister and she was thrilled! The material feels very luxurious. Customer service was also very responsive when I asked for size guidance.' },
          { name: 'Usman K.', rating: 5, date: 'August 02, 2023', text: '100% authentic product. I was a bit skeptical buying online but Retail Puzzle always delivers quality. Very satisfied with my purchase.' }
        ].map((rev, idx) => (
          <div key={idx} className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0D0B08] text-white flex items-center justify-center font-[family-name:var(--font-heading)] font-semibold">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <div className="font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510] flex items-center gap-2">
                    {rev.name}
                    <span className="bg-[#2D7A4F]/10 text-[#2D7A4F] text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-medium">Verified Purchase</span>
                  </div>
                  <div className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mt-0.5">{rev.date}</div>
                </div>
              </div>
              <RatingStars value={rev.rating} size="sm" />
            </div>
            <p className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510] leading-relaxed mb-4">
              {rev.text}
            </p>
            <div className="flex items-center gap-3 font-[family-name:var(--font-body)] text-[12px] text-[#6B5E4E]">
              <span>Was this helpful?</span>
              <button className="hover:text-[#1A1510] transition-colors font-medium">Yes (12)</button>
              <button className="hover:text-[#1A1510] transition-colors font-medium">No (0)</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const tabs: TabItem[] = [
    { id: 'description', label: 'Description', content: descriptionContent },
    { id: 'specifications', label: 'Specifications', content: specificationsContent },
    { id: 'reviews', label: 'Reviews', content: reviewsContent },
  ];

  return (
    <div className="mt-16">
      <Tabs tabs={tabs} defaultTab="description" />
    </div>
  );
}
