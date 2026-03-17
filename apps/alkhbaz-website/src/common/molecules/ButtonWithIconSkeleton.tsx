'use client';

import { cn, Skeleton } from '@tot/ui';
import { Loader2 } from 'lucide-react';

export const ButtonWithIconSkeleton = ({
  bgColor,
  iconTextColor,
  wrapperClass,
  textClass,
}: {
  bgColor: string;
  iconTextColor: string;
  wrapperClass?: string;
  textClass?: string;
}) => {
  return (
    <div className={`w-[50%] ${wrapperClass}`}>
      <Skeleton
        className={cn(
          'h-7 md:h-[38px] w-full rounded-md flex items-center justify-center ',
          bgColor,
        )}
      >
        <div className='flex items-center gap-2 justify-center'>
          <Loader2 className={cn('h-4 w-4 animate-spin', iconTextColor)} />
          <div className={`h-4 w-2 bg-muted rounded ${textClass}`} />
        </div>
      </Skeleton>
    </div>
  );
};
