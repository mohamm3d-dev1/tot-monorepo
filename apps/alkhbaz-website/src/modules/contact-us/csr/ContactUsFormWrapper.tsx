'use client';
import { useLocale, useTranslations } from 'next-intl';

import { Title } from '@/common';

import { ContactUsForm } from './ContactUsForm';

import { ContactUsCards } from './ContactUsCards';

export const ContactUsFormWrapper = ({
  bannerData,
  contactUsData,
}: {
  bannerData: any;
  contactUsData: any;
}) => {
  const t = useTranslations('contactUs');
  const locale = useLocale();

  return (
    <div className='flex justify-center items-center flex-col mb-5'>
      <Title title={t('contactUs')} />

      <div>
        <div className='mt-4 md:mt-8 mb-4 w-[343px] md:w-[650px] lg:w-[950px]'>
          <ContactUsForm />
        </div>

        <ContactUsCards data={contactUsData[locale as 'en' | 'ar'].contactUs} />
      </div>

      {/* <DownloadBanner
        data={bannerData[locale as 'en' | 'ar'].downloadBanner}
        wrapperClassName='py-4 lg:py-8 px-0!'
      /> */}
    </div>
  );
};
