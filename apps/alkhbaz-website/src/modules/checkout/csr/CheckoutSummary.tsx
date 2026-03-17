'use client';
import { useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';

import { SidebarNavigator } from './SidebarNavigator';
import { CheckoutProductItem } from './CheckoutProductItem';
import { OrderReviewSummary } from '@/ecommerce/modules/cart/templates/page/blocks/OrderReviewSummary';
import { PromoCode } from '@/ecommerce/modules/cart/templates/page/blocks/PromoCode';

export const CheckoutSummary = ({
  cart,
  page,
  deliveryDate,
}: {
  cart: GDTO.ICartDTO;
  locale: string;
  page: string;
  deliveryDate: string;
}) => {
  const t = useTranslations('cart');

  const orderReviewSummary = [
    {
      text: t('subTotal'),
      price: `${cart?.subTotal?.amount ?? 0} ${t('egp')}`,
      className: 'text-primary leading-[130%] text-base',
    },
    {
      text: t('deliveryFee'),
      price: `${cart?.shippingTotal?.amount ?? 0} ${t('egp')}`,
      className: 'text-primary leading-[130%] text-base',
    },
    {
      text: t('tax'),
      price: `${cart?.taxTotal?.amount ?? 0} ${t('egp')}`,
      className: 'text-primary leading-[130%] text-base',
    },

    {
      text: t('discount'),
      price: `${cart?.discountTotal?.amount ?? 0} ${t('egp')}`,
      className: 'text-primary leading-[130%] text-base',
    },
  ];

  return (
    <div className='border rounded-2xl border-black/10 px-4 py-6 bg-light mb-5'>
      <h1 className='flex items-center justify-center text-primary text-base md:text-xl leading-[150%] font-extrabold border-b border-black/20 pb-4'>
        {t('orderSummary')}
      </h1>
      <div className='my-5 flex flex-col gap-2 border-b border-primary/20'>
        {cart?.items?.map((item) => (
          <CheckoutProductItem key={item.id} item={item} />
        ))}
      </div>
      <OrderReviewSummary items={orderReviewSummary} />

      <div className='pt-4  border-y border-black/10 my-4'>
        <PromoCode />
      </div>

      <div className='flex justify-between items-center font-extrabold leading-[130%] text-base text-primary px-2.5 mb-4'>
        <p>{t('total')}</p>
        <p>
          {cart?.total?.amount} {t('egp')}
        </p>
      </div>

      <SidebarNavigator cart={cart} page={page} deliveryDate={deliveryDate} />
    </div>
  );
};
