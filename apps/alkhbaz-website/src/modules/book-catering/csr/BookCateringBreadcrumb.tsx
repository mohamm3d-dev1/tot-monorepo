'use client';
import { useTranslations } from 'next-intl';

import { Breadcrumb } from '@/common';
import { Link } from '@navigation';

export const BookCateringBreadcrumb = () => {
  const t = useTranslations('bookCatering');

  const BreadcrumbItems = [
    {
      title: t('home'),
      url: '/',
      active: false,
    },
    {
      title: t('bookCatering'),
      url: '/list',
      active: true,
    },
  ];

  return (
    <Breadcrumb
      linkTag={Link}
      items={BreadcrumbItems}
      className='container mb-4 md:mb-8  mt-[18px] md:mt-10'
    />
  );
};
