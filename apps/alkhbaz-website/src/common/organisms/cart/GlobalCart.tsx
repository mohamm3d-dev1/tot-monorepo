'use client';
import { useLocale } from 'next-intl';

import { GDTO } from '@tot/core';
import { Image } from '@tot/ui';

import { CartItem } from './CartItem';

export const GlobalCart = ({
  cart,
  deliveryDate,
}: {
  cart?: GDTO.ICartDTO;
  deliveryDate: string;
}) => {
  const locale = useLocale();

  return (
    <div className='h-full'>
      <div className='flex flex-col gap-3 pe-3 max-h-40'>
        {cart && (cart?.itemsCount || 0) > 0 ? (
          cart?.items?.map((item) => (
            <CartItem key={item.id} item={item} locale={locale} deliveryDate={deliveryDate} />
          ))
        ) : (
          <div className='flex justify-center'>
            <Image src='/images/status/empty-cart.webp' width={200} height={200} alt='Empty Cart' />
          </div>
        )}
      </div>
    </div>
  );
};
