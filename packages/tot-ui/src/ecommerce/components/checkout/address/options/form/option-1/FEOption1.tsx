'use client';
import { Plus } from 'lucide-react';
import { Button } from '../../../../../../../common';
import { useTranslate } from '../../../../../../../hooks';
import { ActionCard, CanvasAddress } from '../../../../common';
import { IAddressOffCanvasProps } from './types';
import { useState } from 'react';

export const FEOption1 = ({ memberId, onFinish, onLoading, addressData, cartData }: IAddressOffCanvasProps) => {
  const t = useTranslate('addressOffcanvas');
  const [isLoading, setIsLoading] = useState(false);
  return (
    <ActionCard title={t('guest')} subTitle={t('addressText')}>
      <CanvasAddress
        cartData={cartData}
        memberId={memberId}
        onFinish={onFinish}
        onLoading={onLoading}
        addressData={addressData}
        setIsLoading={setIsLoading}
        isLoading={isLoading}
      >
        <Button
          aria-label="add address"
          variant="outline"
          disabled={isLoading}
          className=" rounded-lg border border-primary flex items-center gap-2 justify-center !text-primary  w-full py-2.5"
        >
          <Plus />
          {t('addAddress')}
        </Button>
      </CanvasAddress>
    </ActionCard>
  );
};
