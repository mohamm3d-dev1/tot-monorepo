import { Actions, GDTO } from '@tot/core';
import { Utils } from '../../../../utils';

export const addPaymentToCart = async ({
  cartData,
  paymentGatewayCode,
}: {
  cartData: GDTO.ICartDTO;
  paymentGatewayCode?: string;
}) => {
  /* PreBooking */
  const paymentCode = paymentGatewayCode?.startsWith('partial_')
    ? Utils.removePartialPrefix(paymentGatewayCode, 'partial_')
    : paymentGatewayCode;

  /* PreBooking */
  const purpose = paymentGatewayCode?.startsWith('partial_') ? 'Deposit' : undefined;

  /* PreBooking */
  const paymentAmount = paymentGatewayCode?.startsWith('partial_')
    ? Number((cartData.total!.amount * 0.5).toFixed(2))
    : cartData.total!.amount;

  const payment = {
    id: cartData.payments?.at(0)?.id,
    paymentGatewayCode: paymentCode ?? '',
    amount: paymentAmount,
    purpose,
    fulfillmentCenterId: cartData.fulfillmentCenterId,
    billingAddress: {
      ...Utils.cleanEmpty(cartData.shipments!.at(0)!.deliveryAddress!),
      id: cartData.payments?.at(0)?.billingAddress?.id,
    } as GDTO.IMemberAddressDTO,
  };

  const {
    data: updatedCart,
    validationErrors,
    serverError,
  } = (await Actions.graph.cart.addOrUpdateCartPayment({
    cartId: cartData.id!,
    type: 'withPayments',
    payment,
  })) ?? {};

  if (updatedCart?.data) {
    if (paymentGatewayCode?.startsWith('partial_')) {
      const { data: updatedCart2, error } = await addSecondPaymentToCart({ cartData: updatedCart.data, paymentAmount });
      if (updatedCart2) return { data: updatedCart2 };
      else return { error };
    } else return { data: updatedCart.data };
  } else
    return {
      error: updatedCart?.error ?? validationErrors ?? serverError,
    };
};

const addSecondPaymentToCart = async ({
  cartData,
  paymentAmount,
}: {
  cartData: GDTO.ICartDTO;
  paymentAmount: number;
}) => {
  const payment2 = {
    id: cartData.payments?.find(
      (paymentMethod: any) => paymentMethod.paymentGatewayCode === 'DefaultManualPaymentMethod',
    )?.id,
    paymentGatewayCode: 'DefaultManualPaymentMethod',
    amount: paymentAmount,
    billingAddress: {
      ...Utils.cleanEmpty(cartData.payments?.at(0)?.billingAddress),
    },
  };

  const {
    data: updatedCart2,
    validationErrors: validationErrors2,
    serverError: serverError2,
  } = (await Actions.graph.cart.addOrUpdateCartPayment({
    cartId: cartData.id!,
    type: 'short',
    payment: payment2,
  })) ?? {};

  if (updatedCart2?.data) return { data: updatedCart2.data };
  else return { error: updatedCart2?.error ?? validationErrors2 ?? serverError2 };
};
