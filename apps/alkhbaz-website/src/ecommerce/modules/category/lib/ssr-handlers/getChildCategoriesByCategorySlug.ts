import { Actions } from '@tot/core';

import { SSRCallbacks } from '../../../../shared';
import { GetCategoriesByCategorySlugConfig, TParamCategories } from '../types';

export const getChildCategoriesByCategorySlug = async (
  config: GetCategoriesByCategorySlugConfig,
  params?: TParamCategories,
  callbacks?: SSRCallbacks,
) => {
  const { slug } = config;
  const {
    data: category,
    serverError: categoryError,
    validationErrors: categoryErrors,
  } = await Actions.graph.category.getCategoryBySlug({
    slug,
  });

  if (category?.error) {
    callbacks?.onServerError?.(category.error);
  } else if (categoryError) {
    callbacks?.onServerError?.(categoryError);
  } else if (categoryErrors) {
    callbacks?.onValidationError?.(categoryErrors);
  }

  const {
    data: childCategories,
    serverError,
    validationErrors,
  } = (await Actions.graph.category.getChildCategories({
    categoryId: category?.data?.items?.at(0)?.id ?? '',
    onlyActive: true,
  })) ?? {};

  const attachParentCategoryData = () => ({
    ...childCategories,
    data: childCategories?.data?.map((child) => ({
      ...child,
      parent: category?.data?.items?.at(0),
    })),
  });

  if (childCategories?.error) {
    callbacks?.onServerError?.(childCategories.error);
  } else if (serverError) {
    callbacks?.onServerError?.(serverError);
  } else if (validationErrors) {
    callbacks?.onValidationError?.(validationErrors);
  } else {
    callbacks?.onSuccess?.(attachParentCategoryData()?.data);
  }
  return {
    data: attachParentCategoryData(),
    serverError,
    validationErrors,
  };
};
