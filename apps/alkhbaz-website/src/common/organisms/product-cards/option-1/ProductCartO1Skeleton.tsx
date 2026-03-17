'use client';

import { Skeleton } from '@tot/ui';

export const ProductCardO1Skeleton = () => {
  return (
    <div className={`w-full group rounded-2xl overflow-hidden transition-all duration-300 $`}>
      {/* Image */}
      <div className='relative mx-2 mt-2 lg:mx-4 lg:mt-4 rounded-lg overflow-hidden'>
        <Skeleton className='aspect-square w-full rounded-lg bg-slate-100' />

        {/* Badges */}
        <div className='absolute top-2 left-2 flex gap-2'>
          <Skeleton className='w-14 h-6 rounded-md bg-slate-100' />
          <Skeleton className='w-14 h-6 rounded-md bg-slate-100' />
        </div>

        {/* Wishlist icon */}
        <Skeleton className='absolute top-2 right-2 w-8 h-8 rounded-full bg-slate-100' />
      </div>

      {/* Content */}
      <div className='px-2 md:px-4 pb-5 pt-4'>
        {/* Title */}
        <Skeleton className='mx-auto h-[42px] lg:h-[60px] w-3/4 rounded-md bg-slate-100' />

        {/* Price row */}
        <div className='flex items-center justify-center gap-4 my-3'>
          <Skeleton className='w-20 h-5 rounded-md bg-slate-100' />
          <Skeleton className='w-16 h-5 rounded-md bg-slate-100' />
        </div>

        {/* Buttons */}
        <div className='flex gap-2'>
          <Skeleton className='w-[55%] h-10 rounded-lg bg-slate-100' />
          <Skeleton className='w-[45%] h-10 rounded-lg bg-slate-100' />
        </div>
      </div>
    </div>
  );
};
