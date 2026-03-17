'use client';
import { LucideIcon } from 'lucide-react';
import { IconProvider, Label, RadioGroupItem } from '../../../../../../common';
import { cn } from '../../../../../../utils';
import { GDTO } from '@tot/core';

export const Option2 = (props: {
  method: GDTO.IPaymentMethodTypeDTO;
  className?: string;
  icon?: string | LucideIcon;
  label?: string;
  description?: string;
  isSelected?: boolean;
}) => {
  const { method, icon, label, className, isSelected, description } = props;

  return (
    <Label
      htmlFor={method.code}
      className={cn(
        'border border-light-200 rounded-none cursor-pointer flex gap-4 flex-col p-5',
        isSelected && 'border-primary border-2 bg-black text-white',
        className,
      )}
      key={method.code}
    >
      <div className="flex items-center gap-8  ">
        <RadioGroupItem
          className="border-gray-200 aria-checked:!border-white aria-checked:[&_svg]:stroke-white aria-checked:[&_svg]:fill-white shrink-0 [&_svg]:border-primary"
          id={method.code}
          value={method.code as string}
        />
        <div className="flex items-start justify-between w-full pb-3">
          <div className="flex flex-col gap-2">
            <p className={cn('text-lg', isSelected && 'font-bold')}>{label}</p>
            {description && <p className="text-sm text-light-500">{description}</p>}
          </div>

          {icon && <IconProvider className="shrink-0" width={25} height={25} icon={icon} />}
        </div>
      </div>
    </Label>
  );
};
