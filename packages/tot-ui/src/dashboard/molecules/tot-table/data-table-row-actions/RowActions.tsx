"use client";
import { IDataTableActionsProps } from "./DataTableRowActionTypes";
import { RowActionOption1 } from "./row-action-option-1";

export function RowActions<TData>(props: IDataTableActionsProps<TData>) {
  const { option, ...rest } = props;

  switch (option) {
    case "option1":
      return <RowActionOption1 {...rest} />;
    default:
      return <RowActionOption1 {...rest} />;
  }
}
