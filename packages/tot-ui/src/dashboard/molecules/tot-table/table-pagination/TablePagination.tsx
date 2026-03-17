import { TablePaginationOptionOne } from "./table-pagination-option-1/TablePaginationOptionOne";
import { ITablePaginationProviderProps } from "./TablePaginationTypes";

export function TablePagination<TData>({
  option,
  ...rest
}: ITablePaginationProviderProps<TData>) {
  switch (option) {
    case "option1":
      return <TablePaginationOptionOne {...rest} />;
  }
}
