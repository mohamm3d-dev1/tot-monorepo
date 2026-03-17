'use client';

import { Skeleton } from '@tot/ui';

export function NavigationMenuSkeleton() {
  return (
    <>
      <div className='hidden xl:flex items-center justify-center container h-10 lg:h-16 '>
        <div className='flex gap-10'>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className='flex items-center gap-2'>
              <Skeleton className='h-10 w-18 rounded-none bg-gray-200 animate-pulse' />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
