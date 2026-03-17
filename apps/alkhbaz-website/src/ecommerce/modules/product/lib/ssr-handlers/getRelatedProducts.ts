import { SSRCallbacks } from '../../../../shared';
import { TGetRelatedProductsParams } from '../types';
import { Actions } from '@tot/core';

export const getRelatedProducts = async (
  params: TGetRelatedProductsParams,
  callbacks?: SSRCallbacks,
) => {
  const { data, validationErrors, serverError } =
    (await Actions.graph.products.searchRelatedProducts({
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
