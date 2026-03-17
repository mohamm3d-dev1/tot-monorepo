import { Actions, GDTO, ProductSchema } from '@tot/core';
import z from 'zod';

import {
  BaseManagerProps,
  FactoryConfiguration,
  SafeActionCallbackRegistry,
  SafeActionCallbacks,
} from '../../../../shared';
import { ProductComponentsRegistry } from '../../templates';
export type ProductSafeActionCallbacks<R = unknown, E = unknown> = SafeActionCallbackRegistry<
  R,
  E
> & {
  getProductsData: SafeActionCallbacks<GDTO.IProductConnectionDTO, E>;
  getProductByCategory: SafeActionCallbacks<R, E>;
  getFeatureProducts: SafeActionCallbacks<R, E>;
  getProductDetailsBySlug: SafeActionCallbacks<GDTO.IProductDTO, E>;
};

export type TGetProducts = z.infer<typeof ProductSchema.searchProduct>;

export type TGetProductsByCategory = {
  slug: string;
};

export interface ProductUIProps {
  getAllProducts: (
    params: TProductsParams,
    callbacks?: SafeActionCallbacks<GDTO.IProductConnectionDTO, unknown> | undefined,
  ) => Promise<any>;
  getProductDetailsBySlug: (
    params: TProductParams,
    callbacks?: SafeActionCallbacks<GDTO.IProductDTO, unknown> | undefined,
  ) => Promise<any>;
  isLoading: boolean;
  locale: string;
  result?: GDTO.IProductConnectionDTO;
}

// ----------------------------------------------
// Combine with specific component props
// ----------------------------------------------
export type ProductComponentProps<T extends object = object> = ProductUIProps & T;

// ----------------------------------------------
// Create type-safe configuration definition
// ----------------------------------------------
export type ProductFactoryConfiguration = FactoryConfiguration<
  keyof ProductComponentsRegistry,
  ProductComponentsRegistry,
  ProductUIProps
>;

// ----------------------------------------------
// Define the factory props (for <ProductFactory />)
// ----------------------------------------------
export interface ProductFactoryProps {
  config: ProductFactoryConfiguration;
}

export type ProductManagerProps = BaseManagerProps<ProductComponentsRegistry, ProductUIProps> & {
  locale: string;
};

export type TProductsParams = Parameters<typeof Actions.graph.products.searchProducts>[0];

export type TProductParams = Parameters<typeof Actions.graph.products.getProductBySlug>[0];

export type TGetProductCategoryBySlugParams = Parameters<
  typeof Actions.graph.products.getProductCategoryBySlug
>[0];

export type TGetProductDetailsParams = Parameters<
  typeof Actions.graph.products.getProductBySlug
>[0];

export type TGetRelatedProductsParams = Parameters<
  typeof Actions.graph.products.searchRelatedProducts
>[0];

export type TResultRelatedProducts = Awaited<
  ReturnType<typeof Actions.graph.products.searchRelatedProducts>
>;
export type TResultProductDetails = Awaited<
  ReturnType<typeof Actions.graph.products.getProductBySlug>
>;
