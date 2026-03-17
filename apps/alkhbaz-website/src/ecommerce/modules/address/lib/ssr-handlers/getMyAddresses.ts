import { Actions } from '@tot/core';
import { SSRCallbacks } from '../../../../shared';
import { TGetAddress } from '../types';

export const getMyAddresses = async (params?: TGetAddress, callbacks?: SSRCallbacks) => {
  const { data, serverError, validationErrors } =
    (await Actions.graph.account.getMyAddresses(params)) ?? {};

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
    data,
    serverError,
    validationErrors,
  };
};
