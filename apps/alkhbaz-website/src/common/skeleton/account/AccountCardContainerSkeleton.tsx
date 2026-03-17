'use client';

import { Skeleton } from '@tot/ui';
import { AccountCardItemSkeleton } from './AccountCardItemSkeleton';

export const AccountCardContainerSkeleton = () => {
  return (
    <div className='flex flex-col gap-6 border border-gray/25 rounded-3xl mt-6'>
      <div className='flex items-center gap-4 bg-light rounded-3xl p-6 text-primary'>
        <Skeleton className='h-6 w-6 rounded-md bg-slate-100' />
        <Skeleton className='h-6 w-40 rounded-md bg-slate-100' />
      </div>

      <div className='px-2 md:px-6 flex flex-col gap-4'>
        <AccountCardItemSkeleton />
        <AccountCardItemSkeleton />
        <AccountCardItemSkeleton />

        <Skeleton className='h-10 w-32 rounded-md mt-2 bg-slate-100' />
      </div>
    </div>
  );
};
