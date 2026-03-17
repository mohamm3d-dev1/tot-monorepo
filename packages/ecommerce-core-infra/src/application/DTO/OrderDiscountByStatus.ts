export interface IOrderDiscountByStatusDTO {
  name: string;
  results: Array<IOrderDiscountByStatusItem>;
}

export interface IOrderDiscountByStatusItem {
  x?: string;
  y?: number;
  meta?: string;
}
