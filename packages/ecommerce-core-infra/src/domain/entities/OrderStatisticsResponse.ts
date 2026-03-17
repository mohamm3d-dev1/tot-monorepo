import { OrderStatisticsResponseItem } from './OrderStatisticsResponseItem';

export type OrderStatisticsResponse = {
  name?: string;
  results: Array<OrderStatisticsResponseItem>;
};
