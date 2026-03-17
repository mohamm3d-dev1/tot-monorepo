export type ISearchableDTO<T> = {
  [R in 'results' | 'items']: T;
} & {
  totalCount: number;
};
