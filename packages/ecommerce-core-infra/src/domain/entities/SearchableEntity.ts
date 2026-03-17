export type SearchableEntity<T> = {
  [R in 'results' | 'items']: T;
} & {
  totalCount: number;
};
