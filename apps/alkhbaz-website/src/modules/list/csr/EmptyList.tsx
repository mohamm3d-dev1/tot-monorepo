'use client';
import { useTranslations } from 'next-intl';

import { Link } from '@navigation';
import { Button, Image } from '@tot/ui';

export const EmptyList = () => {
  const t = useTranslations('list');
  return (
    <div className='flex flex-col items-center gap-6'>
      <Image alt='no products' src='/images/status/empty-list.webp' width={200} height={200} />
      <p className='text-xl'>{t('emptyList')}</p>
      <Button
        aria-label='Continue Shopping'
        className='h-12 px-10 bg-primary text-white rounded-xl'
        asChild
      >
        <Link href='/' prefetch={true}>
          {t('backToHome')}
        </Link>
      </Button>
    </div>
  );
};
