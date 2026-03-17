export interface IOrderShipmentByFulfillmentDTO {
  name: string;
  results: Array<IOrderShipmentByFulfillmentItemDTO>;
}

export interface IOrderShipmentByFulfillmentItemDTO {
  label: string;
  value: number;
}
