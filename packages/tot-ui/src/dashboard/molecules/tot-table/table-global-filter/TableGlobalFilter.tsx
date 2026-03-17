import React from "react";
import { ITableGlobalFilter } from "./TableGlobalFilterTypes";
import { TableGlobalFilterOptionOne } from "./table-global-filter-option-one/TableGlobalFilterOptionOne";

export function TableGlobalFilter<TData>({
  option,
  ...rest
}: ITableGlobalFilter<TData>) {
  switch (option) {
    case "option1":
      return <TableGlobalFilterOptionOne {...rest} />;
    default:
      return <TableGlobalFilterOptionOne {...rest} />;
  }
}
