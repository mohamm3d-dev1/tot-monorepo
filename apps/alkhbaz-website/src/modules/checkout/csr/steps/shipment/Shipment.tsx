'use client';
import { useLocale, useTranslations } from 'next-intl';
import * as Yup from 'yup';

import { handleChangeShipment } from '@/ecommerce/modules/cart/lib/hooks/helpers';
import { useLoader, useSonnerToast, Utils } from '@tot/ui';
import { SplitedAddressForm } from '@/common/molecules/forms';
import { useCart } from '@/ecommerce/modules/cart/lib/hooks';
import { Actions, GDTO } from '@tot/core';

import { Addresses } from './user-addresses';

import { useEgyptAddress } from '@/helpers';
import { useRouter } from '@/i18n/navigation';

import zones from '../../../../../../public/data/egypt.json';
import { useSession } from 'next-auth/react';

export const Shipment = ({
  addresses,
  cart,
}: {
  addresses?: GDTO.IMemberAddressDTO[];
  cart: GDTO.ICartDTO;
}) => {
  const t = useTranslations('checkout');
  const locale = useLocale();
  const { toast } = useSonnerToast();
  const { showLoader } = useLoader();
  const { data: session } = useSession();
  const { createOrUpdateShipmentAction } = useCart();
  const router = useRouter();
  const regions = Object(zones)['alkhbaz'] ?? zones['tot'];
  const { regionOptions, districtOptions, setSelectedRegion } = useEgyptAddress({
    locale,
    selectedRegionDefaultValue: cart?.shipments?.at(0)?.deliveryAddress?.regionId,
  });

  const handleSubmit = async (values: any, formikHelpers: any) => {
    const { region, regionId, ...rest } = values;

    const _selectedInventory = regions.filter(
      (i: any) => i.ffcId === session?.selectedInventory?.outerId,
    );

    const selectedRegion: Array<{
      id: string;
      ar: string;
      en: string;
      districts?: Array<{ id: string; ar: string; en: string }>;
    }> = _selectedInventory?.filter((i: any) => [i.ar, i.en].includes(region.name)) ?? [];

    const filteredSelectedRegion = selectedRegion.filter(Boolean);
    const deliveryCityId = rest?.city;
    const deliveryPostalCode = rest?.postalCode;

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
    const ship = cart?.shipments;
    if (ship && ship.length > 1) {
      const { data: newCart } = (await Actions.graph.cart.clearDefaultCartShipments()) ?? {};
    }
    const shipment = {
      id: cart?.shipments?.at(0)?.id,
      shipmentMethodCode: cart?.availableShippingMethods?.at(0)?.code,
      shipmentMethodOption: cart?.availableShippingMethods?.at(0)?.optionName,
      fulfillmentCenterId: cart?.fulfillmentCenterId,
      deliveryAddress: values
        ? {
            ...rest,
            key: cart?.shipments?.at(0)?.deliveryAddress?.id,
            id: cart?.shipments?.at(0)?.deliveryAddress?.id,
            postalCode: values.city,
            regionId: region.id,
            regionName: region.name,
            addressType: 1,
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
          router.push(`/checkout/payment`);
        },
        onServerError(error) {
          toast({
            title: t(`GENERIC_ERR_MSG`),
            variant: 'error',
          });
          formikHelpers?.setFieldError('errorSummary', t('GENERIC_ERR_MSG'));
        },
        onValidationError(error) {
          toast({
            title: t(`GENERIC_ERR_MSG`),
            variant: 'error',
          });
          formikHelpers?.setFieldError('errorSummary', t('GENERIC_ERR_MSG'));
        },
      },
    });
  };
  return (
    <>
      {addresses ? (
        <Addresses addresses={addresses} cart={cart} />
      ) : (
        <SplitedAddressForm
          onSubmit={handleSubmit}
          t={t}
          formId='address-form'
          address={cart.shipments?.at(0)?.deliveryAddress}
          fieldOverrides={{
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
          }}
          validationOverrides={{
            city: Yup.string().required(t('requiredCity')),
            regionId: undefined,
          }}
          customInitialValues={() => {
            return {
              region: cart.shipments?.at(0)?.deliveryAddress?.regionId
                ? {
                    id: cart.shipments?.at(0)?.deliveryAddress?.regionId,
                    name: cart.shipments?.at(0)?.deliveryAddress?.regionName,
                  }
                : { id: '', name: '' },
            };
          }}
          form={{
            ActionComponent: () => <></>,
          }}
          locale={locale}
        />
      )}
    </>
  );
};
