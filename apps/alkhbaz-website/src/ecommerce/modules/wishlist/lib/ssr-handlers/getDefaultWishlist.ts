import { SSRCallbacks } from '@/ecommerce/shared';
import { Actions } from '@tot/core';

export const getDefaultWishlist = async (config?: any, callbacks?: SSRCallbacks) => {
  const { data, serverError, validationErrors } =
    (await Actions.graph.account.getDefaultWishlist()) ?? {};

  if (data?.data) {
    callbacks?.onSuccess?.(data.data);
  } else if (data?.error) {
    callbacks?.onServerError?.(data.error);
  } else if (serverError) {
    callbacks?.onServerError?.(serverError);
  } else {
    callbacks?.onValidationError?.(validationErrors);
  }
  return {
    data: data,
    serverError,
    validationErrors,
  };
};
