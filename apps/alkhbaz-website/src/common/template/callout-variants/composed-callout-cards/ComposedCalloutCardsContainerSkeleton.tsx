'use client';

import { MiniImageCalloutCardSkeleton } from './MiniImageCalloutCardSkeleton';

export const ComposedCalloutCardsContainerSkeleton = () => {
  return (
    <div className='lg:w-1/2 grid grid-cols-3 gap-2 lg:gap-4'>
      {Array.from({ length: 6 })?.map((_, idx) => (
        <MiniImageCalloutCardSkeleton key={idx} />
      ))}
    </div>
  );
};
