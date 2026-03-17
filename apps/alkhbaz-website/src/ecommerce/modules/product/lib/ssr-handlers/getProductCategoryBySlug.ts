import { Actions } from '@tot/core';
import { TGetProductCategoryBySlugParams } from '../types';
import { SSRCallbacks } from '../../../../shared';

export const getProductCategoryBySlug = async (
  params: TGetProductCategoryBySlugParams,
  callbacks?: SSRCallbacks,
) => {
  const { data, serverError, validationErrors } =
    (await Actions.graph.products.getProductCategoryBySlug({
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
};
