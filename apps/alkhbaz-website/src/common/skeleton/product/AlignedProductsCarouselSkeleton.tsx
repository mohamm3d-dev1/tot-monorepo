'use client';

import React from 'react';
import { ProductCardO1Skeleton } from '@/common';

export const AlignedProductsCarouselSkeleton = () => {
  return (
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 '>
      {Array.from({ length: 4 })?.map((_, idx) => (
        <ProductCardO1Skeleton key={idx} />
      ))}
    </div>
  );
};
