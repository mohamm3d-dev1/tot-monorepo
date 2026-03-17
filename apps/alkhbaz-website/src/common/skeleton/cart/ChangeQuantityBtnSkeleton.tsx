'use client';

import { Skeleton } from '@tot/ui';
import { Loader2 } from 'lucide-react';

export const ChangeQuantityBtnSkeleton = () => {
  return (
    <div className='rounded-xl p-0 w-9 h-9 flex items-center justify-center'>
      <Skeleton className='w-9 h-9 rounded-xl bg-slate flex items-center justify-center'>
        <Loader2 className='text-primary w-6 h-6 animate-spin' />
      </Skeleton>
    </div>
  );
};
