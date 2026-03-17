'use client';
import React, { useState } from 'react';
import { Button, SheetClose } from '../../../../common';
import { ResponsiveDrawer } from '../../responsive-drawer';
import { useLoader, useTranslate } from '../../../../hooks';
import { AddressForm } from '.';

import { FormikHelpers, FormikValues } from 'formik';
import { GDTO, Utils } from '@tot/core';
import { addOrEditAddress, addOrEditShipmentToCart } from '../address/addressHandler';

import { ICanvasAddress } from './types';

export const CanvasAddress = ({
  memberId,
  onFinish,
  onLoading,
  addressData,
  children,
  cartData,
  setIsLoading,
  isLoading,
}: ICanvasAddress) => {
  const [open, setOpen] = useState(false);
  const t = useTranslate('addressOffcanvas');
  const { showLoader, hideLoader } = useLoader();

  const onSubmit = async (values: FormikValues, formikHelpers: FormikHelpers<FormikValues>) => {
    setIsLoading?.(true);
    showLoader();
    const _updatedAddress: GDTO.IMemberAddressDTO = {
      key: values.id ?? undefined,
      firstName: Utils.convertArabicToEnglish(values.firstName),
      addressType: Number(values.addressType),
      lastName: Utils.convertArabicToEnglish(values.lastName),
      phone: Utils.convertArabicToEnglish(values.phone),
      email: Utils.convertArabicToEnglish(values.email),
      countryName: Utils.convertArabicToEnglish(values.countryName),
      countryCode: Utils.convertArabicToEnglish(values.countryCode),
      postalCode: Utils.convertArabicToEnglish(values.city),
      city: Utils.convertArabicToEnglish(values.city),
      regionId: Utils.convertArabicToEnglish(values.regionId),
      regionName: Utils.convertArabicToEnglish(values.regionName),
      address: Utils.convertArabicToEnglish(values.address),
      building: Utils.convertArabicToEnglish(values.building),
      floor: Utils.convertArabicToEnglish(values.floor),
      flat: Utils.convertArabicToEnglish(values.flat),
    } as GDTO.IMemberAddressDTO;
    if (memberId) {
      const { data, error } = await addOrEditAddress({ addressData: _updatedAddress, memberId });
      if (error) {
        onFinish({ error: t('genericError'), trace: error });
        setIsLoading?.(false);
        return;
      }
    }

    const { data: updatedCart, error: cartError } = await addOrEditShipmentToCart({
      addressData: _updatedAddress,
      cart: cartData,
    });

    if (cartError) onFinish({ error: t('genericError'), trace: cartError });
    onFinish({ data: updatedCart });
    setIsLoading?.(false);
    setOpen(false);
    hideLoader();
  };

  const initialValues = {
    id: addressData?.id ?? '',
    addressType: addressData?.addressType ? addressData.addressType.toString() : '',
    firstName: addressData?.firstName ?? '',
    lastName: addressData?.lastName ?? '',
    phone: addressData?.phone ?? '',
    email: addressData?.email ?? '',
    countryName: addressData?.countryName ?? 'Egypt',
    countryCode: addressData?.countryCode ?? 'EGY',
    postalCode: addressData?.city ?? '00202',
    regionId: addressData?.regionId ?? '',
    city: addressData?.city ?? '',
    address: addressData?.address ?? '',
    building: addressData?.building ?? '',
    floor: addressData?.floor ?? '',
    flat: addressData?.flat ?? '',
    regionName: addressData?.regionName ?? '',
  };

  return (
    <ResponsiveDrawer
      open={open}
      onOpenChange={setOpen}
      header={t(addressData ? 'editAddress' : 'addAddress')}
      trigger={children}
      content={<AddressForm onSubmit={onSubmit} initialValues={initialValues} />}
      footer={
        <React.Fragment>
          <SheetClose asChild>
            <Button
              type="reset"
              aria-label="Cancel"
              variant="outline"
              className="w-full rounded-lg bg-white/80 border-primary !text-primary py-2.5"
              onClick={() => setOpen(false)}
            >
              {t('cancel')}
            </Button>
          </SheetClose>
          {onLoading && isLoading && onLoading(isLoading)}
          {!isLoading && (
            <Button
              type="submit"
              aria-label="Submit"
              disabled={isLoading}
              variant="default"
              form="address-form"
              className="bg-primary rounded-lg !text-white w-full py-2.5"
            >
              {t('submit')}
            </Button>
          )}
        </React.Fragment>
      }
    />
  );
};
