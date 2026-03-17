'use client';

import { MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';

import { AddressItem } from './AddressItem';
import { AddressFormModal } from '../../modal';
import { useState } from 'react';
import { useRouter } from '@navigation';
import { useSonnerToast } from '@tot/ui';
import { GetComponentProps } from '@/helpers';
import { AddressComponentProps } from '../../../lib';

export type addressesProps = AddressComponentProps & {
  data?: Array<GDTO.IMemberAddressDTO>;
  session: any;
  blocks: {
    addressFormModal?: Partial<Omit<GetComponentProps<typeof AddressFormModal>, 'session'>>;
    addressItem: Omit<GetComponentProps<typeof AddressItem>, 'index' | 'address'>;
  };
};

export const Addresses = ({ data, locale, session, blocks, ...rest }: addressesProps) => {
  const [openAdd, setOpenAdd] = useState(false);
  const [addressData, setAddressData] = useState<GDTO.IMemberAddressDTO | null>(null);
  const t = useTranslations('profile');
  const router = useRouter();
  const { toast } = useSonnerToast();

  const handleRefresh = () => {
    router.refresh();
  };
  return (
    <>
      <div className='flex flex-col gap-6 border border-gray/25 rounded-3xl mt-6'>
        <div className='flex items-center gap-4 bg-light rounded-3xl p-6 text-primary'>
          <MapPin />
          <h1 className='text-[20px] font-semibold'>{t('addAddresses')}</h1>
        </div>

        <div className='px-2 md:px-6 flex flex-col gap-4 pb-4'>
          {data?.map((address, index) => (
            <AddressItem
              address={address}
              addressData={addressData}
              setAddressData={setAddressData}
              key={`${address?.id}#${index}${address?.postalCode}`}
              index={index + 1}
              {...blocks.addressItem}
            />
          ))}
          <AddressFormModal
            locale={locale}
            open={openAdd}
            t={t}
            handleRefresh={handleRefresh}
            toast={toast}
            session={session}
            setOpen={setOpenAdd}
            {...blocks.addressFormModal}
            {...rest}
          />
        </div>
      </div>
    </>
  );
};
