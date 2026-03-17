import { cn } from '@tot/ui';
import React from 'react';

export interface FilterItemProps {
  item: {
    label: string;
    value: string;
    checked: boolean;
    onCheckedChange: (value: string) => void;
    inputClassName?: string;
    labelClassName?: string;
  };
  wrapperClassName?: string;
}

export const FilterItem: React.FC<FilterItemProps> = ({ item, wrapperClassName }) => {
  return (
    <label className='flex items-center gap-3 cursor-pointer'>
      <input
        type='checkbox'
        checked={item.checked}
        onChange={(e) => item.onCheckedChange(item.value)}
        className={cn(
          `h-5 w-5 rounded border-2 border-primary 
       appearance-none cursor-pointer transition-all
       bg-white 
       checked:bg-primary checked:border-primary
       checked:before:content-['✓'] checked:before:text-white 
       checked:before:text-sm checked:before:flex checked:before:items-center 
       checked:before:justify-center`,
          item.inputClassName,
        )}
      />

      <p className={cn('text-base text-primary', item.labelClassName)}>{item.label}</p>
    </label>
  );
};
