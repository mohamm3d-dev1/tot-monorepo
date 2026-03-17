'use client';

import { GDTO } from '@tot/core';
import { cn, Image, Label, RadioGroupItem } from '@tot/ui';

export const PaymentItem = (props: {
  method: GDTO.IPaymentMethodTypeDTO;
  className?: string;
  icon?: string;
  label?: string;
  isSelected?: boolean;
  isLoading?: boolean;
}) => {
  const { method, icon, label, className, isSelected, isLoading } = props;

  return (
    <Label
      htmlFor={method.code}
      className={cn(
        'flex py-6 px-3 rounded-md cursor-pointer gap-3 items-center bg-primary/10',
        isSelected && 'bg-primary text-white',
        className,
      )}
      key={method.code}
    >
      <RadioGroupItem
        id={method.code}
        disabled={isLoading}
        value={method.code as string}
        className={cn('border-black', isSelected && 'border-white [&_svg]:fill-white')}
      />
      <span className={cn('text-lg', isSelected && 'font-bold')}>{label}</span>
      {icon && <Image src={icon} alt={label} width={50} height={50} />}
    </Label>
  );
};
