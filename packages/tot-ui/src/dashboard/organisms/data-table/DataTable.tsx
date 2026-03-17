import { DataTableOptionOne } from "./data-table-option-1";
import { DataTableProps } from "./data-table-types";

export function DataTable<TData>({ option, ...rest }: DataTableProps<TData>) {
  switch (option) {
    case "option1":
      return <DataTableOptionOne {...rest} />;
    default:
      return <DataTableOptionOne {...rest} />;
  }
}
