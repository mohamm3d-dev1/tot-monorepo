export type OrderTaxBySource = {
  name: string;
  results: Array<OrderTaxBySourceItem>;
};

export type OrderTaxBySourceItem = {
  x?: string;
  y?: number;
  meta?: string;
};
