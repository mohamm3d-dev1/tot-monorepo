'use client';

import { Skeleton } from '@tot/ui';

export const CategoriesListSkeleton = () => {
  return (
    <div className='w-full mt-3 lg:max-h-[200px] max-h-[300px] overflow-y-auto flex flex-col gap-5'>
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className='flex justify-between items-center'>
          <Skeleton className='h-5 w-32 bg-slate-100 dark:bg-slate-800 rounded' />
          <Skeleton className='h-4 w-4 bg-slate-100 dark:bg-slate-800 rounded-full' />
        </div>
      ))}
    </div>
  );
};
