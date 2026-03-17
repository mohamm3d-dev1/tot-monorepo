'use client';
import { useTranslations } from 'next-intl';
import { GDTO } from '@tot/core';
import { GetComponentProps } from '@/helpers';
import { InfoList } from '@/common';
import { AddressFormModal, DeleteAddressModal } from '../../modal';

export type TAddressItem = {
  address: GDTO.IMemberAddressDTO;
  index: number;
  setAddressData?: React.Dispatch<React.SetStateAction<GDTO.IMemberAddressDTO | null>>;
  blocks: {
    infoList?: Partial<GetComponentProps<typeof InfoList>>;
    addressFormModalProps: Omit<GetComponentProps<typeof AddressFormModal>, 'address'>;
    deleteModalProps: Omit<GetComponentProps<typeof DeleteAddressModal>, 'address'>;
  };
  addressData?: GDTO.IMemberAddressDTO | null;
};

export const AddressItem = ({
  address,
  index,
  blocks,
  setAddressData,
  addressData,
}: TAddressItem) => {
  const t = useTranslations('profile');
  const addressInfoItems = [
    {
      label: {
        text: `${t('region')}:`,
        className: 'font-medium',
      },
      value: {
        text: address?.regionName ?? 'N/A',
        className: 'text-wrap ',
      },
      wrapperClassName: 'flex gap-2 flex-wrap text-black',
    },
    {
      label: {
        text: `${t('building')}:`,
        className: 'font-medium  ',
      },
      value: {
        text: address?.building ?? 'N/A',
        className: 'text-wrap ',
      },
      wrapperClassName: 'flex gap-2 flex-wrap text-black',
    },
  ];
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
            <AddressFormModal
              key={address?.id}
              address={address}
              setAddressData={setAddressData}
              addressData={addressData}
              {...blocks?.addressFormModalProps}
            />
            <DeleteAddressModal address={address} {...blocks?.deleteModalProps} />
          </div>
        </div>
        <InfoList
          items={addressInfoItems}
          containerClassName='flex flex-col gap-2 py-3 px-2 rounded-lg text-wrap border'
          {...blocks?.infoList}
        />
      </div>
    </div>
  );
};
