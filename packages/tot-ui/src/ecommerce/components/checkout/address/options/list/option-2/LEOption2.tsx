'use client';

import { GDTO } from '@tot/core';

import { deleteAddress } from '../../../addressHandler';
import { CanvasAddress } from '../../../../common/CanvasAddress';
import { useLoader, useTranslate } from '../../../../../../../hooks';
import { Button, Dialog, DialogContent, DialogTrigger } from '../../../../../../../common';
import { Utils } from '../../../../../../../utils';
import { IAddressListProps } from './types';
import { Option2 } from './Option2';
import { useState } from 'react';
import { PencilLine } from 'lucide-react';
import { FEOption2 } from '../../form';

export const LEOption2 = ({ addresses, onFinish, onLoading, cartData, memberId, className }: IAddressListProps) => {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslate('address-list');
  const { showLoader, hideLoader } = useLoader();
  const onDelete = async ({ addressData }: { addressData: GDTO.IMemberAddressDTO }) => {
    showLoader();
    const { data, error } = await deleteAddress({
      address: Utils.cleanEmpty(addressData) as GDTO.IMemberAddressDTO,
      memberId,
    });

    if (data) {
      onFinish({ data: 'deleted' });
    } else onFinish({ error: t('genericError'), trace: error });
    hideLoader();
  };
  return (
    <div className={`flex flex-col gap-3 w-full p-4 ${className}`}>
      <div className="w-full flex items-center justify-between">
        <h4 className="text-lg font-bold">{t('addresses')}</h4>
        <Dialog onOpenChange={setOpen} open={open}>
          <DialogTrigger asChild>
            <Button aria-label="add address" variant="ghost" className="underline !text-[#006092] bg-transparent ">
              {t('addNew')}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-[900px] max-h-[92vh] overflow-y-auto top-[350px] bg-white gap-0 p-4 pb-2">
            <div className="border-b-[0.5px] pb-6 border-light-100">
              <div aria-label="add address" className=" flex gap-4 items-center !text-black bg-transparent ">
                <h4> {t('newAddress')}</h4>
                <PencilLine className="text-primary" />
              </div>
            </div>
            <FEOption2
              setOpenModal={setOpen}
              cartData={cartData}
              memberId={memberId}
              onFinish={onFinish}
              onLoading={onLoading}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            >
              <div className="flex justify-center gap-6 items-center pt-6 border-t-[0.5px] mb-6 border-[#CDCDCD]">
                <Button
                  type="reset"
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
                  variant="default"
                  disabled={isLoading}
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
      {addresses?.map((address: GDTO.IMemberAddressDTO) => (
        <Option2
          key={address.id}
          address={address}
          onClick={(selected: GDTO.IMemberAddressDTO) => onDelete({ addressData: selected })}
        />
      ))}
    </div>
  );
};
