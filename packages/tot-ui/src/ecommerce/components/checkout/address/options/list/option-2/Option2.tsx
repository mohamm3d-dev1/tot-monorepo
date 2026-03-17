'use client';
import { Milestone, Trash } from 'lucide-react';

import { GDTO } from '@tot/core';

import { useTranslate } from '../../../../../../../hooks';
import { AddressSplitter } from '../../../helpers/AddressSplitter';

export const Option2 = ({
  address,
  className,
  onClick,
}: {
  address: GDTO.IMemberAddressDTO;
  className?: string;
  onClick: (selected: GDTO.IMemberAddressDTO) => void;
}) => {
  const t = useTranslate('address-list');
  return (
    <div className={`flex gap-2 items-start w-full ${className}`}>
      <Milestone />
      <div className="flex flex-col gap-2 w-full">
        <div className="w-full flex items-center justify-between">
          <h3 className="text-primary font-bold">{t(address.addressType === 1 ? 'Work' : 'Home')}</h3>
          <Trash className="text-gray-200" onClick={() => onClick(address)} />
        </div>
        <AddressSplitter address={address?.formattedAddress} />
      </div>
    </div>
  );
};
