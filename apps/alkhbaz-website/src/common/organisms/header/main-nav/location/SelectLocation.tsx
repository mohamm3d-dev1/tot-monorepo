'use client';

import { DropdownMenuItem } from '@tot/ui';
import { ChevronDown } from 'lucide-react';

import { Dropdown } from '@/common/molecules';
import { SelectLocationProps } from './types';

export const SelectLocation = ({
  locations,
  onSelectChange,
  setOpen,
  locale,
  selectedLocation,
  defaultLabel,
  isLoading,
}: SelectLocationProps) => {
  return (
    <Dropdown
      dropdownContent={{
        content: (
          <div className='w-full min-w-[250px] flex flex-col items-start z-10000'>
            {locations?.map((location) => (
              <DropdownMenuItem
                key={location.value}
                className='w-full text-base cursor-pointer p-3 rounded-lg hover:bg-primary/10 hover:border-none flex items-center gap-3'
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectChange(location);
                }}
              >
                <input
                  type='radio'
                  value={location.value}
                  id={location.value}
                  checked={selectedLocation?.value === location.value}
                  onChange={() => {
                    onSelectChange(location);
                  }}
                  readOnly
                  className='cursor-pointer'
                />
                <label htmlFor={location.value} className='cursor-pointer flex-1'>
                  {location.label}
                </label>
              </DropdownMenuItem>
            ))}
          </div>
        ),
        className: 'w-full p-2 border-[#00000033]',
      }}
      menuProps={{
        dir: locale === 'ar' ? 'rtl' : 'ltr',
      }}
      dropdownTrigger={
        <div className='flex justify-between items-center border border-primary mb-3 py-2 rounded-lg bg-primary/10 px-2'>
          <p className='text-[#05001A99] py-2'>
            {isLoading
              ? 'isLoading...'
              : selectedLocation?.label
                ? selectedLocation?.label
                : defaultLabel}
          </p>
          <ChevronDown />
        </div>
      }
    />
  );
};
