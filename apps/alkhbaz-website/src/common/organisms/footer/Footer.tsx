import React, { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';

import { Image } from '@tot/ui';

import { FooterNavSection } from './FooterNavSection';
import { TermsAndConditions } from './TermsAndConditions';
import { FooterCategories } from './FooterCategories';
import { FooterFullFillment } from './FooterFullFillment';
import { CategoriesFooterSectionSkeleton, FulFillmentLinksSkeleton } from '@/common/skeleton';
import { FooterProps } from './types';

export const Footer = async ({ data, locale, footerCategoriesProps }: FooterProps) => {
  const t = await getTranslations('footer');
  return (
    <div className='bg-light pb-[82px] lg:pb-0 print:hidden'>
      <div className='grid grid-cols-1 lg:grid-cols-4 gap-4 container py-6'>
        <div className='flex flex-col gap-4  items-center lg:items-start'>
          <Image src={data.firstSection.logo} alt='logo' width={86} height={70} />
          <p className='font-bold text-[#4C5663] w-[248px] lg:w-[70%] text-center lg:text-start'>
            {data.firstSection.desc}
          </p>
          <div className='flex flex-col gap-2'>
            {data.firstSection.contacts.map((contact, index) => (
              <a
                key={index}
                href={contact.url}
                target='_blank'
                className='flex items-center gap-2 text-primary font-bold text-[18px]'
              >
                <Image src={contact.logo} alt={contact.label} width={32} height={32} />
                <span>{contact.label}</span>
              </a>
            ))}
          </div>
          <div className='flex gap-2'>
            {data.firstSection.socialMedia.map((contact, index) => (
              <a target='_blank' key={index} href={contact.url} className='flex items-center gap-2'>
                <Image src={contact.logo} alt={contact.label} width={24} height={24} />
              </a>
            ))}
          </div>
        </div>
        <div className='hidden lg:grid lg:grid-cols-3 lg:col-span-3'>
          <FooterNavSection section={data?.navSections} title={t('pages')} />
          <Suspense fallback={<CategoriesFooterSectionSkeleton />}>
            <FooterCategories locale={locale} {...footerCategoriesProps} />
          </Suspense>
          <Suspense fallback={<FulFillmentLinksSkeleton />}>
            <FooterFullFillment locale={locale} />
          </Suspense>
        </div>
      </div>
      <TermsAndConditions data={data.termsAndConditions} />
    </div>
  );
};
