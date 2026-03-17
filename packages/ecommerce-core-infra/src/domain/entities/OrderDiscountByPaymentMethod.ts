export type OrderDiscountByPaymentMethod = {
  name: string;
  results: Array<OrderDiscountByPaymentMethodItem>;
};

export type OrderDiscountByPaymentMethodItem = {
  x?: string;
  y?: number;
  meta?: string;
};
