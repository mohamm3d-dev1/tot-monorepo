import React from 'react';
import { Skeleton } from '../../common/atoms';

export const CardSkeleton = () => {
  return (
    <div className="flex flex-col shadow-sm rounded-sm overflow-hidden">
      <Skeleton className="h-40 w-full rounded-none" />
      <div className="flex flex-col gap-2 bg-white p-4">
        <Skeleton className="h-3 w-3/5 rounded-sm" />
        <Skeleton className="h-2 w-4/5 rounded-sm" />
      </div>
    </div>
  );
};
