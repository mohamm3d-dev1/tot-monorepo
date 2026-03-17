'use client';

import React, { useState } from 'react';
import { CalendarIcon } from 'lucide-react';

import { Button, Popover, PopoverContent, PopoverTrigger, Calendar } from '../../atoms';
import {CalendarProps} from '../../atoms/calendar';
import { useField } from 'formik';
// import { useTranslate } from '@app/hooks';
import { useSearchParams } from 'next/navigation';
import moment from 'moment';
import { cn } from '../../../utils';

export const DateField = ({
  className,
  name,
  btnContent,
  ...rest
}: CalendarProps & {
  className?: string;
  name: string;
  btnContent?: string;
}) => {
  // const t = useTranslate('COMP_GlobalFilter');
  const [field, meta, helpers] = useField({ name });
  const [open, setOpen] = useState(false);
  const searchParams = useSearchParams();
  const value = searchParams.get(name);
  const parsedDate = value ? moment.utc(value, 'YYYY-MM-DD').toDate() : null;
  const formattedDate =
    parsedDate && !isNaN(parsedDate.getTime()) ? (
      <span className="font-bold text-primary">{moment(parsedDate).format('YYYY-MM-DD')}</span>
    ) : (
      // t('SELECT_DATE')
      ''
    );

  return (
    <Popover open={open} onOpenChange={() => setOpen(!open)}>
      <PopoverTrigger asChild>
        <Button
          variant={'outline'}
          aria-label="date"
          onClick={() => setOpen(!open)}
          className={cn(
            'w-full justify-between text-left font-normal',
            !field.value && 'text-muted-foreground',
            className,
          )}
        >
          <div className="flex items-center gap-2">
            {btnContent && <span className="text-dark">{btnContent}</span>}
            {field.value ? (
              <span className="font-bold text-primary">{moment(field.value).format('YYYY-MM-DD')}</span>
            ) : (
              formattedDate
            )}
          </div>
          <CalendarIcon />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="flex w-auto flex-col space-y-2 p-0">
        <div className="rounded-md border">
          <Calendar
            className="bg-[linear-gradient(117.63deg,_#5D1B92_27.19%,_#98217E_121.89%)]"
            mode="single"
            selected={field.value}
            onSelect={date => {
              if (date) {
                const utcDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
                helpers.setValue(utcDate);
                setOpen(!open);
              }
            }}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
};
