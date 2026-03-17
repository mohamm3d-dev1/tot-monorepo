export type OrderTaxByPaymentMethod = {
  name: string;
  results: Array<OrderTaxByPaymentMethodItem>;
};

export type OrderTaxByPaymentMethodItem = {
  x?: string;
  y?: number;
  meta?: string;
};
