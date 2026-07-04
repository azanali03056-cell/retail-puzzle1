'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';

export interface RatingStarsProps {
  value: number; // 0 to 5
  size?: 'sm' | 'md' | 'lg'; // 12, 20, 24
  interactive?: boolean;
  onChange?: (value: number) => void;
  className?: string;
}

export function RatingStars({
  value,
  size = 'md',
  interactive = false,
  onChange,
  className = '',
}: RatingStarsProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const sizeMap = {
    sm: 12,
    md: 20,
    lg: 24,
  };

  const currentSize = sizeMap[size];
  const displayValue = hoverValue !== null ? hoverValue : value;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    if (!interactive) return;
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const isHalf = x < width / 2;
    setHoverValue(index + (isHalf ? 0.5 : 1));
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    if (!interactive || !onChange) return;
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const isHalf = x < width / 2;
    onChange(index + (isHalf ? 0.5 : 1));
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setHoverValue(null);
  };

  return (
    <div
      className={`flex items-center gap-1 ${interactive ? 'cursor-pointer' : ''} ${className}`}
      onMouseLeave={handleMouseLeave}
    >
      {[...Array(5)].map((_, i) => {
        const starValue = i + 1;
        const isFilled = displayValue >= starValue;
        const isHalf = displayValue >= starValue - 0.5 && displayValue < starValue;

        return (
          <div
            key={i}
            className="relative"
            onMouseMove={(e) => handleMouseMove(e, i)}
            onClick={(e) => handleClick(e, i)}
          >
            {isFilled ? (
              <Star
                size={currentSize}
                className="text-[#0D0B08] fill-[#0D0B08] transition-colors"
              />
            ) : isHalf ? (
              <div className="relative">
                <Star size={currentSize} className="text-[#DDD4C4]" />
                <div className="absolute inset-0 overflow-hidden w-[50%]">
                  <Star size={currentSize} className="text-[#0D0B08] fill-[#0D0B08]" />
                </div>
              </div>
            ) : (
              <Star
                size={currentSize}
                className={`${
                  interactive && hoverValue !== null && starValue > hoverValue
                    ? 'text-[#DDD4C4]'
                    : 'text-[#DDD4C4]'
                } transition-colors`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
