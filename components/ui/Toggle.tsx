'use client';

import React from 'react';

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
}

export function Toggle({
  checked,
  onChange,
  disabled,
  label,
  className = '',
}: ToggleProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 select-none ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      } ${className}`}
      onClick={() => !disabled && onChange(!checked)}
      role="switch"
      aria-checked={checked}
      tabIndex={0}
      onKeyDown={(e) => {
        if (!disabled && (e.key === ' ' || e.key === 'Enter')) {
          e.preventDefault();
          onChange(!checked);
        }
      }}
    >
      {/* Track: 44px wide × 24px tall, full pill radius */}
      <div
        className={`
          relative shrink-0 w-[44px] h-[24px] rounded-[9999px]
          transition-colors duration-200 ease-in-out
          ${checked ? 'bg-[#C8963A]' : 'bg-[#DDD4C4]'}
          focus-visible:ring-2 focus-visible:ring-[#C8963A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F4EE]
        `}
      >
        {/* Thumb: 20px white circle, slides left↔right */}
        <div
          className={`
            absolute top-[2px] h-[20px] w-[20px] rounded-full bg-white shadow-sm
            transition-transform duration-200 ease-in-out
            ${checked ? 'translate-x-[22px]' : 'translate-x-[2px]'}
          `}
        />
      </div>
      {label && (
        <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
          {label}
        </span>
      )}
    </div>
  );
}
