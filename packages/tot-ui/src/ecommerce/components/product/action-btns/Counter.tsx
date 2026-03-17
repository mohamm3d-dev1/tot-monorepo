'use client';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { cn } from '../../../../utils';

export const Counter = ({
  className,
  onChange,
  max,
  step,
  min = 1,
  defaultValue,
  disabledIncrementButton,
  disabledDecrementButton,
}: {
  className?: string;
  onChange: (val: number) => void;
  max?: number;
  step?: number;
  min: number;
  defaultValue: number;
  disabledIncrementButton?: boolean;
  disabledDecrementButton?: boolean;
}) => {
  const [count, setCount] = useState(defaultValue);

  const handleIncrement = () => {
    if (max && count + (step ?? 1) <= max) {
      onChange(count + (step ?? 1));
      setCount(prev => prev + (step ?? 1));
    } else if (!max) {
      onChange(count + (step ?? 1));
      setCount(prev => prev + (step ?? 1));
    }
  };

  const handleDecrement = () => {
    if (count - (step ?? 1) >= min) {
      onChange(count - (step ?? 1));
      setCount(prev => prev - (step ?? 1));
    }
  };

  return (
    <div className={cn('w-full h-10 flex  bg-white items-end  rounded-[8px] overflow-hidden', className)}>
      <button
        onClick={handleDecrement}
        disabled={disabledDecrementButton ?? false}
        className="rounded-[8px] h-full px-2 bg-tertiary hover:bg-tertiary/80  text-primary text-2xl cursor-pointer font-bold transition-colors counter-button-disabled"
      >
        <Minus />
      </button>

      <div className="flex-1 h-full flex justify-center items-center text-gray-600 font-semibold">{count}</div>

      <button
        onClick={handleIncrement}
        disabled={disabledIncrementButton ?? false}
        className="rounded-[8px] h-full px-2 bg-primary hover:bg-primary/80 text-white text-2xl font-bold cursor-pointer transition-colors counter-button-disabled"
      >
        <Plus />
      </button>
    </div>
  );
};
