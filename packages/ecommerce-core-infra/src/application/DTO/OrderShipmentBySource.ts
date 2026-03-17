export interface IOrderShipmentBySourceDTO {
  name: string;
  results: Array<IOrderShipmentBySourceItem>;
}

export interface IOrderShipmentBySourceItem {
  x?: string;
  y?: number;
  meta?: string;
}
