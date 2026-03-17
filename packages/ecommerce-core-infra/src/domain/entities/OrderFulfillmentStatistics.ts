export type OrderFulfillmentStatistics = {
  name: string;
  results: Array<OrderFulfillmentStatisticsItem>;
};

export type OrderFulfillmentStatisticsItem = {
  label: string;
  value: number;
};
