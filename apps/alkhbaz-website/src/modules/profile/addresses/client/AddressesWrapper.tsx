'use client';
import { AddressManager } from '@/ecommerce/modules/address';
import { useAddress } from '@/ecommerce/modules/address/lib';
import { useEgyptAddress } from '@/helpers';
import { GDTO } from '@tot/core';
import { useSonnerToast } from '@tot/ui';
import { useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@navigation';
import React, { useEffect, useState } from 'react';
import * as Yup from 'yup';

interface IProps {
  locale: string;
  data?: Array<GDTO.IMemberAddressDTO>;
}
export const AddressesWrapper = ({ locale, data }: IProps) => {
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<GDTO.IMemberAddressDTO | null>(null);
  const { data: session } = useSession();
  const { toast } = useSonnerToast();
  const t = useTranslations('profile');
  const router = useRouter();

  const { regionOptions, districtOptions, setSelectedRegion } = useEgyptAddress({
    locale,
    selectedRegionDefaultValue: selectedAddress?.regionId ?? '',
  });
  const { addMyAddress, deleteMyAddress, isLoading, updateMyAddress } = useAddress();

  useEffect(() => {
    if (selectedAddress?.regionId) {
      setSelectedRegion(selectedAddress?.regionId);
    }
  }, [selectedAddress, setSelectedRegion]);

  const handleModifiedData = (values: any) => {
    const { region, regionId, ...rest } = values;

    return {
      ...rest,
      postalCode: values?.postalCode,
      regionId: region?.id,
      regionName: region?.name,
    };
  };
  return (
    <React.Fragment>
      <AddressManager
        locale={locale}
        template={{
          option: 'mini',
          variant: {
            option: 'addresses',
            props: {
              session,
              data,
              blocks: {
                addressItem: {
                  blocks: {
                    addressFormModalProps: {
                      addMyAddress,
                      updateMyAddress,
                      locale,
                      open,
                      setOpen,
                      session,
                      t,
                      toast,
                      handleRefresh: () => router.refresh(),
                      handleModifiedData: handleModifiedData,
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
                      customInitialValues: (address) => {
                        if (address) {
                          setSelectedAddress(address);
                        }
                        return {
                          postalCode: address?.postalCode ?? '',
                          region: address?.regionId
                            ? {
                                id: address?.regionId,
                                name: address?.regionName,
                              }
                            : { id: '', name: '' },
                        };
                      },
                    },
                    deleteModalProps: {
                      deleteMyAddress,
                      handleRefresh: () => router.refresh(),
                      isLoading,
                      locale,
                      open: openDelete,
                      setOpen: setOpenDelete,
                      session,
                      t,
                      toast,
                      callbacks: {
                        onSuccess(data) {
                          setOpenDelete(false);
                          router.refresh();
                        },
                      },
                    },
                  },
                },
                addressFormModal: {
                  handleModifiedData: handleModifiedData,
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
                      region: { id: '', name: '' },
                    };
                  },
                },
              },
            },
          },
        }}
      />
    </React.Fragment>
  );
};
