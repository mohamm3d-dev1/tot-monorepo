import React from 'react';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../common/atoms';

export function PageSizeSelect({
  onValueChange,
  sizes,
  selectedValue,
  children,
}: {
  onValueChange: (value: any) => void;
  sizes: Array<number>;
  selectedValue: number;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center w-full">
      <Select value={`${selectedValue ?? 10}`} onValueChange={onValueChange}>
        <SelectTrigger className="h-[32px] [&_svg]:text-gray-600 [&_span.border-s]:border-s [&_span.border-s]:!border-gray-300 [&_span.border-s]:h-full p-0 w-fit border-gray-300 shadow-none">
          <SelectValue>
            <div className="px-3">{children}</div>
          </SelectValue>
        </SelectTrigger>
        <SelectContent side="top" className="bg-white border-gray-300 w-[40px] h-[180px] p-4">
          {sizes.map(pageSize => (
            <SelectItem
              key={pageSize}
              value={`${pageSize}`}
              className="rounded-none cursor-pointer hover:bg-primary-300 hover:text-[#fff]"
            >
              {pageSize}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
