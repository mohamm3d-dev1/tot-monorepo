'use client';
import { useTranslations } from 'next-intl';
import { Button, useQueryParams } from '@tot/ui';

export const GuestMessage = () => {
  const t = useTranslations('checkout');
  const { createQueryFromObject } = useQueryParams();
  return (
    <div className='flex flex-col gap-3 justify-center items-center bg-secondary/15 p-5 rounded-md '>
      <p className='font-bold text-lg text-primary'>{t('guestTitle')}</p>
      <div className='flex gap-1 items-center text-lg flex-col lg:flex-row'>
        <p className='text-gray text-[1rem] md:text-lg'>{t('guestMessage')}</p>
        <Button
          aria-label='login'
          variant='ghost'
          className='underline text-[#1877F2] p-0 text-lg'
          onClick={() => createQueryFromObject({ auth: 'login' })}
        >
          <p>{t('login')}</p>
        </Button>
      </div>
    </div>
  );
};
