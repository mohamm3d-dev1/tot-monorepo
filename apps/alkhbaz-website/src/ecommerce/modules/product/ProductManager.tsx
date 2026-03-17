'use client';

import { memo } from 'react';
import { ProductFactory } from './ProductFactory';
import { ProductFactoryConfiguration, ProductManagerProps, useProducts } from './lib';

function ProductManagerComponent({ template, locale }: ProductManagerProps) {
  const { getAllProducts, isLoading, result, getProductDetailsBySlug } = useProducts();

  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = template;

  const enhancedProps: ProductFactoryConfiguration['variant']['props'] = {
    ...variantProps,
    getAllProducts,
    getProductDetailsBySlug,
    isLoading,
    locale,
    result: result?.data?.data,
  };

  return (
    <ProductFactory
      config={
        {
          option: templateOption,
          variant: {
            option: variantOption,
            props: enhancedProps,
          },
        } as ProductFactoryConfiguration
      }
    />
  );
}
export const ProductManager = memo(ProductManagerComponent);
