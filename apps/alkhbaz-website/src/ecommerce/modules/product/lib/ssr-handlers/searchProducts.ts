import { Utils } from '@tot/ui';
import { Actions, GDTO, ProductSchema } from '@tot/core';

import { SSRCallbacks } from '../../../../shared';
import { SearchProductsConfig, TProductsParams } from '../types';
import { concreteFacet } from './helpers';
import { getProductCategoryBySlug } from './getProductCategoryBySlug';

const ProductListFilterInputsSchema = ProductSchema.searchProduct.default({
  responseGroup: 'none',
});

export const searchProducts = async (
  config: SearchProductsConfig,
  callbacks?: SSRCallbacks,
  params?: TProductsParams,
) => {
  const { searchParams, categoryPath, catalogId } = config;
  const safeParsedProductListFilterInputsSchema = Utils.parseZodSearchParams(
    ProductListFilterInputsSchema,
    searchParams,
  );

  //Set category subtree value is the catalog Id as default
  let _subTree = catalogId;
  let selectedCategory: GDTO.IProductCategoryDTO | undefined = undefined;
  if (categoryPath?.at(-1) && categoryPath?.at(-1) !== 'undefined') {
    const { data, serverError, validationErrors } = await getProductCategoryBySlug({
      slug: categoryPath.at(-1) || '',
    });

    if (serverError) {
      callbacks?.onServerError?.(serverError);
      return { serverError };
    } else if (validationErrors) {
      callbacks?.onValidationError?.(validationErrors);
      return { validationErrors };
    }

    selectedCategory = data?.data;
    _subTree = `${catalogId}/${selectedCategory?.outline}`;
  }
  if (!safeParsedProductListFilterInputsSchema.success) {
    callbacks?.onValidationError?.(safeParsedProductListFilterInputsSchema.error);
  } else {
    const filters = concreteFacet({
      catalogId,
      filter: safeParsedProductListFilterInputsSchema.data?.filter || '',
    });

    const { data, serverError, validationErrors } =
      (await Actions.graph.products.searchProducts({
        ...safeParsedProductListFilterInputsSchema.data,
        take: safeParsedProductListFilterInputsSchema.data.take || 6,
        skip: safeParsedProductListFilterInputsSchema.data.skip || 0,
        sort: safeParsedProductListFilterInputsSchema.data.sort || 'lastmodifieddate:desc',
        keyword: searchParams?.keyword ?? undefined,
        facets: safeParsedProductListFilterInputsSchema.data.filter ? filters : undefined,
        subTree: _subTree,
        priceRange: {
          from: searchParams?.priceFrom,
          to: searchParams?.priceTo,
        },
        brand: searchParams?.brand,
        ...params,
      })) ?? {};

    if (data?.error) {
      callbacks?.onServerError?.(data.error);
    } else if (serverError) {
      callbacks?.onServerError?.(serverError);
    } else if (validationErrors) {
      callbacks?.onValidationError?.(validationErrors);
    } else {
      callbacks?.onSuccess?.(data?.data);
    }
    return {
      data: data,
      serverError,
      validationErrors,
    };
  }
};
