export interface IOrderShipmentByStatusDTO {
  name: string;
  results: Array<IOrderShipmentByStatusItem>;
}

export interface IOrderShipmentByStatusItem {
  x?: string;
  y?: number;
  meta?: string;
}
