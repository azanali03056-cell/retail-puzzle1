'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-[family-name:var(--font-heading)] font-bold uppercase text-[11px] sm:text-[12px] tracking-[0.15em] transition-all duration-300 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#C8963A] focus:ring-offset-2 focus:ring-offset-[#F8F4EE] shadow-sm';

  const radiusStyles = variant === 'icon' ? 'rounded-full' : 'rounded-[4px]';

  const sizeStyles = {
    sm: variant === 'icon' ? 'w-[36px] h-[36px]' : 'h-[36px] px-4',
    md: variant === 'icon' ? 'w-[40px] h-[40px]' : 'h-[44px] px-6',
    lg: variant === 'icon' ? 'w-[52px] h-[52px]' : 'h-[52px] px-8',
  };

  const variantStyles = {
    primary:
      'bg-[#C8963A] text-[#0D0B08] hover:bg-[#DBA84A] hover:shadow-[0_0_12px_rgba(200,150,58,0.4)]',
    secondary: 'bg-[#0D0B08] text-[#FDFAF6] hover:bg-[#1A1510]',
    outline:
      'bg-transparent border border-[#0D0B08] text-[#0D0B08] hover:bg-[#0D0B08] hover:text-[#FDFAF6]',
    ghost: 'bg-transparent text-[#6B5E4E] hover:bg-[#EFE9DE] hover:text-[#1A1510]',
    danger: 'bg-[#C43B3B] text-[#FFFFFF] hover:bg-[#A33131]',
    icon: 'bg-transparent text-[#1A1510] hover:bg-[#EFE9DE]',
  };

  const activeStyles =
    disabled || isLoading ? 'opacity-40 cursor-not-allowed pointer-events-none' : 'cursor-pointer';

  return (
    <button
      className={`${baseStyles} ${radiusStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${activeStyles} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className={`animate-spin ${children && variant !== 'icon' ? 'mr-2' : ''}`} size={16} />
      ) : null}
      {children}
    </button>
  );
}
