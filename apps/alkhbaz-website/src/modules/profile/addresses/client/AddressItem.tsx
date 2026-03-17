'use client';
import { memo } from 'react';
import { useLocale, useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';

import { EditAddressModalContainer } from './EditAddressModalContainer';
import { DeleteAddressModalContainer } from './DeleteAddressModalContainer';
import { AddressItemInfo } from './AddressItemInfo';

const AddressItemComp = ({
  address,
  index,
}: {
  address: GDTO.IMemberAddressDTO;
  index: number;
}) => {
  const t = useTranslations('profile');
  const locale = useLocale();
  return (
    <div className='flex-1'>
      <div className='flex flex-col text-gray-200 gap-3'>
        <div className='flex justify-between items-center text-base  text-black'>
          <div className='flex items-center gap-3'>
            <p>
              {t('addressHeader')} {index} :
            </p>
            <span className='font-semibold'>
              {address?.addressType === 2 ? t('home') : t('work')}
            </span>
          </div>

          <div className='flex justify-center lg:justify-end items-center gap-1'>
            <EditAddressModalContainer locale={locale} address={address} />
            <DeleteAddressModalContainer address={address} />
          </div>
        </div>
        <div className='flex flex-col gap-2 py-3 px-2 rounded-lg text-wrap border'>
          <AddressItemInfo label={t('region')} value={address?.regionName ?? 'N/A'} />
          <AddressItemInfo label={t('building')} value={address?.building ?? 'N/A'} />
        </div>
      </div>
    </div>
  );
};

export const AddressItem = memo(AddressItemComp);
