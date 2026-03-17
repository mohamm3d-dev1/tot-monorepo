export interface IOrderShipmentByPaymentMethodDTO {
  name: string;
  results: Array<IOrderShipmentByPaymentMethodItem>;
}

export interface IOrderShipmentByPaymentMethodItem {
  x?: string;
  y?: number;
  meta?: string;
}
