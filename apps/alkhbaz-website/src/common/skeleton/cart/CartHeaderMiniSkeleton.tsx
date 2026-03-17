'use client';

import { Skeleton } from '@tot/ui';

export const CartHeaderMiniSkeleton = () => {
  return (
    <div className='relative animate-pulse'>
      <Skeleton className='w-6 h-6 bg-slate-100 rounded-md' />

      <Skeleton className='absolute -top-3 -right-3 w-5 h-5 bg-slate-1 rounded-full' />
    </div>
  );
};
