export interface IOrderTaxByFulfillmentDTO {
  name: string;
  results: Array<IOrderTaxByFulfillmentItemDTO>;
}

export interface IOrderTaxByFulfillmentItemDTO {
  label: string;
  value: number;
}
