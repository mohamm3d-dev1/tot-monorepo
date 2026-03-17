import { SSRCallbacks } from '../../../../shared';
import { TGetProductDetailsParams } from '../types';
import { Actions } from '@tot/core';

export const getProductDetailsBySlug = async (
  params: TGetProductDetailsParams,
  callbacks?: SSRCallbacks,
) => {
  const { data, validationErrors, serverError } =
    (await Actions.graph.products.getProductBySlug({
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
