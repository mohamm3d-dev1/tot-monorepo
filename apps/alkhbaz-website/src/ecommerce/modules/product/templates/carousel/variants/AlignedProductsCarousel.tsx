'use client';

import { useCallback, useEffect, useState } from 'react';

import { GDTO } from '@tot/core';
import { AlienedPaginationProductsCarousel } from '@/common';

import { ProductComponentProps, TProductsParams } from '../../../lib';
import { AlignedProductsCarouselSkeleton } from '@/common/skeleton/product';
import { GetComponentProps } from '@/helpers';

type AlignedProductsCarouselProps = ProductComponentProps & {
  dataSource?: GDTO.IProductConnectionDTO;
  params: TProductsParams;
  link: {
    linkTag: any;
    className?: string;
    href: (product: GDTO.IProductDTO) => string;
  };
  t: any;
  isSelfFetch?: boolean;
  deliveryDate: string;
  isAuthenticated: boolean;
  onNonUser: () => void;
  onBuyNow: () => void;
  blocks?: {
    alignedProductsProps?: GetComponentProps<typeof AlienedPaginationProductsCarousel>;
  };
};
export const AlignedProductsCarousel = ({
  getAllProducts,
  isLoading,
  locale,
  dataSource,
  isSelfFetch,
  params,
  link,
  deliveryDate,
  t,
  isAuthenticated,
  onNonUser,
  onBuyNow,
  blocks,
}: AlignedProductsCarouselProps) => {
  const [products, setProducts] = useState<GDTO.IProductConnectionDTO>();

  const getProductsData = useCallback(async () => {
    await getAllProducts(params, {
      onSuccess(data) {
        setProducts(data);
      },
    });
  }, [getAllProducts, params]);

  useEffect(() => {
    if (isSelfFetch) {
      getProductsData();
    }
  }, [getProductsData, isSelfFetch]);

  if (isLoading) {
    return <AlignedProductsCarouselSkeleton />;
  }
  return (
    <AlienedPaginationProductsCarousel
      t={t}
      link={link}
      onBuyNow={onBuyNow}
      items={dataSource?.items ?? products?.items ?? []}
      locale={locale}
      deliveryDate={deliveryDate}
      isAuthenticated={isAuthenticated}
      onNonUser={onNonUser}
      {...blocks?.alignedProductsProps}
    />
  );
};
