'use client';

import { cn, Skeleton } from '@tot/ui';

export const SuggestedItemCardSkeleton = ({ className }: { className: string }) => {
  return (
    <div
      className={cn(
        'bg-white flex rounded-2xl p-3 gap-3 overflow-hidden shadow-sm border border-gray-100',
        className,
      )}
    >
      <Skeleton className='w-[60px] h-12 rounded-lg bg-slate-100' />

      <div className='flex items-center w-full justify-between'>
        <div className='flex flex-col gap-1 w-full'>
          <Skeleton className='w-24 h-4 rounded bg-slate-100' />
          <Skeleton className='w-16 h-4 rounded bg-slate-100' />
        </div>

        <Skeleton className='w-8 h-8 rounded-lg bg-slate-100' />
      </div>
    </div>
  );
};

export const SuggestedItemCardCarouselSkeleton = ({ title = true }: { title?: boolean }) => {
  return (
    <div className='bg-warning rounded-xl py-3 px-4 mt-3'>
      {title && <Skeleton className='w-32 h-6 mb-3' />}

      <div className='px-3'>
        <div className='flex gap-4 overflow-hidden'>
          <SuggestedItemCardSkeleton className='w-full' />
          <SuggestedItemCardSkeleton className='w-[20%]' />
        </div>

        {/* Pagination skeleton */}
        <div className='flex justify-center gap-2 mt-3'>
          <Skeleton className='w-2 h-2 rounded-full bg-slate-100' />
          <Skeleton className='w-2 h-2 rounded-full bg-slate-100' />
          <Skeleton className='w-2 h-2 rounded-full bg-slate-100' />
        </div>
      </div>
    </div>
  );
};
