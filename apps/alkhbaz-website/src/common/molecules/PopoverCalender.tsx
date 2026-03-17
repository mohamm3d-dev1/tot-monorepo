'use client';

import { useState } from 'react';

import { Button, ButtonProps, Calendar, Popover, PopoverContent, PopoverTrigger } from '@tot/ui';
import { GetComponentProps } from '@/helpers/types-utils';

export interface IPopoverCalenderProps {
  trigger: ButtonProps & { content: React.ReactNode };
  calendar: GetComponentProps<typeof Calendar>;
  calenderWrapper?: GetComponentProps<typeof PopoverContent>;
}

export const PopoverCalender = ({ trigger, calendar, calenderWrapper }: IPopoverCalenderProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button {...trigger}>{trigger.content}</Button>
      </PopoverTrigger>
      <PopoverContent className='w-auto overflow-hidden border-0 p-0' {...calenderWrapper}>
        <Calendar
          className='bg-white [&>button]:border-none! [&_button]:hover:rounded-full!'
          mode='single'
          selectedClassName='bg-primary text-white'
          monthGridClassName='[&_button]:border-none! [&_button]:hover:rounded-full!'
          {...calendar}
        />
      </PopoverContent>
    </Popover>
  );
};
