'use client';
import { LucideIcon } from 'lucide-react';
import { IconProvider, Label, RadioGroupItem } from '../../../../../../common';
import { cn } from '../../../../../../utils';
import { GDTO } from '@tot/core';

export const Option3 = (props: {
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
      aria-checked={isSelected}
      className={cn(
        'flex flex-col rtl:items-end p-6 border border-light-200 rounded-lg cursor-pointer gap-3',
        isSelected && 'border-primary border-2',
        className,
      )}
      key={method.code}
    >
      <RadioGroupItem
        className="border-black aria-checked:!border-primary cursor-pointer aria-checked:[&_svg]:stroke-primary aria-checked:[&_svg]:fill-primary shrink-0 [&_svg]:border-primary"
        id={method.code}
        value={method.code as string}
      />
      <span className={cn('text-lg', isSelected && 'font-bold')}>{label}</span>
    </Label>
  );
};
