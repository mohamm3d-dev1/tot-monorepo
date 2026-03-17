'use client';
import React from 'react';

import { ChevronDown } from 'lucide-react';

import { Dropdown } from './Dropdown';
import { cn } from '@tot/ui';

interface ISortDropdownProps {
  selectedSort: {
    label: string;
    value: string;
  };
  onSortChange: (value: string) => void;
  items: {
    label: string;
    value: string;
    className?: string;
  }[];
  title?: {
    label: string;
    className?: string;
  };
  wrapperClassName?: string;
}

export const SortDropdown = ({
  items,
  onSortChange,
  selectedSort,
  title,
  wrapperClassName,
}: ISortDropdownProps) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div className={`flex items-center gap-1 md:gap-3 ${wrapperClassName}`}>
      {title && <p className={cn('text-nowrap', title.className)}>{title.label}</p>}
      <Dropdown
        menuProps={{
          open,
          onOpenChange: setOpen,
        }}
        dropdownTrigger={
          <div className='text-primary text-base font-bold flex items-center gap-1 bg-light py-1 md:px-3 px-2 rounded-md cursor-pointer'>
            <p className='text-nowrap'> {selectedSort.label}</p>
            <ChevronDown className='w-5 h-5' />
          </div>
        }
        dropdownContent={{
          className: 'border-primary/10',
          content: (
            <div className='p-3 flex flex-col gap-2'>
              {items.map((item, index) => (
                <p
                  key={index}
                  className={`text-primary font-bold text-center cursor-pointer rounded-lg hover:bg-primary/7 p-2 text-nowrap ${item.className} ${
                    selectedSort.value === item.value ? 'bg-light' : ''
                  }`}
                  onClick={() => {
                    onSortChange(item.value);
                    setOpen(false);
                  }}
                >
                  {item.label}
                </p>
              ))}
            </div>
          ),
        }}
      />
    </div>
  );
};
