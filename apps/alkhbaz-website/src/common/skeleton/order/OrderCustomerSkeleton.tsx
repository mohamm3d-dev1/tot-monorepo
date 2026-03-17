'use client';

import { Skeleton } from '@tot/ui';

export const OrderItemSkeleton = () => {
  return (
    <div className='bg-light border border-gray/25 rounded-lg flex-col p-6 flex gap-4 animate-pulse'>
      {/* Header */}
      <div className='flex flex-col lg:flex-row lg:justify-between items-start border-b border-gray/25 pb-4 gap-6'>
        <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-4 w-full'>
          {Array.from({ length: 4 }).map((_, i) => (
            <div className='flex flex-col gap-2 text-center' key={i}>
              <Skeleton className='w-24 h-5 mx-auto bg-slate-100' />
              <Skeleton className='w-20 h-5 mx-auto  bg-slate-100' />
            </div>
          ))}
        </div>

        {/* Status Button */}
        <Skeleton className='w-full lg:w-[120px] h-10 rounded-full' />
      </div>

      {/* Items + Button */}
      <div className='flex flex-col lg:flex-row justify-between flex-wrap md:flex-nowrap gap-4 lg:gap-0'>
        {/* Products List */}
        <div className='flex flex-col gap-4 w-full'>
          {Array.from({ length: 2 }).map((_, i) => (
            <div className='flex items-center gap-4' key={i}>
              <Skeleton className='w-20 h-20 rounded-md  bg-slate-100' />
              <div className='flex flex-col gap-2 w-full'>
                <Skeleton className='h-4 w-2/3  bg-slate-100' />
                <Skeleton className='h-4 w-1/3  bg-slate-100' />
              </div>
            </div>
          ))}
        </div>

        {/* Details Button */}
        <Skeleton className='h-10 w-full lg:w-[150px] rounded-full  bg-slate-100' />
      </div>
    </div>
  );
};

export const OrdersSkeleton = () => {
  return (
    <div className='grid grid-cols-1 gap-4'>
      {Array.from({ length: 3 }).map((_, i) => (
        <OrderItemSkeleton key={i} />
      ))}
    </div>
  );
};
