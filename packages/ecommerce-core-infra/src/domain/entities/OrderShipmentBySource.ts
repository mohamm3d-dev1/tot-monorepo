export type OrderShipmentBySource = {
  name: string;
  results: Array<OrderShipmentBySourceItem>;
};

export type OrderShipmentBySourceItem = {
  x?: string;
  y?: number;
  meta?: string;
};
