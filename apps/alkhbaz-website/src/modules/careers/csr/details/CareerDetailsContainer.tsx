'use client';

import moment from 'moment';
import { useLocale, useTranslations } from 'next-intl';
import { CareerDetailsHeaderTitle } from './CareerDetailsHeaderTitle';
import { CareerDetailsItem } from './CareerDetailsItem';
import { CareerDetailsWorkResponse } from './CareerDetailsWorkResponse';
import { CareerDetailFooter } from './CareerDetailFooter';
import { CareerDetailsBadge } from './CareerDetailsBadge';

interface IProps {
  date?: string;
  address?: string;
  description?: string;
  advantage?: string;
  condition?: string;
}
export const CareerDetailsContainer = ({
  date,
  address,
  description,
  advantage,
  condition,
}: IProps) => {
  const t = useTranslations('careers');
  const locale = useLocale();
  return (
    <div className='bg-light p-3 md:p-6 flex flex-col gap-6 rounded-lg w-full max-sm:px-4 md:w-[75%]  mx-auto'>
      <div className='flex flex-col gap-3'>
        <p className='text-[1rem] leading-[1.3] text-primary/90'>
          {t('publishDate')}:
          {moment(date ?? new Date())
            .locale(locale)
            .format('LL')}
        </p>
        <CareerDetailsHeaderTitle title='مشرف انتاج' freeSPaces={2} />
        <p className='text-[1rem] leading-[1.3] text-primary/90'>{address}</p>
      </div>
      <CareerDetailsItem label={t('jobDesc')} value={description} />
      <div className='flex flex-col gap-4'>
        <p className='text-lg leading-[1.3] text-primary/90'>{t('jobDetails')}</p>
        <div className='flex items-center gap-2'>
          <CareerDetailsBadge value='دوام كامل' />
          <CareerDetailsBadge value='دوام كامل' />
          <CareerDetailsBadge value='دوام كامل' />
          <CareerDetailsBadge value='دوام كامل' />
        </div>
      </div>
      <CareerDetailsItem label={t('jobAdvantages')} value={advantage} />
      <CareerDetailsItem label={t('jobNeeds')} value={condition} />
      <CareerDetailsWorkResponse responseTime={t('responseTime')} />
      <CareerDetailFooter />
    </div>
  );
};
