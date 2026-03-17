export interface IOrderTaxBySourceDTO {
  name: string;
  results: Array<IOrderTaxBySourceItem>;
}

export interface IOrderTaxBySourceItem {
  x?: string;
  y?: number;
  meta?: string;
}
