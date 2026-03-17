export interface IOrderTaxByStatusDTO {
  name: string;
  results: Array<IOrderTaxByStatusItem>;
}

export interface IOrderTaxByStatusItem {
  x?: string;
  y?: number;
  meta?: string;
}
