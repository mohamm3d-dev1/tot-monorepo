'use client';
import { useTranslations } from 'next-intl';

import { Button, Image } from '@tot/ui';

import { Link } from '@navigation';

export const EmptyCart = () => {
  const t = useTranslations('cart');
  return (
    <div className='flex flex-col items-center gap-6'>
      <Image alt='no products' src='/images/status/empty-cart.webp' width={200} height={200} />
      <p className='text-xl'>{t('emptyCart')}</p>
      <Button
        aria-label='Continue Shopping'
        className='h-10 font-bold leading-[150%] px-10 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors'
        asChild
      >
        <Link href='/list' prefetch={true}>
          {t('backToList')}
        </Link>
      </Button>
    </div>
  );
};
