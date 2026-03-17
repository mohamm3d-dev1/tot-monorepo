'use client';
import { useLocale, useTranslations } from 'next-intl';

import { Title } from '@/common';

import { BookCateringForm } from './BookCateringForm';
import { BookCateringCards } from './BookCateringCards';

export const BookCateringFormWrapper = ({
  bannerData,
  BookCateringData,
}: {
  bannerData: any;
  BookCateringData: any;
}) => {
  const t = useTranslations('bookCatering');
  const locale = useLocale();

  return (
    <div className='flex justify-center items-center flex-col py-4 lg:py-8'>
      <Title title={t('bookCatering')} />

      <div>
        <div className='mt-4 md:mt-8 mb-4 w-[343px] md:w-[650px] lg:w-[950px]'>
          <BookCateringForm />
        </div>

        <BookCateringCards data={BookCateringData[locale as 'en' | 'ar'].bookCatering} />
      </div>

      {/* <DownloadBanner
        data={bannerData[locale as 'en' | 'ar'].downloadBanner}
        wrapperClassName='py-4 lg:py-8 px-0!'
      /> */}
    </div>
  );
};
