'use client';
import { useState } from 'react';
import { PencilLine } from 'lucide-react';

import { GDTO } from '@tot/core';

import { addOrEditAddress, addOrEditShipmentToCart } from '../../../addressHandler';
import { Button, Dialog, DialogContent, DialogHeader, DialogTrigger } from '../../../../../../../common';
import { useLoader, useTranslate } from '../../../../../../../hooks';
import { IAddressListProps } from './types';
import { Option3 } from './Option3';
import { Utils } from '../../../../../../../utils';
import { FEOption2 } from '../../form';
export const LEOption3 = ({ addresses, onFinish, onLoading, cartData, className, memberId }: IAddressListProps) => {
  const t = useTranslate('address-list');
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { showLoader, hideLoader } = useLoader();
  const [selectedAddress, setSelectedAddress] = useState<GDTO.IMemberAddressDTO | undefined>(
    cartData?.shipments?.at(0)?.deliveryAddress,
  );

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
    } else onFinish({ error: t('genericError'), trace: error });
    setIsLoading(false);
    setOpen(false);
    hideLoader();
  };

  return (
    <div className={className}>
      <h3 className="pb-4 border-b text-lg font-medium border-light-100">{t('deliveryTo')}</h3>
      <div className="flex flex-col gap-4 pb-4">
        {addresses?.map((address: GDTO.IMemberAddressDTO) => (
          <Option3
            key={address.id}
            address={address}
            memberId={memberId}
            checked={selectedAddress?.id === address.id}
            name={'address'}
            onClick={(selected: GDTO.IMemberAddressDTO) => {
              setSelectedAddress(selected);
              onSubmit({ addressData: selected });
            }}
          />
        ))}
      </div>
      <Dialog onOpenChange={setOpen} open={open}>
        <DialogTrigger asChild>
          <Button aria-label="add address" variant="ghost" className="underline  !text-black bg-transparent ">
            {t('addNew')}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-[900px] max-h-[92vh] overflow-y-auto top-[350px] bg-white gap-0 p-4 pb-2">
          <div className="border-b-[0.5px] pb-6 border-light-100">
            <Button
              aria-label="add address"
              variant="ghost"
              className=" flex gap-4 items-center !text-black bg-transparent "
            >
              {t('newAddress')}
              <PencilLine className="text-primary" />
            </Button>
          </div>
          <FEOption2
            cartData={cartData}
            setOpenModal={setOpen}
            memberId={memberId}
            onFinish={onFinish}
            onLoading={onLoading}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          >
            <div className="flex justify-center gap-6 items-center pt-6 border-t-[0.5px] mb-6 border-[#CDCDCD]">
              <Button
                aria-label="Submit"
                variant="outline"
                onClick={() => setOpen(false)}
                className="bg-transparent rounded-lg !text-primary border border-primary  py-2.5"
              >
                {t('cancel')}
              </Button>
              <Button
                type="submit"
                aria-label="Submit"
                disabled={isLoading}
                variant="default"
                form="address-form"
                className="bg-primary rounded-lg !text-white  py-2.5"
              >
                {t('saveAddress')}
              </Button>
            </div>
          </FEOption2>
        </DialogContent>
      </Dialog>
    </div>
  );
};
