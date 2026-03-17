'use client';

import { Skeleton } from '@tot/ui';

export const CategoriesFooterSectionSkeleton = ({
  withIcons = false,
  linksCount = 6,
}: {
  withIcons?: boolean;
  linksCount?: number;
}) => {
  return (
    <div className='flex flex-col gap-4'>
      {/* Title Skeleton */}
      <Skeleton className='w-40 h-6 rounded bg-slate-200' />

      <div className='flex flex-col gap-5 w-fit'>
        {Array.from({ length: linksCount }).map((_, idx) => (
          <div key={idx} className='flex items-center gap-2'>
            {withIcons && <Skeleton className='w-6 h-6 rounded bg-slate-200' />}

            <Skeleton className='w-28 h-4 rounded bg-slate-200' />
          </div>
        ))}
      </div>
    </div>
  );
};
