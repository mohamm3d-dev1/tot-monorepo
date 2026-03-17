import { Actions } from '@tot/core';
import { SSRCallbacks } from '../../../../shared';

export const getWishlist = async (callbacks?: SSRCallbacks) => {
  const { data, serverError, validationErrors } =
    await Actions.graph.account.requestDefaultWishlist();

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
