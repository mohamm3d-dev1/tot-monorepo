export type OrderShipmentByPaymentMethod = {
  name: string;
  results: Array<OrderShipmentByPaymentMethodItem>;
};

export type OrderShipmentByPaymentMethodItem = {
  x?: string;
  y?: number;
  meta?: string;
};
