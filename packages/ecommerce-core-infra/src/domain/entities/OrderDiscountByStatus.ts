export type OrderDiscountByStatus = {
  name: string;
  results: Array<OrderDiscountByStatusItem>;
};

export type OrderDiscountByStatusItem = {
  x?: string;
  y?: number;
  meta?: string;
};
