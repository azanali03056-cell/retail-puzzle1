'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

export function Select({
  options,
  value,
  onChange,
  label,
  error,
  disabled,
  placeholder = 'Select an option',
  className = '',
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasError = !!error;

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col w-full" ref={containerRef}>
      {label && (
        <label className="mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
          {label}
        </label>
      )}
      <div className="relative w-full">
        <button
          type="button"
          disabled={disabled}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          className={`
            w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border flex items-center justify-between
            font-[family-name:var(--font-body)] transition-all duration-200 outline-none
            ${
              hasError
                ? 'border-[#C43B3B] focus:border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]'
                : isOpen
                ? 'border-[#C8963A] ring-1 ring-[#C8963A]'
                : 'border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed bg-[#EFE9DE]' : ''}
            ${className}
          `}
        >
          <span className={selectedOption ? 'text-[#1A1510]' : 'text-[#6B5E4E]'}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown
            size={18}
            className={`text-[#6B5E4E] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isOpen && !disabled && (
          <div className="absolute z-10 w-full mt-1 bg-[#FDFAF6] border border-[#DDD4C4] rounded-[4px] shadow-lg max-h-60 overflow-auto py-1">
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className={`
                    w-full text-left px-4 py-2.5 font-[family-name:var(--font-body)] text-[14px] transition-colors
                    ${isSelected ? 'bg-[#EFE9DE] text-[#0D0B08] font-bold' : 'text-[#1A1510] hover:bg-[#F8F4EE]'}
                  `}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-[12px] font-[family-name:var(--font-body)] text-[#C43B3B]">
          {error}
        </p>
      )}
    </div>
  );
}
