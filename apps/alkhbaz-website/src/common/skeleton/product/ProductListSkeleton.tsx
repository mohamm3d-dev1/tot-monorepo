'use client';

import { ProductCardO1Skeleton } from '@/common';

export const ProductListSkeleton = () => {
  return (
    <div className='grid grid-cols-2 md:grid-cols-3  gap-4 '>
      {Array.from({ length: 6 })?.map((_, idx) => (
        <ProductCardO1Skeleton key={idx} />
      ))}
    </div>
  );
};
