import React from 'react';

export type BadgeVariant =
  | 'newArrival'
  | 'premium'
  | 'bestSeller'
  | 'sale'
  | 'inStock'
  | 'lowStock'
  | 'outOfStock'
  | 'verified'
  | 'trending'
  | 'category';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant: BadgeVariant;
}

export function Badge({ variant, className = '', children, ...props }: BadgeProps) {
  const baseStyles =
    'inline-flex items-center justify-center px-[12px] py-[4px] rounded-[4px] font-[family-name:var(--font-heading)] font-semibold uppercase text-[10px] tracking-[0.15em]';

  const variantStyles: Record<BadgeVariant, string> = {
    newArrival: 'bg-[#FDF5E6] text-[#C8963A]',
    premium: 'border border-[#C8963A] bg-transparent text-[#0D0B08]',
    bestSeller: 'bg-[#0D0B08] text-[#FDFAF6]',
    sale: 'bg-[#FDEAEA] text-[#C43B3B]',
    inStock: 'bg-[#EBF5EF] text-[#2D7A4F]',
    lowStock: 'bg-[#FDF5E6] text-[#B8860B]',
    outOfStock: 'bg-[#EFE9DE] text-[#6B5E4E]',
    verified: 'border border-[#C8963A] bg-transparent text-[#0D0B08]',
    trending: 'bg-[#F8F4EE] text-[#1A1510] border border-[#DDD4C4]',
    category: 'bg-[#EFE9DE] text-[#6B5E4E] border border-[#DDD4C4]',
  };

  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
}
