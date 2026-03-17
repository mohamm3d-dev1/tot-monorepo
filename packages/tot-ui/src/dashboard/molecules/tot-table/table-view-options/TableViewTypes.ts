import { Table } from '@tanstack/react-table';

export interface TableViewOptionOneProps<TData> {
  table: Table<TData>;
  setTableSettings?: any;
  tableSettings?: any;
  className?: string;
}
export interface ITableViewProvider<TData> extends TableViewOptionOneProps<TData> {
  option: 'option1';
}
