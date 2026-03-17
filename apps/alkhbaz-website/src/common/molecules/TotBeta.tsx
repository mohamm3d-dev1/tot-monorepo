'use client';
import { Image } from '@tot/ui';
import { useTranslations } from 'next-intl';

export const TotBeta = () => {
  const t = useTranslations('beta');

  return (
    <div className='flex size:26 max-sm:p-2 md:size-32 print:hidden flex-col gap-4 items-center justify-center fixed bottom-10 start-0 bg-white shadow border-e border-y border-gray-50 rounded-e-xl z-50'>
      <Image src={'/images/tot-logo.svg'} width={68} height={26} alt={t('trial')} />
      <p className='text-[#484848] font-bold text-base md:text-lg'>{t('trial')}</p>
    </div>
  );
};
