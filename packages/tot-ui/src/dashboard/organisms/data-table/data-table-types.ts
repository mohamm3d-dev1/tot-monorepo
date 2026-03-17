import { ColumnDef } from "@tanstack/react-table";
import { FormFieldType } from "../../../common";
import { IBulkActionsActionsProps, IDataTableAction } from "../../molecules";

export interface DataTableOptionProps<TData> {
  columns: Array<DataTableColumns<TData>>;
  data: Array<TData>;
  tableHeader: string;
  filterObject?: { [key: string]: any };
  totalCount: number;
  draggable?: boolean;
  enableSelection?: boolean;
  bulkActions?: Array<IBulkActionsActionsProps<TData>>;
  rowActions?: Array<IDataTableAction<TData>>;
  wordPropName?: string;
  onAdd?: () => void;
  tableGroupName?: string;
  extraGlobalFilters?: Array<FormFieldType>;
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

export interface DataTableProps<TData> extends DataTableOptionProps<TData> {
  option: "option1";
}
