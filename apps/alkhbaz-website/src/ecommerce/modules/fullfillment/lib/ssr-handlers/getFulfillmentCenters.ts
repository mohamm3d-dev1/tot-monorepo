import { Actions } from '@tot/core';
import { SSRCallbacks } from '../../../../shared';
import { TGetFulfillmentCentersParams } from '../types';

export const getFulfillmentCenters = async (
  params?: TGetFulfillmentCentersParams,
  callbacks?: SSRCallbacks,
) => {
  const { data, serverError, validationErrors } =
    await Actions.graph.fulfillmentCenters.getFulfillmentCenters(params);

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
