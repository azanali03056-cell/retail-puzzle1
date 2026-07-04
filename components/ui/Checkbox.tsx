'use client';

import React from 'react';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className = '', label, disabled, checked, onChange, ...props }, ref) => {
    return (
      <label
        className={`inline-flex items-center gap-3 ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        } ${className}`}
      >
        <div className="relative flex items-center justify-center w-[18px] h-[18px]">
          <input
            type="checkbox"
            ref={ref}
            disabled={disabled}
            checked={checked}
            onChange={onChange}
            className="sr-only peer"
            {...props}
          />
          {/* Custom checkbox container */}
          <div
            className={`
              w-[18px] h-[18px] rounded-[3px] flex items-center justify-center
              transition-all duration-200 shrink-0
              peer-focus-visible:ring-2 peer-focus-visible:ring-[#C8963A] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#F8F4EE]
              ${
                checked
                  ? 'bg-[#C8963A] border-[1.5px] border-[#C8963A]'
                  : 'bg-[#FDFAF6] border-[1.5px] border-[#DDD4C4]'
              }
            `}
          >
            {/* White checkmark SVG */}
            <svg
              width="10"
              height="8"
              viewBox="0 0 10 8"
              fill="none"
              className={`transition-opacity duration-150 ${checked ? 'opacity-100' : 'opacity-0'}`}
            >
              <path
                d="M1 4L3.5 6.5L9 1"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        {label && (
          <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
            {label}
          </span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
