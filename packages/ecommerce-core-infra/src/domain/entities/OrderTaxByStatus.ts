export type OrderTaxByStatus = {
  name: string;
  results: Array<OrderTaxByStatusItem>;
};

export type OrderTaxByStatusItem = {
  x?: string;
  y?: number;
  meta?: string;
};
