'use client';

import { useField } from 'formik';
import { Switch } from '../../../common';
import { cn } from '../../../utils';

interface SwitchFieldProps {
  name: string;
  className?: string;
  disabled?: boolean;
}

export const SwitchField = ({ name, className, disabled = false }: SwitchFieldProps) => {
  const [field, meta, helpers] = useField(name);

  return (
    <Switch
      id={name}
      checked={field.value}
      onCheckedChange={checked => helpers.setValue(checked)}
      disabled={disabled}
      aria-readonly={disabled}
      className={cn('data-[state=checked]:bg-primary-300', meta.touched && meta.error && 'border-red-500', className)}
    />
  );
};
