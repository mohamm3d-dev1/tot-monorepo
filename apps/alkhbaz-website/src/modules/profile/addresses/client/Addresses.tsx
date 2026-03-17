'use client';

import { MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';

import { AddressItem } from './AddressItem';
import { AddAddressModalContainer } from './AddAddressModalContainer';

export const Addresses = ({
  data,
  locale,
}: {
  data?: Array<GDTO.IMemberAddressDTO>;
  locale: string;
}) => {
  const t = useTranslations('profile');

  return (
    <>
      <div className='flex flex-col gap-6 border border-gray/25 rounded-3xl mt-6'>
        <div className='flex items-center gap-4 bg-light rounded-3xl p-6 text-primary'>
          <MapPin />
          <h1 className='text-[20px] font-semibold'>{t('addAddresses')}</h1>
        </div>

        <div className='px-2 md:px-6 flex flex-col gap-4'>
          {data?.map((address, index) => (
            <AddressItem address={address} key={`${address?.id}#${index}`} index={index + 1} />
          ))}
          <AddAddressModalContainer locale={locale} />
        </div>
      </div>
    </>
  );
};
