'use client';

import { Skeleton } from '@tot/ui';

export const AccountCardItemSkeleton = () => {
  return (
    <div className='flex-1'>
      <div className='flex flex-col text-gray-200 gap-3'>
        <div className='flex justify-between items-center text-base text-black'>
          <div className='flex items-center gap-3'>
            <Skeleton className='h-5 w-24 rounded-md bg-slate-100' />
            <Skeleton className='h-5 w-16 rounded-md bg-slate-100' />
          </div>

          <div className='flex justify-center items-center gap-2'>
            <Skeleton className='h-6 w-6 rounded-md bg-slate-100' />
            <Skeleton className='h-6 w-6 rounded-md bg-slate-100' />
          </div>
        </div>

        {/* Info box */}
        <div className='flex flex-col gap-2 py-3 px-2 rounded-lg border'>
          <Skeleton className='h-4 w-40 rounded-md bg-slate-100' />
          <Skeleton className='h-4 w-40 rounded-md bg-slate-100' />
          <Skeleton className='h-4 w-40 rounded-md bg-slate-100' />
        </div>
      </div>
    </div>
  );
};
