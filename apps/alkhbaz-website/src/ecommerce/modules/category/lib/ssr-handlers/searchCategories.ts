import { Actions, CategorySchema } from '@tot/core';
import { Utils } from '@tot/ui';
import { SSRCallbacks } from '../../../../shared';
import { SearchCategoryConfig, TParamCategories } from '../types';

const CategoryFilterInputsSchema = CategorySchema.searchCategory;

export const searchCategories = async (
  config?: SearchCategoryConfig,
  params?: TParamCategories,
  callbacks?: SSRCallbacks,
) => {
  const searchParams = config?.searchParams;
  const safeParsedCategoryFilterInputsSchema = Utils.parseZodSearchParams(
    CategoryFilterInputsSchema,
    searchParams,
  );
  const refinedProductListFilterInputsSchema = {
    sort: safeParsedCategoryFilterInputsSchema?.data?.sort,
    skip: safeParsedCategoryFilterInputsSchema?.data?.skip || 0,
    take: safeParsedCategoryFilterInputsSchema?.data?.take || 1000,
    type: 'full',
    ...params,
  };
  const { data, serverError, validationErrors } = await Actions.graph.category.searchCategories(
    refinedProductListFilterInputsSchema as any,
  );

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
};
