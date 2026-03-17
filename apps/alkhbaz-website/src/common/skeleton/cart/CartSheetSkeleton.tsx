'use client';

import { Sheet, SheetContent, Skeleton } from '@tot/ui';
import { X } from 'lucide-react';

export function CartSheetSkeleton({ open = true, onOpenChange = () => {} }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side='right'
        className='bg-white w-[415px] sm:w-[415px] py-9 px-6 [&>button]:hidden'
      >
        <div className='h-full flex flex-col gap-6'>
          {/* Header */}
          <div className='pb-4 border-b border-primary'>
            <div className='flex justify-between mb-3'>
              <div className='flex items-center gap-2'>
                <Skeleton className='w-6 h-6 rounded-md' />
                <Skeleton className='w-24 h-5' />
                <Skeleton className='w-8 h-8 rounded-lg' />
              </div>
              <X size={20} className='cursor-pointer text-primary' />
            </div>

            {/* Date Selector Skeleton */}
            <div className='bg-primary/7 border border-primary/10 p-3 rounded-lg flex items-center gap-3'>
              <Skeleton className='w-6 h-6 rounded-md' />
              <Skeleton className='w-36 h-5' />
            </div>
          </div>

          {/* Cart Items */}
          <div className='flex flex-col gap-3 pe-3 max-h-[230px] overflow-y-auto'>
            {[1, 2, 3].map((i) => (
              <div key={i} className='flex gap-3 p-3 border rounded-lg border-gray-200'>
                <Skeleton className='w-16 h-16 rounded-lg' />
                <div className='flex-1 flex flex-col justify-between'>
                  <Skeleton className='w-28 h-4' />
                  <Skeleton className='w-16 h-4' />
                  <div className='flex gap-2 mt-2'>
                    <Skeleton className='w-6 h-6 rounded' />
                    <Skeleton className='w-6 h-6 rounded' />
                    <Skeleton className='w-6 h-6 rounded' />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Suggested Items */}
          <div className='mt-2'>
            <Skeleton className='w-32 h-5 mb-3' />
            <div className='flex gap-3 overflow-x-auto'>
              {[1, 2].map((i) => (
                <div key={i} className='min-w-[150px] border rounded-xl p-3 flex flex-col gap-3'>
                  <Skeleton className='w-full h-24 rounded-lg' />
                  <Skeleton className='w-24 h-4' />
                  <Skeleton className='w-16 h-4' />
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className='px-4 flex justify-between items-center py-4 bg-primary/7 border border-primary/7 rounded-lg'>
            <Skeleton className='w-20 h-5' />
            <Skeleton className='w-16 h-5' />
          </div>

          {/* Buttons */}
          <div className='flex border-t border-primary pt-4 gap-4'>
            <Skeleton className='w-[50%] h-10 rounded-lg' />
            <Skeleton className='w-[50%] h-10 rounded-lg' />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
