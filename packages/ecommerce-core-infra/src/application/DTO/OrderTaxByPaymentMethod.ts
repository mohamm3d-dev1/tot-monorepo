export interface IOrderTaxByPaymentMethodDTO {
  name: string;
  results: Array<IOrderTaxByPaymentMethodItem>;
}

export interface IOrderTaxByPaymentMethodItem {
  x?: string;
  y?: number;
  meta?: string;
}
