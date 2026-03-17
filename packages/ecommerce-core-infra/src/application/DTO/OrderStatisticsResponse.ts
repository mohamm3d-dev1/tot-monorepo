import { IOrderStatisticsResponseItemDTO } from './OrderStatisticsResponseItem';

export type IOrderStatisticsResponseDTO = {
  name?: string;
  results: Array<IOrderStatisticsResponseItemDTO>;
};
