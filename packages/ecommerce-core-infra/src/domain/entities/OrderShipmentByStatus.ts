export type OrderShipmentByStatus = {
  name: string;
  results: Array<OrderShipmentByStatusItem>;
};

export type OrderShipmentByStatusItem = {
  x?: string;
  y?: number;
  meta?: string;
};
