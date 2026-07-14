'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { RatingStars } from '@/components/ui/RatingStars';
import { Toggle } from '@/components/ui/Toggle';
import { Select } from '@/components/ui/Select';

export interface FilterSidebarProps {
  onFilterChange: (filters: Record<string, string>) => void;
  activeFilters: Record<string, string>;
}

const CITIES = [
  { value: 'All Cities', label: 'All Cities' },
  { value: 'Karachi', label: 'Karachi' },
  { value: 'Lahore', label: 'Lahore' },
  { value: 'Islamabad', label: 'Islamabad' },
  { value: 'Rawalpindi', label: 'Rawalpindi' },
  { value: 'Faisalabad', label: 'Faisalabad' },
  { value: 'Multan', label: 'Multan' },
  { value: 'Peshawar', label: 'Peshawar' },
  { value: 'Quetta', label: 'Quetta' },
];

export function FilterSidebar({ activeFilters, onFilterChange }: FilterSidebarProps) {
  const [minPrice, setMinPrice] = useState(activeFilters.minPrice || '');
  const [maxPrice, setMaxPrice] = useState(activeFilters.maxPrice || '');

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    price: true,
    rating: true,
    availability: true,
    city: true,
  });

  const toggleSection = (key: string) => {
    setOpenSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePriceApply = () => {
    const newFilters = { ...activeFilters };
    if (minPrice) newFilters.minPrice = minPrice;
    else delete newFilters.minPrice;
    
    if (maxPrice) newFilters.maxPrice = maxPrice;
    else delete newFilters.maxPrice;

    onFilterChange(newFilters);
  };

  const handleRatingToggle = (val: string) => {
    const newFilters = { ...activeFilters };
    if (activeFilters.rating === val) {
      delete newFilters.rating;
    } else {
      newFilters.rating = val;
    }
    onFilterChange(newFilters);
  };

  const handleInStockToggle = (val: boolean) => {
    const newFilters = { ...activeFilters };
    if (val) {
      newFilters.inStock = 'true';
    } else {
      delete newFilters.inStock;
    }
    onFilterChange(newFilters);
  };

  const handleCityChange = (val: string) => {
    const newFilters = { ...activeFilters };
    if (val && val !== 'All Cities') {
      newFilters.city = val;
    } else {
      delete newFilters.city;
    }
    onFilterChange(newFilters);
  };

  return (
    <div className="w-[280px] shrink-0 sticky top-24">
      {/* 1. PRICE RANGE */}
      <div className="border-b border-[#DDD4C4] pb-6 mb-6">
        <button 
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase text-[#1A1510] tracking-widest mb-4"
        >
          <span>Price Range</span>
          <ChevronDown size={14} className={`text-[#6B5E4E] transition-transform ${openSections.price ? 'rotate-180' : ''}`} />
        </button>
        {openSections.price && (
          <div className="space-y-4">
            <div className="flex gap-2">
              <Input 
                type="number" 
                placeholder="Min PKR" 
                value={minPrice} 
                onChange={(e) => setMinPrice(e.target.value)} 
                className="bg-[#FDFAF6] border-[#DDD4C4]" 
              />
              <Input 
                type="number" 
                placeholder="Max PKR" 
                value={maxPrice} 
                onChange={(e) => setMaxPrice(e.target.value)} 
                className="bg-[#FDFAF6] border-[#DDD4C4]" 
              />
            </div>
            <Button variant="primary" size="sm" className="w-full !bg-[#C8963A] text-[#0D0B08] hover:bg-[#B38531]" onClick={handlePriceApply}>
              Apply
            </Button>
          </div>
        )}
      </div>

      {/* 2. RATING */}
      <div className="border-b border-[#DDD4C4] pb-6 mb-6">
        <button 
          onClick={() => toggleSection('rating')}
          className="flex items-center justify-between w-full font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase text-[#1A1510] tracking-widest mb-4"
        >
          <span>Rating</span>
          <ChevronDown size={14} className={`text-[#6B5E4E] transition-transform ${openSections.rating ? 'rotate-180' : ''}`} />
        </button>
        {openSections.rating && (
          <div className="space-y-1">
            {['4', '3', '2', '1'].map((rating) => {
              const isActive = activeFilters.rating === rating;
              return (
                <button
                  key={rating}
                  onClick={() => handleRatingToggle(rating)}
                  className={`flex items-center gap-2 p-2 w-full text-left transition-colors hover:bg-[#F8F4EE] rounded ${
                    isActive ? 'border-l-2 border-[#C8963A]' : 'border-l-2 border-transparent'
                  }`}
                >
                  <RatingStars value={Number(rating)} size="sm" />
                  <span className={`text-[13px] ${isActive ? 'text-[#C8963A]' : 'text-[#6B5E4E]'}`}>&amp; above</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. AVAILABILITY */}
      <div className="border-b border-[#DDD4C4] pb-6 mb-6">
        <button 
          onClick={() => toggleSection('availability')}
          className="flex items-center justify-between w-full font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase text-[#1A1510] tracking-widest mb-4"
        >
          <span>Availability</span>
          <ChevronDown size={14} className={`text-[#6B5E4E] transition-transform ${openSections.availability ? 'rotate-180' : ''}`} />
        </button>
        {openSections.availability && (
          <div className="pt-2">
            <Toggle
              checked={activeFilters.inStock === 'true'}
              onChange={handleInStockToggle}
              label="In Stock Only"
            />
          </div>
        )}
      </div>

      {/* 4. CITY */}
      <div className="mb-6">
        <button 
          onClick={() => toggleSection('city')}
          className="flex items-center justify-between w-full font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase text-[#1A1510] tracking-widest mb-4"
        >
          <span>City</span>
          <ChevronDown size={14} className={`text-[#6B5E4E] transition-transform ${openSections.city ? 'rotate-180' : ''}`} />
        </button>
        {openSections.city && (
          <div className="pt-2">
            <Select
              options={CITIES}
              value={activeFilters.city || 'All Cities'}
              onChange={handleCityChange}
            />
          </div>
        )}
      </div>

      <Button variant="ghost" className="w-full" onClick={() => {
        setMinPrice('');
        setMaxPrice('');
        onFilterChange({});
      }}>
        Reset All Filters
      </Button>
    </div>
  );
}
