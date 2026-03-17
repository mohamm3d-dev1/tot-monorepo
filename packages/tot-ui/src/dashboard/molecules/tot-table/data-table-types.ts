import { ColumnDef, Table } from "@tanstack/react-table";
import { FormFieldType } from "../../../common";
import { Dispatch, SetStateAction } from "react";

export interface DataTableProps<TData> {
  table: Table<TData>;
  columnOrder: string[];
  setColumnOrder: Dispatch<SetStateAction<string[]>>;
  tableStyle?: "row" | "column";
}

export interface IDataTableProvider<TData> extends DataTableProps<TData> {
  option: "option1";
}
export type DataTableColumns<TData> = ColumnDef<TData> & {
  sticky?: boolean;
  draggable?: boolean;
  sortable?: boolean;
  resizable?: boolean;
  filter?: Array<FormFieldType>;
  defaultVisible?: boolean;
  id: string;
};
