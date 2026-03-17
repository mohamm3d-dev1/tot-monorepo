export interface IOrderDiscountByFulfillmentDTO {
  name: string;
  results: Array<IOrderDiscountByFulfillmentItemDTO>;
}

export interface IOrderDiscountByFulfillmentItemDTO {
  label: string;
  value: number;
}
