export interface IOrderDiscountByPaymentMethodDTO {
  name: string;
  results: Array<IOrderDiscountByPaymentMethodItem>;
}

export interface IOrderDiscountByPaymentMethodItem {
  x?: string;
  y?: number;
  meta?: string;
}
