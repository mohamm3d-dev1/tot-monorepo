'use client';

import React from 'react';
import { format } from 'date-fns';
import { Field, FieldProps } from 'formik';
import { Calendar as CalendarIcon } from 'lucide-react';

import { Button, Calendar, Popover, PopoverContent, PopoverTrigger } from '../../../../common';
import { IFormPickerProps } from './FormPicker.types';
import { useTranslate } from '../../../../hooks';
import { cn } from '../../../../utils';

export const FormDatePicker = ({ name, className, disabled = false, mode = 'single' }: IFormPickerProps) => {
  const t = useTranslate('form');
  return (
    <Field name={name}>
      {({ field, form, meta }: FieldProps) => {
        const selectedDate = field.value ? new Date(field.value) : undefined;
        return (
          <Popover>
            <PopoverTrigger asChild>
              <Button
                aria-label="date picker"
                variant="outline"
                disabled={disabled}
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !selectedDate && 'text-muted-foreground',
                  meta.touched && meta.error && 'border-red-500',
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedDate ? format(selectedDate, 'PPP') : <span>{t('pickDate')}</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode={mode}
                className={className}
                selected={selectedDate}
                onSelect={(date: any) => {
                  form.setFieldValue(name, date);
                  form.setFieldTouched(name, true);
                }}
              />
            </PopoverContent>
          </Popover>
        );
      }}
    </Field>
  );
};
