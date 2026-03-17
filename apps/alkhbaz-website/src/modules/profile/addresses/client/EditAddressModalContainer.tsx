'use client';

import { useCallback, useState } from 'react';
import * as Yup from 'yup';
import { useRouter } from '@navigation';
import { useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import { AddressManager } from '@/ecommerce/modules/address';
import { GDTO } from '@tot/core';
import { useSonnerToast } from '@tot/ui';
import { useEgyptAddress } from '@/helpers';

interface IProps {
  locale: string;
  address?: GDTO.IMemberAddressDTO;
}
export const EditAddressModalContainer = ({ locale, address }: IProps) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const t = useTranslations('profile');
  const { data: session } = useSession();
  const { toast } = useSonnerToast();
  const { regionOptions, districtOptions, setSelectedRegion } = useEgyptAddress({
    locale,
    selectedRegionDefaultValue: address?.regionId,
  });
  const handleRefresh = useCallback(() => {
    router.refresh();
  }, [router]);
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
    <AddressManager
      key={address?.id}
      locale={locale}
      template={{
        option: 'modal',
        variant: {
          option: 'editAddressModal',
          props: {
            open,
            handleModifiedData,
            t,
            handleRefresh,
            toast,
            session,
            setOpen,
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
              };
            },
          },
        },
      }}
    />
  );
};
