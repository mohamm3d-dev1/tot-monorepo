'use client';

import { Skeleton } from '@tot/ui';

export const ChangeDateSkeleton = () => {
  return (
    <div className='flex gap-2 items-center justify-between'>
      <div className='flex items-center gap-2'>
        {/* Icon skeleton */}
        <Skeleton className='h-6 w-6 rounded-md bg-slate-100' />

        {/* Text skeleton */}
        <Skeleton className='h-5 w-32 bg-slate-100' />
      </div>

      {/* Trigger button skeleton */}
      <Skeleton className='h-5 w-32 rounded-lg bg-slate-100' />
    </div>
  );
};
