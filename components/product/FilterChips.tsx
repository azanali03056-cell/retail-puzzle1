'use client';

import React from 'react';
import { X } from 'lucide-react';

export interface FilterChipsProps {
  filters: Record<string, string>;
  onRemove: (key: string) => void;
  onClearAll: () => void;
}

export function FilterChips({ filters, onRemove, onClearAll }: FilterChipsProps) {
  const activeKeys = Object.keys(filters).filter(k => filters[k] !== undefined && filters[k] !== null && filters[k] !== '');

  if (activeKeys.length === 0) return null;

  const getLabel = (key: string, value: string) => {
    if (key === 'inStock') return 'In Stock Only';
    if (key === 'minPrice') return `Min: PKR ${value}`;
    if (key === 'maxPrice') return `Max: PKR ${value}`;
    if (key === 'rating') return `${value}★ & above`;
    if (key === 'city') return value;
    return value;
  };

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      {activeKeys.map((key) => (
        <button
          key={key}
          onClick={() => onRemove(key)}
          className="flex items-center gap-1.5 px-3 py-1 bg-[#FDF5E6] border border-[#C8963A]/30 rounded-full animate-in slide-in-from-left duration-200 group"
        >
          <span className="font-semibold text-[10px] uppercase text-[#C8963A]">
            {getLabel(key, filters[key])}
          </span>
          <X size={12} className="text-[#C8963A] group-hover:text-[#0D0B08]" />
        </button>
      ))}

      <button
        onClick={onClearAll}
        className="ml-auto text-xs text-[#6B5E4E] underline hover:text-[#0D0B08] transition-colors"
      >
        Clear All
      </button>
    </div>
  );
}
