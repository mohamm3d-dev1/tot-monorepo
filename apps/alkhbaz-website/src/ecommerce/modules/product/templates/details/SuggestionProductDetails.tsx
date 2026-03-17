'use client';

import { Link, useRouter } from '@navigation';
import { ButtonWithIcon, Title } from '@/common';
import { ProductManager } from '../../ProductManager';
import { GDTO } from '@tot/core';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { useQueryParams } from '@tot/ui';
import { GetComponentProps } from '@/helpers';

type TSuggestProductDetails = {
  link: string;
  products?: GDTO.IProductAssociationConnectionDTO;
  deliveryDate: string;
  session: any | null;
  locale: string;
  blocks?: {
    buttonWithIconProps?: GetComponentProps<typeof ButtonWithIcon>;
  };
};
export const SuggestionProductDetails = ({
  link,
  products,
  deliveryDate,
  session,
  locale,
  blocks,
}: TSuggestProductDetails) => {
  const t = useTranslations('product');
  const { createQueryFromObject } = useQueryParams();
  const router = useRouter();

  const items = useMemo(() => {
    return products?.items
      ?.map((product) => product?.product)
      ?.filter((p): p is GDTO.IProductDTO => Boolean(p));
  }, [products]);
  return (
    <div className='flex flex-col gap-4 pb-4'>
      <Title title={t('suggestProducts')} />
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
              t: t,
              deliveryDate,
              params: {
                skip: 0,
                take: 5,
                sort: 'modifiedDate:desc',
                priceRange: { from: '0' },
              },
              dataSource: { items, totalCount: products?.totalCount },
              isSelfFetch: false,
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
          'aria-label': t('viewAll'),
          text: t('viewAll'),
        }}
        icon={{
          src:
            locale === 'en'
              ? '/images/home/why-choose-us/icons/arrowRight.svg'
              : '/images/home/why-choose-us/icons/arrowLeft.svg',
          size: 'md',
        }}
        asLink={{
          linkTag: link,
          href: '/list',
          className: `bg-white mt-1.5 lg:mt-2 h-7 lg:h-10 text-xs lg:text-base hover:bg-[#d3d0dc] transition-all self-center font-bold  border border-[#2114521A] shadow-none px-2 lg:px-4 rounded lg:rounded-lg text-primary w-fit `,
        }}
        {...blocks?.buttonWithIconProps}
      />
    </div>
  );
};
