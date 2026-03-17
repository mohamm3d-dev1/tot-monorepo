export type OrderDiscountBySource = {
  name: string;
  results: Array<OrderDiscountBySourceItem>;
};

export type OrderDiscountBySourceItem = {
  x?: string;
  y?: number;
  meta?: string;
};
