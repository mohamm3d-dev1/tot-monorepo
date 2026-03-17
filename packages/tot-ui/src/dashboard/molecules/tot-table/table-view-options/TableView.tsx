import React from "react";
import { ITableViewProvider } from "./TableViewTypes";
import { TableViewOptionOne } from "./table-view-option-one/TableViewOptionOne";

export function TableView<TData>({
  option,
  ...rest
}: ITableViewProvider<TData>) {
  switch (option) {
    case "option1":
      return <TableViewOptionOne {...rest} />;
    default:
      return <TableViewOptionOne {...rest} />;
  }
}
