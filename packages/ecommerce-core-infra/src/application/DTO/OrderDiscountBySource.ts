export interface IOrderDiscountBySourceDTO {
  name: string;
  results: Array<IOrderDiscountBySourceItem>;
}

export interface IOrderDiscountBySourceItem {
  x?: string;
  y?: number;
  meta?: string;
}
