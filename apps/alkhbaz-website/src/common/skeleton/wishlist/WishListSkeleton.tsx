'use client';
import { Skeleton } from '@tot/ui';
import { ProductCardO1Skeleton } from '@/common';

export const WishListSkeleton = () => {
  return (
    <div className='flex flex-col gap-5'>
      {/* Header skeleton */}
      <div className='flex text-sm lg:text-base gap-1 border-b border-gray/25 items-center'>
        <Skeleton className='w-20 h-4 bg-slate' />
        <Skeleton className='w-24 h-4 bg-slate' />
        <Skeleton className='w-16 h-4 ml-2 bg-slate' />
      </div>

      {/* Grid of product skeletons */}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4'>
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardO1Skeleton key={i} />
        ))}
      </div>
    </div>
  );
};
