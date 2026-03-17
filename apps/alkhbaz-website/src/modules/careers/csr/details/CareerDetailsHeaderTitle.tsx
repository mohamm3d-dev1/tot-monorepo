import { useTranslations } from 'next-intl';
import React from 'react';

interface IProps {
  title: string;
  freeSPaces: number;
}
export const CareerDetailsHeaderTitle = ({ title, freeSPaces }: IProps) => {
  const t = useTranslations('careers');
  return (
    <div className='flex items-center gap-2'>
      <h1 className='text-primary text-[1.5rem] font-bold leading-normal'>{title}</h1>
      <div className='py-1 px-3 border-[0.6px] border-solid border-primary/90 bg-white text-[1rem] leading-normal rounded-sm'>
        {t('freeSpaces')} <span>{freeSPaces}</span>
      </div>
    </div>
  );
};
