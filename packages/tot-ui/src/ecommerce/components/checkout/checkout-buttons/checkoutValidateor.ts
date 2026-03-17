import { GDTO } from '@tot/core';

export const isValidCart = ({ cart }: { cart: GDTO.ICartDTO }) => {
  const errors = [];
  if (!cart.shipments?.length) {
    errors.push('shipmentRequired');
  }
  if (!cart.payments?.length) {
    errors.push('paymentRequired');
  }
  if (!cart.payments?.at(0)?.paymentGatewayCode) {
    errors.push('paymentGatewayCodeRequired');
  }
  if (!cart.shipments?.at(0)?.deliveryAddress) {
    errors.push('deliveryAddressRequired');
  }

  if (errors.length > 0)
    return {
      errors,
    };
  else
    return {
      isValid: true,
    };
};
