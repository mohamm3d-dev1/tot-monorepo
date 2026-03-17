import { FormFieldType } from "../../../../common";
import { DataTableColumns } from "../data-table-types";

export interface IDataTableGlobalFilter<TData> {
  onCancel?: () => void;
  onApply?: (values: any) => void;
  newColumns: DataTableColumns<TData>[];
  searchParams: URLSearchParams;
  filterObject?: { [key: string]: any };
  extraGlobalFilters?: Array<FormFieldType>;
}
export interface ITableGlobalFilter<TData>
  extends IDataTableGlobalFilter<TData> {
  option: "option1";
}
