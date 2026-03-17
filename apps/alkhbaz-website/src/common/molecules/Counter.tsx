'use client';

import { useState } from 'react';
import { Loader2, LucideIcon, Minus, Plus } from 'lucide-react';

import { ButtonProps, Button } from '@tot/ui';

export interface CounterProps {
  count?: {
    min?: number;
    max?: number;
    initialValue?: number;
    className?: string;
  };
  icons?: {
    increment?: {
      icon?: LucideIcon;
      className?: string;
    };
    decrement?: {
      icon?: LucideIcon;
      className?: string;
    };
  };
  buttons?: {
    increment?: Omit<ButtonProps, 'onClick'>;
    decrement?: Omit<ButtonProps, 'onClick'>;
  };
  onValueChange: (value: number) => void;
  isLoading: boolean;
}

export const Counter = ({ count, buttons, onValueChange, icons, isLoading }: CounterProps) => {
  const [countValue, setCountCountValue] = useState(count?.initialValue ?? 0);
  const { min = 0, max = 100, className } = count ?? {};
  const increment = () => {
    const newValue = countValue < max ? countValue + 1 : max;
    setCountCountValue(newValue);
    onValueChange(newValue);
  };

  const decrement = () => {
    const newValue = countValue > min ? countValue - 1 : min;
    setCountCountValue(newValue);
    onValueChange(newValue);
  };

  const IconIncrement = icons?.increment?.icon ?? Plus;
  const IconDecrement = icons?.decrement?.icon ?? Minus;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Button
        variant='outline'
        size='icon'
        aria-label='increment'
        onClick={increment}
        disabled={countValue >= max || isLoading}
        className='h-8 w-8'
        {...buttons?.increment}
      >
        <IconIncrement className={`h-3 w-3 ${icons?.increment?.className}`} />
      </Button>

      <span className={`min-w-5 text-center font-medium ${className}`}>
        {isLoading ? <Loader2 className='animate-spin' /> : countValue}
      </span>

      <Button
        variant='outline'
        size='icon'
        aria-label='decrement'
        onClick={decrement}
        disabled={countValue <= min || isLoading}
        className='h-8 w-8'
        {...buttons?.decrement}
      >
        <IconDecrement className={`h-3 w-3 ${icons?.decrement?.className}`} />
      </Button>
    </div>
  );
};
