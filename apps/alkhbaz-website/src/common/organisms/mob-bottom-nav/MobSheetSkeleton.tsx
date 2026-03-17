'use client';

import {
  Accordion,
  Skeleton,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetFooter,
} from '@tot/ui';

export const MenuDrawerSkeleton = () => {
  return (
    <Sheet open>
      <SheetContent className='bg-white w-[300px] sm:w-[380px] overflow-y-auto py-9 px-6'>
        {/* Header */}
        <SheetHeader className='flex flex-row justify-between pb-3 items-center'>
          <Skeleton className='h-[38px] w-[140px] rounded-lg' />
          <Skeleton className='h-5 w-5 rounded' />
        </SheetHeader>

        {/* Nav Accordion */}
        <div className='flex flex-col gap-1 py-2 border-y-[0.5px] border-[#00000033]'>
          <Accordion type='single' collapsible className='w-full'>
            {Array.from({ length: 3 }).map((_, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className='p-3 h-[46px]'>
                  <Skeleton className='h-4 w-32' />
                </AccordionTrigger>
                <AccordionContent className='border-t border-[#00000033] p-3'>
                  <div className='flex flex-col gap-2'>
                    {Array.from({ length: 3 }).map((_, j) => (
                      <Skeleton key={j} className='h-[40px] w-full rounded-md' />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Info Menu */}
        <div className='flex flex-col gap-1 py-4'>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className='flex items-center justify-between p-3 h-[46px]'>
              <div className='flex items-center gap-2'>
                <Skeleton className='h-6 w-6 rounded' />
                <Skeleton className='h-4 w-24' />
              </div>
              <Skeleton className='h-4 w-4' />
            </div>
          ))}
        </div>

        {/* Footer */}
        <SheetFooter className='py-[18px] px-6 flex flex-col w-[300px] sm:w-[380px]'>
          <div className='border-y-[0.5px] py-2 border-[#00000033] w-full flex flex-col gap-3'>
            <Skeleton className='h-[40px] w-[160px]' /> {/* Lang switcher */}
            <Skeleton className='h-[30px] w-[100px]' /> {/* Logout btn */}
          </div>

          <div className='text-xs justify-center pt-9 flex gap-1'>
            <Skeleton className='h-3 w-20' />
            <Skeleton className='h-3 w-16' />
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
