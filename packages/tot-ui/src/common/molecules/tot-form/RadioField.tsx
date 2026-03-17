'use client';

import { useField } from 'formik';
import { Label, RadioGroup, RadioGroupItem } from '../../../common';
import { cn } from '../../../utils';

interface RadioFieldProps {
  name: string;
  options: Array<{ label: string; value: string }>;
  className?: string;
  disabled?: boolean;
}

export const RadioField = ({ name, options, className, disabled = false }: RadioFieldProps) => {
  const [field, meta, helpers] = useField(name);

  return (
    <RadioGroup
      onValueChange={value => helpers.setValue(value)}
      defaultValue={field.value}
      disabled={disabled}
      aria-readonly={disabled}
      className={cn(meta.touched && meta.error && 'border-red-500', className)}
    >
      {options.map(option => (
        <div key={option.value} className="flex items-center space-x-2">
          <RadioGroupItem value={option.value} />
          <Label>{option.label}</Label>
        </div>
      ))}
    </RadioGroup>
  );
};
