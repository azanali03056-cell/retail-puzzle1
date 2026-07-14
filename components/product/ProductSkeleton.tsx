import React from 'react';

export function ProductSkeleton() {
  return (
    <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-lg overflow-hidden h-full flex flex-col">
      <div className="w-full aspect-[4/5] bg-[#EFE9DE] animate-pulse shrink-0"></div>
      <div className="p-4 flex flex-col gap-3">
        <div className="h-4 bg-[#EFE9DE] animate-pulse rounded w-1/2"></div>
        <div className="h-4 bg-[#EFE9DE] animate-pulse rounded w-3/4"></div>
        <div className="h-4 bg-[#EFE9DE] animate-pulse rounded w-1/3 mt-4"></div>
      </div>
    </div>
  );
}
