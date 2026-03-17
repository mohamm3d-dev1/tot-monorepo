'use client';

import React from 'react';
import { Sheet, SheetContent, SheetTrigger, Skeleton } from '@tot/ui';

export const CategoriesFilterSkeleton = ({
  asSheet,
  locale,
}: {
  asSheet?: { trigger: React.ReactNode };
  locale?: string;
}) => {
  const filterContent = (
    <div className='bg-white p-3 rounded-xl border border-primary/10'>
      {/* Header */}
      <div className='text-xl font-bold border-b text-primary border-primary/10 py-3 flex gap-2 items-center'>
        <Skeleton className='w-6 h-6 rounded-md bg-slate-100' />
        <Skeleton className='h-5 w-32 bg-slate-100' />
      </div>

      {/* Accordion Sections */}
      <div className='mt-3 space-y-3'>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className='border-b border-primary/10 pb-3'>
            {/* Accordion Trigger */}
            <div className='flex items-center justify-between px-2 py-2'>
              <Skeleton className='h-4 w-40 bg-slate-100' />
              <Skeleton className='h-4 w-4 rounded-full bg-slate-100' />
            </div>

            {/* Accordion Content Items */}
            <div className='pl-4 mt-2 space-y-2'>
              <Skeleton className='h-4 w-28 bg-slate-100' />
              <Skeleton className='h-4 w-24 bg-slate-100' />
              <Skeleton className='h-4 w-32 bg-slate-100' />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  /* Sheet mode */
  if (asSheet) {
    return (
      <Sheet open={true}>
        <SheetTrigger className='w-full'>{asSheet.trigger}</SheetTrigger>

        <SheetContent
          side='left'
          className='bg-white w-[80%] py-5 [&>button]:hidden'
          dir={locale === 'ar' ? 'rtl' : 'ltr'}
        >
          {/* Header */}
          <div className='flex items-center justify-between border-b py-3 border-primary/10'>
            <div className='flex gap-2 items-center'>
              <Skeleton className='w-5 h-5 rounded-md bg-slate-100' />
              <Skeleton className='h-4 w-28 bg-slate-100' />
            </div>
            <Skeleton className='w-5 h-5 rounded-md bg-slate-100' />
          </div>

          {/* Body */}
          <div className='mt-3 space-y-3 px-2'>
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className='border-b border-primary/10 pb-3'>
                <div className='flex items-center justify-between px-2 py-2'>
                  <Skeleton className='h-4 w-40 bg-slate-100' />
                  <Skeleton className='h-4 w-4 rounded-full bg-slate-100' />
                </div>
                <div className='pl-4 mt-2 space-y-2'>
                  <Skeleton className='h-4 w-28 bg-slate-100' />
                  <Skeleton className='h-4 w-24 bg-slate-100' />
                  <Skeleton className='h-4 w-32 bg-slate-100' />
                </div>
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  /* Regular version */
  return filterContent;
};
