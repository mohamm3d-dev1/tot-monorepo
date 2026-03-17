'use client';
import { useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';
import { Button } from '@tot/ui';
import { Link } from '@navigation';

import { OrderReviewSummary } from './OrderReviewSummary';
import { PromoCode } from './PromoCode';
import { GetComponentProps } from '@/helpers';
import React from 'react';

type TSummaryProps = {
  cart: GDTO.ICartDTO | undefined;
  locale: string;
  action?: React.ReactNode;
  blocks?: {
    orderReviewSummaryProps?: GetComponentProps<typeof OrderReviewSummary>;
    promoCodeProps?: GetComponentProps<typeof PromoCode>;
  };
};
export const Summary = ({ cart, action, blocks }: TSummaryProps) => {
  const t = useTranslations('cart');

  const orderReviewSummary = [
    {
      text: t('subTotal'),
      price: `${cart?.subTotal?.amount ?? 0} ${t('egp')}`,
      className: 'text-primary leading-[130%] text-xs md:text-base',
    },
    {
      text: t('deliveryFee'),
      price: `${cart?.shippingTotal?.amount ?? 0} ${t('egp')}`,
      className: 'text-primary leading-[130%] text-xs md:text-base',
    },
    {
      text: t('tax'),
      price: `${cart?.taxTotal?.amount ?? 0} ${t('egp')}`,
      className: 'text-primary leading-[130%] text-xs md:text-base',
    },

    {
      text: t('discount'),
      price: `${cart?.discountTotal?.amount ?? 0} ${t('egp')}`,
      className: 'text-primary leading-[130%] text-xs md:text-base',
    },
  ];

  return (
    <div className='border rounded-2xl border-black/10 px-4 py-6 bg-light mb-5'>
      <h1 className='flex items-center justify-center text-primary text-base md:text-xl leading-[150%] font-extrabold border-b border-black/20 pb-4'>
        {t('orderSummary')}
      </h1>

      <OrderReviewSummary items={orderReviewSummary} {...blocks?.orderReviewSummaryProps} />

      <div className='pt-4  border-y border-black/10 my-4'>
        <PromoCode {...blocks?.promoCodeProps} />
      </div>

      <div className='flex justify-between items-center font-extrabold leading-[130%] text-base text-primary px-2.5 pb-4'>
        <p>{t('total')}</p>
        <p>
          {cart?.total?.amount} {t('egp')}
        </p>
      </div>

      {action ?? (
        <Button
          aria-label='complete order'
          type='button'
          asChild
          className='bg-primary h-10 hover:bg-primary/90 disabled:bg-primary/20  text-white p-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center w-full mt-3 md:mt-0'
        >
          <Link href='/checkout'>{t('completeOrder')}</Link>
        </Button>
      )}
    </div>
  );
};
