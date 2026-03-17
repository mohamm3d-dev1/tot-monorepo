'use client';
import { Check } from 'lucide-react';
import { useTranslations } from 'next-intl';

import type { GDTO } from '@tot/core';
import { CheckoutCard, CheckoutTitle, AddressSplitter } from '@/common';
import { CartComment } from '@/modules/cart/csr/CartComment';

export const Preview = ({ cart }: { cart: GDTO.ICartDTO }) => {
  const t = useTranslations('checkout');

  return (
    <CheckoutCard className='bg-light rounded-sm'>
      <CheckoutTitle className='font-bold text-primary border-b border-primary/20 pb-3 mb-3'>
        {t('preview')}
      </CheckoutTitle>
      <div className='mb-4 border border-success rounded-lg overflow-hidden'>
        <div className='bg-success-light p-6'>
          <div className='flex items-center gap-3 mb-4'>
            <div className='w-6 h-6 bg-success rounded-full flex items-center justify-center'>
              <Check className='w-4 h-4 text-white' />
            </div>
            <span className='text-lg font-medium text-success'>{t('work')}</span>
          </div>

          <div className='text-gray-600 space-y-1'>
            <p>
              <span className='font-medium'>{t('addressTitle')}:</span>
              {cart?.shipments?.at(0)?.deliveryAddress?.city},
              {cart?.shipments?.at(0)?.deliveryAddress?.countryName}
            </p>
            <div className='flex flex-wrap gap-4'>
              {cart?.shipments?.at(0)?.deliveryAddress?.formattedAddress && (
                <AddressSplitter
                  address={cart?.shipments?.at(0)?.deliveryAddress?.formattedAddress}
                  t={t}
                />
              )}
            </div>
            <p>
              <span className='font-medium'>{t('phoneNumber')}:</span>
              {cart?.shipments?.at(0)?.deliveryAddress?.phone}
            </p>
            <p>
              <span className='font-medium'>{t('name')}:</span>
              {cart?.shipments?.at(0)?.deliveryAddress?.firstName}
              {cart?.shipments?.at(0)?.deliveryAddress?.lastName}
            </p>
          </div>
        </div>
      </div>
      <div className='mb-4 border border-success rounded-md overflow-hidden'>
        <div className='bg-success-light p-6 py-10'>
          <div className='flex items-center gap-3'>
            <div className='w-6 h-6 bg-success rounded-full flex items-center justify-center'>
              <Check className='w-4 h-4 text-white' />
            </div>
            <span className='text-lg font-medium text-success'>
              {t(`${cart?.payments?.at(0)?.paymentGatewayCode}`)}
            </span>
          </div>
        </div>
      </div>
      <div className='mb-4 border border-success rounded-lg overflow-hidden'>
        <div className='bg-success-light p-6'>
          <p className='mb-2 text-success font-bold'>{t('anyMessage')}</p>
          <CartComment />
        </div>
      </div>
    </CheckoutCard>
  );
};
