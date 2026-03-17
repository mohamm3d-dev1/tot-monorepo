'use client';

import { ProductManager } from '@/ecommerce/modules/product';
import { GDTO } from '@tot/core';
import { useSession } from 'next-auth/react';
import React from 'react';
type IProductWrapperProps = {
  skip: number;
  take: number;
  searchParams: any;
  locale: string;
  data?: GDTO.IProductConnectionDTO;
  catalogId: string;
  deliveryDate: string;
};

export const ProductsListWrapper = ({
  locale,
  searchParams,
  skip,
  take,
  data,
  catalogId,
  deliveryDate,
}: IProductWrapperProps) => {
  const { data: session } = useSession();

  return (
    <React.Fragment>
      <ProductManager
        template={{
          option: 'list',
          variant: {
            option: 'productList',
            props: {
              session: session,
              params: {
                take,
                skip,
                sort: searchParams?.sort || 'lastmodifieddate:desc',
                keyword: searchParams?.keyword ?? undefined,
              },
              dataSource: data,
              isSelfFetch: false,
              searchParams,
              catalogId: catalogId,
              deliveryDate: deliveryDate,
            },
          },
        }}
        locale={locale}
      />
    </React.Fragment>
  );
};
