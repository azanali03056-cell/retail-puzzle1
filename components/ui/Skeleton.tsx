import React from 'react';

export interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  className?: string;
}

export function Skeleton({ width, height, className = '' }: SkeletonProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[4px] bg-[#EFE9DE] ${className}`}
      style={{ width, height }}
    >
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}} />
      <div
        className="absolute inset-0 -translate-x-full"
        style={{
          backgroundImage: 'linear-gradient(90deg, transparent 0%, #FDFAF6 50%, transparent 100%)',
          animation: 'shimmer 1.5s infinite',
        }}
      />
    </div>
  );
}
