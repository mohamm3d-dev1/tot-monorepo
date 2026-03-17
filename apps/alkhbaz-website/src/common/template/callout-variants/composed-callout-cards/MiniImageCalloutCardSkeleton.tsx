'use client';

import { Skeleton } from '@tot/ui';

export const MiniImageCalloutCardSkeleton = () => {
  return (
    <div className='relative group rounded-lg overflow-hidden w-full aspect-4/5 h-50'>
      <Skeleton className='absolute inset-0 w-full h-full rounded-lg bg-slate-100' />

      <div className='absolute inset-0 bg-linear-to-t from-gray-400/40 to-gray-200/10' />

      <div className='absolute bottom-4 left-1/2 -translate-x-1/2 w-1/2'>
        <Skeleton className='h-5 w-full rounded-md bg-slate-200' />
      </div>
    </div>
  );
};
