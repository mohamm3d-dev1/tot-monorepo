'use client';

import { useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';
import { Title } from '@/common';
import { Link, useRouter } from '@navigation';
import { ButtonWithIcon } from '@/common/molecules';
import { ProductManager } from '@/ecommerce/modules/product';
import { useSession } from 'next-auth/react';
import { useQueryParams } from '@tot/ui';

export interface RecentlyArrivedProps {
  data: {
    title: string;
    items: GDTO.IProductConnectionDTO;
    displayAllButton: string;
  };
  locale: string;
  catalogId: string;
  deliveryDate: string;
}

export const RecentlyArrived = ({
  data,
  locale,
  catalogId,
  deliveryDate,
}: RecentlyArrivedProps) => {
  const t = useTranslations('productCarousel');
  const { data: session } = useSession();
  const { createQueryFromObject } = useQueryParams();
  const router = useRouter();
  return (
    <div className='flex flex-col pb-4 lg:py-5 container'>
      <Title title={data.title} />
      <ProductManager
        template={{
          option: 'carousel',
          variant: {
            option: 'alignedProduct',
            props: {
              onBuyNow() {
                router.push('/checkout');
              },
              link: {
                linkTag: Link,
                href(product) {
                  return `/product/${product?.slug}`;
                },
              },
              deliveryDate,
              t: t,
              params: {
                skip: 0,
                take: 10,
                sort: 'modifiedDate:desc',
                subTree: catalogId,
                priceRange: { from: '0' },
              },
              dataSource: data.items,
              isAuthenticated: session?.isAuthorized ?? false,
              onNonUser: () => {
                createQueryFromObject({ auth: 'login' });
              },
            },
          },
        }}
        locale={locale}
      />
      <ButtonWithIcon
        button={{
          'aria-label': data.displayAllButton,
          text: data.displayAllButton,
        }}
        icon={{
          src:
            locale === 'en'
              ? '/images/home/why-choose-us/icons/arrowRight.svg'
              : '/images/home/why-choose-us/icons/arrowLeft.svg',
          size: 'md',
        }}
        asLink={{
          linkTag: Link,
          href: '/list',
          className: `bg-white mt-1.5 lg:mt-2 h-7 lg:h-10 text-xs lg:text-base hover:bg-[#d3d0dc] transition-all self-center font-bold  border border-[#2114521A] shadow-none px-2 lg:px-4 rounded-md lg:rounded-lg text-primary w-fit `,
        }}
      />
    </div>
  );
};
