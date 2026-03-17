'use client';
import { GDTO } from '@tot/core';
import { useTranslate } from '../../../hooks';

export const useCartSummary = ({ cart }: { cart: GDTO.ICartDTO | undefined }) => {
  const t = useTranslate('cart');

  const orderReviewSummary: Array<{
    text: string;
    price: string | number;
    className?: string;
  }> = [
    {
      text: t('subTotal'),
      price: cart?.subTotal?.amount ? cart?.subTotal?.formattedAmount : 0,
    },
    {
      text: t('tax'),
      price: cart?.taxTotal?.amount ? cart?.taxTotal?.formattedAmount : 0,
    },
    {
      text: t('shippingFee'),
      price: cart?.shippingTotal?.amount ? cart?.shippingTotal?.formattedAmount : 0,
    },
    {
      text: t('discount'),
      price: cart?.discountTotal?.amount ? cart?.discountTotal?.formattedAmount : 0,
      className: 'text-success',
    },
  ];
  return { orderReviewSummary };
};
