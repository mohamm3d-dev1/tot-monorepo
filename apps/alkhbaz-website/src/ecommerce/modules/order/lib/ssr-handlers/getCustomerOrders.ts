import { SSRCallbacks } from '@/ecommerce/shared';
import { TGetCustomerOrdersParams } from '../types';
import { Actions } from '@tot/core';

export const getCustomerOrders = async (
  params?: TGetCustomerOrdersParams,
  config?: any,
  callbacks?: SSRCallbacks,
) => {
  const { data, serverError, validationErrors } =
    (await Actions.graph.account.getCustomerOrders({
      sort: 'createdDate:desc',
      take: 1000,
      ...params,
    })) ?? {};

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
