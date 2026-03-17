'use client';
import { useLocale, useTranslations } from 'next-intl';

import { Title } from '@/common';

import { BookDesignForm } from './BookDesignForm';
import { BookDesignCards } from './BookDesignCards';

export const BookDesignFormWrapper = ({
  bannerData,
  BookDesignData,
}: {
  bannerData: any;
  BookDesignData: any;
}) => {
  const t = useTranslations('bookDesign');
  const locale = useLocale();

  return (
    <div className='flex justify-center items-center flex-col py-4 lg:py-8'>
      <Title title={t('bookDesign')} />

      <div>
        <div className='mt-4 md:mt-8 mb-4 w-[343px] md:w-[650px] lg:w-[950px]'>
          <BookDesignForm />
        </div>

        <BookDesignCards data={BookDesignData[locale as 'en' | 'ar'].bookDesign} />
      </div>

      {/* <DownloadBanner
        data={bannerData[locale as 'en' | 'ar'].downloadBanner}
        wrapperClassName='py-4 lg:py-8 px-0!'
      /> */}
    </div>
  );
};
