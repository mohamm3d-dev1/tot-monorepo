'use client';
import { useTranslations } from 'next-intl';

import { Breadcrumb } from '@/common';
import { Link } from '@navigation';
import { GetComponentProps } from '@/helpers';

type TCartBreadCrumb = {
  blocks?: {
    cartBreadCrumbProps?: GetComponentProps<typeof Breadcrumb>;
  };
};
export const CartBreadcrumb = ({ blocks }: TCartBreadCrumb) => {
  const t = useTranslations('cart');

  const breadcrumbItems = [
    {
      title: t('home'),
      url: '/',
      active: false,
    },
    {
      title: t('cart'),
      url: '/cart',
      active: true,
    },
  ];

  return (
    <Breadcrumb
      items={breadcrumbItems}
      linkTag={Link}
      className='mt-4 mb-4 md:mb-5 md:mt-8'
      {...blocks?.cartBreadCrumbProps}
    />
  );
};
