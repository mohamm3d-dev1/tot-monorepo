'use client';
import React, { useState } from 'react';
import { Milestone, Plus } from 'lucide-react';

import { GDTO } from '@tot/core';

import { ResponsiveDrawer } from '../../../../../responsive-drawer';
import { addOrEditAddress, addOrEditShipmentToCart } from '../../../addressHandler';
import { Button, SheetClose } from '../../../../../../../common';
import { useLoader, useTranslate } from '../../../../../../../hooks';
import { IAddressListProps } from './types';
import { Option1 } from './Option1';
import { AddressSplitter } from '../../../helpers/AddressSplitter';
import { CanvasAddress } from '../../../../../../../ecommerce/components/checkout/common/CanvasAddress';
import { Utils } from '../../../../../../../utils';
export const LEOption1 = ({ addresses, onFinish, onLoading, cartData, memberId }: IAddressListProps) => {
  const t = useTranslate('address-list');
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { showLoader, hideLoader } = useLoader();
  const [selectedAddress, setSelectedAddress] = useState<GDTO.IMemberAddressDTO | undefined>(undefined);
  const onSubmit = async ({ addressData }: { addressData: any }) => {
    setIsLoading(true);
    showLoader();
    if (memberId) {
      const res = addOrEditAddress({ addressData, memberId });
    }
    const { data, error } = await addOrEditShipmentToCart({
      addressData: Utils.cleanEmpty(addressData) as GDTO.IMemberAddressDTO,
      cart: cartData,
    });
    if (data) {
      onFinish({ data });
      setOpen(false);
    } else onFinish({ error: t('genericError'), trace: error });
    setIsLoading(false);
    hideLoader();
  };
  return (
    <ResponsiveDrawer
      trigger={
        cartData.shipments?.at(0)?.deliveryAddress ? (
          <Button
            variant="ghost"
            aria-label="address"
            className="flex w-full text-black justify-start items-start gap-2 !h-auto"
          >
            <Milestone />
            <div className="flex gap-1 text-start text-wrap">
              <p>{cartData.shipments?.at(0)?.deliveryAddress?.address}</p>
              <p>
                <AddressSplitter address={cartData.shipments?.at(0)?.deliveryAddress?.formattedAddress} />
              </p>
            </div>
          </Button>
        ) : (
          <Button aria-label="address" variant="ghost" className="flex w-full text-black justify-center">
            {t('emptyAddressMessage')}
          </Button>
        )
      }
      open={open}
      onOpenChange={setOpen}
      content={
        <>
          <div className="flex flex-col gap-3">
            {addresses?.map((address: GDTO.IMemberAddressDTO) => (
              <Option1
                key={address.id}
                address={address}
                memberId={memberId}
                checked={selectedAddress?.id === address.id}
                name={'address'}
                onClick={(selected: GDTO.IMemberAddressDTO) => setSelectedAddress(selected)}
              >
                <CanvasAddress
                  cartData={cartData}
                  memberId={memberId}
                  onFinish={onFinish}
                  isLoading={isLoading}
                  setIsLoading={setIsLoading}
                  addressData={selectedAddress}
                  onLoading={onLoading}
                >
                  <Button
                    aria-label="edit address"
                    variant="ghost"
                    disabled={isLoading}
                    className="underline gap-2 relative z-30  p-0 !text-primary "
                  >
                    {t('editAddress')}
                  </Button>
                </CanvasAddress>
              </Option1>
            ))}
          </div>

          <div className="flex items-center w-full my-4">
            <div className="flex-grow h-px bg-gray-400"></div>
            <p className="px-3">{t('or')}</p>
            <div className="flex-grow h-px bg-gray-400"></div>
          </div>
          <CanvasAddress
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            cartData={cartData}
            memberId={memberId}
            onFinish={onFinish}
            onLoading={onLoading}
          >
            <Button
              aria-label="add address"
              variant="ghost"
              disabled={isLoading}
              className="underline flex items-center gap-2 justify-center !text-primary  w-full py-2.5"
            >
              <Plus />
              {t('addAddress')}
            </Button>
          </CanvasAddress>
        </>
      }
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
          {isLoading && onLoading && onLoading(isLoading)}
          {!isLoading && (
            <Button
              type="button"
              onClick={() => selectedAddress && onSubmit({ addressData: selectedAddress! })}
              aria-label="Submit"
              variant="default"
              disabled={!selectedAddress}
              className="bg-primary rounded-lg !text-white w-full py-2.5"
            >
              {t('submit')}
            </Button>
          )}
        </React.Fragment>
      }
      header={t('yourAddresses')}
    />
  );
};
