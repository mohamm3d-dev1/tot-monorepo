'use client';
import * as Yup from 'yup';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';

import { AddressManager } from '@/ecommerce/modules/address';
import { CheckoutCard, CheckoutTitle } from '@/common';
import { RadioGroup, useLoader, useSonnerToast, Utils } from '@tot/ui';
import { useRouter } from '@/i18n/navigation';
import { compareAddresses, useEgyptAddress } from '@/helpers';
import { Actions, GDTO } from '@tot/core';

import { AddressItem } from './AddressItem';

import { handleChangeShipment } from '@/ecommerce/modules/cart/lib/hooks/helpers';
import { useCart } from '@/ecommerce/modules/cart/lib/hooks';
import zones from '../../../../../../../public/data/egypt.json';

export const Addresses = ({
  addresses,
  cart,
}: {
  addresses?: GDTO.IMemberAddressDTO[];
  cart: GDTO.ICartDTO;
}) => {
  const t = useTranslations('checkout');
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();
  const { hideLoader, showLoader } = useLoader();
  const { toast } = useSonnerToast();
  const { createOrUpdateShipmentAction } = useCart();
  const regions = Object(zones)['alkhbaz'] ?? zones['tot'];
  const locale = useLocale();
  const [addressData, setAddressData] = useState<GDTO.IMemberAddressDTO | null>(null);
  const { regionOptions, districtOptions, setSelectedRegion } = useEgyptAddress({
    locale,
  });
  const handleCreateOrUpdateShipment = async (address: GDTO.IMemberAddressDTO) => {
    const _selectedInventory = regions.filter(
      (i: any) => i.ffcId === session?.selectedInventory?.outerId,
    );

    const selectedRegion: Array<{
      id: string;
      ar: string;
      en: string;
      districts?: Array<{ id: string; ar: string; en: string }>;
    }> = _selectedInventory?.filter((i: any) => [i.ar, i.en].includes(address?.regionName)) ?? [];

    const filteredSelectedRegion = selectedRegion.filter(Boolean);
    const deliveryCityId = address?.city;
    const deliveryPostalCode = address?.postalCode;

    if (
      !filteredSelectedRegion.length ||
      !filteredSelectedRegion.some((r) =>
        r.districts?.some((city) => city.id === deliveryCityId || city.id === deliveryPostalCode),
      )
    ) {
      toast({
        variant: 'error',
        title: t('invalidDeliveryAddress'),
      });
      return;
    }

    showLoader();
    if (!cart) {
      toast({
        variant: 'error',
        title: t('GENERIC_ERR_MSG'),
      });
      return;
    }
    const ship = cart?.shipments;
    if (ship && ship.length > 1) {
      const { data: newCart } = (await Actions.graph.cart.clearDefaultCartShipments()) ?? {};
    }
    const shipment = {
      id: cart?.shipments?.at(0)?.id,
      shipmentMethodCode: cart?.availableShippingMethods?.at(0)?.code,
      shipmentMethodOption: cart?.availableShippingMethods?.at(0)?.optionName,
      fulfillmentCenterId: cart?.fulfillmentCenterId,
      deliveryAddress: address
        ? {
            ...address,
            key: cart?.shipments?.at(0)?.deliveryAddress?.id,
            id: cart?.shipments?.at(0)?.deliveryAddress?.id,
          }
        : undefined,
    };
    const submittedData = {
      cartId: cart?.id,
      type: 'withShipments',
      shipment: Utils.cleanEmpty(shipment) as any,
    };
    await handleChangeShipment({
      values: submittedData,
      createOrUpdateShipmentAction,
      callbacks: {
        onSuccess(data) {
          toast({
            title: t(`shipmentCreate`),
            variant: 'success',
          });
        },
        onServerError(error) {
          toast({
            title: t(`GENERIC_ERR_MSG`),
            variant: 'error',
          });
        },
        onValidationError(error) {
          toast({
            title: t(`GENERIC_ERR_MSG`),
            variant: 'error',
          });
        },
      },
    });
    router.refresh();
    hideLoader();
  };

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
    <>
      <CheckoutCard className='bg-light rounded-sm'>
        <CheckoutTitle className='font-bold text-primary border-b border-primary/20 pb-3 mb-3'>
          {t('selectYourAddress')}
        </CheckoutTitle>
        <RadioGroup
          className='flex flex-col gap-4'
          name='address'
          dir={locale === 'ar' ? 'rtl' : 'ltr'}
        >
          {addresses?.map((address) => (
            <AddressItem
              key={address.id}
              address={address}
              addressData={addressData}
              setAddressData={setAddressData}
              isSelected={compareAddresses(cart?.shipments?.at(0)?.deliveryAddress, address)}
              t={t}
              onClick={async (e) => {
                e.stopPropagation();
                e.preventDefault();
                handleCreateOrUpdateShipment(address);
              }}
            />
          ))}
        </RadioGroup>
        <div className='pt-5'>
          <AddressManager
            locale={locale}
            template={{
              option: 'modal',
              variant: {
                option: 'addAddressModal',
                props: {
                  handleRefresh: () => router.refresh(),
                  open,
                  handleModifiedData,
                  setOpen,
                  session,
                  t,
                  toast,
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
                    return { region: { id: '', name: '' } };
                  },
                },
              },
            }}
          />
        </div>
      </CheckoutCard>
    </>
  );
};
