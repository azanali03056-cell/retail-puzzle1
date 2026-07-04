import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', disabled, ...props }, ref) => {
    const hasError = !!error;

    return (
      <div className="flex flex-col w-full">
        {label && (
          <label className="mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
            {label}
          </label>
        )}
        <div className="relative w-full">
          <input
            ref={ref}
            disabled={disabled}
            className={`
              w-full h-[48px] px-4 rounded-[4px] bg-[#FDFAF6] border 
              font-[family-name:var(--font-body)] text-[#1A1510] placeholder:text-[#6B5E4E]
              transition-all duration-200 outline-none
              ${
                hasError
                  ? 'border-[1.5px] border-[#C43B3B] focus:border-[#C43B3B] focus:ring-1 focus:ring-[#C43B3B]'
                  : 'border-[1.5px] border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A]'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed bg-[#EFE9DE]' : ''}
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1.5 text-[12px] font-[family-name:var(--font-body)] text-[#C43B3B]">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
