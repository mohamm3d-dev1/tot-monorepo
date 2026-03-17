const getPaymentIsPartiallyPaid = (paymentAmount: number, total: number) => {
  return paymentAmount < total;
};

export const paymentHelpers = {
  getPaymentIsPartiallyPaid,
};
