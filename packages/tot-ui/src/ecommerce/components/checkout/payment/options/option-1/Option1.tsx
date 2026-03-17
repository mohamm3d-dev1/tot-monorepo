'use client';
import { LucideIcon } from 'lucide-react';
import { IconProvider, Label, RadioGroupItem } from '../../../../../../common';
import { cn } from '../../../../../../utils';
import { GDTO } from '@tot/core';

export const Option1 = (props: {
  method: GDTO.IPaymentMethodTypeDTO;
  className?: string;
  icon?: string | LucideIcon;
  label?: string;
  isSelected?: boolean;
}) => {
  const { method, icon, label, className, isSelected } = props;

  return (
    <Label
      htmlFor={method.code}
      className={cn(
        'flex flex-col rtl:items-end p-6 border border-light-200 rounded-lg cursor-pointer gap-3',
        isSelected && 'border-primary border-2',
        className,
      )}
      key={method.code}
    >
      <RadioGroupItem className="hidden" id={method.code} value={method.code as string} />
      {icon && <IconProvider width={25} height={25} icon={icon} />}
      <span className={cn('text-lg', isSelected && 'font-bold')}>{label}</span>
    </Label>
  );
};
