import React from 'react';
import { getTranslations } from 'next-intl/server';
import { env } from '@tot/core';
import { ProductManager } from '@/ecommerce/modules/product';
import { SSRHandler } from '@/ecommerce/modules/product/lib';

interface IProps {
  locale: string;
  searchParams: any;
}

export const CartSuggestProducts = async ({ locale, searchParams }: IProps) => {
  const t = await getTranslations('cart');
  const res = await SSRHandler.searchProducts(
    {
      catalogId: env.CATALOG_ID,
      searchParams,
    },
    {},
    {
      skip: 0,
      take: 5,
      sort: 'modifiedDate:desc',
      priceRange: { from: '0' },
    },
  );
  return (
    <React.Fragment>
      <ProductManager
        template={{
          option: 'mini',
          variant: {
            option: 'suggestProducts',
            props: {
              params: { take: 5 },
              title: t('suggestedItems'),
              isSelfFetch: false,
              dataSource: res?.data?.data,
            },
          },
        }}
        locale={locale}
      />
    </React.Fragment>
  );
};
