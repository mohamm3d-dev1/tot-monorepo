'use client';
import { useTranslations } from 'next-intl';

import { Button, Image } from '@tot/ui';

import { Link } from '@navigation';
import { GetComponentProps } from '@/helpers';
import React from 'react';

type TEmptyCart = {
  image?: GetComponentProps<typeof Image>;
  label?: string;
  action?: React.ReactNode;
};
export const EmptyCart = ({ image, label, action }: TEmptyCart) => {
  const t = useTranslations('cart');
  return (
    <div className='flex flex-col items-center gap-6'>
      <Image
        alt='no products'
        src='/images/status/empty-cart.webp'
        width={200}
        height={200}
        {...image}
      />
      <p className='text-xl'>{label ?? t('emptyCart')}</p>
      {action ?? (
        <Button
          aria-label='Continue Shopping'
          className='h-10 font-bold leading-[150%] px-10 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors'
          asChild
        >
          <Link href='/list' prefetch={true}>
            {t('backToList')}
          </Link>
        </Button>
      )}
    </div>
  );
};
