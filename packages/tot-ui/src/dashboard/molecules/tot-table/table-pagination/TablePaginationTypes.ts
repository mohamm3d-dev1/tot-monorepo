import { Table } from '@tanstack/react-table';

export interface ITablePaginationProps<TData> {
  table: Table<TData>;
  totalCount: number;
  setTableSettings?: any;
  tableSettings?: any;
  updatePaginationQuery: ({ page, pageSize }: { pageSize?: string; page?: string }) => void;
}

export interface ITablePaginationProviderProps<TData> extends ITablePaginationProps<TData> {
  option: 'option1';
}
