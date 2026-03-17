import { SSRCallbacks } from '../../../../shared';
import { Actions } from '@tot/core';

export const getProductsByCategorySlug = async (
  params: { slug: string; catalogId: string },
  callbacks?: SSRCallbacks,
) => {
  const {
    data: category,
    validationErrors: categoryErrors,
    serverError: categoryError,
  } = (await Actions.graph.products.getProductCategoryBySlug({
    ...params,
  })) ?? {};

  if (category?.error) {
    callbacks?.onServerError?.(category.error);
  } else if (categoryError) {
    callbacks?.onServerError?.(categoryError);
  } else if (categoryErrors) {
    callbacks?.onValidationError?.(categoryErrors);
  }

  const { data, validationErrors, serverError } =
    (await Actions.graph.products.searchProducts({
      subTree: params.catalogId + '/' + category?.data?.id,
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
};
