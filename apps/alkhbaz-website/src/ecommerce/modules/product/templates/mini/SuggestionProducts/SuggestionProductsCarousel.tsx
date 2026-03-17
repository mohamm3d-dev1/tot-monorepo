'use client';

import { GDTO } from '@tot/core';
import {
  ProductComponentProps,
  productsSuggestionCardsMapper,
  TProductsParams,
} from '../../../lib';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { SuggestedItemCardCarousel } from '@/common';
import { SuggestedItemCardCarouselProps } from '@/common/organisms/SuggestedItemCardCarousel';
import { GetComponentProps } from '@/helpers';
import { SuggestedItemCardCarouselSkeleton } from '@/common/skeleton/product/SuggestedItemCardCarouselSkeleton';

type SuggestionProductsCarouse = ProductComponentProps & {
  dataSource?: GDTO.IProductConnectionDTO;
  params: TProductsParams;
  blocks?: {
    suggestedItemCardCarouselProps: GetComponentProps<typeof SuggestedItemCardCarousel>;
  };
  isSelfFetch?: boolean;
} & Omit<SuggestedItemCardCarouselProps, 'items'>;

export const SuggestionProductsCarousel = ({
  getAllProducts,
  isLoading,
  dataSource,
  carouselConfig,
  className,
  isSelfFetch,
  title,
  blocks,
  params,
}: SuggestionProductsCarouse) => {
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
  }, [isSelfFetch, getProductsData]);

  const itemsData = dataSource?.items ?? products?.items;
  const items = useMemo(() => {
    return productsSuggestionCardsMapper(itemsData ?? []);
  }, [itemsData]);

  if (isLoading) {
    return <SuggestedItemCardCarouselSkeleton />;
  }
  return (
    <SuggestedItemCardCarousel
      carouselConfig={carouselConfig}
      className={className}
      items={items}
      title={title}
      {...blocks?.suggestedItemCardCarouselProps}
    />
  );
};
