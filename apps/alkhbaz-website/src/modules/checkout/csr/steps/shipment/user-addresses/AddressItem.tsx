'use client';
import React, { useState } from 'react';
import { useLocale } from 'next-intl';
import { useSession } from 'next-auth/react';
import * as Yup from 'yup';

import { GDTO } from '@tot/core';
import { parseAddress, useEgyptAddress } from '@/helpers';
import { useRouter } from '@/i18n/navigation';
import { AddressManager } from '@/ecommerce/modules/address';
import { cn, Label, RadioGroupItem, useSonnerToast } from '@tot/ui';

export const AddressItem = ({
  address,
  isSelected,
  className,
  t,
  onClick,
  addressData,
  setAddressData,
}: {
  address: GDTO.IMemberAddressDTO;
  isSelected?: boolean;
  className?: string;
  addressData?: GDTO.IMemberAddressDTO | null;
  setAddressData?: React.Dispatch<React.SetStateAction<GDTO.IMemberAddressDTO | null>>;
  t: any;
  onClick: (e: React.MouseEvent<HTMLLabelElement, MouseEvent>) => void;
}) => {
  const {
    address: memberAddress,
    building,
    flat,
    floor,
  } = parseAddress(address?.formattedAddress ?? '');
  const locale = useLocale();
  const router = useRouter();
  const { data: session } = useSession();
  const { toast } = useSonnerToast();
  const [open, setOpen] = useState(false);
  const { regionOptions, districtOptions, setSelectedRegion } = useEgyptAddress({
    locale,
    selectedRegionDefaultValue: address?.regionId,
  });
  const handleModifiedData = (values: any) => {
    const { region, regionId, ...rest } = values;
    return {
      ...rest,
      postalCode: values.city,
      regionId: region?.id,
      regionName: region?.name,
    };
  };
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <Label
      htmlFor={address.id}
      className={cn(
        'flex py-6 px-3 flex-col border border-primary/20 bg-white rounded-lg cursor-pointer gap-3',
        isSelected && 'border border-primary rounded-lg bg-primary/10',
        className,
      )}
      key={address.id}
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        if (!isSelected) {
          onClick(e);
        }
      }}
    >
      <div className='flex justify-between items-center gap-3'>
        <div className='flex gap-2 items-center'>
          <RadioGroupItem
            id={address.id}
            value={address.id as string}
            checked={isSelected}
            className={cn('border-black', isSelected && 'border-primary [&_svg]:fill-primary')}
          />
          <p className={`text-black ${isSelected && 'text-primary'}`}>
            {address.addressType === 1 ? t('Home') : t('Work')}
          </p>
        </div>
        <AddressManager
          locale={locale ?? ''}
          template={{
            option: 'modal',
            variant: {
              option: 'editAddressModal',
              props: {
                handleRefresh: () => router.refresh(),
                handleModifiedData,
                addressData,
                setAddressData,
                open,
                setOpen,
                session,
                t,
                toast,
                address,
                fieldOverrides: {
                  regionId: {
                    name: 'region',
                    type: 'select',
                    onSelectChange: (fieldName: string, newValue: any) => {
                      setSelectedRegion(newValue.value.id);
                    },
                    fieldClassName: 'px-0',
                    options: regionOptions,
                  },
                  city: {
                    type: 'select',
                    fieldClassName: 'px-0',
                    options: districtOptions,
                  },
                },
                validationOverrides: {
                  city: Yup.string().required(t('requiredCity')),
                  regionId: undefined,
                },
                customInitialValues: () => {
                  return {
                    region: address?.regionId
                      ? {
                          id: address?.regionId,
                          name: address?.regionName,
                        }
                      : { id: '', name: '' },
                    city: address?.postalCode,
                  };
                },
              },
            },
          }}
        />
      </div>
      <div
        className={`flex flex-col gap-3 md:gap-1 ${isSelected ? 'text-black' : 'text-black/60'}`}
      >
        <div className='flex items-center gap-1'>
          <p>{t('addressTitle')}:</p>
          <p>{memberAddress}</p>
        </div>
        <div className='flex items-start md:items-center flex-col md:flex-row gap-3 md:gap-1'>
          <div className='flex items-center gap-1'>
            <p>{t('building')}:</p>
            <p>{building}</p>
          </div>
          <div className='flex items-center gap-1'>
            <p>{t('floor')}:</p>
            <p>{floor}</p>
          </div>
          <div className='flex items-center gap-1'>
            <p>{t('flat')}:</p>
            <p>{flat}</p>
          </div>
        </div>
        <div className='flex items-center gap-1'>
          <p>{t('phone')}:</p>
          <p dir='ltr'>{address.phone}</p>
        </div>
        <div className='flex items-center gap-1'>
          <p>{t('name')}:</p>
          <p>
            {address.firstName} {address.lastName}
          </p>
        </div>
      </div>
    </Label>
  );
};
