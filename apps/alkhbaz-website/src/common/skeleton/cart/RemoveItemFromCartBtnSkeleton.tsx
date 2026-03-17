'use client';

import { Skeleton } from '@tot/ui';

export const RemoveItemFromCartBtnSkeleton = () => {
  return (
    <div className='rounded-xl p-0 w-9 h-9 flex items-center justify-center'>
      <Skeleton className='w-9 h-9 rounded-xl bg-red-200' />
    </div>
  );
};
