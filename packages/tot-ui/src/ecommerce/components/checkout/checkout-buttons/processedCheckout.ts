import { Actions, GDTO } from "@tot/core";

export const processedCheckout = async ({
  cart,
  userId,
}: {
  cart: GDTO.ICartDTO;
  userId: string;
}) => {
  const { data: checkoutStatus } =
    (await Actions.graph.cart.checkout({
      userId,
    })) ?? {};

  if (!checkoutStatus?.data)
    return {
      error: checkoutStatus?.error,
      type: "validation",
    };

  const {
    data: order,
    serverError,
    validationErrors,
  } = (await Actions.graph.cart.createOrderFromCart(cart.id!)) ?? {};

  if (!order?.data)
    return { error: order?.error ?? validationErrors ?? serverError };

  const {
    data: orderSource,
    serverError: orderSourceServerError,
    validationErrors: orderSourceValidationErrors,
  } = (await Actions.graph.order.updateOrderSource({
    orderId: order.data.id,
  })) ?? {};

  return {
    data: order.data,
  };
};

export const handlePaymentMethodGetway = async ({
  methodName,
}: {
  methodName: string;
}) => {
  const {
    data: paymentHasGateway,
    serverError,
    validationErrors,
  } = (await Actions.graph.payment.isPaymentMethodHasGateway({
    methodName,
  })) ?? {};

  return {
    data: paymentHasGateway?.data,
    error: paymentHasGateway?.error ?? serverError ?? validationErrors,
  };
};

export const handlePaymentConfig = async ({
  orderId,
  methodName,
  redirectUrl,
}: {
  orderId: string;
  methodName: string;
  redirectUrl?: string;
}) => {
  const {
    data: paymentConfiguration,
    serverError,
    validationErrors,
  } = (await Actions.graph.payment.loadConfiguration({
    methodName: methodName as any,
    params: { orderId, redirectUrl },
  })) ?? {};
  if (paymentConfiguration?.data) {
    return {
      data: paymentConfiguration.data,
    };
  } else {
    return {
      error: paymentConfiguration?.error ?? serverError ?? validationErrors,
    };
  }
};
