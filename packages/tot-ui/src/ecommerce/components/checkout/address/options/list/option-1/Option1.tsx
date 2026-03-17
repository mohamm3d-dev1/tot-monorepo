'use client';
import { GDTO } from '@tot/core';

import { cn } from '../../../../../../../utils';
import { Milestone } from 'lucide-react';
import { AddressSplitter } from '../../../helpers/AddressSplitter';

export const Option1 = ({
  address,
  className,
  name,
  onClick,
  children,
  checked,
}: {
  address: GDTO.IMemberAddressDTO;
  className?: string;
  name: string;
  memberId?: string;
  checked?: boolean;
  children?: React.ReactNode;
  onClick: (selected: GDTO.IMemberAddressDTO) => void;
}) => {
  return (
    <div onClick={() => onClick(address)} className={cn('flex items-start w-full bg-white p-2', className)}>
      <div className="flex flex-col gap-2 w-full">
        <div className="flex items-start justify-between w-full">
          <div className="flex gap-4 items-center">
            <input
              type="radio"
              name={name}
              checked={checked}
              className="border-gray-200 aria-checked:!border-primary aria-checked:[&_svg]:stroke-primary aria-checked:[&_svg]:fill-primary shrink-0 [&_svg]:border-primary"
            />
            <h3>{address.addressType === 1 ? 'Work' : 'Home'}</h3>
          </div>
          {children}
        </div>
        <div className="ps-6 flex gap-1">
          <Milestone />
          <p>
            <AddressSplitter address={address?.formattedAddress} />
          </p>
        </div>
      </div>
    </div>
  );
};
