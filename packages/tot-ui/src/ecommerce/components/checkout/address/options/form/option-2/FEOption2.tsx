'use client';
import { Button } from '../../../../../../../common';
import { useLoader, useTranslate } from '../../../../../../../hooks';
import { IAddressOffCanvasProps } from './types';
import { addOrEditAddress, addOrEditShipmentToCart } from '../../../addressHandler';
import { GDTO, Utils } from '@tot/core';
import { FormikHelpers, FormikValues } from 'formik';
import { useState } from 'react';
import { AddressFormDesktop } from './AddressFormDesktop';

export const FEOption2 = ({
  memberId,
  onFinish,
  setOpenModal,
  addressData,
  cartData,
  children,
  className,
  setIsLoading,
  isLoading,
}: IAddressOffCanvasProps) => {
  const t = useTranslate('addressOffcanvas');
  const [loading, setLoading] = useState(false);
  const { showLoader, hideLoader } = useLoader();
  const onSubmit = async (values: FormikValues, formikHelpers: FormikHelpers<FormikValues>) => {
    setIsLoading ? setIsLoading(true) : setLoading(true);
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

      if (!data) {
        onFinish({ error: t('genericError'), trace: error });
      } else if (data && !cartData) {
        onFinish({ data });
      }
    }

    if (cartData) {
      const { data: updatedCart, error: cartError } = await addOrEditShipmentToCart({
        addressData: _updatedAddress,
        cart: cartData,
      });

      if (updatedCart) onFinish({ data: updatedCart });
      else onFinish({ error: t('genericError'), trace: cartError });
    }
    setIsLoading ? setIsLoading(false) : setLoading(false);
    setOpenModal?.(false);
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
    <div className={className}>
      <AddressFormDesktop className="py-4" onSubmit={onSubmit} initialValues={initialValues} />
      {children ? (
        children
      ) : (
        <Button
          type="submit"
          aria-label="Submit"
          disabled={isLoading ?? loading}
          variant="default"
          form="address-form"
          className="bg-primary rounded-lg !text-white  py-2.5"
        >
          {t('submit')}
        </Button>
      )}
    </div>
  );
};
