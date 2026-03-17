export interface IOrderFulfillmentStatisticsDTO {
  name: string;
  results: Array<IOrderFulfillmentStatisticsItemDTO>;
}

export interface IOrderFulfillmentStatisticsItemDTO {
  label: string;
  value: number;
}
