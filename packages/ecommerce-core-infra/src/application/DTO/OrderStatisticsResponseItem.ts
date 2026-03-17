import { IOrderStatisticsResponseDTO } from './OrderStatisticsResponse';

export type IOrderStatisticsResponseItemDTO = {
  x: string;
  y: any;
  meta?: Array<IOrderStatisticsResponseDTO>;
};
