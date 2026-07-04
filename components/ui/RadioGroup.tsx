'use client';

import React from 'react';

export interface RadioOption {
  value: string;
  label: React.ReactNode;
}

export interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function RadioGroup({
  name,
  options,
  value,
  onChange,
  disabled,
  className = '',
}: RadioGroupProps) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {options.map((opt) => {
        const isSelected = value === opt.value;
        return (
          <label
            key={opt.value}
            className={`inline-flex items-center gap-3 ${
              disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            <div className="relative flex items-center justify-center w-[18px] h-[18px]">
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={isSelected}
                onChange={() => onChange(opt.value)}
                disabled={disabled}
                className="sr-only peer"
              />
              {/* Custom radio circle */}
              <div
                className={`
                  w-[18px] h-[18px] rounded-full flex items-center justify-center
                  transition-all duration-200 shrink-0
                  peer-focus-visible:ring-2 peer-focus-visible:ring-[#C8963A] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#F8F4EE]
                  ${
                    isSelected
                      ? 'border-[1.5px] border-[#C8963A] bg-[#FDFAF6]'
                      : 'border-[1.5px] border-[#DDD4C4] bg-[#FDFAF6]'
                  }
                `}
              >
                {/* Inner filled circle */}
                <div
                  className={`
                    w-[8px] h-[8px] rounded-full bg-[#C8963A] transition-all duration-200
                    ${isSelected ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}
                  `}
                />
              </div>
            </div>
            <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
              {opt.label}
            </span>
          </label>
        );
      })}
    </div>
  );
}
