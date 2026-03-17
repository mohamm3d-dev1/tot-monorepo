'use client';

import { useTranslations } from 'next-intl';
import { CareerDetailsWorkResponse } from './details/CareerDetailsWorkResponse';
import { CarerrItemFooter } from './CarerrItemFooter';

interface IProps {
  title: string;
  subTitle: string;
  experience: string;
  linkUrl: string;
}
export const CareerItemCard = ({ title, experience, subTitle, linkUrl }: IProps) => {
  const t = useTranslations('careers');
  return (
    <div className='px-5 md:px-10 py-6 rounded-lg bg-light flex flex-col gap-4 items-center text-center h-full'>
      <h1 className='text-[1.2rem] md:text-[1.5rem] text-primary leading-normal  font-bold'>
        {title}
      </h1>
      <p className='text-[1rem] leading-normal text-primary/90 font-bold'>{subTitle}</p>
      <p className='font-bold text-lg'>
        {t('experience')}:
        <span className='font-normal'>
          {experience} {t('years')}
        </span>
      </p>
      <CareerDetailsWorkResponse responseTime={t('responseTime')} />
      <CarerrItemFooter linkUrl={linkUrl} />
    </div>
  );
};
