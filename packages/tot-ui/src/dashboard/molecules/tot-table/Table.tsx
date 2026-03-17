import React from "react";
import { IDataTableProvider } from "./data-table-types";
import { TotTableOptionOne } from "./tot-table-option-1";

export function Table<TData>({ option, ...rest }: IDataTableProvider<TData>) {
  switch (option) {
    case "option1":
      return <TotTableOptionOne {...rest} />;
    default:
      return <TotTableOptionOne {...rest} />;
  }
}
